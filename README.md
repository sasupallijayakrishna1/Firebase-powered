# Firebase + Electron.js Command Listener (Safe Educational Demo)

🚀 Excited to share my project as part of my learning journey with **Skillsuprise**!  

This project demonstrates how an **Electron.js desktop application** can listen to remote commands from **Firebase Realtime Database** and respond inside a **safe sandbox environment**.  
The app simulates:
- File scanning inside a sandbox folder
- Delete operations (non-destructive, only within sandbox)
- Real-time UI updates with logs and status

⚠️ **Note:** This is a safe, educational project.  
It does **not** scan or delete actual system files — all actions are limited to the `sandbox/` directory.

---

## ✨ Features
- Electron.js desktop app with modern UI
- Firebase Realtime Database integration
- Simulated commands: `scan`, `delete` (sandbox only)
- Logs + live status updates
- Safe-by-design: non-destructive actions only

---

## 🛠️ Tech Stack
- **Electron.js** — cross-platform desktop app
- **Node.js** — backend & filesystem operations
- **Firebase RTDB** — cloud-hosted command center
- **JavaScript (ES6)** — core logic
