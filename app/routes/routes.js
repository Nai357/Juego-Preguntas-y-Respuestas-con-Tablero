const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

const mongoose = require('mongoose');

const project_dir = require('path').resolve(__dirname, '../..'); 
const controller = require('../controllers/tableroController');

//Rutas
router.get('/', (req, res) => {
    res.sendFile(project_dir + '/views/ingreso.html');  
});

// Ruta GET  para nueva partida
router.get('/nueva-partida', (req, res) => {
    res.sendFile(path.join(project_dir, '/views/juego.html'));
});

// Ruta GET para generar un código aleatorio de 4 dígitos
router.get('/codigo-aleatorio', (req, res) => {
    const codigo = Math.floor(1000 + Math.random() * 9000); // para facilidad de testeo
  
    // Leer el archivo de partidas.JSON y agregar el nuevo código
    const partidasFilePath = path.join(project_dir, 'data', 'partidas.json');
    fs.readFile(partidasFilePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo de partidas:', err);
            res.status(500).send('Error al generar el código');
            return;
        }
  
        const partidas = JSON.parse(data);
        partidas.push({ codigo: codigo.toString() });
  
        fs.writeFile(partidasFilePath, JSON.stringify(partidas, null, 2), (err) => {
            if (err) {
                console.error('Error al escribir en el archivo de partidas:', err);
                res.status(500).send('Error al generar el código');
                return;
            }
  
            res.send(codigo.toString());
        });
    });
  });

// Ruta GET para generar número aleatorio para el dado
router.get('/generar_numero', (req, res) => {
  let numero = Math.floor(Math.random() * 6) + 1;
  res.json(numero);
});


//Para usar el controller de Partida
router.get('/validar_codigo/:codigo',controller.validar_codigo);
router.post('/guardarPartida',controller.guardarPartida);
router.get('/getTablero/:codigoPartida', controller.getTablero);
router.post('/agregarJugador/:codigoPartida', controller.agregarJugador);


module.exports = router;
