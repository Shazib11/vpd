package com.vpdproperties.app

import android.graphics.Bitmap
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
        r.waitForIdle(); Thread.sleep(1500)
        val d = File(r.activity.getExternalFilesDir(null), "shots").apply { mkdirs() }
        File(d, "$n.png").outputStream().use { InstrumentationRegistry.getInstrumentation().uiAutomation.takeScreenshot().compress(Bitmap.CompressFormat.PNG, 100, it) }
    }
    private fun tap(t: String) { r.onNodeWithTag(t).performClick() }
    @Test fun walk() {
        Thread.sleep(4000); shot("01-home")
        r.onNodeWithTag("home").performScrollToKey("status"); shot("02-status")
        r.onNodeWithTag("home").performScrollToKey("stages"); shot("03-stage1")
        r.onNodeWithTag("stage").performSemanticsAction(androidx.compose.ui.semantics.SemanticsActions.SetProgress) { it(2.5f) }; shot("04-stage3")
        r.onNodeWithTag("home").performScrollToKey("areas"); shot("05-areas")
        r.onNodeWithTag("home").performScrollToKey("land"); shot("06-land")
        r.onNodeWithTag("home").performScrollToKey("faq"); r.onNodeWithText("ল্যান্ড শেয়ার মানে কী?").performClick(); shot("07-faq")
        tap("tab1"); Thread.sleep(1500); shot("08-calc")
        r.onNodeWithTag("calc").performScrollToNode(hasTestTag("save")); tap("save"); r.onNodeWithTag("calc").performTouchInput { swipeUp() }; shot("09-saved")
        tap("tab2"); tap("doc0"); shot("10-docs")
        tap("tab3"); shot("11-ask"); r.onNodeWithTag("send").performScrollTo().performClick()
        r.onNodeWithText("আপনার নাম লিখুন।").assertExists(); shot("12-err")
        r.onNodeWithTag("kind1").performScrollTo().performClick(); shot("13-land")
    }
}
