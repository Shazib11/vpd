package com.vpdproperties.app

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ExpandMore
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp

val Shape = RoundedCornerShape(4.dp)
val Side = 22.dp

@Composable
fun Big(text: String, modifier: Modifier = Modifier, bg: Color = MaterialTheme.colorScheme.secondary, fg: Color = MaterialTheme.colorScheme.onSecondary, onClick: () -> Unit) =
    Button(onClick, modifier.fillMaxWidth().heightIn(min = 56.dp), shape = Shape, colors = ButtonDefaults.buttonColors(bg, fg)) { Text(text, style = MaterialTheme.typography.labelLarge) }

@Composable
fun Line(text: String, modifier: Modifier = Modifier, fg: Color = MaterialTheme.colorScheme.primary, onClick: () -> Unit) =
    OutlinedButton(onClick, modifier.fillMaxWidth().heightIn(min = 56.dp), shape = Shape, border = androidx.compose.foundation.BorderStroke(1.5.dp, fg), colors = ButtonDefaults.outlinedButtonColors(contentColor = fg)) { Text(text, style = MaterialTheme.typography.labelLarge) }

@Composable
fun Fold(title: String, body: String) {
    var open by rememberSaveable(title) { mutableStateOf(false) }
    val turn by animateFloatAsState(if (open) 180f else 0f, label = "turn")
    Column(Modifier.fillMaxWidth().clickable(onClickLabel = if (open) t("বন্ধ করুন", "Close") else t("খুলুন", "Open")) { open = !open }) {
        Row(Modifier.padding(vertical = 17.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(title, Modifier.weight(1f), style = MaterialTheme.typography.titleLarge)
            Icon(Icons.Filled.ExpandMore, null, Modifier.padding(start = 12.dp).rotate(turn), tint = MaterialTheme.colorScheme.primary)
        }
        AnimatedVisibility(open) { Text(body, Modifier.padding(bottom = 20.dp), color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodyMedium) }
        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun Chips(all: List<String>, on: Set<String>, tap: (String) -> Unit) =
    FlowRow(horizontalArrangement = Arrangement.spacedBy(9.dp), verticalArrangement = Arrangement.spacedBy(9.dp)) {
        all.forEach { a ->
            val s = a in on
            Text(a, Modifier.clip(Shape).background(if (s) Lamp else Color.Transparent).border(1.5.dp, if (s) Lamp else MaterialTheme.colorScheme.outline, Shape)
                .selectable(s, role = Role.Checkbox) { tap(a) }.heightIn(min = 48.dp).padding(horizontal = 16.dp, vertical = 11.dp),
                color = if (s) LampInk else MaterialTheme.colorScheme.onSurface, style = if (s) MaterialTheme.typography.titleSmall else MaterialTheme.typography.bodyMedium)
        }
    }

@Composable
fun Head(title: String, sub: String) = Column(Modifier.statusBarsPadding().padding(top = 26.dp, bottom = 18.dp)) {
    Text(title, style = MaterialTheme.typography.displaySmall)
    Text(sub, Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
}
