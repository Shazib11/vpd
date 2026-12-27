package com.vpdproperties.app

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.DeleteOutline
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import org.json.JSONObject
import kotlin.math.roundToInt

@Composable
private fun Range(label: String, show: String, v: Float, r: ClosedFloatingPointRange<Float>, step: Float, set: (Float) -> Unit) = Column(Modifier.padding(top = 14.dp)) {
    Row { Text(label, Modifier.weight(1f)); Text(show, style = MaterialTheme.typography.titleMedium) }
    Slider(v, { set((it / step).roundToInt() * step) }, Modifier.semantics { contentDescription = label; stateDescription = show }, valueRange = r, colors = SliderDefaults.colors(inactiveTrackColor = MaterialTheme.colorScheme.outlineVariant))
}

@Composable
private fun Building(c: Calc, pick: Int, set: (Int) -> Unit) {
    var up by rememberSaveable { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { while (up < 16) { delay(70); up++ } }
    Column(Modifier.fillMaxWidth().clip(Shape).background(Dusk).animateContentSize(spring(.78f, 300f)).padding(20.dp, 20.dp, 20.dp, 0.dp).testTag("building")) {
        Text(t("মোট ${bn(c.n)}টি ফ্ল্যাট, ${bn(c.n)}টি শেয়ার। আপনারটি ${bn(pick / c.u + 2)} তলায়।", "${c.n} flats, ${c.n} shares. Yours is on floor ${pick / c.u + 2}."), color = Color(0xFFD5E1E5), style = MaterialTheme.typography.bodyMedium)
        Spacer(Modifier.height(14.dp))
        for (f in c.f - 1 downTo 0) Row(Modifier.fillMaxWidth().padding(bottom = 5.dp), Arrangement.spacedBy(5.dp)) {
            for (u in 0 until c.u) {
                val i = f * c.u + u; val on = i == pick && up >= f
                val col by animateColorAsState(if (on) Lamp else if (up == f) Color(0xFF6B8590) else Pane, tween(350), label = "pane")
                Box(Modifier.weight(1f).height(if (c.f > 9) 26.dp else 32.dp).background(col).clickable { set(i) }.semantics { contentDescription = t("${bn(f + 2)} তলা, ফ্ল্যাট ${bn(u + 1)}", "Floor ${f + 2}, flat ${u + 1}"); selected = i == pick })
            }
        }
        Box(Modifier.fillMaxWidth().height(3.dp).background(Color(0xFF3D5C68))); Spacer(Modifier.height(22.dp))
    }
}

@Composable
private fun Row2(a: String, b: String) { Row(Modifier.padding(vertical = 9.dp)) { Text(a, Modifier.weight(1f)); Text(b, style = MaterialTheme.typography.titleSmall) }; HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant) }

