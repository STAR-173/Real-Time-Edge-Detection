# Real-Time Edge Detection Viewer

## Project Overview
This project is a technical assessment demonstrating integration of **Android (Kotlin/Java), C++ (OpenCV), OpenGL ES**, and a **TypeScript web viewer**.  
It captures a real-time camera feed, processes frames using native C++ with OpenCV (Canny/Grayscale), and renders the result via OpenGL ES. A minimal web viewer displays a sample processed frame and FPS/resolution stats.

---

## Directory Structure
```
/app        -> Android application (Camera + OpenGL + JNI integration)
/jni        -> Native C++ code (OpenCV frame processing)
/gl         -> OpenGL shader/utility code
/web        -> TypeScript web viewer (sample frame display)
README.md
```

---

## Features Implemented
1. Real-time camera capture on Android
2. JNI bridge to C++ native layer
3. OpenCV frame processing (Canny/Grayscale)
4. OpenGL ES rendering of processed frames
5. Web viewer displaying sample frame and stats
6. Modular monorepo structure
7. Git version control with incremental commits

---

## Screenshots / GIFs
*(Add screenshots or GIFs of Android app and web viewer here)*

---

## Setup Instructions

### **Android App**
1. Open /app in Android Studio.
2. Ensure NDK is installed (via SDK Manager).
3. Connect a device or start an emulator.
4. Run the app. It should request camera permissions and display processed frames.

### **Web Viewer**
```bash
cd web
npm install
npm run dev
```
- Open http://localhost:5173 in a modern browser.
- Displays a sample processed frame and FPS overlay.

---

## Architecture
1. **Android Layer**: Responsible for camera access, UI, and coordinating JNI calls.
2. **C++/JNI Layer**: Receives raw camera frames, applies OpenCV processing, returns processed data.
3. **OpenGL Layer**: Renders the processed frame on the Android UI.
4. **Web Viewer**: Static sample frame + dynamic stats overlay via TypeScript.

---

## Git History Guidelines
- Commits are incremental, following a **feature-first approach**:
  - feat(android): camera integration
  - feat(jni): setup OpenCV processing
  - fix(web): TypeScript entry for Vite dev server
  - docs: add README with setup and architecture

---

## Notes
- Performance target: 10-15 FPS on modern Android devices.
- Modular structure allows easy expansion for future features.
