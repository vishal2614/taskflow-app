# ⚡ TaskFlow — Task Manager
> Beautiful task manager by **Vishal Kamble** | Built with HTML + PWA + Capacitor + Electron

---

## 🗂️ Project Structure
```
taskflow-app/
├── index.html          ← Main app (entire UI lives here)
├── manifest.json       ← PWA manifest (makes it installable)
├── sw.js               ← Service Worker (offline support)
├── capacitor.config.json ← Android/iOS build config
├── package.json        ← Dependencies & build scripts
├── electron/
│   └── main.js         ← Windows desktop app entry
├── icons/
│   ├── logo.svg        ← App logo
│   ├── icon-192.svg    ← PWA icon small
│   └── icon-512.svg    ← PWA icon large
└── .gitignore
```

---

## 🚀 Step 1 — Run in VS Code Live Server

1. Open folder in **VS Code**
2. Install extension: **Live Server** by Ritwick Dey
3. Right-click `index.html` → **"Open with Live Server"**
4. App opens at `http://127.0.0.1:5500`

---

## 📦 Step 2 — Install Dependencies

```bash
npm install
```

---

## 🖥️ Step 3 — Build Windows EXE

```bash
# Run as desktop app (development)
npm start

# Build installer .exe
npm run build:win
# Output → dist-electron/TaskFlow Setup.exe
```

---

## 📱 Step 4 — Build Android APK

### Prerequisites
- Install **Android Studio** → https://developer.android.com/studio
- Install **Java JDK 17** → https://adoptium.net

```bash
# 1. Add Android platform (first time only)
npx cap add android

# 2. Sync web files to Android project
npx cap sync android

# 3. Open in Android Studio
npx cap open android
```

### In Android Studio:
```
Build → Generate Signed Bundle / APK
→ Choose APK
→ Create new keystore (first time)
→ Build → Your APK is in android/app/build/outputs/apk/
```

---

## 🌐 Step 5 — Install as PWA (Android Chrome)

1. Open `index.html` via Live Server on your phone's browser
2. Tap **⋮ menu → "Add to Home Screen"**
3. Done! Works like a native app ✅

---

## 📤 GitHub Setup

```bash
git init
git add .
git commit -m "🚀 Initial commit — TaskFlow app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/taskflow-app.git
git push -u origin main
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI | HTML5 + CSS3 + Vanilla JS |
| PWA | Web App Manifest + Service Worker |
| Android | Capacitor 5 |
| Windows | Electron 28 |
| Storage | localStorage |

---

Made with 💜 by **Vishal Kamble**
