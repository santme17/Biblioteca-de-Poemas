
// FS/(SYNC)
// const fs = require('fs');

// try {
//     const data = fs.readFileSync('./data/archivo.txt','utf8')
//     console.log(data);

// } catch (error) {
//  console.error("error al leer el archivo", error)
    
// }
//Escritura 
// try {
//     fs.writeFileSync('.data/archivo1.txt','contenido del archvo probando')
//     console.log('archivo escrito con exito')

// } catch(error) {
//     console.error('error al escribir el archivo', error)
    
// }
// //sobrescribir
// try {
//     const contenidoAnterior =fs.readFileSync('./data/archivo1.txt','utf8');
//     console.log('---Contenido anterior:',contenidoAnterior);
    
//     const nuevoContenido = contenidoAnterior+'\n Este es el nuevo contenido'
//     fs.writeFileSync('./data/archivo1.txt',nuevoContenido)
//     console.log('archivo escrito con exito')

// } catch(error) {
//     console.error('error al escribir el archivo', error)
    
// }
//eliminar el archivo
// try {
//     fs.unlinkSync('./data/archivo1.txt');
//     console.log('archivo eliminado exitosamente');
    
// }catch(error){
//     console.error('error al eliminar el archivo',error)
// }
// //

// FS (SYNC)

const fs = require('fs');
const readline = require('readline');

const carpeta = './data';

// Crear carpeta si no existe
if (!fs.existsSync(carpeta)) {
    fs.mkdirSync(carpeta);
}

// 📌 POEMAS PREESTABLECIDOS
function crearPoemasIniciales() {
    const poemas = {
        Melancolia: `La lluvia no termina y el olor
        de la tierra mojada me recuerda los secretos antiguos`,

        vida: `Si un hombre tiene conciencia, sufrira por su error.Ese sera su castigo, asi como su prisión.`,

        Amar: `Amar es arder en un fuego que destruye
        y aun asi querer quedarse.`
    };

    for (let titulo in poemas) {
        const ruta = `${carpeta}/${titulo}.txt`;
        if (!fs.existsSync(ruta)) {
            fs.writeFileSync(ruta, poemas[titulo]);
        }
    }
}

// Crear poemas iniciales
crearPoemasIniciales();

// Crear interfaz
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 📌 MENÚ
function menu() {
    console.log('\n📚 --- LIBRERÍA DE POEMAS ---');
    console.log('1. Ver listado de poemas');
    console.log('2. Ingresar poema');
    console.log('3. Eliminar poema');
    console.log('4. Salir');

    rl.question('\nElige una opción: ', (opcion) => {

        if (opcion === '1') {
            listarPoemas();
        } 
        else if (opcion === '2') {
            ingresarPoema();
        } 
        else if (opcion === '3') {
            eliminarPoema();
        } 
        else if (opcion === '4') {
            console.log('👋 Hasta luego');
            rl.close();
        } 
        else {
            console.log('❌ Opción inválida');
            menu();
        }
    });
}

// 📌 LISTAR POEMAS
function listarPoemas() {
    try {
        const archivos = fs.readdirSync(carpeta);

        console.log('\n📜 Lista de poemas:');
        archivos.forEach((archivo, index) => {
            console.log(`${index + 1}. ${archivo.replace('.txt', '')}`);
        });

        rl.question('\n¿Quieres ver un poema? (si/no): ', (respuesta) => {

            if (respuesta.toLowerCase() === 'si') {

                rl.question('Escribe el nombre del poema: ', (nombre) => {
                    mostrarPoema(nombre);
                });

            } else {
                menu();
            }
        });

    } catch (error) {
        console.error('❌ Error al listar poemas', error);
        menu();
    }
}

// 📌 MOSTRAR POEMA
function mostrarPoema(nombre) {
    try {
        const data = fs.readFileSync(`${carpeta}/${nombre}.txt`, 'utf8');
        console.log('\n📖 --- POEMA ---\n');
        console.log(data);
    } catch (error) {
        console.error('❌ El poema no existe');
    }

    menu();
}

// 📌 INGRESAR POEMA
function ingresarPoema() {
    rl.question('Título del poema: ', (titulo) => {

        rl.question('Contenido del poema: ', (contenido) => {

            try {
                fs.writeFileSync(`${carpeta}/${titulo}.txt`, contenido);
                console.log('✅ Poema guardado correctamente');
            } catch (error) {
                console.error('❌ Error al guardar el poema', error);
            }

            menu();
        });
    });
}

// 📌 ELIMINAR POEMA
function eliminarPoema() {
    rl.question('Nombre del poema a eliminar: ', (nombre) => {

        try {
            fs.unlinkSync(`${carpeta}/${nombre}.txt`);
            console.log('🗑️ Poema eliminado correctamente');
        } catch (error) {
            console.error('❌ El poema no existe');
        }

        menu();
    });
}

// Iniciar programa
menu();