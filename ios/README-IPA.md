# Building `professional-gambling.ipa` for iPad / iPhone (Free via GitHub Actions)

Because `.ipa` binaries require macOS + Xcode, this folder contains a complete native Swift `WKWebView` iOS/iPadOS project plus a free **GitHub Actions** macOS workflow that compiles `professional-gambling.ipa` automatically in ~2 minutes.

## How to Build & Sideload onto Your iPad

1. **Push to GitHub** (either the `professional-gambling/` folder as its own repo, or the parent folder — both `.github/workflows/build-ipa.yml` files are already configured!).
2. Open your repo on GitHub → click the **Actions** tab → click **Build iOS / iPadOS IPA (Unsigned)** → click **Run workflow** (or it runs automatically on push).
3. When the green checkmark appears (~2 min), download the **`professional-gambling-ipa`** artifact and unzip it to get **`professional-gambling.ipa`**.
4. **Install on your iPad** using any standard sideloader on Windows:
   - **Sideloadly** (easiest on Windows: drag `professional-gambling.ipa` into Sideloadly, plug in your iPad, sign with your free Apple ID, click Start).
   - **AltStore** or **SideStore** (supports wireless 7-day auto-refresh directly on iPad).
5. On your iPad, go to **Settings → General → VPN & Device Management**, tap your Apple ID, and tap **Trust**.

## Features Included in the iPadOS App
- **100% Offline Bundle**: All 48 modules, 129 open-ended quizzes, 108 final exams, 110 worked examples, and 96 Try-It! questions run offline via `pgapp://localhost/`.
- **Full Apple Pencil Support**: The OneNote-style infinite stylus canvas uses native Pointer Events with palm rejection (Pencil writes, finger pans & pinches).
- **Native Share Sheet**: Exporting JSON progress backups or handwritten PNG answers opens the standard iPadOS Share Sheet.
