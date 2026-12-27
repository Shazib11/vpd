plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.vpdproperties.app"
    compileSdk = 36
    defaultConfig {
        // এই নাম প্লে স্টোরে একবার গেলে আর বদলানো যায় না
        applicationId = "com.vpdproperties.app"
        minSdk = 24
        targetSdk = 36
        versionCode = 3
        versionName = "1.2.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }
    buildFeatures { compose = true; buildConfig = true }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlin { jvmToolchain(17) }
    // চাবি থাকে শুধু মালিকের কাছে ও গিটহাবের গোপন ঘরে (KEYSTORE_B64, KEYSTORE_PASS), কোডে নয়
    val ks = System.getenv("KEYSTORE_FILE")
    if (!ks.isNullOrEmpty()) signingConfigs.create("play") {
        storeFile = file(ks); storePassword = System.getenv("KEYSTORE_PASS"); keyAlias = System.getenv("KEY_ALIAS") ?: "vpd"; keyPassword = System.getenv("KEYSTORE_PASS")
    }
    // সাইটের একই লেখা ও তথ্য অ্যাপেও থাকে
    sourceSets { getByName("main") { assets.srcDir("../../app-data") } }
    buildTypes {
        release {
            if (!ks.isNullOrEmpty()) signingConfig = signingConfigs.getByName("play")
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }
    androidResources { localeFilters += listOf("en", "bn") }
    lint { warningsAsErrors = false; abortOnError = true; checkReleaseBuilds = true }
}

dependencies {
    val bom = platform("androidx.compose:compose-bom:2025.09.00")
    implementation(bom)
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended:1.7.8")
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("androidx.core:core-ktx:1.17.0")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.work:work-runtime-ktx:2.10.5")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.9.4")
    testImplementation("junit:junit:4.13.2")
    androidTestImplementation(bom)
    androidTestImplementation("androidx.test.ext:junit:1.3.0")
    androidTestImplementation("androidx.test:runner:1.7.0")
    androidTestImplementation("androidx.compose.ui:ui-test-junit4")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
