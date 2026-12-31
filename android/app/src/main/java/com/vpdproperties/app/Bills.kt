package com.vpdproperties.app

import android.content.Context
import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.graphics.pdf.PdfDocument
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import androidx.core.content.FileProvider
import androidx.core.content.res.ResourcesCompat
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

private fun JSONArray?.arrays(): List<JSONArray> = List(this?.length() ?: 0) { this!!.optJSONArray(it) ?: JSONArray() }
private fun JSONArray?.texts(): List<String> = List(this?.length() ?: 0) { this!!.optString(it) }

/** VPD-র পাঠানো রিপোর্ট ও বিল। লেখা সাজানো আসে, অ্যাপ শুধু দেখায় ও PDF বানায় */
@Composable
fun Bills(l: List<JSONObject>) { val c = LocalContext.current; var on by remember { mutableIntStateOf(-1) }
    val soft = MaterialTheme.colorScheme.onSurfaceVariant
    l.forEachIndexed { i, x -> val d = remember(x) { runCatching { JSONObject(x.optString("doc")) }.getOrNull() }
        Row(Modifier.fillMaxWidth().clickable { on = if (on == i) -1 else i }.heightIn(min = 56.dp).padding(vertical = 10.dp).testTag("bill$i"), verticalAlignment = Alignment.CenterVertically) { Column(Modifier.weight(1f)) { Text(x.optString("title"), style = MaterialTheme.typography.titleMedium); Text(dayText(x.optString("date")), color = soft, style = MaterialTheme.typography.bodySmall) }; Text(if (on == i) t("বন্ধ করুন", "Close") else t("দেখুন", "Open"), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.titleSmall) }
        if (on == i && d != null) Column(Modifier.fillMaxWidth().padding(bottom = 14.dp)) {
            val cols = d.optJSONArray("cols").texts()
            d.optJSONArray("rows").arrays().forEach { r -> val (a, b) = r.optString(0).split("\n").let { it[0] to it.getOrElse(1) { "" } }
                Column(Modifier.padding(vertical = 8.dp)) { Text(a); if (b.isNotEmpty()) Text(b, color = soft, style = MaterialTheme.typography.bodySmall); for (k in 1 until r.length()) Row(Modifier.fillMaxWidth()) { Text(cols.getOrElse(k) { "" }, Modifier.weight(1f), color = soft, style = MaterialTheme.typography.bodySmall); Text(r.optString(k), style = MaterialTheme.typography.titleSmall) } }; HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant) }
            Spacer(Modifier.height(10.dp))
            d.optJSONArray("sum").arrays().forEach { r -> if (r.optInt(2) == 1) Row(Modifier.fillMaxWidth().padding(vertical = 8.dp).background(MaterialTheme.colorScheme.primary).padding(14.dp), verticalAlignment = Alignment.CenterVertically) { Text(r.optString(0), Modifier.weight(1f), color = MaterialTheme.colorScheme.onPrimary); Text(r.optString(1), color = MaterialTheme.colorScheme.onPrimary, style = MaterialTheme.typography.titleLarge) } else Row(Modifier.fillMaxWidth().padding(vertical = 4.dp)) { Text(r.optString(0), Modifier.weight(1f), color = soft); Text(r.optString(1), style = MaterialTheme.typography.titleSmall) } }
            d.optString("pay").let { if (it.isNotEmpty()) { Text(t("টাকা যেখানে দেবেন", "Where to pay"), Modifier.padding(top = 12.dp), style = MaterialTheme.typography.titleMedium); Text(it) } }
            d.optJSONArray("notes").texts().forEach { Text(it, Modifier.padding(top = 8.dp), color = soft, style = MaterialTheme.typography.bodySmall) }
            Spacer(Modifier.height(14.dp)); Big(t("PDF রাখুন বা পাঠান", "Save or share PDF"), Modifier.testTag("billpdf")) { runCatching { c.sendPdf(c.padFile(d)) } }
        }
        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    }
}

fun Context.sendPdf(f: File) { val u = FileProvider.getUriForFile(this, "$packageName.files", f); startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("application/pdf").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), null)) }

