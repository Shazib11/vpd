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

const val SITE = "https://vpdproperties.pages.dev"
private const val DIG = "০১২৩৪৫৬৭৮৯"
/** ভাষা: বদলালে সব পর্দা সঙ্গে সঙ্গে বদলায় */
object Lang { var en by mutableStateOf(false) }
fun t(b: String, e: String) = if (Lang.en) e else b
fun Pair<String, String>.now() = if (Lang.en) second.ifEmpty { first } else first
fun bn(s: Any): String = if (Lang.en) s.toString() else s.toString().map { if (it in '0'..'9') DIG[it - '0'] else it }.joinToString("")
fun en(s: String): String = s.map { val i = DIG.indexOf(it); if (i >= 0) '0' + i else it }.joinToString("")

/** ১২,৩৪,৫৬৭ ধাঁচে কমা */
fun num(n: Double, p: Int = 0): String {
    var s = String.format(Locale.US, "%.${p}f", n)
    if (p > 0) s = s.trimEnd('0').trimEnd('.')
    val neg = s.startsWith("-"); val d = s.removePrefix("-").split("."); val a = d[0]
    val g = if (a.length <= 3) a else a.dropLast(3).reversed().chunked(2).joinToString(",").reversed() + "," + a.takeLast(3)
    return bn((if (neg) "-" else "") + g + if (d.size > 1) "." + d[1] else "")
}
fun taka(n: Double): String = if (n >= 1e7) num(n / 1e7, 2) + t(" কোটি", " crore") else num(n / 1e5, 1) + t(" লাখ", " lakh")
fun money(n: Double) = t(taka(n) + " টাকা", "Tk " + taka(n))

/** ওয়েবসাইটের src/app.js-এর হিসাবের সঙ্গে হুবহু এক */
data class Calc(val k: Float = 5f, val l: Float = 60f, val f: Int = 8, val u: Int = 2, val s: Int = 1200, val r: Int = 2800) {
    val n get() = f * u
    val land get() = k.toDouble() * l * 1e5
    val build get() = (f + 1.0) * u * s * r
    val share get() = (land + build) / n
    val sft get() = share / s
    fun json(): JSONObject = JSONObject().put("k", k.toDouble()).put("l", l.toDouble()).put("f", f).put("u", u).put("s", s).put("r", r)
    fun text() = t("${num(k.toDouble(), 1)} কাঠা, কাঠা ${num(l.toDouble())} লাখ, ${num(f.toDouble())} তলা, ${num(s.toDouble())} বর্গফুট", "${num(k.toDouble(), 1)} katha at ${num(l.toDouble())} lakh, $f floors, ${num(s.toDouble())} sq ft")
    companion object {
        fun of(o: JSONObject) = Calc(o.optDouble("k", 5.0).toFloat(), o.optDouble("l", 60.0).toFloat(), o.optInt("f", 8), o.optInt("u", 2), o.optInt("s", 1200), o.optInt("r", 2800))
    }
}
/** বাজারদরের চেয়ে কত শতাংশ কম (ঋণাত্মক হলে বেশি) */
fun less(sft: Double, market: Double): Int = ((1 - sft / market) * 100).roundToInt()
fun phoneOk(s: String): String? = en(s).filter { it.isDigit() }.removePrefix("88").takeIf { Regex("01[3-9]\\d{8}").matches(it) }

