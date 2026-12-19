const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const APP_URL = "https://najmul00723.github.io/shastha-niloy/";
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 900, minHeight: 600,
    title: "স্বাস্থ্য নিলয় — রোগীর হিসাব ও ডিজিটাল হালখাতা",
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  win.loadURL(APP_URL).catch(() => win.loadFile(path.join(__dirname, "app.html")));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