/** কোম্পানির প্যাডে A4 PDF; লেখা বেশি হলে পরের পাতায় যায় */
fun Context.padFile(d: JSONObject): File {
    val doc = PdfDocument(); val serif = ResourcesCompat.getFont(this, R.font.serif); val sans = ResourcesCompat.getFont(this, R.font.sans); val bold = ResourcesCompat.getFont(this, R.font.sans_bold); val leaf = 0xFF005F2E.toInt(); val ink = 0xFF10231A.toInt(); val soft = 0xFF4D6156.toInt(); val line = 0xFFD3DDD5.toInt(); val m = 43f; val e = 552f
    var no = 0; var page: PdfDocument.Page? = null; lateinit var g: Canvas; var y = 0f
    fun paint(z: Float, f: Typeface?, c: Int) = TextPaint(Paint.ANTI_ALIAS_FLAG).apply { typeface = f; textSize = z; color = c }
    fun put(x: String, l: Float, yy: Float, z: Float, f: Typeface?, c: Int = ink, right: Boolean = false) = g.drawText(x, l, yy, paint(z, f, c).apply { textAlign = if (right) Paint.Align.RIGHT else Paint.Align.LEFT })
    fun box(l: Float, a: Float, r: Float, b: Float, c: Int) = g.drawRect(l, a, r, b, Paint().apply { color = c })
    @Suppress("DEPRECATION") fun para(x: String, w: Float, z: Float, f: Typeface?, c: Int) = StaticLayout(x, paint(z, f, c), w.toInt(), Layout.Alignment.ALIGN_NORMAL, 1.12f, 0f, false)
    fun put(s: StaticLayout, l: Float, yy: Float) { g.save(); g.translate(l, yy); s.draw(g); g.restore() }
    val co = d.optJSONArray("co").texts()
    fun next() { page?.let { doc.finishPage(it) }; no++; page = doc.startPage(PdfDocument.PageInfo.Builder(595, 842, no).create()); g = page!!.canvas; box(0f, 0f, 595f, 7f, leaf); box(0f, 7f, 595f, 9.5f, 0xFF74B222.toInt()); BitmapFactory.decodeResource(resources, R.drawable.logo)?.let { g.drawBitmap(it, null, RectF(m, 24f, m + 60, 84f), Paint(Paint.FILTER_BITMAP_FLAG)) }
        put("VPD Properties & Development", 116f, 50f, 20f, serif, leaf); put(co.getOrElse(0) { "" } + ", " + bn(co.getOrElse(1) { "" }), 116f, 70f, 11f, sans, soft); box(m, 96f, e, 98f, leaf); put("vpdproperties.pages.dev", m, 818f, 10f, sans, soft); y = 112f }
    fun need(h: Float) { if (y + h > 795f) next() }
    next(); put(d.optString("t"), m, 142f, 25f, serif); put(d.optString("date"), e, 130f, 11.5f, sans, ink, true); put(d.optString("no"), e, 146f, 11.5f, sans, soft, true); y = 160f
    val to = d.optJSONArray("to").arrays().filter { it.optString(1).isNotEmpty() }; if (to.isNotEmpty()) { val h = (to.size + 1) / 2 * 32f + 12; box(m, y, e, y + h, 0xFFF0F5F0.toInt()); to.forEachIndexed { i, r -> val l = m + 12 + i % 2 * 255; val b = y + 16 + i / 2 * 32; put(r.optString(0), l, b, 9.5f, sans, soft); put(r.optString(1), l, b + 15, 12.5f, bold) }; y += h + 14 }
    val cols = d.optJSONArray("cols").texts(); val n = cols.size; val cw = if (n > 2) 104f else 130f; val fw = e - m - (n - 1) * cw - 16; fun right(i: Int) = e - 8 - (n - 1 - i) * cw
    fun head() { box(m, y, e, y + 25, leaf); cols.forEachIndexed { i, c -> put(c, if (i == 0) m + 8 else right(i), y + 17, 11f, bold, 0xFFFFFFFF.toInt(), i > 0) }; y += 25 }
    if (n > 0) { head(); d.optJSONArray("rows").arrays().forEach { r -> val p = r.optString(0).split("\n"); val a = para(p[0], fw, 12f, sans, ink); val b = p.getOrNull(1)?.let { para(it, fw, 9.5f, sans, soft) }; val h = a.height + (b?.height ?: 0) + 9f; if (y + h > 795f) { next(); head() }; put(a, m + 8, y + 4); b?.let { put(it, m + 8, y + 4 + a.height) }; for (i in 1 until r.length()) put(r.optString(i), right(i), y + 17, 12f, if (i == n - 1) bold else sans, ink, true); y += h; box(m, y - .6f, e, y, line) } }
    val sum = d.optJSONArray("sum").arrays(); need(sum.size * 20f + 24); y += 8; sum.forEach { r -> if (r.optInt(2) == 1) { box(275f, y, e, y + 31, 0xFF0F2530.toInt()); put(r.optString(0), 285f, y + 20, 12.5f, bold, 0xFFFFFFFF.toInt()); put(r.optString(1), e - 8, y + 21, 15.5f, bold, 0xFFF4B860.toInt(), true); y += 36 } else { put(r.optString(0), 285f, y + 14, 11.5f, sans, soft); put(r.optString(1), e - 8, y + 14, 12f, bold, ink, true); y += 20 } }
    d.optString("pay").let { if (it.isNotEmpty()) { val s = para(it, e - m - 24, 12f, sans, ink); need(s.height + 44f); y += 12; g.drawRect(m, y, e, y + s.height + 34, Paint().apply { style = Paint.Style.STROKE; strokeWidth = 1f; color = leaf }); put("টাকা যেখানে দেবেন", m + 12, y + 18, 11f, bold, leaf); put(s, m + 12, y + 25); y += s.height + 42 } }
    d.optJSONArray("notes").texts().forEach { val s = para(it, e - m, 10.5f, sans, soft); need(s.height + 8f); put(s, m, y + 5); y += s.height + 6 }
    page?.let { doc.finishPage(it) }; val f = File(File(cacheDir, "pdf").apply { mkdirs() }, "VPD-${d.optString("t").let { x -> if (x.contains("বিল")) "bill" else "report" }}.pdf"); f.outputStream().use { doc.writeTo(it) }; doc.close(); return f
}
