# VPD Properties & Development

- **ওয়েবসাইট:** `node build.mjs` চালালে `dist/` তৈরি হয়। Cloudflare Pages: Build command `npm run build`, Output `dist`।
  - `/` মূল পাতা, `/share/` ফেসবুক বুস্টের পাতা, `/jomi/` জমির মালিকদের পাতা (আলাদা বুস্টেও দেওয়া যায়), `/privacy/`।
- **ঠিকানা:** https://vpdproperties.pages.dev (Cloudflare Pages প্রজেক্ট `vpdproperties`)।
- **তথ্য বদলানো:** `content/site.json` (নম্বর, ঠিকানা, এলাকা, `pixel`, `play`, `site`)। লেখা `content/text.json`।
  - নতুন প্রজেক্ট: `projects`-এ `{"name":"","area":"","size":"","left":"","price":"","img":""}`। ওয়েবসাইট ও অ্যাপ দুটোতেই চলে আসে, অ্যাপ আপডেট লাগে না। মিথ্যা বা অনিশ্চিত তথ্য নয়।
  - `pixel`-এ Meta Pixel ID বসালে PageView, Lead (ফর্ম) ও Contact (কল/WhatsApp) মাপা শুরু হয়।
- **অ্যাপ:** `android/`, Kotlin ও Jetpack Compose, ওয়েব ভিউ নেই। push করলে GitHub Actions বানায়, দুটি ফোনে পরীক্ষা করে ও ছবি তোলে। নতুন ভার্সনে `versionCode` বাড়াতে হবে। হিসাবের সূত্র `Data.kt` ও `src/app.js`-এ একই থাকতে হবে।
- **ছবি:** `tools/scene.py` দিয়ে আঁকা (Blender, `pip install bpy`), তারপর `tools/images.py`। চাবি (`*.jks`) কখনো এখানে নয়।