@Composable
fun CalcPage(s: Store) {
    val x = LocalContext.current
    var c by rememberSaveable(stateSaver = Saver<Calc, String>({ it.json().toString() }, { Calc.of(JSONObject(it)) })) { mutableStateOf(Calc()) }
    var pick by rememberSaveable { mutableIntStateOf(4) }
    var market by rememberSaveable { mutableStateOf("") }
    var down by rememberSaveable { mutableIntStateOf(30) }; var months by rememberSaveable { mutableIntStateOf(30) }; var loan by rememberSaveable { mutableFloatStateOf(30f) }; var rate by rememberSaveable { mutableFloatStateOf(12f) }; var years by rememberSaveable { mutableIntStateOf(10) }
    val p = pick.coerceAtMost(c.n - 1)
    LazyColumn(Modifier.fillMaxSize().imePadding().testTag("calc"), contentPadding = PaddingValues(Side, 0.dp, Side, 40.dp)) {
        item { Head(t("আপনার শেয়ারে কত পড়বে?", "What would your share cost?"), t("শুরুর সংখ্যাগুলো উদাহরণ। দাগ টেনে আপনার জানা দর বসান।", "The starting numbers are examples. Drag the sliders to the prices you know.")) }
        item { Building(c, p) { pick = it } }
        item {
            Column(Modifier.padding(top = 22.dp).semantics(true) { liveRegion = LiveRegionMode.Polite }) {
                val roll by animateFloatAsState(c.share.toFloat(), tween(420), label = "roll")
                Text(t("একটি শেয়ার, অর্থাৎ একটি ফ্ল্যাট", "One share, which is one flat"), color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text(money(roll.toDouble()), Modifier.testTag("total"), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.displayMedium)
            }
        }
        item {
            Range(t("জমির পরিমাণ", "Land"), num(c.k.toDouble(), 1) + t(" কাঠা", " katha"), c.k, 2f..20f, .5f) { c = c.copy(k = it) }
            Range(t("প্রতি কাঠার দাম", "Price per katha"), num(c.l.toDouble()) + t(" লাখ", " lakh"), c.l, 10f..200f, 1f) { c = c.copy(l = it) }
            Range(t("ফ্ল্যাটের তলা (নিচতলা বাদে)", "Floors of flats (above ground)"), bn(c.f) + t(" তলা", ""), c.f.toFloat(), 3f..14f, 1f) { c = c.copy(f = it.toInt()) }
            Range(t("প্রতি তলায় ফ্ল্যাট", "Flats per floor"), bn(c.u) + t("টি", ""), c.u.toFloat(), 1f..4f, 1f) { c = c.copy(u = it.toInt()) }
            Range(t("ফ্ল্যাটের সাইজ", "Flat size"), num(c.s.toDouble()) + t(" বর্গফুট", " sq ft"), c.s.toFloat(), 700f..2400f, 50f) { c = c.copy(s = it.toInt()) }
            Range(t("নির্মাণ খরচ, প্রতি বর্গফুট", "Construction, per sq ft"), t(num(c.r.toDouble()) + " টাকা", "Tk " + num(c.r.toDouble())), c.r.toFloat(), 1800f..5000f, 50f) { c = c.copy(r = it.toInt()) }
        }
        item {
            Column(Modifier.padding(top = 20.dp)) {
                Row2(t("জমির অংশ", "Land part"), taka(c.land / c.n)); Row2(t("নির্মাণের অংশ", "Construction part"), taka(c.build / c.n)); Row2(t("প্রতি বর্গফুটে পড়ে", "Per square foot"), t(num(c.sft) + " টাকা", "Tk " + num(c.sft)))
                OutlinedTextField(market, { market = it.take(7) }, Modifier.fillMaxWidth().padding(top = 18.dp), label = { Text(t("ওই এলাকায় তৈরি ফ্ল্যাটের দর, প্রতি বর্গফুট", "Price of ready flats there, per sq ft")) }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), shape = Shape)
                en(market).toDoubleOrNull()?.takeIf { it > 500 }?.let { m ->
                    val d = less(c.sft, m)
                    Text(if (d > 0) t("বাজারদরের চেয়ে ${bn(d)}% কম", "$d% below the market price") else if (d < 0) t("বাজারদরের চেয়ে ${bn(-d)}% বেশি", "${-d}% above the market price") else t("বাজারদরের সমান", "Same as the market price"), Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.titleMedium)
                }
                Text(t("হিসাবে নিচতলাসহ সব তলার নির্মাণ ধরা আছে। রেজিস্ট্রি, নকশা অনুমোদন, লিফট ও ইউটিলিটি সংযোগের খরচ ধরা নেই। কত তলা করা যাবে তা রাজউকের অনুমোদনের ওপর নির্ভর করে।", "This counts construction of every floor including the ground floor. Registration, design approval, lift and utility connections are not included. The number of floors depends on RAJUK approval."), Modifier.padding(vertical = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
                Big(t("হিসাবটি রেখে দিন", "Save this calculation"), Modifier.testTag("save"), MaterialTheme.colorScheme.primary, MaterialTheme.colorScheme.onPrimary) { if (c !in s.saved) s.saved((listOf(c) + s.saved).take(20)) }
                Spacer(Modifier.height(10.dp))
                Line(t("কাউকে পাঠান", "Share")) { x.share(t("ল্যান্ড শেয়ারের হিসাব (আনুমানিক)", "Land-share estimate") + "\n${c.text()}\n" + t("একটি শেয়ার: ", "One share: ") + money(c.share) + "\n$SITE" + t("/#hisab", "/en/#hisab")) }
            }
        }
        item { Column(Modifier.padding(top = 40.dp).testTag("kisti")) {
            fun k(n: Double) = t(num(n) + " টাকা", "Tk " + num(n))
            val first = c.share * down / 100; val e = emi(loan * 1e5, rate.toDouble(), years)
            Text(t("মাসে কত করে দিতে হবে?", "How much each month?"), style = MaterialTheme.typography.headlineSmall)
            Range(t("শুরুতে দেবেন", "Paid at the start"), bn(down) + "%", down.toFloat(), 5f..80f, 1f) { down = it.toInt() }; Range(t("বাকিটা কত মাসে", "Months for the rest"), bn(months) + t(" মাস", " months"), months.toFloat(), 6f..60f, 1f) { months = it.toInt() }
            Row2(t("শুরুতে", "At the start"), k(first)); Row2(t("প্রতি মাসে", "Each month"), k((c.share - first) / months))
            Spacer(Modifier.height(18.dp)); Line(t("হিসাবটি PDF করে পাঠান", "Share as PDF"), Modifier.testTag("pdf")) { x.pdf(s.site, c, down, months) }
            Text(t("ব্যাংকঋণ নিলে", "With a bank loan"), Modifier.padding(top = 38.dp), style = MaterialTheme.typography.headlineSmall)
            Range(t("ঋণের পরিমাণ", "Loan amount"), num(loan.toDouble()) + t(" লাখ", " lakh"), loan, 5f..200f, 1f) { loan = it }; Range(t("বছরে সুদ", "Yearly interest"), num(rate.toDouble(), 2) + "%", rate, 5f..20f, .25f) { rate = it }; Range(t("কত বছরে শোধ", "Years to repay"), bn(years) + t(" বছর", " years"), years.toFloat(), 1f..25f, 1f) { years = it.toInt() }
            Row2(t("মাসিক কিস্তি", "Monthly payment"), k(e)); Row2(t("মোট সুদ", "Total interest"), k(e * years * 12 - loan * 1e5))
            Text(t("সুদের হার উদাহরণ, আপনার ব্যাংকের হার বসান। প্রসেসিং ফি ও বিমা ধরা নেই।", "The rate is an example. Enter your bank’s rate. Fees and insurance are not included."), Modifier.padding(top = 10.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        } }
        if (s.saved.isNotEmpty()) item { Text(t("রেখে দেওয়া হিসাব", "Saved calculations"), Modifier.padding(top = 38.dp, bottom = 6.dp), style = MaterialTheme.typography.headlineSmall) }
        items(s.saved.size) { i ->
            val o = s.saved[i]
            Row(Modifier.fillMaxWidth().clickable(onClickLabel = t("হিসাবটি খুলুন", "Open")) { c = o }.padding(vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) { Text(money(o.share), style = MaterialTheme.typography.titleLarge); Text(o.text(), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall) }
                IconButton({ s.saved(s.saved - o) }) { Icon(Icons.Outlined.DeleteOutline, t("হিসাবটি মুছুন", "Delete")) }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
        }
    }
}
