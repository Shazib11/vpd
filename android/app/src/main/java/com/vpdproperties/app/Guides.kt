package com.vpdproperties.app

import androidx.compose.animation.*
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.outlined.Share
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp

/** প্রতিদিন একটি নতুন লেখা; একবার এলে নেট ছাড়াও পড়া যায় */
@Composable
fun Guides(s: Store, nav: Nav) = AnimatedContent(nav.guide, transitionSpec = {
    val f = if (targetState != null) 1 else -1
    (slideInHorizontally(tween(320)) { it / 5 * f } + fadeIn(tween(320))) togetherWith (slideOutHorizontally(tween(240)) { -it / 6 * f } + fadeOut(tween(180)))
}, label = "guide") { slug ->
    val g = s.site.guides.firstOrNull { it.slug == slug }
    if (g != null) Read(s, nav, g) else LazyColumn(Modifier.fillMaxSize().testTag("guides"), contentPadding = PaddingValues(Side, 0.dp, Side, 40.dp)) {
        item { Head(t("জমি, শেয়ার আর ফ্ল্যাট, সহজ ভাষায়", "Land, shares and flats, in plain words"), t("প্রতিদিন একটি নতুন লেখা যোগ হয়।", "A new guide is added every day.")) }
        items(s.site.guides.size, { s.site.guides[it].slug }) { i ->
            val x = s.site.guides[i]
            Column(Modifier.animateItem().fillMaxWidth().clickable { nav.guide = x.slug }.testTag("guide$i")) {
                Box(Modifier.fillMaxWidth().height(2.dp).background(MaterialTheme.colorScheme.primary))
                Text(x.now.title, Modifier.padding(top = 18.dp), style = MaterialTheme.typography.headlineSmall)
                Text(x.now.about, Modifier.padding(top = 6.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text(x.day, Modifier.padding(top = 8.dp, bottom = 26.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
            }
        }
    }
}

@Composable
private fun Read(s: Store, nav: Nav, g: Guide) {
    val c = LocalContext.current; val w = g.now
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).statusBarsPadding().padding(horizontal = Side).testTag("read")) {
        Row(Modifier.padding(top = 6.dp)) {
            IconButton({ nav.guide = null }, Modifier.offset(x = (-12).dp)) { Icon(Icons.AutoMirrored.Filled.ArrowBack, t("ফিরে যান", "Back")) }
            Spacer(Modifier.weight(1f))
            IconButton({ c.share(w.title + "\n" + g.link) }, Modifier.offset(x = 12.dp)) { Icon(Icons.Outlined.Share, t("শেয়ার করুন", "Share")) }
        }
        Text(w.title, Modifier.padding(top = 6.dp), style = MaterialTheme.typography.displaySmall)
        Text(w.about, Modifier.padding(top = 12.dp), style = MaterialTheme.typography.bodyLarge)
        Text(g.day, Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        w.parts.forEach { (h, p) ->
            if (h.isNotEmpty()) Text(h, Modifier.padding(top = 30.dp), style = MaterialTheme.typography.headlineSmall)
            Text(p, Modifier.padding(top = 8.dp), style = MaterialTheme.typography.bodyLarge)
        }
        Text(t("এটি সাধারণ তথ্য, আইনি বা আর্থিক পরামর্শ নয়। সিদ্ধান্তের আগে নিজের উকিল বা প্রকৌশলীর সঙ্গে কথা বলুন।", "This is general information, not legal or financial advice. Speak to your own lawyer or engineer before you decide."), Modifier.padding(vertical = 28.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
        Big(t("প্রশ্ন করুন", "Ask a question"), Modifier.padding(bottom = 34.dp), MaterialTheme.colorScheme.primary, MaterialTheme.colorScheme.onPrimary) { c.whatsapp(s.site, t("আসসালামু আলাইকুম, \"${w.title}\" লেখাটি পড়ে প্রশ্ন আছে।", "Assalamu alaikum, I have a question about \"${w.title}\".")) }
    }
}
