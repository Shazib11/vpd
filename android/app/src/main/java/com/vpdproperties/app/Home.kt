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
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.launch
import kotlin.math.floor

private val PICS = listOf(R.drawable.tall1, R.drawable.tall2, R.drawable.tall3, R.drawable.tall4full)

/** ওয়েবসাইটের src/app.js-এর রাস্তার মাপই এখানে: দুই লেনে গাড়ির আলো ও ভেজা রাস্তায় তার ছায়া */
private fun DrawScope.cars(time: Float) {
    val sc = maxOf(size.width / 960f, size.height / 1600f); val ox = (size.width - 960f * sc) / 2; val oy = size.height - 1600f * sc
    fun lane(x0: Float, y0: Float, z0: Float, x1: Float, y1: Float, z1: Float, t: Float, c: Color) {
        for (k in listOf(-.008f, .008f)) {
            val q = t + k; val z = z0 * (1 - q) + z1 * q; val x = (x0 * z0 * (1 - q) + x1 * z1 * q) / z * 960f * sc + ox; val y = (y0 * z0 * (1 - q) + y1 * z1 * q) / z * 1600f * sc + oy; val u = 1600f * sc * 1.5f / z
            drawCircle(Brush.radialGradient(listOf(Color.White.copy(.9f), c.copy(.45f), c.copy(0f)), Offset(x, y), u), u, Offset(x, y), blendMode = BlendMode.Plus)
            drawRect(Brush.verticalGradient(listOf(c.copy(.3f), c.copy(0f)), y + u, y + u * 6), Offset(x - u * .2f, y + u), Size(u * .4f, u * 5), blendMode = BlendMode.Plus)
        }
    }
    val a = time * 2.2f; if (a < 1.15f) lane(-.2477f, .7541f, 47.5f, 1.1063f, .7825f, 29.7f, 1.05f - a, Color(0xFFE8432A))
    val b = time * 2.4f - 1.2f; if (b in -.1f..1.1f) lane(-.2661f, .7602f, 42.1f, 1.3788f, .7996f, 24.3f, b, Color(0xFFFFDC9A))
}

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
        // আকাশ ধীরে চলে, তার সামনে ভবন, রাস্তায় গাড়ির আলো
        val air = rememberInfiniteTransition(label = "air")
        val drift by air.animateFloat(-1f, 1f, infiniteRepeatable(tween(42000, easing = LinearEasing), RepeatMode.Reverse), label = "drift")
        val road by air.animateFloat(0f, 1f, infiniteRepeatable(tween(11000, easing = LinearEasing)), label = "road")
        Image(painterResource(R.drawable.sky), null, Modifier.fillMaxSize().graphicsLayer { scaleX = 1.28f; scaleY = 1.28f; translationX = drift * size.width * .11f; translationY = if (list.firstVisibleItemIndex == 0) list.firstVisibleItemScrollOffset * .6f else 0f }, contentScale = ContentScale.Crop)
        Image(painterResource(R.drawable.tall4off), null, move, contentScale = ContentScale.Crop, alignment = Alignment.BottomCenter)
        Image(painterResource(R.drawable.tall4), t("সন্ধ্যায় আলো জ্বলা একটি আবাসিক ভবন, কাল্পনিক নকশা", "A residential building lit up at dusk, imaginary design"), move.drawWithContent {
            val p = floor(lamp.value * 12) / 12
            clipRect(top = size.height * (1 - p)) { this@drawWithContent.drawContent() }
            if (p >= 1f) cars(road)
        }, contentScale = ContentScale.Crop, alignment = Alignment.BottomCenter)
        Box(Modifier.fillMaxSize().background(Brush.verticalGradient(0f to Color(0xF20B1D28), .14f to Color(0xE60B1D28), .36f to Color(0x990B1D28), .56f to Color.Transparent, .72f to Color.Transparent, 1f to Color(0xF00B1D28))))
        Column(Modifier.fillMaxSize().statusBarsPadding().padding(horizontal = Side, vertical = 18.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Image(painterResource(R.drawable.logo), null, Modifier.size(50.dp))
                Column(Modifier.padding(start = 12.dp).weight(1f)) { Text("VPD Properties", color = Color.White, style = MaterialTheme.typography.titleSmall); Text(t("সম্পত্তির বিশ্বস্ত ঠিকানা", "A trusted address for property"), color = Color(0xFFD5E1E5), style = MaterialTheme.typography.bodySmall) }
                TextButton({ s.lang(!Lang.en) }, Modifier.testTag("lang")) { Text(if (Lang.en) "বাংলা" else "English", color = Color.White, style = MaterialTheme.typography.titleSmall) }
            }
            Column(Modifier.padding(top = 24.dp).graphicsLayer { alpha = words.value; translationY = (1 - words.value) * 60f }) {
                if (s.site.notice.now().isNotEmpty()) Text(s.site.notice.now(), Modifier.padding(bottom = 14.dp).background(Lamp, Shape).padding(horizontal = 14.dp, vertical = 7.dp), color = LampInk, style = MaterialTheme.typography.titleSmall)
                Text(t("নিজেদের ফ্ল্যাট\nনিজেরাই বানাবো", "Our own flats,\nbuilt by ourselves"), color = Color.White, style = MaterialTheme.typography.displayMedium)
                Text(t("কয়েকজন মিলে জমি কিনি, সবাই মিলে ভবন তুলি, যার যার ফ্ল্যাট বুঝে নিই।", "We buy land together, raise the building together, and each take our own flat."), Modifier.padding(top = 12.dp), color = Color(0xFFE6EEF0))
            }
            Spacer(Modifier.weight(1f))
            Big(t("শেয়ার নিতে আগ্রহ জানান", "Register interest in a share"), Modifier.testTag("want")) { nav.ask() }
        }
    }
}

