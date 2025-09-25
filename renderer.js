const { ipcRenderer } = require("electron");

ipcRenderer.on("operation-result", (event, data) => {
  const status = document.getElementById("status");
  const log = document.getElementById("log");

  if (data.success) {
    status.textContent = `✅ Deleted files in: ${data.location}`;
  } else {
    status.textContent = `❌ Directory not found: ${data.location}`;
  }

  const p = document.createElement("p");
  p.textContent = `[${new Date().toLocaleTimeString()}] Command: ${data.command}, Location: ${data.location}, Success: ${data.success}`;
  log.appendChild(p);
});
