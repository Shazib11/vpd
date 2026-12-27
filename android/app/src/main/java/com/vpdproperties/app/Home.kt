package com.vpdproperties.app

import android.Manifest
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.*
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.dp
import kotlin.math.floor

private val PICS = listOf(R.drawable.tall1, R.drawable.tall2, R.drawable.tall3, R.drawable.tall4)

@Composable
private fun Hero(s: Store, nav: Nav, list: LazyListState) {
    val h = with(androidx.compose.ui.platform.LocalDensity.current) { LocalWindowInfo.current.containerSize.height.toDp() }
    // নিচতলা থেকে ছাদ পর্যন্ত এক এক তলায় আলো জ্বলে
    var seen by rememberSaveable { mutableStateOf(false) }
    val lamp = remember { Animatable(if (seen) 1f else 0f) }
    val words = remember { Animatable(if (seen) 1f else 0f) }
    LaunchedEffect(Unit) { if (!seen) { lamp.animateTo(1f, tween(2600, 500, LinearEasing)); seen = true } }
    LaunchedEffect(Unit) { words.animateTo(1f, tween(1400, 250, CubicBezierEasing(.16f, .8f, .3f, 1f))) }
    Box(Modifier.fillMaxWidth().height((h * .86f).coerceIn(430.dp, 900.dp)).clipToBounds().background(Color(0xFF1D4D66)).testTag("hero")) {
        val move = Modifier.fillMaxSize().offset(y = h * .1f).graphicsLayer {
            val y = if (list.firstVisibleItemIndex == 0) list.firstVisibleItemScrollOffset.toFloat() else 0f
            translationY = y * .35f; val z = 1.07f - .07f * words.value; scaleX = z; scaleY = z; transformOrigin = TransformOrigin(.5f, .9f)
        }
        Image(painterResource(R.drawable.tall4off), null, move, contentScale = ContentScale.Crop, alignment = Alignment.BottomCenter)
        Image(painterResource(R.drawable.tall4), "সন্ধ্যায় আলো জ্বলা একটি আবাসিক ভবন, কাল্পনিক নকশা", move.drawWithContent {
            val p = floor(lamp.value * 12) / 12
            clipRect(top = size.height * (1 - p)) { this@drawWithContent.drawContent() }
        }, contentScale = ContentScale.Crop, alignment = Alignment.BottomCenter)
        Box(Modifier.fillMaxSize().background(Brush.verticalGradient(0f to Color(0xF20B1D28), .14f to Color(0xE60B1D28), .36f to Color(0x990B1D28), .56f to Color.Transparent, .72f to Color.Transparent, 1f to Color(0xF00B1D28))))
        Column(Modifier.fillMaxSize().statusBarsPadding().padding(horizontal = Side, vertical = 18.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Image(painterResource(R.drawable.logo), null, Modifier.size(50.dp))
                Column(Modifier.padding(start = 12.dp)) { Text("VPD Properties", color = Color.White, style = MaterialTheme.typography.titleSmall); Text("সম্পত্তির বিশ্বস্ত ঠিকানা", color = Color(0xFFD5E1E5), style = MaterialTheme.typography.bodySmall) }
            }
            Column(Modifier.padding(top = 24.dp).graphicsLayer { alpha = words.value; translationY = (1 - words.value) * 60f }) {
                Text("নিজেদের ফ্ল্যাট\nনিজেরাই বানাবো", color = Color.White, style = MaterialTheme.typography.displayMedium)
                Text("কয়েকজন মিলে জমি কিনি, সবাই মিলে ভবন তুলি, যার যার ফ্ল্যাট বুঝে নিই।", Modifier.padding(top = 12.dp), color = Color(0xFFE6EEF0))
            }
            Spacer(Modifier.weight(1f))
            Big("শেয়ার নিতে আগ্রহ জানান", Modifier.testTag("want")) { nav.ask() }
        }
    }
}

