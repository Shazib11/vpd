package com.vpdproperties.app

import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.text.SimpleDateFormat
import java.util.*

/** পুরো পর্দার বাড়তি পাতা, ওপরে ফেরার বোতাম */
@Composable
fun Extra(s: Store, nav: Nav, page: String) {
    val dark = page == "tour" || page == "around"
    if (page == "tour") return Box(Modifier.fillMaxSize()) { Tour()   // ঘরের দৃশ্য পুরো পর্দায়, ফেরার বোতাম তার ওপরে
        IconButton({ nav.page = null }, Modifier.statusBarsPadding().padding(8.dp).background(Color(0x990B1D28), Shape).testTag("back")) { Icon(Icons.AutoMirrored.Filled.ArrowBack, t("ফিরে যান", "Back"), tint = Color.White) } }
    Column(Modifier.fillMaxSize().background(if (dark) Color(0xFF0B1D28) else MaterialTheme.colorScheme.background).statusBarsPadding().then(if (dark) Modifier else Modifier.navigationBarsPadding())) {
        IconButton({ nav.page = null }, Modifier.padding(start = 8.dp).testTag("back")) { Icon(Icons.AutoMirrored.Filled.ArrowBack, t("ফিরে যান", "Back"), tint = if (dark) Color.White else MaterialTheme.colorScheme.onBackground) }
        Box(Modifier.weight(1f)) { when (page) { "tour" -> Tour(); "paint" -> PaintRoom(); "around" -> Around(); "news" -> News(s); "ask" -> Question(s, nav); "visit" -> Visit(s); "props" -> Props(s); "want" -> Want(s, null); else -> Owner(s) } }
    }
}

/** সাইটের ছবি; একবার নামলে ফোনে থাকে */
@Composable
fun NetPic(url: String, mod: Modifier) {
    val c = LocalContext.current; var b by remember(url) { mutableStateOf<android.graphics.Bitmap?>(null) }
    LaunchedEffect(url) { if (url.startsWith(SITE)) b = withContext(Dispatchers.IO) { runCatching {
        val f = java.io.File(c.cacheDir, "p" + url.hashCode()); if (!f.exists()) { val t = java.io.File(f.path + ".t"); val h = URL(url).openConnection() as HttpURLConnection; h.connectTimeout = 9000; h.readTimeout = 15000; h.inputStream.use { i -> t.outputStream().use { i.copyTo(it) } }; t.renameTo(f) }
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }; BitmapFactory.decodeFile(f.path, o); BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = maxOf(1, o.outWidth / 1000) }) }.getOrNull() } }
    b?.let { Image(it.asImageBitmap(), null, mod, contentScale = ContentScale.Crop) }
}

