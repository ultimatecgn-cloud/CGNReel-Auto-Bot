const {app,BrowserWindow}=require('electron');
function create(){const w=new BrowserWindow({width:1400,height:900});w.loadURL('http://localhost:5173');}
app.whenReady().then(create);