@Composable
private fun Status(s: Store) {
    val c = LocalContext.current
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { s.notify(it) }
    Column(Modifier.padding(horizontal = Side, vertical = 44.dp)) {
        if (s.site.projects.isEmpty()) {
            Text(t("প্রথম প্রজেক্টের জন্য আমরা এখন জমি খুঁজছি", "We are looking for land for our first project"), style = MaterialTheme.typography.headlineMedium)
            Text(t("VPD নতুন, এখনো কোনো ভবন শুরু হয়নি। এখন আগ্রহ জানালে জমি ঠিক হলেই আপনাকে জানাব।", "VPD is new and no building has started yet. Register now and we will tell you as soon as the land is settled."), Modifier.padding(top = 12.dp), style = MaterialTheme.typography.bodyLarge)
        } else {
            Text(t("এখন যে প্রজেক্টে শেয়ার আছে", "Projects with shares available"), style = MaterialTheme.typography.headlineMedium)
            s.site.projects.forEach { p ->
                Column(Modifier.fillMaxWidth().clickable { c.whatsapp(s.site, t("আসসালামু আলাইকুম, \"${p.name.now()}\" প্রজেক্টের শেয়ার নিয়ে জানতে চাই।", "Assalamu alaikum, I would like to know about shares in \"${p.name.now()}\".")) }.padding(vertical = 16.dp)) {
                    Text(p.name.now(), style = MaterialTheme.typography.titleLarge); Text(p.line, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
            }
        }
        Row(Modifier.fillMaxWidth().padding(top = 22.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(t("নতুন প্রজেক্ট ও প্রতিদিনের লেখা ফোনে জানান", "Notify me about projects and daily guides"), Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
            Switch(s.notify, { on -> if (on && Build.VERSION.SDK_INT >= 33) ask.launch(Manifest.permission.POST_NOTIFICATIONS) else s.notify(on) }, Modifier.semantics { contentDescription = t("নতুন প্রজেক্টের নোটিফিকেশন", "New project notifications") })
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
            Text(t("জমি থেকে নিজের ফ্ল্যাট", "From empty land to your flat"), style = MaterialTheme.typography.headlineMedium)
            Text(t("নিচের দাগটি ডানে টানুন, ভবন উঠতে দেখুন।", "Drag the slider to the right and watch the building rise."), Modifier.padding(top = 6.dp, bottom = 18.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        Box(Modifier.fillMaxWidth().aspectRatio(.86f)) {
            PICS.forEachIndexed { n, d ->
                val a = if (n == 0) 1f else ((v - n + .5f) / .5f).coerceIn(0f, 1f)
                if (a > 0f) Image(painterResource(d), null, Modifier.fillMaxSize().graphicsLayer { alpha = a }, contentScale = ContentScale.Crop, alignment = androidx.compose.ui.BiasAlignment(0f, .55f))
            }
        }
        Column(Modifier.padding(horizontal = Side)) {
            Slider(v, { v = it }, Modifier.padding(top = 10.dp).testTag("stage").semantics { contentDescription = t("কাজের ধাপ", "Stage of work"); stateDescription = s.stages[i].now.first }, valueRange = 0f..3.99f,
                colors = SliderDefaults.colors(inactiveTrackColor = MaterialTheme.colorScheme.outlineVariant))
            Crossfade(i, label = "cap", modifier = Modifier.heightIn(min = 150.dp)) { n ->
                Column {
                    Text(bn(n + 1) + ". " + s.stages[n].now.first, style = MaterialTheme.typography.headlineSmall)
                    Text(s.stages[n].now.second, Modifier.padding(top = 4.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
    }
}

/** একই ঘর সকালে ও রাতে; আঙুলে টেনে দেখা যায় */
@Composable
private fun Room() = Column(Modifier.fillMaxWidth().background(Color(0xFF0B1D28)).testTag("room")) {
    Column(Modifier.padding(horizontal = Side).padding(top = 44.dp, bottom = 22.dp)) {
        Text(t("সকালে রোদ, রাতে নিজের ঘরের আলো", "Morning sun, and your own lights at night"), color = Color.White, style = MaterialTheme.typography.headlineMedium)
        Text(t("ছবির ওপর আঙুল টানুন।", "Drag across the picture."), Modifier.padding(top = 6.dp), color = Color(0xFFC6D6DA))
    }
    var done by rememberSaveable { mutableStateOf(false) }
    val x = remember { Animatable(.5f) }; val scope = rememberCoroutineScope()
    LaunchedEffect(Unit) { if (!done) { done = true; kotlinx.coroutines.delay(500); x.animateTo(.92f, tween(1100)); x.animateTo(.1f, tween(1700)); x.animateTo(.5f, tween(900)) } }
    Box(Modifier.fillMaxWidth().aspectRatio(.95f).pointerInput(Unit) { detectHorizontalDragGestures { e, d -> e.consume(); scope.launch { x.snapTo((x.value + d / size.width).coerceIn(0f, 1f)) } } }
        .semantics { contentDescription = t("একই বসার ঘর সকালে ও রাতে, কাল্পনিক নকশা", "The same living room by day and at night, imaginary design") }) {
        Image(painterResource(R.drawable.room_day), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
        Image(painterResource(R.drawable.room_night), null, Modifier.fillMaxSize().drawWithContent {
            val p = size.width * x.value
            clipRect(left = p) { this@drawWithContent.drawContent() }
            drawRect(Lamp, Offset(p - 1.dp.toPx(), 0f), Size(2.dp.toPx(), size.height)); drawCircle(Lamp, 22.dp.toPx(), Offset(p, size.height / 2))
            for (k in listOf(-1f, 1f)) { val a = Offset(p + k * 11.dp.toPx(), size.height / 2); val w = 5.dp.toPx(); drawLine(LampInk, a, Offset(a.x - k * w, a.y - w), 2.5.dp.toPx()); drawLine(LampInk, a, Offset(a.x - k * w, a.y + w), 2.5.dp.toPx()) }
        }, contentScale = ContentScale.Crop)
        Text(t("সকাল", "Morning"), Modifier.align(Alignment.BottomStart).padding(14.dp).background(Color(0xE6FFFFFF), Shape).padding(12.dp, 6.dp), color = Color(0xFF10231A), style = MaterialTheme.typography.titleSmall)
        Text(t("রাত", "Night"), Modifier.align(Alignment.BottomEnd).padding(14.dp).background(Color(0xE60B1D28), Shape).padding(12.dp, 6.dp), color = Color.White, style = MaterialTheme.typography.titleSmall)
    }
    Text(t("ছবিটি কাল্পনিক নকশা।", "Imaginary design."), Modifier.padding(horizontal = Side, vertical = 18.dp), color = Color(0xFFB9CBD1), style = MaterialTheme.typography.bodySmall)
}

/** ঘরে ঢোকা, রং বদল, চারপাশ */
@Composable
private fun Inside(nav: Nav) = Column(Modifier.fillMaxWidth().background(Color(0xFF0B1D28))) {
    Image(painterResource(R.drawable.bed), t("শোবার ঘর, কাল্পনিক নকশা", "Bedroom, imaginary design"), Modifier.fillMaxWidth().aspectRatio(1.5f).clickable { nav.page = "tour" }, contentScale = ContentScale.Crop)
    Column(Modifier.padding(horizontal = Side, vertical = 30.dp)) {
        Text(t("ফ্ল্যাটের ভেতরে ঘুরে দেখুন", "Step inside the flat"), color = Color.White, style = MaterialTheme.typography.headlineMedium)
        Text(t("৩৬০ ডিগ্রিতে এক ঘর থেকে আরেক ঘরে যান, নিজের পছন্দে রং বদলান।", "Walk from room to room in 360 degrees and try your own colours."), Modifier.padding(top = 8.dp, bottom = 20.dp), color = Color(0xFFC6D6DA))
        Big(t("ভেতরে ঢুকুন", "Step inside"), Modifier.testTag("go-tour")) { nav.page = "tour" }; Spacer(Modifier.height(10.dp))
        Line(t("রং ও টাইলস বদলান", "Change colours and tiles"), Modifier.testTag("go-paint"), Color.White) { nav.page = "paint" }; Spacer(Modifier.height(10.dp))
        Line(t("ভবনের চারপাশ ঘুরে দেখুন", "Go around the building"), Modifier.testTag("go-around"), Color.White) { nav.page = "around" }
    }
}

@Composable
private fun Today(s: Store, nav: Nav) { val g = s.site.today ?: return
    Column(Modifier.fillMaxWidth().background(MaterialTheme.colorScheme.surfaceContainerLow).padding(horizontal = Side, vertical = 44.dp).testTag("today")) {
        Text(t("আজ যা জানা দরকার", "Worth knowing today"), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.titleMedium)
        Text(g.now.title, Modifier.padding(top = 10.dp), style = MaterialTheme.typography.headlineMedium)
        Text(g.now.about, Modifier.padding(top = 10.dp, bottom = 22.dp), style = MaterialTheme.typography.bodyLarge)
        Line(t("পুরোটা পড়ুন", "Read it all"), Modifier.testTag("readtoday")) { nav.read(g.slug) }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun Areas(s: Store, nav: Nav) = Column(Modifier.fillMaxWidth().background(Leaf).padding(horizontal = Side, vertical = 48.dp)) {
    Text(t("যেখানে বানাতে চাই", "Where we want to build"), color = Color.White, style = MaterialTheme.typography.headlineMedium)
    Text(t("পছন্দের এলাকায় চাপ দিন, আগ্রহের ফর্মে বসে যাবে।", "Tap an area to add it to the interest form."), Modifier.padding(top = 6.dp, bottom = 14.dp), color = Color(0xFFD8EADF))
    FlowRow(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
        s.site.areas.forEach { p -> val a = p.now(); Text(a, Modifier.alignByBaseline().clickable { nav.ask(a) }.padding(vertical = 5.dp), color = Color.White, style = MaterialTheme.typography.displaySmall) }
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
        item("room") { Room() }
        item("tour") { Inside(nav) }
        item("today") { Today(s, nav) }
        item("more") { Column(Modifier.padding(horizontal = Side, vertical = 36.dp)) {
            listOf(Triple("props", t("সম্পত্তি কিনুন বা ভাড়া নিন", "Buy or rent"), if (s.site.props.isEmpty()) t("ফ্ল্যাট, বাড়ি, জমি, ল্যান্ড শেয়ার", "Flats, houses, land, land shares") else t("এখন ${bn(s.site.props.count { it.status != "sold" })}টি আছে", "${s.site.props.count { it.status != "sold" }} available now")), Triple("want", t("কী খুঁজছেন জানান", "Tell us what you need"), t("মিলে গেলে আমরা কল করব", "We will call when something matches")), Triple("visit", t("দেখা করার সময় নিন", "Book a visit"), t("দিন আর সময় বেছে পাঠান", "Choose a day and time")), Triple("ask", t("প্রশ্ন করুন", "Ask a question"), t("জমি, কাগজ, খরচ নিয়ে সঙ্গে সঙ্গে উত্তর", "Quick answers on land, papers and cost")), Triple("news", t("পেজের খবর", "Updates"), t("ফেসবুক পেজের নতুন পোস্ট", "New posts from our Facebook page")), Triple("owner", t("শেয়ার মালিকের পাতা", "Share owner page"), t("নিজের কিস্তি, খরচ ও কাজের ছবি", "Your payments, costs and progress"))).forEach { (k, a, b) ->
                Column(Modifier.fillMaxWidth().clickable { nav.page = k }.padding(vertical = 16.dp).testTag("go-$k")) { Text(a, style = MaterialTheme.typography.titleLarge); Text(b, color = MaterialTheme.colorScheme.onSurfaceVariant) }
                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant) } } }
        item("areas") { Areas(s, nav) }
        item("land") {
            Column(Modifier.background(MaterialTheme.colorScheme.surfaceContainerLow)) {
                Image(painterResource(R.drawable.top1), null, Modifier.fillMaxWidth().aspectRatio(4 / 3f), contentScale = ContentScale.Crop)
                Column(Modifier.padding(horizontal = Side, vertical = 32.dp)) {
                    Text(t("আপনার জমি আছে?", "Do you have land?"), style = MaterialTheme.typography.headlineMedium)
                    Text(t("বিক্রি করতে পারেন, আবার জমি দিয়ে ফ্ল্যাটের ভাগও নিতে পারেন। কোনটি ভালো, কথা বলে ঠিক করা যাবে।", "You can sell it, or exchange it for a share of the flats. We can talk through which suits you."), Modifier.padding(top = 10.dp, bottom = 22.dp))
                    Big(t("জমির তথ্য দিন", "Tell us about your land"), Modifier.testTag("land"), MaterialTheme.colorScheme.primary, MaterialTheme.colorScheme.onPrimary) { nav.ask(land = true) }
                }
            }
        }
        item("faq") {
            Column(Modifier.padding(horizontal = Side, vertical = 44.dp)) {
                Text(t("সবাই যা জানতে চান", "Common questions"), Modifier.padding(bottom = 12.dp), style = MaterialTheme.typography.headlineMedium)
                s.faq.forEach { Fold(it.now.first, it.now.second) }
            }
        }
    }
}