private fun JSONObject.two(k: String) = optString(k + "Bn") to optString(k + "En")
class Project(o: JSONObject) {
    val name = o.two("name"); private val area = o.two("area"); private val size = o.two("size"); private val price = o.two("price"); val left: String = o.optString("left")
    val line get() = listOf(area.now(), size.now(), if (left.isEmpty()) "" else t("খালি শেয়ার ", "Shares left: ") + left, price.now()).filter { it.isNotEmpty() }.joinToString(", ")
}
class Text(o: JSONObject) { val title: String = o.getString("t"); val about: String = o.optString("d"); val parts = o.optJSONArray("s").pairs() }
class Guide(o: JSONObject) {
    val slug: String = o.getString("slug"); val date: String = o.optString("date"); private val b = Text(o.getJSONObject("bn")); private val e = o.optJSONObject("en")?.let { Text(it) }
    val now get() = if (Lang.en) e ?: b else b
    val link get() = SITE + (if (Lang.en && e != null) "/en" else "") + "/guide/$slug/"
    val day: String get() { val p = date.split("-").map { it.toIntOrNull() ?: 1 }; if (p.size < 3) return ""; return if (Lang.en) "${p[2]} ${ME[p[1] - 1]} ${p[0]}" else bn("${p[2]} ${MB[p[1] - 1]} ${p[0]}") }
}
private val MB = listOf("জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর")
private val ME = listOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
class Post(o: JSONObject) { val id: String = o.optString("id"); val title = o.optString("titleBn") to o.optString("titleEn"); val text = o.optString("bn") to o.optString("en"); val img: String = o.optString("img"); val link: String = o.optString("link") }
/** কেনা বা ভাড়ার সম্পত্তি; নাম ও ধরন ওয়েবসাইটের src/lib/biz.js-এর সঙ্গে এক */
class Prop(o: JSONObject) {
    val id = o.optInt("id"); val kind: String = o.optString("kind"); val title = o.optString("titleBn") to o.optString("titleEn"); val area = o.optString("areaBn") to o.optString("areaEn"); val text = o.optString("textBn") to o.optString("textEn")
    val price = o.optString("price").toDoubleOrNull() ?: 0.0; val nego = o.optString("nego") == "1"; val partner = o.optString("deal") == "partner"; val status: String = o.optString("status").ifEmpty { "open" }
    val imgs = o.optJSONArray("imgs").let { a -> List(a?.length() ?: 0) { a!!.getString(it) } }; val feats = o.optJSONArray("feats").let { a -> List(a?.length() ?: 0) { a!!.getString(it) } }.mapNotNull { FEAT[it]?.now() }
    private val size: String = o.optString("size"); private val katha: String = o.optString("katha"); private val beds: String = o.optString("beds"); private val left: String = o.optString("left")
    val line get() = listOf(if (size.isEmpty()) "" else bn(size) + t(" বর্গফুট", " sq ft"), if (katha.isEmpty()) "" else bn(katha) + t(" কাঠা", " katha"), if (beds.isEmpty()) "" else bn(beds) + t(" শোবার ঘর", " bed"), if (kind == "share" && left.isNotEmpty()) t("খালি শেয়ার ", "Shares left ") + bn(left) else "").filter { it.isNotEmpty() }.joinToString(", ")
    val cost get() = if (price <= 0) t("দাম জানতে কল করুন", "Call for the price") else (if (price < 1e5) t(num(price) + " টাকা", "Tk " + num(price)) else money(price)) + if (kind == "rent") t(" মাসে", " a month") else ""
    val facts = listOf(("বাথরুম" to "Bathrooms") to "baths", ("কত তলায়" to "Floor") to "floor", ("ভবন কত তলা" to "Floors in building") to "floors", ("সামনের রাস্তা (ফুট)" to "Road in front (ft)") to "road", ("কবে তৈরি" to "Built") to "year").map { it.first to o.optString(it.second) }.filter { it.second.isNotEmpty() }
    val link get() = SITE + (if (Lang.en) "/en" else "") + "/bikri/$id/"
}
val KIND = linkedMapOf("share" to ("ল্যান্ড শেয়ার" to "Land share"), "new" to ("নতুন ফ্ল্যাট" to "New flat"), "old" to ("পুরাতন ফ্ল্যাট" to "Used flat"), "house" to ("বাড়ি" to "House"), "land" to ("জমি" to "Land"), "shop" to ("দোকান ও অফিস" to "Shop or office"), "rent" to ("ভাড়া" to "For rent"))
private val FEAT = mapOf("lift" to ("লিফট" to "Lift"), "park" to ("গাড়ি রাখার জায়গা" to "Car parking"), "gen" to ("জেনারেটর" to "Generator"), "gas" to ("লাইনের গ্যাস" to "Piped gas"), "guard" to ("দারোয়ান" to "Security guard"), "cctv" to ("সিসি ক্যামেরা" to "CCTV"), "roof" to ("ছাদ ব্যবহার" to "Rooftop access"), "corner" to ("কর্নার প্লট" to "Corner plot"), "loan" to ("ব্যাংকঋণে নেওয়া যাবে" to "Bank loan possible"), "ready" to ("এখনই ওঠা যাবে" to "Ready to move in"))
class Help(a: JSONArray) { val q = a.getString(0) to a.getString(1); val a = a.getString(2) to a.getString(3); val keys = a.getString(5).split(" ") }
fun dayText(d: String): String { val p = d.split("-").map { it.toIntOrNull() ?: 1 }; return if (p.size < 3) "" else if (Lang.en) "${p[2]} ${ME[p[1] - 1]} ${p[0]}" else bn("${p[2]} ${MB[p[1] - 1]} ${p[0]}") }
fun dayName(d: String): String { val p = d.split("-").map { it.toInt() }; val w = java.util.GregorianCalendar(p[0], p[1] - 1, p[2]).get(java.util.Calendar.DAY_OF_WEEK) - 1; return t(listOf("রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি")[w] + " " + bn(p[2]) + " " + MB[p[1] - 1], listOf("Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat")[w] + " " + p[2] + " " + ME[p[1] - 1].take(3)) }
class Site(o: JSONObject) {
    val props = o.optJSONArray("props").let { a -> List(a?.length() ?: 0) { Prop(a!!.getJSONObject(it)) } }.filter { it.kind in KIND }.sortedBy { it.status == "sold" }
    val posts = o.optJSONArray("posts").let { a -> List(a?.length() ?: 0) { Post(a!!.getJSONObject(it)) } }
    val phone: String = o.optString("phone"); val phoneShow get() = bn(phone.take(5) + "-" + phone.drop(5))
    val address = o.getJSONArray("address").pair(); val notice = o.optJSONArray("notice")?.pair() ?: ("" to ""); val facebook: String = o.optString("facebook")
    val areas = o.optJSONArray("areas").pairs()
    val projects = o.optJSONArray("projects").let { a -> List(a?.length() ?: 0) { Project(a!!.getJSONObject(it)) } }
    val guides = o.optJSONArray("guides").let { a -> List(a?.length() ?: 0) { Guide(a!!.getJSONObject(it)) } }
    private val pick: String = o.optString("pick"); val today get() = guides.firstOrNull { it.slug == pick } ?: guides.firstOrNull()
}
fun JSONArray.pair(): Pair<String, String> = optString(0) to optString(1)
fun JSONArray?.pairs(): List<Pair<String, String>> = List(this?.length() ?: 0) { this!!.getJSONArray(it).pair() }
/** [[বাংলা জোড়া],[ইংরেজি জোড়া]] */
class Both(a: JSONArray) { private val b = a.getJSONArray(0).pair(); private val e = a.getJSONArray(1).pair(); val now get() = if (Lang.en) e else b }
fun JSONArray?.both(): List<Both> = List(this?.length() ?: 0) { Both(this!!.getJSONArray(it)) }

