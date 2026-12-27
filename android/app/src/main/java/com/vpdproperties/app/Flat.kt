package com.vpdproperties.app

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.opengl.GLES20
import android.opengl.GLSurfaceView
import android.opengl.GLUtils
import androidx.compose.animation.core.*
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.nio.ByteBuffer
import java.nio.ByteOrder
import javax.microedition.khronos.egl.EGLConfig
import javax.microedition.khronos.opengles.GL10
import kotlin.math.*

/** ঘর, আর কোন দিকে কোন ঘরে যাওয়া যায়: [ঘর, দিক, ওপর-নিচ] ডিগ্রিতে; ওয়েবসাইটের public/x.js-এর সঙ্গে এক */
private class Spot(val b: String, val e: String, val pic: Int, val yaw: Float, val doors: List<Triple<Int, Float, Float>>)
private val ROOMS = listOf(
    Spot("বসার ঘর", "Living room", R.drawable.pano_living, 10f, listOf(Triple(1, -168f, -14f), Triple(3, -2f, -12f), Triple(2, -139f, -14f))),
    Spot("খাবার ঘর", "Dining", R.drawable.pano_dining, -20f, listOf(Triple(0, 11.5f, -12f), Triple(2, -52f, -14f))),
    Spot("শোবার ঘর", "Bedroom", R.drawable.pano_bed, 8f, listOf(Triple(0, -150f, -14f))),
    Spot("বারান্দা", "Balcony", R.drawable.pano_balcony, 20f, listOf(Triple(0, 182f, -14f))),
)
private const val RAD = (PI / 180).toFloat()

private class PanoView(c: Context) : GLSurfaceView(c), GLSurfaceView.Renderer {
    @Volatile var yaw = 25f; @Volatile var pitch = -4f; @Volatile var fov = 74f; @Volatile var pic = 0
    private var prog = 0; private var w = 1; private var h = 1; private var uv = 0; private var tex = 0; private var shown = 0
    private val quad = ByteBuffer.allocateDirect(24).order(ByteOrder.nativeOrder()).asFloatBuffer().apply { put(floatArrayOf(-1f, -1f, 3f, -1f, -1f, 3f)); position(0) }
    init { setEGLContextClientVersion(2); setRenderer(this); renderMode = RENDERMODE_WHEN_DIRTY }
    private fun shader(t: Int, s: String) = GLES20.glCreateShader(t).also { GLES20.glShaderSource(it, s); GLES20.glCompileShader(it) }
    override fun onSurfaceCreated(g: GL10?, x: EGLConfig?) {
        prog = GLES20.glCreateProgram()
        GLES20.glAttachShader(prog, shader(GLES20.GL_VERTEX_SHADER, "attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}"))
        GLES20.glAttachShader(prog, shader(GLES20.GL_FRAGMENT_SHADER, "precision highp float;varying vec2 q;uniform sampler2D A;uniform vec4 v;void main(){vec3 d=normalize(vec3(q.x*v.z,q.y*v.w,1.));float c=cos(v.y),n=sin(v.y);d=vec3(d.x,d.y*c+d.z*n,d.z*c-d.y*n);float a=atan(d.x,d.z)+v.x;gl_FragColor=texture2D(A,vec2(fract(a/6.2831853+.5),.5-asin(clamp(d.y,-1.,1.))/3.14159265));}"))
        GLES20.glLinkProgram(prog); uv = GLES20.glGetUniformLocation(prog, "v"); tex = 0; shown = 0
    }
    override fun onSurfaceChanged(g: GL10?, a: Int, b: Int) { w = a; h = b; GLES20.glViewport(0, 0, a, b) }
    override fun onDrawFrame(g: GL10?) {
        GLES20.glClearColor(.04f, .11f, .16f, 1f); GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT)
        val want = pic; if (want != 0 && want != shown) {
            val m = BitmapFactory.decodeResource(resources, want, BitmapFactory.Options().apply { inScaled = false }) ?: return
            if (tex == 0) { val t = IntArray(1); GLES20.glGenTextures(1, t, 0); tex = t[0] }
            GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, tex)
            for ((k, x) in listOf(GLES20.GL_TEXTURE_WRAP_S to GLES20.GL_CLAMP_TO_EDGE, GLES20.GL_TEXTURE_WRAP_T to GLES20.GL_CLAMP_TO_EDGE, GLES20.GL_TEXTURE_MIN_FILTER to GLES20.GL_LINEAR, GLES20.GL_TEXTURE_MAG_FILTER to GLES20.GL_LINEAR)) GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, k, x)
            GLUtils.texImage2D(GLES20.GL_TEXTURE_2D, 0, m, 0); m.recycle(); shown = want
        }
        if (tex == 0) return
        GLES20.glUseProgram(prog); val t = tan(fov * RAD / 2); GLES20.glUniform4f(uv, yaw * RAD, pitch * RAD, t * w / h, t)
        val p = GLES20.glGetAttribLocation(prog, "p"); GLES20.glEnableVertexAttribArray(p); GLES20.glVertexAttribPointer(p, 2, GLES20.GL_FLOAT, false, 0, quad); GLES20.glDrawArrays(GLES20.GL_TRIANGLES, 0, 3)
    }
}