@Composable
private fun News(s: Store) { val c = LocalContext.current
    LazyColumn(Modifier.fillMaxSize().testTag("news"), contentPadding = PaddingValues(Side, 0.dp, Side, 40.dp)) {
        item { Text(t("পেজের খবর", "Updates from our page"), Modifier.padding(top = 4.dp, bottom = 18.dp), style = MaterialTheme.typography.displaySmall) }
        if (s.site.posts.isEmpty()) item { Text(t("এখনো কোনো খবর নেই। নতুন খবর ফেসবুক পেজে দেখুন।", "Nothing here yet. See our Facebook page for news."), Modifier.padding(bottom = 20.dp)); Line(t("ফেসবুক পেজ", "Facebook page")) { c.open(s.site.facebook) } }
        items(s.site.posts.size) { i -> val p = s.site.posts[i]; var open by rememberSaveable(p.id) { mutableStateOf(false) }
            Column(Modifier.fillMaxWidth().clickable { open = !open }.padding(vertical = 16.dp)) {
                if (p.img.isNotEmpty()) NetPic(p.img, Modifier.fillMaxWidth().aspectRatio(4 / 3f).padding(bottom = 12.dp))
                Text(p.title.now(), style = MaterialTheme.typography.headlineSmall); Text(p.text.now(), Modifier.padding(top = 6.dp), maxLines = if (open) 200 else 3, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis, color = MaterialTheme.colorScheme.onSurfaceVariant)
                if (open && p.link.isNotEmpty()) TextButton({ c.open(p.link) }, contentPadding = PaddingValues(0.dp, 10.dp)) { Text(t("ফেসবুকে দেখুন", "See it on Facebook"), style = MaterialTheme.typography.titleSmall) }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
        }
    }
}

private val STOP = "পাওয়া যাবে যায় পাব চাই লাগবে লাগে দেখব নিতে কি কী আমি আমার আপনি কত কেন কোন কোথায় হয় হবে আছে করা করে এই একটি মানে জন্য থেকে get much does should which the is a an of to do in what how can my and for it are you".split(" ").toSet()
private fun words(x: String) = Regex("[^\\p{L}\\p{M}\\p{N}]+").split(x.lowercase()).filter { it.length > 1 }
/** তৈরি উত্তর আগে, তারপর প্রতিদিনের লেখা থেকে */
fun answers(s: Store, q: String): List<Pair<String, String>> {
    val raw = words(q); val w = raw.filter { it !in STOP }; if (raw.isEmpty()) return emptyList()
    val key = s.help.map { h -> h to raw.count { r -> h.keys.any { it == r || (it.length > 3 && r.startsWith(it)) } } }.filter { it.second > 0 }.sortedByDescending { it.second }.take(1).map { it.first.q.now() to it.first.a.now() }
    val all = s.faq.map { it.now } + s.docs.map { it.now } + s.site.guides.flatMap { g -> g.now.parts.map { (h, p) -> h.ifEmpty { g.now.title } to p } }
    fun hit(l: List<String>, x: String) = l.any { it == x || (x.length > 3 && it.startsWith(x)) || (it.length > 3 && x.startsWith(it)) }
    val more = if (w.isEmpty()) emptyList() else all.map { a -> val h = words(a.first); val b = words(a.second); a to w.sumOf { if (hit(h, it)) 1.6 else if (hit(b, it)) 1.0 else 0.0 } / w.size }.filter { it.second >= if (key.isEmpty()) .7 else 1.0 }.sortedByDescending { it.second }.map { it.first }
    return (key + more).distinct().take(3)
}
@Composable
private fun Question(s: Store, nav: Nav) { val c = LocalContext.current; var q by rememberSaveable { mutableStateOf("") }; var on by rememberSaveable { mutableStateOf("") }; val L = remember(on, Lang.en) { answers(s, on) }
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(horizontal = Side).testTag("question")) {
        Text(t("কী জানতে চান?", "What would you like to know?"), Modifier.padding(top = 4.dp, bottom = 16.dp), style = MaterialTheme.typography.displaySmall)
        OutlinedTextField(q, { q = it.take(140) }, Modifier.fillMaxWidth().testTag("q"), label = { Text(t("আপনার প্রশ্ন", "Your question")) }, singleLine = true, shape = Shape, keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search), keyboardActions = KeyboardActions(onSearch = { on = q }))
        Spacer(Modifier.height(12.dp)); Big(t("খুঁজুন", "Search"), bg = MaterialTheme.colorScheme.primary, fg = MaterialTheme.colorScheme.onPrimary) { on = q }
        Spacer(Modifier.height(18.dp)); val qs = s.help.map { it.q.now() }; if (on.isEmpty()) Chips(qs, emptySet()) { q = it; on = it }
        L.forEach { (h, a) -> Text(h, Modifier.padding(top = 20.dp), style = MaterialTheme.typography.headlineSmall); Text(a, Modifier.padding(top = 6.dp, bottom = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant); HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant) }
        if (on.isNotEmpty()) { Text(if (L.isEmpty()) t("এর তৈরি উত্তর নেই। সরাসরি জিজ্ঞাসা করুন, মানুষ উত্তর দেবে।", "There is no ready answer. Ask us and a person will reply.") else t("উত্তর মেলেনি? সরাসরি জিজ্ঞাসা করুন।", "Not what you needed? Ask us directly."), Modifier.padding(top = 22.dp, bottom = 12.dp)); Line(t("WhatsApp-এ পাঠান", "Send on WhatsApp")) { c.whatsapp(s.site, t("আসসালামু আলাইকুম, আমার প্রশ্ন: ", "Assalamu alaikum, my question: ") + on) } }
        Spacer(Modifier.height(40.dp))
    }
}

