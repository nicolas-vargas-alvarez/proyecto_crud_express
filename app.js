const { error } = require('console');
const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.urlencoded({extended : true}))

const PUERTO = process.env.MIPUERTO || 3003;


//libreria
const sistemaArchivo = require('fs')
const ruta = require ('path');
const { json } = require('stream/consumers');
const rutaMiArchivo = ruta.join(__dirname,"datos.json")
const multer = require('multer')
//Almacenamiento
const almacen = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, "misImagenes/")
    },
    filename: (req, file, cb) => {
        const extension = ruta.extname(file.originalname)
        cb(null,`${Date.now()}${extension}`)
    }
})
const subir = multer({
    storage: almacen
})
// Permite recibir datos en formato JSON
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Rest Full con express');
});

app.get('/api/aprendices', (req, res) => {
    //res.status(200).json({
        //mensaje: 'lista aprendice'
        sistemaArchivo.readFile(rutaMiArchivo, "UTF-8",(error, datos)=>{
            if (error) {res.status(500).json({Error:"No se puede leer el archivo"})}
            const listaAprendices = JSON.parse (datos)
            res.status(200).json({Listado: listaAprendices})
        })
   // });
});

app.post("/api/aprendices", subir.single("imagen"),(req, res) => {
  const datosAprendiz = req.body;
  datosAprendiz.imagen = req.file?`/misImagenes/${req.file.filename}`  :"sin imagen"
  sistemaArchivo.readFile(rutaMiArchivo, "UTF-8", (error, datos) => {
    if (error) {
      return res.status(500).json({
        Error: "No se puede leer el archivo",
      });
    }
    const listaAprendices = JSON.parse(datos);
    listaAprendices.push(datosAprendiz);
    sistemaArchivo.writeFile(
      rutaMiArchivo,
      JSON.stringify(listaAprendices, null, 2),
      (error) => {
        if (error) {
          return res.status(500).json({
            error: "No se puede escribir el file",
          });
        }
        res.status(200).json({
          mensaje: "creado",
          datosAprendiz,
        });
      },
    );
  });
});


app.put('/api/aprendices/:id_aprendices', (req, res) => {
    const id = req.params.id_aprendices;

    res.status(200).json({
        mensaje: 'Actualizar Aprendiz',
        id_aprendiz: id
    });
});

app.delete('/api/aprendices/:id_aprendices', (req, res) => {
    const id = req.params.id_aprendices;

    res.status(200).json({
        mensaje: 'Eliminado',
        id_aprendiz: id
    });
});

app.listen(PUERTO, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PUERTO}`);
});