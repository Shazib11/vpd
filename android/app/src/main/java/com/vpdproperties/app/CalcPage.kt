package com.vpdproperties.app

import androidx.compose.animation.animateColorAsState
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
    Column(Modifier.fillMaxWidth().clip(Shape).background(Dusk).padding(20.dp, 20.dp, 20.dp, 0.dp).testTag("building")) {
        Text("মোট ${bn(c.n)}টি ফ্ল্যাট, ${bn(c.n)}টি শেয়ার। আপনারটি ${bn(pick / c.u + 2)} তলায়।", color = Color(0xFFD5E1E5), style = MaterialTheme.typography.bodyMedium)
        Spacer(Modifier.height(14.dp))
        for (f in c.f - 1 downTo 0) Row(Modifier.fillMaxWidth().padding(bottom = 5.dp), Arrangement.spacedBy(5.dp)) {
            for (u in 0 until c.u) {
                val i = f * c.u + u; val on = i == pick && up >= f
                val col by animateColorAsState(if (on) Lamp else if (up == f) Color(0xFF6B8590) else Pane, tween(350), label = "pane")
                Box(Modifier.weight(1f).height(if (c.f > 9) 26.dp else 32.dp).background(col).clickable { set(i) }.semantics { contentDescription = "${bn(f + 2)} তলা, ফ্ল্যাট ${bn(u + 1)}"; selected = i == pick })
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
    val p = pick.coerceAtMost(c.n - 1)
    LazyColumn(Modifier.fillMaxSize().imePadding().testTag("calc"), contentPadding = PaddingValues(Side, 0.dp, Side, 40.dp)) {
        item { Head("আপনার শেয়ারে কত পড়বে?", "শুরুর সংখ্যাগুলো উদাহরণ। দাগ টেনে আপনার জানা দর বসান।") }
        item { Building(c, p) { pick = it } }
        item {
            Column(Modifier.padding(top = 22.dp).semantics(true) { liveRegion = LiveRegionMode.Polite }) {
                Text("একটি শেয়ার, অর্থাৎ একটি ফ্ল্যাট", color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text(taka(c.share) + " টাকা", Modifier.testTag("total"), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.displayMedium)
            }
        }
        item {
            Range("জমির পরিমাণ", num(c.k.toDouble(), 1) + " কাঠা", c.k, 2f..20f, .5f) { c = c.copy(k = it) }
            Range("প্রতি কাঠার দাম", num(c.l.toDouble()) + " লাখ", c.l, 10f..200f, 1f) { c = c.copy(l = it) }
            Range("ফ্ল্যাটের তলা (নিচতলা বাদে)", bn(c.f) + " তলা", c.f.toFloat(), 3f..14f, 1f) { c = c.copy(f = it.toInt()) }
            Range("প্রতি তলায় ফ্ল্যাট", bn(c.u) + "টি", c.u.toFloat(), 1f..4f, 1f) { c = c.copy(u = it.toInt()) }
            Range("ফ্ল্যাটের সাইজ", num(c.s.toDouble()) + " বর্গফুট", c.s.toFloat(), 700f..2400f, 50f) { c = c.copy(s = it.toInt()) }
            Range("নির্মাণ খরচ, প্রতি বর্গফুট", num(c.r.toDouble()) + " টাকা", c.r.toFloat(), 1800f..5000f, 50f) { c = c.copy(r = it.toInt()) }
        }
        item {
            Column(Modifier.padding(top = 20.dp)) {
                Row2("জমির অংশ", taka(c.land / c.n)); Row2("নির্মাণের অংশ", taka(c.build / c.n)); Row2("প্রতি বর্গফুটে পড়ে", num(c.sft) + " টাকা")
                OutlinedTextField(market, { market = it.take(7) }, Modifier.fillMaxWidth().padding(top = 18.dp), label = { Text("ওই এলাকায় তৈরি ফ্ল্যাটের দর, প্রতি বর্গফুট") }, singleLine = true, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number), shape = Shape)
                en(market).toDoubleOrNull()?.takeIf { it > 500 }?.let { m ->
                    val d = less(c.sft, m)
                    Text(if (d > 0) "বাজারদরের চেয়ে ${bn(d)}% কম" else if (d < 0) "বাজারদরের চেয়ে ${bn(-d)}% বেশি" else "বাজারদরের সমান", Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.titleMedium)
                }
                Text("হিসাবে নিচতলাসহ সব তলার নির্মাণ ধরা আছে। রেজিস্ট্রি, নকশা অনুমোদন, লিফট ও ইউটিলিটি সংযোগের খরচ ধরা নেই। কত তলা করা যাবে তা রাজউকের অনুমোদনের ওপর নির্ভর করে।", Modifier.padding(vertical = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
                Big("হিসাবটি রেখে দিন", Modifier.testTag("save"), MaterialTheme.colorScheme.primary, MaterialTheme.colorScheme.onPrimary) { if (c !in s.saved) s.saved((listOf(c) + s.saved).take(20)) }
                Spacer(Modifier.height(10.dp))
                Line("কাউকে পাঠান") { x.share("ল্যান্ড শেয়ারের হিসাব (আনুমানিক)\n${c.text()}\nএকটি শেয়ার: ${taka(c.share)} টাকা\nপ্রতি বর্গফুট: ${num(c.sft)} টাকা\n${s.site.site}/#hisab") }
            }
        }
        if (s.saved.isNotEmpty()) item { Text("রেখে দেওয়া হিসাব", Modifier.padding(top = 38.dp, bottom = 6.dp), style = MaterialTheme.typography.headlineSmall) }
        items(s.saved.size) { i ->
            val o = s.saved[i]
            Row(Modifier.fillMaxWidth().clickable(onClickLabel = "হিসাবটি খুলুন") { c = o }.padding(vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) { Text(taka(o.share) + " টাকা", style = MaterialTheme.typography.titleLarge); Text(o.text(), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall) }
                IconButton({ s.saved(s.saved - o) }) { Icon(Icons.Outlined.DeleteOutline, "হিসাবটি মুছুন") }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
        }
    }
}