class Plot(val name: String, val done: Set<Int>)

/** সব তথ্য ফোনেই থাকে; সাইট থেকে শুধু প্রজেক্ট ও যোগাযোগের তালিকা আসে */
class Store(private val c: Context) {
    val p: SharedPreferences = c.getSharedPreferences("vpd", Context.MODE_PRIVATE)
    private fun asset(n: String) = c.assets.open(n).bufferedReader().use { it.readText() }
    private val text = JSONObject(asset("text.json"))
    val stages = text.optJSONArray("stages").both()
    val faq = text.optJSONArray("faq").both()
    val docs = text.optJSONArray("docs").both()
    val help = text.optJSONArray("help").let { a -> List(a?.length() ?: 0) { Help(a!!.getJSONArray(it)) } }
    val sizes = text.optJSONArray("sizes").pairs(); val katha = text.optJSONArray("katha").pairs(); val roads = text.optJSONArray("roads").pairs()
    init { Lang.en = p.getBoolean("en", false) }
    fun lang(en: Boolean) { Lang.en = en; p.edit().putBoolean("en", en).apply() }
    var site by mutableStateOf(runCatching { Site(JSONObject(p.getString("site2", null)!!)) }.getOrElse { Site(JSONObject(asset("seed.json"))) })
    var notify by mutableStateOf(p.getBoolean("notify", false)); private set
    fun notify(on: Boolean) { notify = on; p.edit().putBoolean("notify", on).putStringSet("seen", site.projects.map { it.name.first }.toSet()).putString("lastGuide", site.today?.slug).apply(); Notify.plan(c, on) }

