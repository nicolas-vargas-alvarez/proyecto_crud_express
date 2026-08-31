const express = require('express');
require('dotenv').config();

const app = express();

const PUERTO = process.env.MIPUERTO || 3003;

// Permite recibir datos en formato JSON
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Rest Full con express');
});

app.get('/api/aprendices', (req, res) => {
    res.status(200).json({
        mensaje: 'lista aprendices'
    });
});

app.post('/api/aprendices', (req, res) => {
    const datosAprendiz = req.body;

    res.status(201).json({
        mensaje: 'Crear aprendiz',
        datos: datosAprendiz,
        estado_edad: datosAprendiz.edad >= 18 ? 'Mayor de edad' : 'Menor de edad'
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