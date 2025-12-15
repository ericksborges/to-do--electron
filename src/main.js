const { app, BrowserWindow, nativeTheme, Menu, shell } = require ('electron');

function createWindow() {

    nativeTheme.themeSource = "dark"

    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,          
        }
    });


    Menu.setApplicationMenu(Menu.buildFromTemplate(templateMenu));

    win.loadFile('../src/app/index.html')
};


app.whenReady().then(  () => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on("window-all-closed", () =>{
    if(process.platform !== "darwin") app.quit();
})





// MENU

const templateMenu = [
  {
    label: "Arquivo",
    submenu: [
        {
        label: "Sair",
        click: () => app.quit(),
        accelerator: "Alt+F4",
        }
    ]
  },
  {
    label: "Exibir",
    submenu: [
        {
            label: "Recarregar",
            role: "reload",
        },
        {
            label: "Ferramentas do Desenvolvedor",
            role: "toggleDevTools", 
        },
        {
            type: "separator",
        },
        {
            label: "Aumentar zoom",
            role: "zoomIn"
        },
        {
            label: "Diminuir Zoom",
            role: "zoomOut"
        },
        {
            label:"Restaurar zoom padão",
            role: "resetZoom"
        },
        
    ] 
  },
  {
    label: "Ajuda",
    submenu:[
        {
            label: "Documentação",
            click: () => shell.openExternal("https://www.electronjs.org/docs/latest/"),
        }
    ]
  }  
]
