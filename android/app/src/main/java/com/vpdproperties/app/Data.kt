package com.vpdproperties.app

import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.net.Uri
import android.widget.Toast
import androidx.compose.runtime.*
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale
import kotlin.math.roundToInt

private const val DIG = "০১২৩৪৫৬৭৮৯"
fun bn(s: Any): String = s.toString().map { if (it in '0'..'9') DIG[it - '0'] else it }.joinToString("")
fun en(s: String): String = s.map { val i = DIG.indexOf(it); if (i >= 0) '0' + i else it }.joinToString("")

/** ১২,৩৪,৫৬৭ ধাঁচে কমা */
fun num(n: Double, p: Int = 0): String {
    var s = String.format(Locale.US, "%.${p}f", n)
    if (p > 0) s = s.trimEnd('0').trimEnd('.')
    val neg = s.startsWith("-"); val d = s.removePrefix("-").split("."); val a = d[0]
    val g = if (a.length <= 3) a else a.dropLast(3).reversed().chunked(2).joinToString(",").reversed() + "," + a.takeLast(3)
    return bn((if (neg) "-" else "") + g + if (d.size > 1) "." + d[1] else "")
}
fun taka(n: Double): String = if (n >= 1e7) num(n / 1e7, 2) + " কোটি" else num(n / 1e5, 1) + " লাখ"

/** ওয়েবসাইটের src/app.js-এর হিসাবের সঙ্গে হুবহু এক */
data class Calc(val k: Float = 5f, val l: Float = 60f, val f: Int = 8, val u: Int = 2, val s: Int = 1200, val r: Int = 2800) {
    val n get() = f * u
    val land get() = k.toDouble() * l * 1e5
    val build get() = (f + 1.0) * u * s * r
    val share get() = (land + build) / n
    val sft get() = share / s
    fun json(): JSONObject = JSONObject().put("k", k.toDouble()).put("l", l.toDouble()).put("f", f).put("u", u).put("s", s).put("r", r)
    fun text() = "${num(k.toDouble(), 1)} কাঠা, কাঠা ${num(l.toDouble())} লাখ, ${num(f.toDouble())} তলা, ${num(s.toDouble())} বর্গফুট"
    companion object {
        fun of(o: JSONObject) = Calc(o.optDouble("k", 5.0).toFloat(), o.optDouble("l", 60.0).toFloat(), o.optInt("f", 8), o.optInt("u", 2), o.optInt("s", 1200), o.optInt("r", 2800))
    }
}
/** বাজারদরের চেয়ে কত শতাংশ কম (ঋণাত্মক হলে বেশি) */
fun less(sft: Double, market: Double): Int = ((1 - sft / market) * 100).roundToInt()
fun phoneOk(s: String): String? = en(s).filter { it.isDigit() }.removePrefix("88").takeIf { Regex("01[3-9]\\d{8}").matches(it) }

class Project(o: JSONObject) {
    val name: String = o.optString("name"); val area: String = o.optString("area"); val size: String = o.optString("size")
    val left: String = o.optString("left"); val price: String = o.optString("price")
    val line get() = listOf(area, size, if (left.isEmpty()) "" else "খালি শেয়ার $left", price).filter { it.isNotEmpty() }.joinToString(", ")
}
class Site(o: JSONObject) {
    val phone: String = o.optString("phone"); val phoneShow: String = o.optString("phoneShow"); val address: String = o.optString("address")
    val facebook: String = o.optString("facebook"); val site: String = o.optString("site")
    val areas = o.optJSONArray("areas").strings()
    val projects = o.optJSONArray("projects").let { a -> List(a?.length() ?: 0) { Project(a!!.getJSONObject(it)) } }
}
fun JSONArray?.strings(): List<String> = List(this?.length() ?: 0) { this!!.optString(it) }
fun JSONArray?.pairs(): List<Pair<String, String>> = List(this?.length() ?: 0) { val a = this!!.getJSONArray(it); a.getString(0) to a.getString(1) }

class Plot(val name: String, val done: Set<Int>)

/** সব তথ্য ফোনেই থাকে; সাইট থেকে শুধু প্রজেক্ট ও যোগাযোগের তালিকা আসে */
class Store(private val c: Context) {
    val p: SharedPreferences = c.getSharedPreferences("vpd", Context.MODE_PRIVATE)
    private fun asset(n: String) = c.assets.open(n).bufferedReader().use { it.readText() }
    private val text = JSONObject(asset("text.json"))
    val stages = text.optJSONArray("stages").pairs()
    val faq = text.optJSONArray("faq").pairs()
    val docs = text.optJSONArray("docs").pairs()
    var site by mutableStateOf(runCatching { Site(JSONObject(p.getString("site", null)!!)) }.getOrElse { Site(JSONObject(asset("site.json"))) })
    var notify by mutableStateOf(p.getBoolean("notify", false)); private set
    fun notify(on: Boolean) { notify = on; p.edit().putBoolean("notify", on).putStringSet("seen", site.projects.map { it.name }.toSet()).apply(); Notify.plan(c, on) }

    var saved by mutableStateOf(runCatching { val a = JSONArray(p.getString("calc", "[]")); List(a.length()) { Calc.of(a.getJSONObject(it)) } }.getOrDefault(emptyList())); private set
    fun saved(l: List<Calc>) { saved = l; p.edit().putString("calc", JSONArray(l.map { it.json() }).toString()).apply() }

    var plots by mutableStateOf(runCatching { val a = JSONArray(p.getString("plots", "[]")); List(a.length()) { i -> val o = a.getJSONObject(i); val d = o.getJSONArray("d"); Plot(o.getString("n"), List(d.length()) { d.getInt(it) }.toSet()) } }.getOrDefault(emptyList())); private set
    fun plots(l: List<Plot>) { plots = l; p.edit().putString("plots", JSONArray(l.map { JSONObject().put("n", it.name).put("d", JSONArray(it.done.toList())) }).toString()).apply() }

    /** নেট থেকে আনে; অন্য থ্রেডে ডাকতে হয় */
    fun fetch(): Site? = runCatching {
        val h = URL(site.site + "/site.json").openConnection() as HttpURLConnection
        h.connectTimeout = 9000; h.readTimeout = 9000
        val s = h.inputStream.bufferedReader().use { it.readText() }
        Site(JSONObject(s)).also { require(it.phone.isNotEmpty() && it.areas.isNotEmpty() && it.site.startsWith("https://")); p.edit().putString("site", s).apply() }
    }.getOrNull()
}

fun Context.open(uri: String, miss: String = "এটি খোলার অ্যাপ পাওয়া যায়নি") {
    try { startActivity(Intent(if (uri.startsWith("tel:")) Intent.ACTION_DIAL else Intent.ACTION_VIEW, Uri.parse(uri)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
    catch (_: Exception) { Toast.makeText(this, miss, Toast.LENGTH_LONG).show() }
}
fun Context.whatsapp(s: Site, t: String) = open("https://wa.me/88${s.phone}?text=${Uri.encode(t)}")
fun Context.call(s: Site) = open("tel:+88${s.phone}", "কল করা যাচ্ছে না। নম্বর ${s.phoneShow}")
fun Context.share(t: String) { startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null)) }