/** ৩৬০ ডিগ্রিতে ঘরের ভেতর ঘোরা; নেট লাগে না */
@Composable
fun Tour() {
    val c = LocalContext.current; val scope = rememberCoroutineScope()
    val view = remember { PanoView(c).apply { pic = ROOMS[0].pic } }
    var at by remember { mutableIntStateOf(0) }; var yaw by remember { mutableFloatStateOf(ROOMS[0].yaw) }; var pitch by remember { mutableFloatStateOf(-4f) }; var fov by remember { mutableFloatStateOf(74f) }
    var size by remember { mutableStateOf(IntSize(1, 1)) }; val veil = remember { Animatable(0f) }; var busy by remember { mutableStateOf(false) }; var hint by remember { mutableStateOf(true) }
    fun show() { view.yaw = yaw; view.pitch = pitch; view.fov = fov; view.requestRender() }
    LaunchedEffect(yaw, pitch, fov) { show() }
    val life = LocalLifecycleOwner.current
    DisposableEffect(life) { val o = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) view.onResume() else if (e == Lifecycle.Event.ON_PAUSE) view.onPause() }; life.lifecycle.addObserver(o); onDispose { life.lifecycle.removeObserver(o); view.onPause() } }
    fun go(to: Int, dir: Triple<Int, Float, Float>?) { if (busy || to == at) return; busy = true; hint = false
        scope.launch {
            val f0 = fov
            if (dir != null) { val y0 = yaw; val p0 = pitch; val d = ((dir.second - yaw) % 360f + 540f) % 360f - 180f; Animatable(0f).animateTo(1f, tween(260 + abs(d).toInt() * 4)) { yaw = y0 + d * value; pitch = p0 + (-4f - p0) * value } }
            launch { veil.animateTo(1f, tween(320)) }; Animatable(0f).animateTo(1f, tween(340)) { fov = f0 * (1f - .3f * value) }
            at = to; if (dir == null) { yaw = ROOMS[to].yaw; pitch = -4f }; fov = f0; view.pic = ROOMS[to].pic; show(); kotlinx.coroutines.delay(140); veil.animateTo(0f, tween(480)); busy = false
        } }
    Box(Modifier.fillMaxSize().background(Color(0xFF0B1D28)).onSizeChanged { size = it }.testTag("tour")) {
        AndroidView({ view }, Modifier.fillMaxSize().semantics { contentDescription = t("ঘরের ৩৬০ ডিগ্রি দৃশ্য, টেনে ঘোরান", "360 degree room view, drag to look around") })
        Box(Modifier.fillMaxSize().pointerInput(Unit) { detectTransformGestures { _, pan, z, _ -> hint = false; val k = fov / size.height; yaw -= pan.x * k; pitch = (pitch + pan.y * k).coerceIn(-60f, 60f); fov = (fov / z).coerceIn(38f, 84f) } })
        val pulse by rememberInfiniteTransition(label = "p").animateFloat(.6f, 1.6f, infiniteRepeatable(tween(2200)), label = "p")
        if (!busy) ROOMS[at].doors.forEach { d ->
            val y = (d.second - yaw) * RAD; val p = d.third * RAD; val a = pitch * RAD
            val dx = cos(p) * sin(y); val dy = sin(p); val dz = cos(p) * cos(y); val y2 = dy * cos(a) - dz * sin(a); val z2 = dz * cos(a) + dy * sin(a); val tt = tan(fov * RAD / 2)
            if (z2 > .1f) { val sx = (dx / z2 / (tt * size.width / size.height) + 1) / 2 * size.width; val sy = (1 - y2 / z2 / tt) / 2 * size.height
                if (sx > -100 && sx < size.width + 100) Column(Modifier.offset { IntOffset(sx.toInt() - 70.dp.roundToPx(), sy.toInt() - 60.dp.roundToPx()) }.width(140.dp).clickable { go(d.first, d) }, horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(t(ROOMS[d.first].b, ROOMS[d.first].e), Modifier.background(Color(0xE60B1D28), Shape).padding(12.dp, 6.dp), color = Color.White, style = MaterialTheme.typography.titleSmall)
                    Box(Modifier.size(64.dp), Alignment.Center) {
                        Box(Modifier.size(50.dp).graphicsLayer { scaleY = .52f; clip = false }.background(Lamp.copy(.28f), CircleShape).border(3.dp, Lamp, CircleShape))
                        Box(Modifier.size(50.dp).graphicsLayer { scaleX = pulse; scaleY = pulse * .52f; alpha = (1.6f - pulse).coerceIn(0f, 1f) }.border(2.dp, Lamp, CircleShape))
                    }
                } }
        }
        if (veil.value > 0f) Box(Modifier.fillMaxSize().graphicsLayer { alpha = veil.value }.background(Color(0xFF0B1D28)))
        if (hint) Text(t("টেনে চারদিকে তাকান। গোল চিহ্নে চাপ দিয়ে পাশের ঘরে যান।", "Drag to look around. Tap a circle to walk to the next room."), Modifier.statusBarsPadding().padding(start = 68.dp, end = 16.dp, top = 8.dp).background(Color(0x990B1D28), Shape).padding(12.dp, 8.dp), color = Color.White, style = MaterialTheme.typography.bodyMedium)
        Column(Modifier.align(Alignment.BottomStart).fillMaxWidth().background(androidx.compose.ui.graphics.Brush.verticalGradient(listOf(Color.Transparent, Color(0xE60B1D28)))).padding(Side, 40.dp, Side, 18.dp).navigationBarsPadding()) {
            for (r in listOf(listOf(0, 1), listOf(2, 3))) Row(Modifier.padding(bottom = 8.dp), Arrangement.spacedBy(8.dp)) { r.forEach { i ->
                Box(Modifier.weight(1f).clip(Shape).background(if (i == at) Lamp else Color(0xB30B1D28)).border(1.5.dp, if (i == at) Lamp else Color(0x80FFFFFF), Shape).clickable { go(i, null) }.heightIn(min = 48.dp).semantics { selected = i == at }.testTag("room$i"), Alignment.Center) { Text(t(ROOMS[i].b, ROOMS[i].e), color = if (i == at) LampInk else Color.White, style = MaterialTheme.typography.titleSmall) }
            } }
            Text(t("কাল্পনিক নকশা", "Imaginary design"), color = Color(0xFFB9CBD1), style = MaterialTheme.typography.bodySmall)
        }
    }
}

