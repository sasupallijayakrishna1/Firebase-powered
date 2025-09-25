const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

const { initializeApp } = require("firebase/app");
const { getDatabase, ref, onValue, set } = require("firebase/database");


const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "projectdata-27c45.firebaseapp.com",
  databaseURL: "https://projectdata-27c45-default-rtdb.firebaseio.com/",
  projectId: "projectdata-27c45",
  storageBucket: "projectdata-27c45.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};


const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);

let win;

app.on("ready", () => {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: { nodeIntegration: true }
  });

  win.loadFile("project2/index.html");

  
  const controlRef = ref(db, "control");
  onValue(controlRef, (snapshot) => {
    const data = snapshot.val();
    console.log("Firebase data:", data);

    if (!data) return;

    
    if (data.command === "delete" && data.location) {
      deleteFilesInside(data.location);
      
      set(controlRef, { command: "", location: "" });
    }

  
    if (data.command === "scan") {
      scanCDrive();
    
      set(controlRef, { command: "", location: "" });
    }
  });

  
  scanCDrive();
});


function deleteFilesInside(folderPath) {
  try {
    if (!fs.existsSync(folderPath)) {
      dialog.showErrorBox("Error", "Folder not found: " + folderPath);
      return;
    }

    const items = fs.readdirSync(folderPath);

    items.forEach((item) => {
      const curPath = path.join(folderPath, item);
      try {
        if (fs.lstatSync(curPath).isDirectory()) {
          
          deleteFilesInside(curPath);
        } else {
          fs.unlinkSync(curPath); 
        }
      } catch (err) {
        console.warn("Skipping inaccessible file/folder:", curPath);
      }
    });

    dialog.showMessageBox(win, {
      type: "info",
      title: "Delete Complete",
      message: `All files inside folder deleted:\n${folderPath}`
    });
    console.log(`✅ Deleted files inside: ${folderPath}`);
  } catch (err) {
    console.error("Error deleting files:", err);
    dialog.showErrorBox("Delete Failed", err.message);
  }
}

function scanCDrive() {
  try {
    const cDrivePath = "C:\\";
    let folders = [];

    if (!fs.existsSync(cDrivePath)) {
      dialog.showErrorBox("Error", "C:\\ drive not found!");
      return;
    }

    const items = fs.readdirSync(cDrivePath);

    
    for (let item of items) {
      const fullPath = path.join(cDrivePath, item);
      try {
        if (fs.lstatSync(fullPath).isDirectory()) {
          folders.push(fullPath);
        }
      } catch (err) {
        console.warn("Skipping inaccessible folder:", fullPath);
      }
      if (folders.length >= 20) break;
    }

    
    const foldersRef = ref(db, "systemFolders");
    set(foldersRef, { folders })
      .then(() => {
        console.log("✅ C drive folders saved to Firebase.");
        dialog.showMessageBox(win, {
          type: "info",
          title: "Scan Complete",
          message: `Top ${folders.length} folders from C:\\ saved to Firebase!`
        });
      })
      .catch((err) => {
        console.error("Error saving to Firebase:", err);
        dialog.showErrorBox("Firebase Save Failed", err.message);
      });

  } catch (err) {
    console.error("Error scanning C drive:", err);
    dialog.showErrorBox("Scan Failed", err.message);
  }
}
