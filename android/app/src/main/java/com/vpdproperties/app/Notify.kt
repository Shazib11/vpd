package com.vpdproperties.app

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.work.*
import java.util.concurrent.TimeUnit

/** ব্যবহারকারী চালু করলে দিনে একবার দেখে নতুন প্রজেক্ট বা আজকের লেখা এসেছে কি না */
object Notify {
    fun plan(c: Context, on: Boolean) {
        val w = WorkManager.getInstance(c)
        if (!on) { w.cancelUniqueWork("projects"); return }
        w.enqueueUniquePeriodicWork("projects", ExistingPeriodicWorkPolicy.KEEP,
            PeriodicWorkRequestBuilder<Look>(1, TimeUnit.DAYS).setInitialDelay(12, TimeUnit.HOURS)
                .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()).build())
    }
}

class Look(c: Context, w: WorkerParameters) : Worker(c, w) {
    override fun doWork(): Result {
        val c = applicationContext; val s = Store(c); val site = s.fetch() ?: return Result.retry()
        val seen = s.p.getStringSet("seen", emptySet())!!; val new = site.projects.filter { it.name.first !in seen }
        val g = site.today?.takeIf { it.slug != s.p.getString("lastGuide", "") }; if (new.isEmpty() && g == null) return Result.success()
        if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(c, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return Result.success()
        if (Build.VERSION.SDK_INT >= 26) c.getSystemService(NotificationManager::class.java).createNotificationChannel(NotificationChannel("projects", t("প্রজেক্ট ও নতুন লেখা", "Projects and guides"), NotificationManager.IMPORTANCE_DEFAULT))
        val go = PendingIntent.getActivity(c, 0, Intent(c, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val n = NotificationCompat.Builder(c, "projects").setSmallIcon(R.drawable.ic_mono).setColor(0xFF005F2E.toInt())
            .setContentTitle(if (new.isNotEmpty()) t("নতুন প্রজেক্ট: ", "New project: ") + new[0].name.now() else g!!.now.title).setContentText(if (new.isNotEmpty()) new[0].line else g!!.now.about).setContentIntent(go).setAutoCancel(true).build()
        NotificationManagerCompat.from(c).notify(1, n)
        s.p.edit().putStringSet("seen", site.projects.map { it.name.first }.toSet()).putString("lastGuide", site.today?.slug).apply()
        return Result.success()
    }
}
