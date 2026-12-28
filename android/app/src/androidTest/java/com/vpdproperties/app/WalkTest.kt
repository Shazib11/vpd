package com.vpdproperties.app

import android.graphics.Bitmap
import androidx.activity.compose.setContent
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File

/** সব পাতা ঘুরে ছবি তোলে; বাইরে কিছু পাঠায় না */
@RunWith(AndroidJUnit4::class)
class WalkTest {
    @get:Rule val r = createAndroidComposeRule<MainActivity>()
    private fun shot(n: String) {
        // পরীক্ষার ঘড়ি নিজে চলে না, তাই একটু একটু করে এগোতে হয়
        repeat(6) { r.mainClock.advanceTimeBy(500); r.waitForIdle(); Thread.sleep(300) }
        val d = File(r.activity.getExternalFilesDir(null), "shots").apply { mkdirs() }
        File(d, "$n.png").outputStream().use { InstrumentationRegistry.getInstrumentation().uiAutomation.takeScreenshot().compress(Bitmap.CompressFormat.PNG, 100, it) }
    }
    private fun tap(t: String) { r.onNodeWithTag(t).performClick() }
    @Test fun walk() {
        Thread.sleep(4000); shot("01-home")
        r.onNodeWithTag("home").performScrollToKey("status"); shot("02-status")
        r.onNodeWithTag("home").performScrollToKey("stages"); shot("03-stage1")
        r.onNodeWithTag("stage").performSemanticsAction(androidx.compose.ui.semantics.SemanticsActions.SetProgress) { it(2.5f) }; shot("04-stage3")
        r.onNodeWithTag("home").performScrollToKey("room"); Thread.sleep(4800); shot("05-room")
        r.onNodeWithTag("home").performScrollToKey("today"); shot("05-today"); tap("readtoday"); shot("05-read"); tap("tab0")
        r.onNodeWithTag("home").performScrollToKey("areas"); shot("06-areas")
        r.onNodeWithTag("home").performScrollToKey("land"); shot("06-land")
        r.onNodeWithTag("home").performScrollToKey("faq"); r.onNodeWithText("ল্যান্ড শেয়ার মানে কী?").performClick(); shot("07-faq")
        r.onNodeWithTag("home").performScrollToKey("tour"); shot("30-inside"); tap("go-tour"); Thread.sleep(2500); shot("31-tour"); for (i in 1..3) { tap("room$i"); repeat(8) { r.mainClock.advanceTimeBy(400); Thread.sleep(150) }; shot("32-room$i") }; tap("back")
        tap("go-paint"); Thread.sleep(3000); r.onNodeWithText("সাদা মার্বেল").performClick(); Thread.sleep(3000); shot("33-paint"); tap("back"); r.onNodeWithTag("home").performScrollToKey("tour"); r.onNodeWithTag("go-around").performScrollTo().performClick(); Thread.sleep(4000); shot("34-around"); tap("back")
        for (k in listOf("props", "want", "visit", "ask", "news", "owner")) { r.onNodeWithTag("home").performScrollToKey("more"); r.onNodeWithTag("go-$k").performScrollTo().performClick(); if (k == "ask") r.onNodeWithText("ব্যাংকঋণ পাওয়া যাবে?").performClick(); shot("35-$k"); tap("back") }
        tap("tab1"); Thread.sleep(1500); shot("08-calc"); r.onNodeWithTag("calc").performScrollToNode(hasTestTag("kisti")); shot("08-kisti")
        r.onNodeWithTag("calc").performScrollToNode(hasTestTag("save")); tap("save"); r.onNodeWithTag("calc").performTouchInput { swipeUp() }; shot("09-saved")
        tap("tab2"); shot("10-guides"); tap("tab3"); tap("doc0"); shot("10-docs")
        tap("tab4"); shot("11-ask"); r.onNodeWithTag("send").performScrollTo().performClick()
        r.onNodeWithText("আপনার নাম লিখুন।").assertExists(); shot("12-err")
        r.onNodeWithTag("kind1").performScrollTo().performClick(); shot("13-land")
        tap("tab0"); r.onNodeWithTag("home").performScrollToIndex(0); tap("lang"); shot("20-en"); r.onNodeWithTag("home").performScrollToKey("today"); shot("21-en-today")
        tap("tab1"); shot("22-en-calc"); tap("tab2"); shot("23-en-guides"); tap("tab3"); shot("24-en-docs"); tap("tab4"); shot("25-en-ask"); tap("tab0"); r.onNodeWithTag("home").performScrollToIndex(0); tap("lang")
    }
    /** তালিকায় সম্পত্তি থাকলে কেমন দেখায়; তথ্যগুলো শুধু পরীক্ষার জন্য */
    @Test fun buy() {
        val s = Store(r.activity); val pic = "$SITE/img/top1.webp"
        val raw = org.json.JSONObject(r.activity.assets.open("seed.json").bufferedReader().use { it.readText() }).put("props", org.json.JSONArray("""[
            {"id":1,"kind":"new","titleBn":"পরীক্ষার ফ্ল্যাট","titleEn":"Test flat","areaBn":"ভাটারা","areaEn":"Vatara","price":"7500000","nego":"1","size":"1250","beds":"3","baths":"2","floor":"4","floors":"8","feats":["lift","park"],"imgs":["$pic","$pic"],"deal":"partner","status":"talk","textBn":"দক্ষিণমুখী।"},
            {"id":2,"kind":"land","titleBn":"পরীক্ষার জমি","areaBn":"সাতারকুল","katha":"5","price":"","imgs":[],"status":"open"},
            {"id":3,"kind":"rent","titleBn":"পরীক্ষার ভাড়া","areaBn":"বাড্ডা","price":"25000","imgs":[],"status":"sold"}]"""))
        r.runOnUiThread { s.site = Site(raw); r.activity.setContent { AppTheme { androidx.compose.material3.Surface { Props(s) } } } }
        Thread.sleep(2500); shot("36-props"); r.onNodeWithText("পরীক্ষার ফ্ল্যাট").assertExists(); r.onNodeWithText("৭৫ লাখ টাকা").assertExists()
        r.onNodeWithTag("props").performScrollToNode(hasText("২৫,০০০ টাকা মাসে")); shot("37-props-end"); r.onNodeWithTag("props").performScrollToIndex(0)
        tap("prop1"); Thread.sleep(2000); shot("38-one"); r.onNodeWithTag("sendwant").performScrollTo().performClick(); r.onNodeWithText("আপনার নাম লিখুন।").assertExists(); shot("39-one-form")
        r.onNodeWithTag("tolist").performScrollTo().performClick(); r.onNodeWithTag("prop1").assertExists()
    }
}
