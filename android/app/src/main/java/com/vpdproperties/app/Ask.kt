package com.vpdproperties.app

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONObject

@Composable
private fun Part(t: String, body: @Composable () -> Unit) { Text(t, Modifier.padding(top = 26.dp, bottom = 10.dp), style = MaterialTheme.typography.titleMedium); body() }

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Ask(s: Store, nav: Nav) {
    val x = LocalContext.current
    var area by rememberSaveable { mutableStateOf("") }   // একাধিক হলে | দিয়ে
    var size by rememberSaveable { mutableStateOf("") }
    var road by rememberSaveable { mutableStateOf("") }
    var more by rememberSaveable { mutableStateOf("") }
    var name by rememberSaveable { mutableStateOf(s.p.getString("name", "")!!) }
    var phone by rememberSaveable { mutableStateOf(s.p.getString("phone", "")!!) }
    var err by rememberSaveable { mutableStateOf("") }
    LaunchedEffect(nav.area) { if (nav.area.isNotEmpty()) { area = nav.area; nav.area = "" } }
    val land = nav.land; val names = s.site.areas.map { it.now() }; val scope = rememberCoroutineScope(); val ctx = x.applicationContext
    var sent by rememberSaveable { mutableStateOf(false) }
    LaunchedEffect(Lang.en) { if (area.isNotEmpty() && area.split("|").none { it in names }) { area = ""; size = ""; road = "" } }
    val on = area.split("|").filter { it.isNotEmpty() }.toSet()
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(horizontal = Side).testTag("ask")) {
        Head(if (land) t("জমির কথা জানান", "Tell us about your land") else t("কোন এলাকায় ফ্ল্যাট চান?", "Where would you like a flat?"), t("আগ্রহ জানাতে কোনো টাকা লাগে না।", "Registering interest is free."))
        SingleChoiceSegmentedButtonRow(Modifier.fillMaxWidth()) {
            listOf(t("ফ্ল্যাট চাই", "I want a flat"), t("জমি আছে", "I have land")).forEachIndexed { i, w ->
                SegmentedButton(land == (i == 1), { nav.land = i == 1; area = ""; size = ""; err = "" }, SegmentedButtonDefaults.itemShape(i, 2, Shape), Modifier.heightIn(min = 48.dp).testTag("kind$i"),
                    colors = SegmentedButtonDefaults.colors(activeContainerColor = MaterialTheme.colorScheme.primary, activeContentColor = MaterialTheme.colorScheme.onPrimary), icon = {}) { Text(w, style = MaterialTheme.typography.titleSmall) }
            }
        }
        Part(if (land) t("জমি কোথায়", "Where is the land?") else t("পছন্দের এলাকা, একাধিক হতে পারে", "Preferred areas, choose any")) {
            Chips(if (land) names + t("অন্য এলাকা", "Another area") else names, on) { a -> area = if (land) a else (if (a in on) on - a else on + a).joinToString("|") }
        }
        Part(if (land) t("কত কাঠা", "How many katha?") else t("ফ্ল্যাটের সাইজ", "Flat size")) { Chips((if (land) s.katha else s.sizes).map { it.now() }, setOf(size)) { size = it } }
        if (land) {
            Part(t("সামনের রাস্তা", "Road in front")) { Chips(s.roads.map { it.now() }, setOf(road)) { road = it } }
            OutlinedTextField(more, { more = it.take(400) }, Modifier.fillMaxWidth().padding(top = 24.dp), label = { Text(t("ঠিকানা বা আরও কিছু (না লিখলেও চলবে)", "Address or anything else (optional)")) }, minLines = 2, shape = Shape)
        }
        OutlinedTextField(name, { name = it.take(60) }, Modifier.fillMaxWidth().padding(top = 24.dp).testTag("name"), label = { Text(t("আপনার নাম", "Your name")) }, singleLine = true, keyboardOptions = KeyboardOptions(KeyboardCapitalization.Words), shape = Shape)
        OutlinedTextField(phone, { phone = it.take(16) }, Modifier.fillMaxWidth().padding(top = 14.dp).testTag("phone"), label = { Text(t("মোবাইল নম্বর", "Mobile number")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone), shape = Shape)
        Text(err, Modifier.padding(vertical = 10.dp).semantics { liveRegion = LiveRegionMode.Polite }, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.titleSmall)
        if (sent) Text(t("আপনার তথ্য পেয়েছি। আমরা যোগাযোগ করব।", "We have your details and will contact you."), Modifier.padding(bottom = 12.dp), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.titleSmall)
        Big(t("পাঠান, WhatsApp-এ কথা বলুন", "Send and talk on WhatsApp"), Modifier.testTag("send")) {
            val ph = phoneOk(phone)
            err = if (name.isBlank()) t("আপনার নাম লিখুন।", "Please write your name.") else if (ph == null) t("মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে, যেমন ০১৭১২৩৪৫৬৭৮।", "The mobile number must have 11 digits, such as 01712345678.") else ""
            if (err.isEmpty()) {
                s.p.edit().putString("name", name.trim()).putString("phone", ph).apply()
                val l = mutableListOf(if (land) t("আসসালামু আলাইকুম, আমার জমি আছে। VPD-এর সঙ্গে কথা বলতে চাই।", "Assalamu alaikum, I have land and would like to talk to VPD.") else t("আসসালামু আলাইকুম, আমি ল্যান্ড শেয়ারে ফ্ল্যাট নিতে আগ্রহী।", "Assalamu alaikum, I am interested in a land-share flat."), t("নাম: ", "Name: ") + name.trim(), t("মোবাইল: ", "Mobile: ") + ph)
                if (on.isNotEmpty()) l += t("এলাকা: ", "Area: ") + on.joinToString(", ")
                if (size.isNotEmpty()) l += (if (land) t("জমি: ", "Land: ") else t("সাইজ: ", "Size: ")) + size
                if (land && road.isNotEmpty()) l += t("সামনের রাস্তা: ", "Road: ") + road
                if (land && more.isNotBlank()) l += t("বিস্তারিত: ", "Details: ") + more.trim()
                val o = JSONObject().put("kind", if (land) "jomi" else "flat").put("name", name.trim()).put("phone", ph).put("area", on.joinToString(", ")).put("size", size).put("road", if (land) road else "").put("more", if (land) more.trim() else "").put("lang", if (Lang.en) "en" else "bn").put("src", "app")
                scope.launch { sent = withContext(Dispatchers.IO) { s.send(o) } }
                ctx.whatsapp(s.site, l.joinToString("\n"))
            }
        }
        Text(t("পাঠালে আপনার নাম ও নম্বর আমাদের কাছে জমা হবে, যাতে আমরা যোগাযোগ করতে পারি। সঙ্গে WhatsApp খুলবে, লেখা তৈরি থাকবে।", "Sending saves your name and number with us so we can contact you, and opens WhatsApp with the message ready."), Modifier.padding(top = 10.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        HorizontalDivider(Modifier.padding(top = 34.dp, bottom = 24.dp), color = MaterialTheme.colorScheme.outlineVariant)
        Text(t("সরাসরি কথা বলুন", "Talk to us directly"), color = MaterialTheme.colorScheme.onSurfaceVariant)
        Text(s.site.phoneShow, Modifier.clickable(onClickLabel = t("কল করুন", "Call")) { x.call(s.site) }.padding(vertical = 4.dp), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.displaySmall)
        Text(s.site.address.now())
        Row(Modifier.padding(top = 14.dp, bottom = 34.dp), Arrangement.spacedBy(4.dp)) {
            TextButton({ x.open(s.site.facebook) }, contentPadding = PaddingValues(0.dp, 12.dp, 16.dp, 12.dp)) { Text(t("ফেসবুক পেজ", "Facebook page"), style = MaterialTheme.typography.titleSmall) }
            TextButton({ x.open(SITE + t("/privacy/", "/en/privacy/")) }) { Text(t("গোপনীয়তা নীতি", "Privacy policy"), style = MaterialTheme.typography.titleSmall) }
        }
    }
}