/* ---------- রং বদল ---------- */
private val LIN = FloatArray(256) { (it / 255.0).pow(2.2).toFloat() }
private val OUT = IntArray(4097) { ((it / 4096.0).pow(1 / 2.2) * 255).roundToInt() }
private fun lin(h: Long) = floatArrayOf(LIN[(h shr 16 and 255).toInt()], LIN[(h shr 8 and 255).toInt()], LIN[(h and 255).toInt()])
private val WALL = listOf(0xE6E1D8, 0xDFE5D6, 0xA9BFA9, 0xB9CDD8, 0x5F7F8F, 0xE8C9A8, 0xCF8F73, 0xE9D9B8).map { it.toLong() }
private val WOOD = listOf(0x9A5A30, 0x5A3420, 0xCAA274, 0x3B3A3A, 0xE8E4DA, 0x5E7360).map { it.toLong() }
private val BED = listOf(0x1F6B45, 0x27445C, 0xB4552D, 0xD9A441, 0xECE7DC, 0x7A4B63).map { it.toLong() }
private class Paint3(val base: IntArray, val mask: IntArray, val w: Int, val h: Int) {
    private fun noise(x: Float, y: Float): Float { var s = 0f; for ((f, a) in listOf(1.1f to .5f, 2.7f to .3f, 6.3f to .2f)) s += a * sin(x * f * 2.1f + sin(y * f * 1.7f + f) * 2.2f) * cos(y * f * 1.3f + sin(x * f * 1.1f) * 1.8f); return s }
    private fun rnd(i: Int, j: Int): Float { val s = sin(i * 127.1 + j * 311.7) * 43758.5453; return (s - floor(s)).toFloat() }
    /** সাইটের একই নিয়ম: আলো-ছায়া ঠিক রেখে শুধু রং ও মেঝে বদলায় */
    fun run(wa: Int, fl: Int, wo: Int, be: Int): Bitmap {
        val o = base.copyOf(); val W = if (wa > 0) lin(WALL[wa]) else null; val D = if (wo > 0) lin(WOOD[wo]) else null; val B = if (be > 0) lin(BED[be]) else null
        val sz = floatArrayOf(.6f, .8f, .6f, .5f, .4f)[fl]; val c1 = lin(longArrayOf(0, 0xEFECE6, 0xA8AAA8, 0xF1EFE9, 0xB9653F)[fl]); val c2 = lin(0x26282A); val gr = lin(longArrayOf(0, 0xC9C4BA, 0x7C7E7C, 0x7C7E7C, 0xD8C3AB)[fl]); val c = FloatArray(3)
        val cx = cos(84 * RAD); val sx = sin(84 * RAD); val cz = cos(-6 * RAD); val sq = sin(-6 * RAD); val fo = 36f / 17f
        fun mix(p: Int, a: Float, r: Float, g: Float, b: Float) { val q = base[p]; fun one(s: Int, v: Float): Int { val x = q shr s and 255; return (x + (OUT[(v * 4096).toInt().coerceIn(0, 4096)] - x) * a).toInt() shl s }; o[p] = (0xFF shl 24) or one(16, r) or one(8, g) or one(0, b) }
        for (y in 0 until h) for (x in 0 until w) { val p = y * w + x; val m = mask[p]; val R = (m shr 16 and 255) / 255f; val G = (m shr 8 and 255) / 255f; val K = (m and 255) / 255f; if (R + G + K < .02f) continue
            val q = base[p]; val r = LIN[q shr 16 and 255]; val g = LIN[q shr 8 and 255]; val b = LIN[q and 255]; val l = .2126f * r + .7152f * g + .0722f * b; val ye = min(R, G)
            if (W != null && R - ye > .02f) mix(p, R - ye, r * W[0] / .66f, g * W[1] / .66f, b * W[2] / .614f)
            else if (fl > 0 && G - ye > .02f) {
                val u = ((x + .5f) / w - .5f) * fo; val v = (.5f - (y + .5f) / h) * h / w * fo - .02f * fo; val yy = v * cx + sx; val zz = v * sx - cx; if (zz > -1e-3f) continue
                val t = 1.5f / -zz; val fx = (-.55f + (u * cz - yy * sq) * t); val fy = (-4.5f + (u * sq + yy * cz) * t); val a = (t * t * fo / w / 1.5f * .8f / sz).coerceIn(.002f, .5f)
                val iu = floor(fx / sz).toInt(); val iv = floor(fy / sz).toInt(); val fu = fx / sz - iu; val fv = fy / sz - iv; val gw = (if (fl == 1) .0022f else .005f) / sz
                fun edge(e: Float) = ((gw + a - e) / (2 * a)).coerceIn(0f, 1f) * min(1f, 2 * gw / (a + gw) + .25f)
                val e = max(edge(min(fu, 1 - fu)), edge(min(fv, 1 - fv)))
                val src = if (fl == 3 && (iu + iv) and 1 != 0) c2 else c1; var s = 1 + (rnd(iu, iv) - .5f) * (if (fl == 4) .28f else .07f)
                if (fl == 1) s *= 1 - .22f * max(0f, 1 - abs(noise(fx * 1.3f + rnd(iu, iv) * 3, fy * 1.3f + rnd(iv, iu) * 3)) * 7) else if (fl == 2) s *= 1 + noise(fx * 5, fy * 5) * .05f
                for (n in 0..2) c[n] = src[n] * s * (1 - e) + gr[n] * e; val k = l / .30f * .62f; mix(p, G - ye, c[0] * k, c[1] * k, c[2] * k)
            } else if (B != null && ye > .02f) { val k = l / .075f * .62f; mix(p, ye, B[0] * k, B[1] * k, B[2] * k) }
            else if (D != null && K > .02f) { val k = l / .125f * .8f; mix(p, K, D[0] * k, D[1] * k, D[2] * k) } }
        return Bitmap.createBitmap(o, w, h, Bitmap.Config.ARGB_8888)
    }
}
@Composable
private fun Dots(title: String, all: List<Long>, on: Int, set: (Int) -> Unit) = Column(Modifier.padding(horizontal = Side).padding(top = 18.dp)) {
    Text(title, Modifier.padding(bottom = 8.dp), style = MaterialTheme.typography.titleMedium)
    @OptIn(ExperimentalLayoutApi::class) FlowRow(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) { all.forEachIndexed { i, x ->
        Box(Modifier.size(52.dp).border(3.dp, if (i == on) MaterialTheme.colorScheme.primary else Color.Transparent, CircleShape).padding(5.dp).clip(CircleShape).background(Color(0xFF000000 or x)).border(1.dp, Color(0x4010231A), CircleShape).clickable { set(i) }.semantics { contentDescription = title + " " + bn(i + 1); selected = i == on })
    } }
}
@Composable
fun PaintRoom() {
    val c = LocalContext.current; var tool by remember { mutableStateOf<Paint3?>(null) }; var pic by remember { mutableStateOf<Bitmap?>(null) }
    var wa by remember { mutableIntStateOf(0) }; var fl by remember { mutableIntStateOf(0) }; var wo by remember { mutableIntStateOf(0) }; var be by remember { mutableIntStateOf(0) }
    LaunchedEffect(Unit) { withContext(Dispatchers.Default) { fun px(id: Int) = BitmapFactory.decodeResource(c.resources, id, BitmapFactory.Options().apply { inScaled = false; inPreferredConfig = Bitmap.Config.ARGB_8888 }).let { m -> IntArray(m.width * m.height).also { m.getPixels(it, 0, m.width, 0, 0, m.width, m.height) } to (m.width to m.height) }
        val a = px(R.drawable.bed); val b = px(R.drawable.bed_mask); Paint3(a.first, b.first, a.second.first, a.second.second) }.let { tool = it } }
    LaunchedEffect(tool, wa, fl, wo, be) { tool?.let { q -> pic = withContext(Dispatchers.Default) { q.run(wa, fl, wo, be) } } }
    LazyColumn(Modifier.fillMaxSize().testTag("paint"), contentPadding = PaddingValues(bottom = 40.dp)) {
        item { Box(Modifier.padding(horizontal = Side)) { Column(Modifier.padding(top = 4.dp, bottom = 16.dp)) { Text(t("নিজের পছন্দে সাজান", "Make it yours"), style = MaterialTheme.typography.displaySmall); Text(t("রঙে চাপ দিন, ঘর সঙ্গে সঙ্গে বদলে যাবে।", "Tap a colour and the room changes at once."), Modifier.padding(top = 6.dp), color = MaterialTheme.colorScheme.onSurfaceVariant) } } }
        item { pic?.let { Image(it.asImageBitmap(), t("রং বদলানো শোবার ঘর", "Bedroom with your colours"), Modifier.fillMaxWidth().aspectRatio(1040 / 693f), contentScale = ContentScale.Crop) } ?: Image(androidx.compose.ui.res.painterResource(R.drawable.bed), null, Modifier.fillMaxWidth().aspectRatio(1040 / 693f)) }
        item { Dots(t("দেয়াল", "Walls"), WALL, wa) { wa = it } }
        item { Column(Modifier.padding(horizontal = Side).padding(top = 18.dp)) { Text(t("মেঝে", "Floor"), Modifier.padding(bottom = 8.dp), style = MaterialTheme.typography.titleMedium); val L = listOf(t("কাঠ", "Wood"), t("সাদা মার্বেল", "White marble"), t("ধূসর টাইলস", "Grey tiles"), t("সাদাকালো", "Black and white"), t("পোড়ামাটি", "Terracotta")); Chips(L, setOf(L[fl])) { fl = L.indexOf(it) } } }
        item { Dots(t("আলমারি ও খাট", "Wardrobe and bed"), WOOD, wo) { wo = it } }
        item { Dots(t("চাদর", "Bedcover"), BED, be) { be = it } }
        item { Text(t("ছবিটি কাল্পনিক নকশা। পর্দার রং আসল রঙের থেকে একটু আলাদা হতে পারে।", "Imaginary design. Colours on screen may differ slightly from real ones."), Modifier.padding(Side), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall) }
    }
}

