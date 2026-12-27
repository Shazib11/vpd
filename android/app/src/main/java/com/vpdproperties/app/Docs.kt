package com.vpdproperties.app

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp

/** প্রতিটি জমির জন্য আলাদা কাগজের তালিকা */
@Composable
fun Docs(s: Store) {
    var at by rememberSaveable { mutableIntStateOf(0) }
    var add by rememberSaveable { mutableStateOf(false) }
    var del by rememberSaveable { mutableStateOf(false) }
    var name by rememberSaveable { mutableStateOf("") }
    val plots = s.plots.ifEmpty { listOf(Plot("আমার জমি", emptySet())) }
    val i = at.coerceIn(0, plots.lastIndex); val p = plots[i]
    fun put(q: Plot) = s.plots(plots.mapIndexed { n, o -> if (n == i) q else o })
    LazyColumn(Modifier.fillMaxSize().testTag("docs"), contentPadding = PaddingValues(Side, 0.dp, Side, 40.dp)) {
        item { Head("টাকা দেওয়ার আগে যে কাগজ দেখবেন", "একেকটি কাগজ মিলিয়ে টিক দিন। একাধিক জমি দেখলে প্রতিটির আলাদা তালিকা রাখুন।") }
        item { Chips(plots.map { it.name } + "নতুন জমি +", setOf(p.name)) { t -> val n = plots.indexOfFirst { it.name == t }; if (n >= 0) at = n else { name = ""; add = true } } }
        item {
            val v by animateFloatAsState(p.done.size / s.docs.size.toFloat(), label = "done")
            Text("${bn(s.docs.size)}টির মধ্যে ${bn(p.done.size)}টি দেখা হয়েছে", Modifier.padding(top = 24.dp, bottom = 10.dp), style = MaterialTheme.typography.titleMedium)
            LinearProgressIndicator({ v }, Modifier.fillMaxWidth().height(6.dp), trackColor = MaterialTheme.colorScheme.outlineVariant, drawStopIndicator = {})
            Spacer(Modifier.height(10.dp))
        }
        items(s.docs.size) { n ->
            val d = s.docs[n]; val on = n in p.done
            Row(Modifier.fillMaxWidth().toggleable(on, role = Role.Checkbox) { put(Plot(p.name, if (it) p.done + n else p.done - n)) }.padding(vertical = 15.dp).testTag("doc$n")) {
                Checkbox(on, null, Modifier.padding(top = 4.dp, end = 14.dp))
                Column { Text(d.first, style = MaterialTheme.typography.titleLarge); Text(d.second, Modifier.padding(top = 2.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodyMedium) }
            }
            HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
        }
        item {
            Text("এটি সাধারণ তালিকা, আইনি পরামর্শ নয়। বায়না করার আগে কাগজগুলো নিজের উকিলকে দেখান।", Modifier.padding(vertical = 20.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodySmall)
            if (s.plots.isNotEmpty()) TextButton({ del = true }) { Text("\"${p.name}\" তালিকা মুছুন", color = MaterialTheme.colorScheme.error) }
        }
    }
    if (add) AlertDialog({ add = false }, title = { Text("নতুন জমি") }, text = { OutlinedTextField(name, { name = it.take(30) }, label = { Text("চেনার মতো নাম, যেমন সাতারকুলের প্লট") }, singleLine = true, shape = Shape) },
        confirmButton = { TextButton({ val n = name.trim(); if (n.isNotEmpty() && plots.none { it.name == n }) { s.plots(plots + Plot(n, emptySet())); at = plots.size }; add = false }, enabled = name.isNotBlank()) { Text("যোগ করুন") } },
        dismissButton = { TextButton({ add = false }) { Text("বাদ দিন") } })
    if (del) AlertDialog({ del = false }, title = { Text("তালিকাটি মুছবেন?") }, text = { Text("\"${p.name}\" আর তার সব টিক মুছে যাবে।") },
        confirmButton = { TextButton({ s.plots(plots.filterIndexed { n, _ -> n != i }); at = 0; del = false }) { Text("মুছুন") } }, dismissButton = { TextButton({ del = false }) { Text("রেখে দিন") } })
}
