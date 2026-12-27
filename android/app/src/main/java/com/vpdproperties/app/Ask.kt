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

private val SIZE = listOf("১,০০০ বর্গফুটের কম", "১,০০০ থেকে ১,৩০০", "১,৩০০ থেকে ১,৬০০", "আরও বড়")
private val KATHA = listOf("৩ কাঠার কম", "৩ থেকে ৫", "৫ থেকে ১০", "১০ কাঠার বেশি")
private val ROAD = listOf("১২ ফুটের কম", "১২ থেকে ২০ ফুট", "২০ ফুটের বেশি")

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
    val land = nav.land; val on = area.split("|").filter { it.isNotEmpty() }.toSet()
    Column(Modifier.fillMaxSize().imePadding().verticalScroll(rememberScrollState()).padding(horizontal = Side).testTag("ask")) {
        Head(if (land) "জমির কথা জানান" else "কোন এলাকায় ফ্ল্যাট চান?", "আগ্রহ জানাতে কোনো টাকা লাগে না।")
        SingleChoiceSegmentedButtonRow(Modifier.fillMaxWidth()) {
            listOf("ফ্ল্যাট চাই", "জমি আছে").forEachIndexed { i, t ->
                SegmentedButton(land == (i == 1), { nav.land = i == 1; area = ""; size = ""; err = "" }, SegmentedButtonDefaults.itemShape(i, 2, Shape), Modifier.heightIn(min = 48.dp).testTag("kind$i"),
                    colors = SegmentedButtonDefaults.colors(activeContainerColor = MaterialTheme.colorScheme.primary, activeContentColor = MaterialTheme.colorScheme.onPrimary), icon = {}) { Text(t, style = MaterialTheme.typography.titleSmall) }
            }
        }
        Part(if (land) "জমি কোথায়" else "পছন্দের এলাকা, একাধিক হতে পারে") {
            Chips(if (land) s.site.areas + "অন্য এলাকা" else s.site.areas, on) { a -> area = if (land) a else (if (a in on) on - a else on + a).joinToString("|") }
        }
        Part(if (land) "কত কাঠা" else "ফ্ল্যাটের সাইজ") { Chips(if (land) KATHA else SIZE, setOf(size)) { size = it } }
        if (land) {
            Part("সামনের রাস্তা") { Chips(ROAD, setOf(road)) { road = it } }
            OutlinedTextField(more, { more = it.take(400) }, Modifier.fillMaxWidth().padding(top = 24.dp), label = { Text("ঠিকানা বা আরও কিছু (না লিখলেও চলবে)") }, minLines = 2, shape = Shape)
        }
        OutlinedTextField(name, { name = it.take(60) }, Modifier.fillMaxWidth().padding(top = 24.dp).testTag("name"), label = { Text("আপনার নাম") }, singleLine = true, keyboardOptions = KeyboardOptions(KeyboardCapitalization.Words), shape = Shape)
        OutlinedTextField(phone, { phone = it.take(16) }, Modifier.fillMaxWidth().padding(top = 14.dp).testTag("phone"), label = { Text("মোবাইল নম্বর") }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone), shape = Shape)
        Text(err, Modifier.padding(vertical = 10.dp).semantics { liveRegion = LiveRegionMode.Polite }, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.titleSmall)
        Big("WhatsApp-এ পাঠান", Modifier.testTag("send")) {
            val ph = phoneOk(phone)
            err = if (name.isBlank()) "আপনার নাম লিখুন।" else if (ph == null) "মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে, যেমন ০১৭১২৩৪৫৬৭৮।" else ""
            if (err.isEmpty()) {
                s.p.edit().putString("name", name.trim()).putString("phone", ph).apply()
                val l = mutableListOf(if (land) "আসসালামু আলাইকুম, আমার জমি আছে। VPD-এর সঙ্গে কথা বলতে চাই।" else "আসসালামু আলাইকুম, আমি ল্যান্ড শেয়ারে ফ্ল্যাট নিতে আগ্রহী।", "নাম: " + name.trim(), "মোবাইল: $ph")
                if (on.isNotEmpty()) l += "এলাকা: " + on.joinToString(", ")
                if (size.isNotEmpty()) l += (if (land) "জমি: " else "সাইজ: ") + size
                if (land && road.isNotEmpty()) l += "সামনের রাস্তা: $road"
                if (land && more.isNotBlank()) l += "বিস্তারিত: " + more.trim()
                x.whatsapp(s.site, l.joinToString("\n") + "\n(অ্যাপ থেকে)")
            }
        }
        Text("চাপ দিলে WhatsApp খুলবে, লেখা তৈরি থাকবে। আপনি পাঠালে তবেই আমরা পাব।", Modifier.padding(top = 10.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        HorizontalDivider(Modifier.padding(top = 34.dp, bottom = 24.dp), color = MaterialTheme.colorScheme.outlineVariant)
        Text("সরাসরি কথা বলুন", color = MaterialTheme.colorScheme.onSurfaceVariant)
        Text(s.site.phoneShow, Modifier.clickable(onClickLabel = "কল করুন") { x.call(s.site) }.padding(vertical = 4.dp), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.displaySmall)
        Text(s.site.address)
        Row(Modifier.padding(top = 14.dp, bottom = 34.dp), Arrangement.spacedBy(4.dp)) {
            TextButton({ x.open(s.site.facebook) }, contentPadding = PaddingValues(0.dp, 12.dp, 16.dp, 12.dp)) { Text("ফেসবুক পেজ", style = MaterialTheme.typography.titleSmall) }
            TextButton({ x.open(s.site.site + "/privacy/") }) { Text("গোপনীয়তা নীতি", style = MaterialTheme.typography.titleSmall) }
        }
    }
}