/* ---------- চারপাশে ঘোরা ---------- */
@Composable
fun Around() {
    val c = LocalContext.current; val n = 36; val cache = remember { arrayOfNulls<Bitmap>(n) }; var at by remember { mutableFloatStateOf(17f) }; var pic by remember { mutableStateOf<Bitmap?>(null) }; var auto by remember { mutableStateOf(true) }
    suspend fun get(i: Int) = cache[i] ?: withContext(Dispatchers.IO) { runCatching { c.assets.open("o/%02d.webp".format(java.util.Locale.US, i)).use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inPreferredConfig = Bitmap.Config.RGB_565 }) } }.getOrNull() }?.also { cache[i] = it }
    val i = at.roundToInt().coerceIn(0, n - 1)
    LaunchedEffect(i) { get(i)?.let { pic = it } }
    LaunchedEffect(auto) { if (auto) { for (k in 0 until n) get(k); var d = 1; while (true) { kotlinx.coroutines.delay(75); at += d * .5f; if (at >= n - 1) d = -1; if (at <= 0) d = 1 } } }
    Column(Modifier.fillMaxSize().background(Dusk).testTag("around")) {
        Column(Modifier.padding(Side, 8.dp, Side, 22.dp)) { Text(t("চারপাশ থেকে দেখুন", "See it from every side"), color = Color.White, style = MaterialTheme.typography.displaySmall); Text(t("আঙুল দিয়ে ডানে-বাঁয়ে টানুন।", "Drag left and right."), Modifier.padding(top = 6.dp), color = Color(0xFFC6D6DA)) }
        Box(Modifier.fillMaxWidth().weight(1f).background(Color(0xFF0B1D28)).pointerInput(Unit) { detectHorizontalDragGestures({ auto = false }) { e, d -> e.consume(); at = (at - d / size.width * n * 1.2f).coerceIn(0f, n - 1f) } }) { pic?.let { Image(it.asImageBitmap(), t("সন্ধ্যায় ভবনের চারপাশ, কাল্পনিক নকশা", "Around the building at dusk, imaginary design"), Modifier.fillMaxSize(), contentScale = ContentScale.Crop) } }
        Slider(at, { auto = false; at = it }, Modifier.padding(horizontal = Side, vertical = 8.dp).semantics { contentDescription = t("ভবন ঘোরান", "Turn the building") }, valueRange = 0f..(n - 1f), colors = SliderDefaults.colors(thumbColor = Lamp, activeTrackColor = Lamp, inactiveTrackColor = Pane))
        Text(t("কাল্পনিক নকশা", "Imaginary design"), Modifier.padding(horizontal = Side).padding(bottom = 18.dp).navigationBarsPadding(), color = Color(0xFFB9CBD1), style = MaterialTheme.typography.bodySmall)
    }
}