@Composable
private fun Visit(s: Store) { val scope = rememberCoroutineScope()
    val days = remember { val f = SimpleDateFormat("yyyy-MM-dd", Locale.US).apply { timeZone = TimeZone.getTimeZone("Asia/Dhaka") }; List(14) { f.format(Date(System.currentTimeMillis() + (it + 1) * 86400000L)) } }
    val hours = listOf("10-12" to t("১০টা থেকে ১২টা", "10 am to 12"), "12-3" to t("১২টা থেকে ৩টা", "12 to 3 pm"), "3-6" to t("৩টা থেকে ৬টা", "3 to 6 pm"), "6-8" to t("৬টা থেকে ৮টা", "6 to 8 pm")); val why = listOf(t("শেয়ার নিয়ে কথা বলতে", "To talk about a share"), t("আমার জমি দেখাতে", "To show my land"), t("অন্য কিছু", "Something else"))
    var d by rememberSaveable { mutableStateOf("") }; var h by rememberSaveable { mutableStateOf("") }; var y by rememberSaveable { mutableIntStateOf(0) }; var name by rememberSaveable { mutableStateOf(s.p.getString("name", "")!!) }; var phone by rememberSaveable { mutableStateOf(s.p.getString("phone", "")!!) }; var msg by rememberSaveable { mutableStateOf("") }; var ok by rememberSaveable { mutableStateOf(false) }; var busy by remember { mutableStateOf(false) }
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(horizontal = Side).testTag("visit")) {
        Text(t("কবে দেখা করবেন?", "When shall we meet?"), Modifier.padding(top = 4.dp), style = MaterialTheme.typography.displaySmall); Text(t("সময়টি পাঠালে আমরা কল করে নিশ্চিত করব। নিশ্চিত হওয়ার পর আসুন।", "We will call to confirm the time. Please come after that."), Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
        val T: @Composable (String) -> Unit = { Text(it, Modifier.padding(top = 24.dp, bottom = 10.dp), style = MaterialTheme.typography.titleMedium) }
        T(t("কেন দেখা করবেন", "What for")); Chips(why, setOf(why[y])) { y = why.indexOf(it) }
        T(t("কোন দিন", "Which day")); Chips(days.map { dayName(it) }, if (d.isEmpty()) emptySet() else setOf(dayName(d))) { x -> d = days.first { dayName(it) == x } }
        T(t("কোন সময়", "What time")); Chips(hours.map { it.second }, hours.filter { it.first == h }.map { it.second }.toSet()) { x -> h = hours.first { it.second == x }.first }
        OutlinedTextField(name, { name = it.take(60) }, Modifier.fillMaxWidth().padding(top = 24.dp), label = { Text(t("আপনার নাম", "Your name")) }, singleLine = true, shape = Shape); OutlinedTextField(phone, { phone = it.take(16) }, Modifier.fillMaxWidth().padding(top = 14.dp), label = { Text(t("মোবাইল নম্বর", "Mobile number")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone), shape = Shape)
        Text(msg, Modifier.padding(vertical = 12.dp), color = if (ok) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.error, style = MaterialTheme.typography.titleSmall)
        if (!ok) Big(if (busy) t("পাঠানো হচ্ছে…", "Sending…") else t("সময়টি পাঠান", "Send this time"), Modifier.testTag("sendvisit")) { val ph = phoneOk(phone)
            msg = if (d.isEmpty() || h.isEmpty()) t("কোন দিন, কোন সময় আসবেন বেছে নিন।", "Please choose a day and a time.") else if (name.isBlank()) t("আপনার নাম লিখুন।", "Please write your name.") else if (ph == null) t("মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে।", "The mobile number must have 11 digits.") else ""
            if (msg.isEmpty() && !busy) { busy = true; s.p.edit().putString("name", name.trim()).putString("phone", ph).apply(); scope.launch { ok = withContext(Dispatchers.IO) { s.send(JSONObject().put("kind", "visit").put("name", name.trim()).put("phone", ph).put("size", why[y]).put("slot", "$d $h").put("lang", if (Lang.en) "en" else "bn").put("src", "app")) }; busy = false; msg = if (ok) t("পেয়েছি। আমরা কল করে নিশ্চিত করব।", "Received. We will call to confirm.") else t("পাঠানো গেল না। ইন্টারনেট দেখে আবার চাপুন, বা কল করুন।", "Could not send. Check your connection and try again, or call us.") } } }
        Spacer(Modifier.height(40.dp))
    }
}

/* ---------- শেয়ার মালিকের পাতা ---------- */
private class Bad(val e: String, val code: Int) : Exception()
private fun api(s: Store, p: String, b: JSONObject? = null): JSONObject {
    val h = URL("$SITE/api/malik/$p").openConnection() as HttpURLConnection; h.connectTimeout = 9000; h.readTimeout = 12000; s.p.getString("owner", null)?.let { h.setRequestProperty("authorization", "Bearer $it") }
    if (b != null) { h.requestMethod = "POST"; h.doOutput = true; h.setRequestProperty("content-type", "application/json"); h.outputStream.use { it.write(b.toString().toByteArray()) } }
    val k = h.responseCode; val x = JSONObject((if (k < 400) h.inputStream else h.errorStream)?.bufferedReader()?.use { it.readText() } ?: "{}"); if (k >= 400) throw Bad(x.optString("e"), k); return x
}
private fun why(x: Throwable) = when ((x as? Bad)?.e) { "wrong" -> t("নম্বর বা পিন মিলছে না।", "The number or PIN does not match."); "phone" -> t("মোবাইল নম্বর ১১ সংখ্যার হতে হবে।", "The mobile number must have 11 digits."); "many" -> t("অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।", "Too many tries. Wait 15 minutes."); "short" -> t("নতুন পিন কমপক্ষে ৬ সংখ্যার দিন।", "Use at least 6 digits."); "closed" -> t("ভোটের সময় শেষ।", "Voting has closed."); else -> t("সংযোগে সমস্যা হলো। আবার চেষ্টা করুন।", "Connection problem. Please try again.") }
private fun JSONArray?.all(): List<JSONObject> = List(this?.length() ?: 0) { this!!.getJSONObject(it) }
private fun tk(n: Double) = t(num(n) + " টাকা", "Tk " + num(n))
@Composable
private fun Owner(s: Store) { val scope = rememberCoroutineScope(); var d by remember { mutableStateOf<JSONObject?>(null) }; var inn by remember { mutableStateOf(s.p.getString("owner", null) != null) }; var err by remember { mutableStateOf("") }
    suspend fun load() { runCatching { withContext(Dispatchers.IO) { api(s, "state") } }.onSuccess { d = it; err = "" }.onFailure { if ((it as? Bad)?.code == 401) { s.p.edit().remove("owner").apply(); inn = false } else err = why(it) } }
    LaunchedEffect(inn) { if (inn) load() }
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(horizontal = Side).testTag("owner")) {
        Text(t("শেয়ার মালিকের পাতা", "Share owner page"), Modifier.padding(top = 4.dp, bottom = 12.dp), style = MaterialTheme.typography.displaySmall)
        if (!inn) { var ph by rememberSaveable { mutableStateOf("") }; var pin by remember { mutableStateOf("") }; var busy by remember { mutableStateOf(false) }
            Text(t("শেয়ার নেওয়ার পর VPD আপনাকে একটি পিন দেয়। সেটি দিয়ে নিজের কিস্তি, প্রজেক্টের খরচ আর কাজের ছবি দেখুন।", "VPD gives you a PIN when you take a share. Use it to see your payments, project costs and photos of the work."))
            OutlinedTextField(ph, { ph = it.take(16) }, Modifier.fillMaxWidth().padding(top = 20.dp), label = { Text(t("মোবাইল নম্বর", "Mobile number")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone), shape = Shape); OutlinedTextField(pin, { pin = it.take(20) }, Modifier.fillMaxWidth().padding(top = 14.dp), label = { Text(t("পিন", "PIN")) }, singleLine = true, visualTransformation = PasswordVisualTransformation(), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword), shape = Shape)
            Text(err, Modifier.padding(vertical = 10.dp), color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.titleSmall)
            Big(t("ঢুকুন", "Sign in"), bg = MaterialTheme.colorScheme.primary, fg = MaterialTheme.colorScheme.onPrimary) { if (!busy) { busy = true; scope.launch { runCatching { withContext(Dispatchers.IO) { api(s, "login", JSONObject().put("phone", ph).put("pin", en(pin)).put("app", 1)) } }.onSuccess { s.p.edit().putString("owner", it.getString("token")).apply(); err = ""; inn = true }.onFailure { err = why(it) }; busy = false } } }
        } else if (d == null) Text(err.ifEmpty { t("আনছি…", "Loading…") }) else { val o = d!!; val me = o.getJSONObject("me"); val k = me.optDouble("share", 1.0); val today = remember { SimpleDateFormat("yyyy-MM-dd", Locale.US).apply { timeZone = TimeZone.getTimeZone("Asia/Dhaka") }.format(Date()) }
            val pay = o.optJSONArray("pay").all(); val plan = o.optJSONArray("plan").all().sortedBy { it.optString("date") }; val cost = o.optJSONArray("cost").all(); fun List<JSONObject>.sum() = sumOf { it.optDouble("amount", 0.0) }
            val H: @Composable (String) -> Unit = { Text(it, Modifier.padding(top = 34.dp, bottom = 8.dp), style = MaterialTheme.typography.headlineSmall) }
            val R: @Composable (String, String, String) -> Unit = { a, b, c -> Row(Modifier.padding(vertical = 10.dp)) { Column(Modifier.weight(1f)) { Text(a); if (c.isNotEmpty()) Text(c, color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall) }; Text(b, style = MaterialTheme.typography.titleSmall) }; HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant) }
            Text(t("আসসালামু আলাইকুম, ", "Assalamu alaikum, ") + me.optString("name")); if (err.isNotEmpty()) Text(err, color = MaterialTheme.colorScheme.error)
            H(t("আপনার হিসাব", "Your account")); R(t("দিয়েছেন", "Paid"), tk(pay.sum()), ""); R(t("আজ পর্যন্ত বাকি", "Due so far"), tk(maxOf(0.0, plan.filter { it.optString("date") <= today }.sum() * k - pay.sum())), ""); plan.firstOrNull { it.optString("date") > today }?.let { R(t("পরের কিস্তি", "Next instalment"), tk(it.optDouble("amount", 0.0) * k), dayText(it.optString("date"))) }
            o.optJSONArray("inv").all().let { l -> if (l.isNotEmpty()) { H(t("রিপোর্ট ও বিল", "Reports and bills")); Bills(l) } }
            o.optJSONArray("notice").all().let { l -> if (l.isNotEmpty()) { H(t("নোটিশ", "Notices")); l.forEach { Text(it.optString("title"), Modifier.padding(top = 8.dp), style = MaterialTheme.typography.titleMedium); Text(it.optString("text")); Text(dayText(it.optString("date")), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall) } } }
            o.optJSONArray("poll").all().forEach { p -> H(p.optString("title")); val op = p.optString("opts").split("\n").filter { it.isNotBlank() }; val my = o.optJSONArray("mine").all().firstOrNull { it.optInt("poll") == p.optInt("id") }?.optInt("opt", -1) ?: -1; val vs = o.optJSONArray("votes").all().filter { it.optInt("poll") == p.optInt("id") }
                Chips(op.mapIndexed { i, x -> x + ": " + bn(vs.firstOrNull { it.optInt("opt") == i }?.optInt("n") ?: 0) }, op.mapIndexedNotNull { i, x -> if (i == my) x + ": " + bn(vs.firstOrNull { it.optInt("opt") == i }?.optInt("n") ?: 0) else null }.toSet()) { x -> val i = op.indexOfFirst { x.startsWith("$it: ") }; scope.launch { runCatching { withContext(Dispatchers.IO) { api(s, "vote", JSONObject().put("poll", p.optInt("id")).put("opt", i)) } }.onFailure { err = why(it) }.onSuccess { load() } } } }
            H(t("আপনার জমা", "Your payments")); if (pay.isEmpty()) Text(t("এখনো কোনো জমা লেখা হয়নি।", "No payments recorded yet.")); pay.forEach { R(dayText(it.optString("date")), tk(it.optDouble("amount", 0.0)), listOf(it.optString("title"), it.optString("receipt").let { r -> if (r.isEmpty()) "" else t("রসিদ ", "Receipt ") + bn(r) }).filter { x -> x.isNotEmpty() }.joinToString(", ")) }
            if (plan.isNotEmpty()) { H(t("কিস্তির তালিকা", "Instalment plan")); plan.forEach { R(it.optString("title"), tk(it.optDouble("amount", 0.0) * k), dayText(it.optString("date"))) } }
            if (cost.isNotEmpty()) { H(t("নির্মাণের খরচ, মোট ", "Construction costs, total ") + tk(cost.sum())); cost.forEach { R(it.optString("title"), tk(it.optDouble("amount", 0.0)), dayText(it.optString("date"))) } }
            o.optJSONArray("progress").all().let { l -> if (l.isNotEmpty()) { H(t("কাজ কতদূর", "Progress")); l.forEach { val i = it.optString("img"); if (i.isNotEmpty()) NetPic(SITE + i, Modifier.fillMaxWidth().aspectRatio(4 / 3f)); Text(it.optString("title"), Modifier.padding(top = 8.dp), style = MaterialTheme.typography.titleMedium); Text(it.optString("text"), Modifier.padding(bottom = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant) } } }
            Spacer(Modifier.height(26.dp)); Line(t("বের হন", "Sign out")) { scope.launch { withContext(Dispatchers.IO) { runCatching { api(s, "logout", JSONObject()) } }; s.p.edit().remove("owner").apply(); d = null; inn = false } }
            Text(t("পিন বদলাতে ওয়েবসাইটের শেয়ার মালিকের পাতায় যান।", "To change your PIN, use the share owner page on the website."), Modifier.padding(top = 14.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        }
        Spacer(Modifier.height(48.dp))
    }
}