    var saved by mutableStateOf(runCatching { val a = JSONArray(p.getString("calc", "[]")); List(a.length()) { Calc.of(a.getJSONObject(it)) } }.getOrDefault(emptyList())); private set
    fun saved(l: List<Calc>) { saved = l; p.edit().putString("calc", JSONArray(l.map { it.json() }).toString()).apply() }

    var plots by mutableStateOf(runCatching { val a = JSONArray(p.getString("plots", "[]")); List(a.length()) { i -> val o = a.getJSONObject(i); val d = o.getJSONArray("d"); Plot(o.getString("n"), List(d.length()) { d.getInt(it) }.toSet()) } }.getOrDefault(emptyList())); private set
    fun plots(l: List<Plot>) { plots = l; p.edit().putString("plots", JSONArray(l.map { JSONObject().put("n", it.name).put("d", JSONArray(it.done.toList())) }).toString()).apply() }

    /** নেট থেকে আনে; অন্য থ্রেডে ডাকতে হয় */
    fun fetch(): Site? = runCatching {
        val h = URL("$SITE/api/app.json").openConnection() as HttpURLConnection
        h.connectTimeout = 9000; h.readTimeout = 9000
        val s = h.inputStream.bufferedReader().use { it.readText() }
        Site(JSONObject(s)).also { require(it.phone.isNotEmpty() && it.areas.isNotEmpty() && it.guides.isNotEmpty()); p.edit().putString("site2", s).apply() }
    }.getOrNull()

    /** আগ্রহ বা জমির তথ্য পাঠায়; না গেলেও WhatsApp-এ কথা বলা যায় */
    fun send(o: JSONObject): Boolean = runCatching {
        val h = URL("$SITE/api/lead").openConnection() as HttpURLConnection
        h.requestMethod = "POST"; h.doOutput = true; h.connectTimeout = 9000; h.readTimeout = 9000; h.setRequestProperty("content-type", "application/json")
        h.outputStream.use { it.write(o.toString().toByteArray()) }; h.responseCode == 200
    }.getOrDefault(false)
}

fun Context.open(uri: String, miss: String = t("এটি খোলার অ্যাপ পাওয়া যায়নি", "No app found to open this")) {
    try { startActivity(Intent(if (uri.startsWith("tel:")) Intent.ACTION_DIAL else Intent.ACTION_VIEW, Uri.parse(uri)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
    catch (_: Exception) { Toast.makeText(this, miss, Toast.LENGTH_LONG).show() }
}
fun Context.whatsapp(s: Site, t: String) = open("https://wa.me/88${s.phone}?text=${Uri.encode(t)}")
fun Context.call(s: Site) = open("tel:+88${s.phone}", t("কল করা যাচ্ছে না। নম্বর ", "Cannot place the call. The number is ") + s.phoneShow)
fun Context.share(t: String) { startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null)) }
