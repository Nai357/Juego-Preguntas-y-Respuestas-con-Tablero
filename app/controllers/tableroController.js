
const Partida = require('../models/tableroModel.js');
const Pregunta = require('../models/preguntaModel.js');

var controller = {
    // Función para guardar tablero solamente con código de partida
    guardarPartida: async (req, res) => {
        try {
            var codigo = req.body.codigo;  

            if (!codigo) {
                return res.status(400).send('Código de partida no proporcionado.');
            }

            var tab = new Partida();
            tab.codigoPartida = codigo;
            tab.jugadorActual=0;
            tab.preguntaActual=0;
            tab.dado=0;
            tab.completa=1;
            await tab.save(); 

            res.status(200).send('Partida guardada correctamente.');
            console.log('Partida guardada correctamente.');
        } catch (err) {
            console.error('Error al guardar la partida:', err);
            res.status(500).send('Error al guardar la partida');
        }
    },
    // Función para obtener un tablero según el código de partida
    getTablero: async (req, res) => {
        try {
            const codigoPartida = req.params.codigoPartida;  // Obtener el código de partida de los parámetros de la ruta

            const resultado = await Partida.findOne({ codigoPartida });
            if (!resultado) {
                return res.status(404).json({
                    status: 'error',
                    mensaje: 'No se encontró el tablero con el código de partida proporcionado'
                });
            }
            res.status(200).json({
                status: 'success',
                mensaje: resultado
            });
        } catch (err) {
            console.error('Error al obtener el tablero:', err);
            res.status(500).json({
                status: 'error',
                mensaje: 'Error al obtener el tablero'
            });
        }
    },
     // Función para agregar un jugador a un tablero existente
     agregarJugador: async (req, res) => {
        try {
            const codigoPartida = req.params.codigoPartida;
            const { nombre, color } = req.body;
            const partida = await Partida.findOne({ codigoPartida });

            if (!partida) {
                return res.status(404).json({
                    status: 'error',
                    mensaje: 'No se encontró el tablero con el código de partida proporcionado'
                });
            }
            if(partida.completa == 2){
                // Crear un nuevo jugador
                let cant = partida.jugadores.length;
                const nuevoJugador = { nombre, color, posicion: 0,apreto:true,pregAct:0 };
                if (cant < 2){
                    let ok=false
                    for(let i =0;i<cant;i++)
                        ok |= partida.jugadores[i].color == color;
                    // Agregar el nuevo jugador al tablero
                    if (!ok){
                        partida.jugadores.push(nuevoJugador);
                        let pepe="";
                        if(cant==1){
                            const pregun = await Pregunta.findById('6689c2419866c522394329df');
                            const cantidadPreguntas = pregun.arr.length;
                            for (let i=0; i<cantidadPreguntas;i++){
                                partida.preguntas.push(i)
                            }
                            for(let i=partida.preguntas.length-1 ;i>0;i-- ){
                                const j = Math.floor(Math.random()*(i+1));
                                [partida.preguntas[i],partida.preguntas[j]] = [partida.preguntas[j],partida.preguntas[i]];
                            }
                            pepe=partida.jugadores[0].nombre
                            partida.jugadores[cant].pregAct=20
                            partida.jugadores[0].apreto=false}
                        const savedplayer = await partida.save();
                        res.status(200).json({
                            status: 'success',
                            mensaje: 'Jugador agregado correctamente',
                            id_jugador:savedplayer.jugadores[cant]._id,
                            nom:pepe
                        })
                    }else{
                        return res.status(406).json({
                            status: 'error',
                            mensaje: 'color de ficha ya existente'
                        });
                }
                }else{  //Else del limite
                    return res.status(401).json({
                        status: 'error',
                        mensaje: 'limite de jugadores alcanzado, cree una nueva partida'
                    });
                }
            }
            else{  //Else de falta jugador
                return res.status(401).json({
                    status: 'error',
                    mensaje: 'Espere a un segundo jugador para sumarse '
                });
            }
        } catch (err) {
            console.error('Error al agregar el jugador:', err);
            res.status(500).json({
                status: 'error',
                mensaje: 'Error al agregar el jugador'
            });
        }
    },
    validar_codigo: async (req, res) => {
        try {
            const codigoPartida = req.params.codigo;  // Obtener el código de partida de los parámetros de la ruta

            const resultado = await Partida.findOne({codigoPartida});
            if (!resultado) {
                return res.status(404).json({
                    valido :false,
                    mensaje: 'No se encontró el tablero con el código de partida proporcionado'
                });
            }
            if ((resultado.jugadores.length < 2) && (resultado.completa<2)) {
                console.log(`Código válido: ${codigoPartida}`);
                resultado.completa++
                resultado.save()
                res.json({
                 valido: true});
            } else {
                res.json({ 
                valido: false,
                 mensaje:'Partida completa'});
            }
        } catch (err) {
            console.error('Error al obtener el tablero:', err);
            res.status(500).json({
                status: 'error',
                mensaje: 'Error al obtener el tablero'
            });
        }
    }
    
}

module.exports=controller;