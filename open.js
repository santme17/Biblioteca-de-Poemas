const { exec } = require("child_process");
const path = require("path");

const rutaArchivo = path.join(__dirname, "data", "archivo1.txt");

// El comando 'start' abre el archivo con el programa predeterminado en Windows
exec(`start "" "${rutaArchivo}"`, (error) => {
    if (error) {
        console.error("Error al abrir:", error);
        return;
    }
    console.log("Archivo abierto con el editor del sistema!");
});