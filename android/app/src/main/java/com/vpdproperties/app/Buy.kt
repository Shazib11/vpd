package com.vpdproperties.app

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

private fun state(p: Prop) = when (p.status) { "talk" -> t("কথা চলছে", "In discussion"); "booked" -> t("বুকিং হয়েছে", "Booked"); "sold" -> if (p.kind == "rent") t("ভাড়া হয়ে গেছে", "Rented") else t("বিক্রি হয়ে গেছে", "Sold"); else -> "" }

/** কেনা ও ভাড়ার তালিকা, চাপ দিলে বিস্তারিত */
@Composable
fun Props(s: Store) {
    var kind by rememberSaveable { mutableStateOf("") }; var id by rememberSaveable { mutableIntStateOf(0) }; val all = s.site.props; val one = all.firstOrNull { it.id == id }
    if (one != null) { BackHandler { id = 0 }; return One(s, one) { id = 0 } }
    val have = KIND.filter { k -> all.any { it.kind == k.key } }; val every = t("সব", "All"); val list = all.filter { kind.isEmpty() || it.kind == kind }
    LazyColumn(Modifier.fillMaxSize().testTag("props"), contentPadding = PaddingValues(Side, 0.dp, Side, 40.dp)) {
        item { Text(t("যা কেনা বা ভাড়া নেওয়া যাবে", "Buy or rent"), Modifier.padding(top = 4.dp, bottom = 16.dp), style = MaterialTheme.typography.displaySmall)
            if (have.size > 1) { Chips(listOf(every) + have.values.map { it.now() }, setOf(KIND[kind]?.now() ?: every)) { x -> kind = have.entries.firstOrNull { it.value.now() == x }?.key ?: "" }; Spacer(Modifier.height(14.dp)) }
            if (all.isEmpty()) Text(t("এখন তালিকায় কিছু নেই। কী খুঁজছেন জানিয়ে রাখুন, পেলে আমরা কল করব।", "Nothing is listed right now. Tell us what you need and we will call when we find it.")) }
        if (all.isEmpty()) item { Want(s, null, false) }
        items(list.size, { list[it].id }) { i -> val p = list[i]
            Column(Modifier.fillMaxWidth().clickable { id = p.id }.padding(vertical = 14.dp).testTag("prop${p.id}")) {
                Box(Modifier.fillMaxWidth().aspectRatio(4 / 3f).background(Dusk), Alignment.Center) { if (p.imgs.isEmpty()) Text(t("ছবি শিগগিরই আসছে", "Photos coming soon"), color = Color(0xFFC6D6DA)) else NetPic(p.imgs[0], Modifier.fillMaxSize())
                    if (state(p).isNotEmpty()) Text(state(p), Modifier.align(Alignment.BottomStart).background(Lamp).padding(14.dp, 5.dp), color = LampInk, style = MaterialTheme.typography.titleSmall) }
                Text(KIND[p.kind]!!.now() + ", " + p.area.now(), Modifier.padding(top = 12.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
                Text(p.title.now(), style = MaterialTheme.typography.headlineSmall); if (p.line.isNotEmpty()) Text(p.line); Text(p.cost, color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.headlineSmall)
            } }
    }
}

@Composable
private fun One(s: Store, p: Prop, back: () -> Unit) { val c = LocalContext.current
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).testTag("one")) {
        TextButton(back, Modifier.padding(start = 10.dp).testTag("tolist")) { Text(t("তালিকায় ফিরুন", "Back to the list"), style = MaterialTheme.typography.titleSmall) }
        if (p.imgs.isNotEmpty()) { val pg = rememberPagerState { p.imgs.size }; Box { HorizontalPager(pg) { i -> Box(Modifier.fillMaxWidth().aspectRatio(4 / 3f).background(Dusk)) { NetPic(p.imgs[i], Modifier.fillMaxSize()) } }; if (p.imgs.size > 1) Text(bn(pg.currentPage + 1) + " / " + bn(p.imgs.size), Modifier.align(Alignment.BottomEnd).padding(12.dp).background(Color(0xB30B1D28), Shape).padding(12.dp, 5.dp), color = Color.White) } }
        Column(Modifier.padding(horizontal = Side)) {
            Text(p.title.now(), Modifier.padding(top = 20.dp), style = MaterialTheme.typography.headlineMedium); Text(p.cost, color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.displaySmall)
            Text(listOf(state(p), KIND[p.kind]!!.now(), p.area.now(), p.line, if (p.nego && p.price > 0) t("দাম নিয়ে আলাপ করা যাবে", "Price negotiable") else "").filter { it.isNotEmpty() }.joinToString(", "), Modifier.padding(top = 6.dp, bottom = 14.dp))
            p.facts.forEach { (a, b) -> Row(Modifier.padding(vertical = 10.dp)) { Text(a.now(), Modifier.weight(1f), color = MaterialTheme.colorScheme.onSurfaceVariant); Text(bn(b), style = MaterialTheme.typography.titleSmall) }; HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant) }
            if (p.feats.isNotEmpty()) { Text(t("যা যা আছে", "What it has"), Modifier.padding(top = 24.dp, bottom = 6.dp), style = MaterialTheme.typography.titleLarge); Text(p.feats.joinToString(", ")) }
            if (p.text.now().isNotEmpty()) Text(p.text.now(), Modifier.padding(top = 18.dp))
            if (p.partner) Text(t("এই সম্পত্তির মালিক অন্য কেউ। VPD মালিকের সঙ্গে কথা বলে বিক্রিতে সাহায্য করছে।", "This property belongs to someone else. VPD is helping sell it by arrangement with the owner."), Modifier.padding(top = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
            Spacer(Modifier.height(24.dp)); if (p.status != "sold") { Big(t("WhatsApp-এ কথা বলুন", "Talk on WhatsApp")) { c.whatsapp(s.site, t("আসসালামু আলাইকুম, এই সম্পত্তিটি নিয়ে জানতে চাই: ", "Assalamu alaikum, I would like to know about: ") + p.title.now() + " " + p.link) }; Spacer(Modifier.height(10.dp)) }
            Line(t("অন্য কাউকে পাঠান", "Share")) { c.share(p.title.now() + "\n" + p.cost + "\n" + p.link) }
        }
        if (p.status != "sold") Column(Modifier.padding(horizontal = Side, vertical = 30.dp)) { Want(s, p, false) }
        Spacer(Modifier.height(30.dp))
    }
}

/** কী লাগবে তা জানানোর ফর্ম; p থাকলে শুধু সেটি দেখতে চাওয়ার ফর্ম */
@Composable
fun Want(s: Store, p: Prop?, page: Boolean = true) { val scope = rememberCoroutineScope()
    val money = listOf("0-50" to ("৫০ লাখের কম" to "Below 50 lakh"), "50-80" to ("৫০ থেকে ৮০ লাখ" to "50 to 80 lakh"), "80-120" to ("৮০ লাখ থেকে ১ কোটি ২০ লাখ" to "80 lakh to 1.2 crore"), "120-200" to ("১ কোটি ২০ লাখ থেকে ২ কোটি" to "1.2 to 2 crore"), "200-0" to ("২ কোটির বেশি" to "Above 2 crore"))
    val time = listOf("now" to ("এখনই" to "Now"), "3m" to ("৩ মাসের মধ্যে" to "Within 3 months"), "1y" to ("১ বছরের মধ্যে" to "Within a year"), "see" to ("শুধু খোঁজ নিচ্ছি" to "Just looking"))
    var want by remember { mutableStateOf(setOf<String>()) }; var area by remember { mutableStateOf(setOf<String>()) }; var budget by rememberSaveable { mutableStateOf("") }; var wh by rememberSaveable { mutableStateOf("") }
    var name by rememberSaveable { mutableStateOf(s.p.getString("name", "")!!) }; var phone by rememberSaveable { mutableStateOf(s.p.getString("phone", "")!!) }; var more by rememberSaveable { mutableStateOf("") }; var msg by rememberSaveable { mutableStateOf("") }; var ok by rememberSaveable { mutableStateOf(false) }; var busy by remember { mutableStateOf(false) }
    val H: @Composable (String) -> Unit = { Text(it, Modifier.padding(top = 24.dp, bottom = 10.dp), style = MaterialTheme.typography.titleMedium) }
    Column((if (page) Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(horizontal = Side) else Modifier).testTag("want")) {
        if (page) { Text(t("কী খুঁজছেন?", "What are you looking for?"), Modifier.padding(top = 4.dp), style = MaterialTheme.typography.displaySmall); Text(t("এলাকা আর বাজেট জানিয়ে রাখুন। মিলে যায় এমন কিছু পেলে আমরা কল করব।", "Leave your area and budget. When something matches, we will call you."), Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.onSurfaceVariant) }
        if (p != null) Text(t("দেখতে চান?", "Want to see it?"), style = MaterialTheme.typography.headlineSmall)
        if (p == null) {
            H(t("কী লাগবে", "Type")); Chips(KIND.values.map { it.now() }, want.mapNotNull { KIND[it]?.now() }.toSet()) { x -> val k = KIND.entries.first { it.value.now() == x }.key; want = if (k in want) want - k else want + k }
            H(t("কোন এলাকায়", "Which area?")); Chips(s.site.areas.map { it.now() }, area) { area = if (it in area) area - it else area + it }
            H(t("বাজেট", "Budget")); Chips(money.map { it.second.now() }, money.filter { it.first == budget }.map { it.second.now() }.toSet()) { x -> budget = money.first { it.second.now() == x }.first }
        }
        H(t("কবে নিতে চান", "When do you want it?")); Chips(time.map { it.second.now() }, time.filter { it.first == wh }.map { it.second.now() }.toSet()) { x -> wh = time.first { it.second.now() == x }.first }
        OutlinedTextField(more, { more = it.take(400) }, Modifier.fillMaxWidth().padding(top = 24.dp), label = { Text(t("আর কিছু জানাতে চাইলে", "Anything else")) }, shape = Shape, minLines = 2)
        OutlinedTextField(name, { name = it.take(60) }, Modifier.fillMaxWidth().padding(top = 14.dp), label = { Text(t("আপনার নাম", "Your name")) }, singleLine = true, shape = Shape); OutlinedTextField(phone, { phone = it.take(16) }, Modifier.fillMaxWidth().padding(top = 14.dp), label = { Text(t("মোবাইল নম্বর", "Mobile number")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone), shape = Shape)
        Text(msg, Modifier.padding(vertical = 12.dp), color = if (ok) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.error, style = MaterialTheme.typography.titleSmall)
        if (!ok) Big(if (busy) t("পাঠানো হচ্ছে…", "Sending…") else t("পাঠান", "Send"), Modifier.testTag("sendwant"), MaterialTheme.colorScheme.primary, MaterialTheme.colorScheme.onPrimary) { val ph = phoneOk(phone)
            msg = if (name.isBlank()) t("আপনার নাম লিখুন।", "Please write your name.") else if (ph == null) t("মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে।", "The mobile number must have 11 digits.") else if (p == null && want.isEmpty()) t("কী লাগবে অন্তত একটি বেছে নিন।", "Choose at least one type.") else ""
            if (msg.isEmpty() && !busy) { busy = true; s.p.edit().putString("name", name.trim()).putString("phone", ph).apply(); scope.launch { val o = JSONObject().put("kind", "want").put("name", name.trim()).put("phone", ph).put("want", JSONArray((if (p != null) listOf(p.kind) else want.toList()))).put("area", JSONArray(if (p != null) listOf(p.area.first) else area.toList())).put("budget", budget).put("when", wh).put("more", more).put("lang", if (Lang.en) "en" else "bn").put("src", "app"); if (p != null) o.put("prop", p.id); ok = withContext(Dispatchers.IO) { s.send(o) }; busy = false; msg = if (ok) t("পেয়েছি। আমরা কল করব।", "Received. We will call you.") else t("পাঠানো গেল না। ইন্টারনেট দেখে আবার চাপুন, বা কল করুন।", "Could not send. Check your connection and try again, or call us.") } } }
        Spacer(Modifier.height(40.dp))
    }
}
