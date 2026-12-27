package com.vpdproperties.app

import android.graphics.Color as C
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

private class Tab(val b: String, val e: String, val on: ImageVector, val off: ImageVector)
private val TABS = listOf(
    Tab("শুরু", "Home", Icons.Filled.Apartment, Icons.Outlined.Apartment), Tab("হিসাব", "Cost", Icons.Filled.Calculate, Icons.Outlined.Calculate),
    Tab("জানুন", "Guides", Icons.Filled.MenuBook, Icons.Outlined.MenuBook), Tab("কাগজ", "Papers", Icons.Filled.FactCheck, Icons.Outlined.FactCheck), Tab("যোগাযোগ", "Contact", Icons.Filled.Call, Icons.Outlined.Call),
)

/** এক পাতা থেকে আরেক পাতায় যাওয়া; area ও land যোগাযোগের ফর্মে বসে */
class Nav { var tab by mutableIntStateOf(0); var area by mutableStateOf(""); var land by mutableStateOf(false); var sky by mutableStateOf(true)
    fun ask(area: String = "", land: Boolean = false) { this.area = area; this.land = land; tab = 4 }
    var page by mutableStateOf<String?>(null); var guide by mutableStateOf<String?>(null); fun read(slug: String) { guide = slug; tab = 2 } }

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        setContent {
            AppTheme {
                val s = remember { Store(applicationContext) }
                var keep by rememberSaveable { mutableIntStateOf(0) }
                val nav = remember { Nav().apply { tab = keep } }
                LaunchedEffect(nav.tab) { keep = nav.tab }
                LaunchedEffect(Unit) { withContext(Dispatchers.IO) { s.fetch() }?.let { s.site = it } }
                val dark = isSystemInDarkTheme() || nav.page == "tour" || nav.page == "around" || (nav.page == null && nav.tab == 0 && nav.sky)
                DisposableEffect(dark) { enableEdgeToEdge(SystemBarStyle.auto(C.TRANSPARENT, C.TRANSPARENT) { dark }); onDispose {} }
                BackHandler(nav.tab != 0) { if (nav.tab == 2 && nav.guide != null) nav.guide = null else nav.tab = 0 }
                Box(Modifier.fillMaxSize()) {
                Scaffold(contentWindowInsets = WindowInsets(0), bottomBar = {
                    Column {
                        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                        NavigationBar(containerColor = MaterialTheme.colorScheme.surfaceContainerLow, tonalElevation = 0.dp) {
                            TABS.forEachIndexed { i, x ->
                                NavigationBarItem(nav.tab == i, { if (nav.tab == i) nav.guide = null; nav.tab = i }, { Icon(if (nav.tab == i) x.on else x.off, null) }, Modifier.testTag("tab$i"),
                                    label = { Text(t(x.b, x.e), maxLines = 1, style = MaterialTheme.typography.labelSmall) },
                                    colors = NavigationBarItemDefaults.colors(indicatorColor = MaterialTheme.colorScheme.secondary, selectedIconColor = LampInk, selectedTextColor = MaterialTheme.colorScheme.onSurface))
                            }
                        }
                    }
                }) { pad ->
                    val holder = rememberSaveableStateHolder()
                    AnimatedContent(nav.tab, Modifier.fillMaxSize().padding(pad).consumeWindowInsets(pad), { fadeIn(tween(260)) togetherWith fadeOut(tween(140)) }, label = "tab") { t ->
                        holder.SaveableStateProvider(t) { when (t) { 0 -> Home(s, nav); 1 -> CalcPage(s); 2 -> Guides(s, nav); 3 -> Docs(s); else -> Ask(s, nav) } }
                    }
                    // ঘড়ির পেছনে পর্দা, যাতে নিচের লেখা মিশে না যায়; হোমের ছবির ওপর লাগে না
                    if (nav.tab != 0 || !nav.sky) Box(Modifier.fillMaxWidth().windowInsetsTopHeight(WindowInsets.statusBars).background(MaterialTheme.colorScheme.background))
                }
                AnimatedContent(nav.page, Modifier.fillMaxSize(), { (fadeIn(tween(300)) + slideInVertically(tween(340)) { it / 12 }) togetherWith fadeOut(tween(200)) }, label = "page") { p -> if (p != null) Surface(Modifier.fillMaxSize()) { Extra(s, nav, p) } }
                BackHandler(nav.page != null) { nav.page = null }
                }
            }
        }
    }
}
