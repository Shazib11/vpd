package com.vpdproperties.app

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.PlatformTextStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

val Sans = FontFamily(Font(R.font.sans, FontWeight.Normal), Font(R.font.sans_bold, FontWeight.SemiBold))
val Serif = FontFamily(Font(R.font.serif, FontWeight.Normal))
val Leaf = Color(0xFF005F2E)
val Lime = Color(0xFF74B222)
val Lamp = Color(0xFFF4B860)
val LampInk = Color(0xFF2A1A02)
val Dusk = Color(0xFF0F2530)
val Pane = Color(0xFF28424D)

private val Light = lightColorScheme(
    primary = Leaf, onPrimary = Color.White, primaryContainer = Color(0xFFDCEBDD), onPrimaryContainer = Leaf,
    secondary = Lamp, onSecondary = LampInk, secondaryContainer = Color(0xFFFCE6C2), onSecondaryContainer = LampInk,
    background = Color(0xFFF5F8F5), onBackground = Color(0xFF10231A), surface = Color(0xFFF5F8F5), onSurface = Color(0xFF10231A),
    surfaceVariant = Color(0xFFE6EDE7), onSurfaceVariant = Color(0xFF4D6156), outline = Color(0xFF7C8F83), outlineVariant = Color(0xFFD3DDD5),
    surfaceContainerLowest = Color.White, surfaceContainerLow = Color.White, surfaceContainer = Color.White, surfaceContainerHigh = Color.White, surfaceContainerHighest = Color(0xFFE6EDE7),
    error = Color(0xFFA32D10),
)
private val Dark = darkColorScheme(
    primary = Color(0xFF8FD0A4), onPrimary = Color(0xFF00210E), primaryContainer = Color(0xFF123B26), onPrimaryContainer = Color(0xFFC6EBD1),
    secondary = Lamp, onSecondary = LampInk, secondaryContainer = Color(0xFF4A3510), onSecondaryContainer = Color(0xFFFCE6C2),
    background = Color(0xFF0B1A21), onBackground = Color(0xFFE6EEF0), surface = Color(0xFF0B1A21), onSurface = Color(0xFFE6EEF0),
    surfaceVariant = Color(0xFF1A2F39), onSurfaceVariant = Color(0xFFAFC0C6), outline = Color(0xFF7E939B), outlineVariant = Color(0xFF263D48),
    surfaceContainerLowest = Color(0xFF081419), surfaceContainerLow = Color(0xFF11242D), surfaceContainer = Color(0xFF11242D), surfaceContainerHigh = Color(0xFF162C36), surfaceContainerHighest = Color(0xFF1D3641),
    error = Color(0xFFFFB9A4),
)

private fun t(size: Int, line: Int, w: FontWeight = FontWeight.Normal, f: FontFamily = Sans) =
    TextStyle(fontFamily = f, fontWeight = w, fontSize = size.sp, lineHeight = line.sp, platformStyle = PlatformTextStyle(includeFontPadding = false))

private val Type = Typography(
    displayMedium = t(42, 54, f = Serif), displaySmall = t(36, 48, f = Serif), headlineMedium = t(30, 42, f = Serif), headlineSmall = t(25, 36, f = Serif),
    titleLarge = t(22, 32, f = Serif), titleMedium = t(18, 26, FontWeight.SemiBold), titleSmall = t(16, 24, FontWeight.SemiBold),
    bodyLarge = t(18, 29), bodyMedium = t(16, 26), bodySmall = t(14, 22),
    labelLarge = t(17, 24, FontWeight.SemiBold), labelMedium = t(14, 20, FontWeight.SemiBold), labelSmall = t(13, 18, FontWeight.SemiBold),
)

@Composable
fun AppTheme(content: @Composable () -> Unit) = MaterialTheme(
    if (isSystemInDarkTheme()) Dark else Light, typography = Type,
    shapes = Shapes(small = RoundedCornerShape(4.dp), medium = RoundedCornerShape(6.dp), large = RoundedCornerShape(8.dp)), content = content,
)
