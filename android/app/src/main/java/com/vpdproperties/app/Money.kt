package com.vpdproperties.app

import android.content.Context
import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.pdf.PdfDocument
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import androidx.core.content.FileProvider
import androidx.core.content.res.ResourcesCompat
import java.io.File
import kotlin.math.pow

/** মাসিক ব্যাংক কিস্তি: ঋণ, বছরে সুদ %, বছর */
fun emi(p: Double, rate: Double, years: Int): Double { val r = rate / 1200; val n = years * 12; return if (r == 0.0) p / n else p * r / (1 - (1 + r).pow(-n)) }

/** হিসাবটি এক পাতার PDF করে পাঠায় */
fun Context.pdf(s: Site, c: Calc, down: Int, months: Int) {
    val d = PdfDocument(); val page = d.startPage(PdfDocument.PageInfo.Builder(595, 842, 1).create()); val g = page.canvas
    val serif = ResourcesCompat.getFont(this, R.font.serif); val sans = ResourcesCompat.getFont(this, R.font.sans); val bold = ResourcesCompat.getFont(this, R.font.sans_bold); val leaf = 0xFF005F2E.toInt(); val ink = 0xFF10231A.toInt(); val soft = 0xFF4D6156.toInt()
    fun put(x: String, l: Float, y: Float, z: Float, f: android.graphics.Typeface?, col: Int = ink, right: Boolean = false) = g.drawText(x, l, y, Paint(Paint.ANTI_ALIAS_FLAG).apply { typeface = f; textSize = z; color = col; textAlign = if (right) Paint.Align.RIGHT else Paint.Align.LEFT })
    g.drawRect(0f, 0f, 595f, 7f, Paint().apply { color = leaf }); BitmapFactory.decodeResource(resources, R.drawable.logo)?.let { g.drawBitmap(it, null, RectF(43f, 34f, 105f, 96f), Paint(Paint.FILTER_BITMAP_FLAG)) }
    put("VPD Properties & Development", 120f, 62f, 21f, serif); put(s.address.now() + ", " + s.phoneShow, 120f, 84f, 12f, sans, soft); put(t("শেয়ারের খরচের হিসাব", "Land-share cost estimate"), 43f, 150f, 31f, serif, leaf)
    var y = 200f; fun row(a: String, b: String) { put(a, 43f, y, 15f, sans); put(b, 552f, y, 15f, bold, ink, true); g.drawLine(43f, y + 11, 552f, y + 11, Paint().apply { color = 0xFFD3DDD5.toInt() }); y += 34 }
    fun tk(n: Double) = t(num(n) + " টাকা", "Tk " + num(n))
    val n = c.n
    row(t("জমি", "Land"), t("${num(c.k.toDouble(), 1)} কাঠা, প্রতি কাঠা ${num(c.l.toDouble())} লাখ টাকা", "${num(c.k.toDouble(), 1)} katha at Tk ${num(c.l.toDouble())} lakh each")); row(t("ভবন", "Building"), t("${bn(c.f)} তলা ফ্ল্যাট, প্রতি তলায় ${bn(c.u)}টি", "${c.f} floors of flats, ${c.u} per floor")); row(t("ফ্ল্যাটের সাইজ", "Flat size"), num(c.s.toDouble()) + t(" বর্গফুট", " sq ft")); row(t("নির্মাণ, প্রতি বর্গফুট", "Construction, per sq ft"), tk(c.r.toDouble())); row(t("জমির অংশ", "Land part"), tk(c.land / n)); row(t("নির্মাণের অংশ", "Construction part"), tk(c.build / n))
    g.drawRect(43f, y - 6, 552f, y + 82, Paint().apply { color = 0xFFEFF5EF.toInt() }); put(t("একটি শেয়ার, অর্থাৎ একটি ফ্ল্যাট", "One share, which is one flat"), 60f, y + 22, 14f, sans, soft); put(tk(c.share), 60f, y + 62, 33f, serif, leaf); y += 118
    val first = c.share * down / 100; row(t("শুরুতে ${bn(down)}%", "$down% at the start"), tk(first)); row(t("বাকিটা ${bn(months)} মাসে, প্রতি মাসে", "The rest over $months months, each month"), tk((c.share - first) / months))
    val note = t("এটি আপনার বসানো সংখ্যার আনুমানিক হিসাব, কোনো প্রস্তাব বা চুক্তি নয়। নিবন্ধন, নকশা অনুমোদন, লিফট, জেনারেটর ও অন্যান্য খরচ আলাদা হতে পারে। আসল খরচ জমি ও অনুমোদিত নকশার ওপর নির্ভর করবে।", "This is an estimate from the numbers you entered, not an offer or a contract. Registration, design approval, lift, generator and other costs may be separate. The real cost depends on the land and the approved design.")
    @Suppress("DEPRECATION") val sl = StaticLayout(note, TextPaint(Paint.ANTI_ALIAS_FLAG).apply { typeface = sans; textSize = 12f; color = soft }, 509, Layout.Alignment.ALIGN_NORMAL, 1.25f, 0f, false); g.save(); g.translate(43f, y); sl.draw(g); g.restore(); put("vpdproperties.pages.dev", 43f, 810f, 13f, bold, leaf)
    d.finishPage(page); val f = File(File(cacheDir, "pdf").apply { mkdirs() }, "VPD-hisab.pdf"); f.outputStream().use { d.writeTo(it) }; d.close()
    val u = FileProvider.getUriForFile(this, "$packageName.files", f); startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("application/pdf").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), null))
}