@Composable
private fun Status(s: Store) {
    val c = LocalContext.current
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { s.notify(it) }
    Column(Modifier.padding(horizontal = Side, vertical = 44.dp)) {
        if (s.site.projects.isEmpty()) {
            Text("প্রথম প্রজেক্টের জন্য আমরা এখন জমি খুঁজছি", style = MaterialTheme.typography.headlineMedium)
            Text("VPD নতুন, এখনো কোনো ভবন শুরু হয়নি। এখন আগ্রহ জানালে জমি ঠিক হওয়ার পর আগে জানতে পারবেন।", Modifier.padding(top = 12.dp), style = MaterialTheme.typography.bodyLarge)
        } else {
            Text("এখন যে প্রজেক্টে শেয়ার আছে", style = MaterialTheme.typography.headlineMedium)
            s.site.projects.forEach { p ->
                Column(Modifier.fillMaxWidth().clickable { c.whatsapp(s.site, "আসসালামু আলাইকুম, \"${p.name}\" প্রজেক্টের শেয়ার নিয়ে জানতে চাই।") }.padding(vertical = 16.dp)) {
                    Text(p.name, style = MaterialTheme.typography.titleLarge); Text(p.line, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
            }
        }
        Row(Modifier.fillMaxWidth().padding(top = 22.dp), verticalAlignment = Alignment.CenterVertically) {
            Text("নতুন প্রজেক্ট এলে ফোনে জানান", Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
            Switch(s.notify, { on -> if (on && Build.VERSION.SDK_INT >= 33) ask.launch(Manifest.permission.POST_NOTIFICATIONS) else s.notify(on) }, Modifier.semantics { contentDescription = "নতুন প্রজেক্টের নোটিফিকেশন" })
        }
    }
}

/** দাগ টানলে খালি জমি থেকে ভবন ওঠে */
@Composable
private fun Stages(s: Store) {
    var v by rememberSaveable { mutableFloatStateOf(0f) }
    val i = v.toInt().coerceIn(0, 3)
    Column(Modifier.testTag("stages")) {
        Column(Modifier.padding(horizontal = Side)) {
            Text("জমি থেকে নিজের ফ্ল্যাট", style = MaterialTheme.typography.headlineMedium)
            Text("নিচের দাগটি ডানে টানুন, ভবন উঠতে দেখুন।", Modifier.padding(top = 6.dp, bottom = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        Box(Modifier.fillMaxWidth().aspectRatio(.86f)) {
            PICS.forEachIndexed { n, d ->
                val a = if (n == 0) 1f else ((v - n + .5f) / .5f).coerceIn(0f, 1f)
                if (a > 0f) Image(painterResource(d), null, Modifier.fillMaxSize().graphicsLayer { alpha = a }, contentScale = ContentScale.Crop, alignment = androidx.compose.ui.BiasAlignment(0f, .55f))
            }
        }
        Column(Modifier.padding(horizontal = Side)) {
            Slider(v, { v = it }, Modifier.padding(top = 10.dp).testTag("stage").semantics { contentDescription = "কাজের ধাপ"; stateDescription = s.stages[i].first }, valueRange = 0f..3.99f,
                colors = SliderDefaults.colors(inactiveTrackColor = MaterialTheme.colorScheme.outlineVariant))
            Crossfade(i, label = "cap", modifier = Modifier.heightIn(min = 150.dp)) { n ->
                Column {
                    Text(bn(n + 1) + ". " + s.stages[n].first, style = MaterialTheme.typography.headlineSmall)
                    Text(s.stages[n].second, Modifier.padding(top = 4.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun Areas(s: Store, nav: Nav) = Column(Modifier.fillMaxWidth().background(Leaf).padding(horizontal = Side, vertical = 48.dp)) {
    Text("যেখানে বানাতে চাই", color = Color.White, style = MaterialTheme.typography.headlineMedium)
    Text("পছন্দের এলাকায় চাপ দিন, আগ্রহের ফর্মে বসে যাবে।", Modifier.padding(top = 6.dp, bottom = 14.dp), color = Color(0xFFD8EADF))
    FlowRow(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        s.site.areas.forEach { a -> Text(a, Modifier.alignByBaseline().clickable { nav.ask(a) }.padding(vertical = 5.dp), color = Color.White, style = MaterialTheme.typography.displaySmall) }
    }
}

@Composable
fun Home(s: Store, nav: Nav) {
    val list = rememberLazyListState()
    val sky by remember { derivedStateOf { list.firstVisibleItemIndex == 0 } }
    LaunchedEffect(sky) { nav.sky = sky }
    LazyColumn(Modifier.fillMaxSize().testTag("home"), list) {
        item("hero") { Hero(s, nav, list) }
        item("status") { Status(s) }
        item("stages") { Stages(s) }
        item("areas") { Areas(s, nav) }
        item("land") {
            Column(Modifier.background(MaterialTheme.colorScheme.surfaceContainerLow)) {
                Image(painterResource(R.drawable.top1), null, Modifier.fillMaxWidth().aspectRatio(4 / 3f), contentScale = ContentScale.Crop)
                Column(Modifier.padding(horizontal = Side, vertical = 32.dp)) {
                    Text("আপনার জমি আছে?", style = MaterialTheme.typography.headlineMedium)
                    Text("বিক্রি করতে পারেন, আবার জমি দিয়ে ফ্ল্যাটের ভাগও নিতে পারেন। কোনটি ভালো, কথা বলে ঠিক করা যাবে।", Modifier.padding(top = 10.dp, bottom = 22.dp))
                    Big("জমির তথ্য দিন", Modifier.testTag("land"), MaterialTheme.colorScheme.primary, MaterialTheme.colorScheme.onPrimary) { nav.ask(land = true) }
                }
            }
        }
        item("faq") {
            Column(Modifier.padding(horizontal = Side, vertical = 44.dp)) {
                Text("সবাই যা জানতে চান", Modifier.padding(bottom = 12.dp), style = MaterialTheme.typography.headlineMedium)
                s.faq.forEach { Fold(it.first, it.second) }
            }
        }
    }
}
