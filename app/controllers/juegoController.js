const Partida = require('../models/tableroModel.js');
const Pregunta = require('../models/preguntaModel.js');


async function validarDado(cod,id,numero){
    let aux ={num:9,jugador:{nombre:"",color:"",posicionDestino:0},pregunta:"Aún no hay suficientes jugadores inscriptos",opciones:[""]};
    const par = await Partida.findOne({codigoPartida:cod})
    if (par.completa ==2){
        const turno= par.jugadorActual 
        const jugadores = par.jugadores;
        let apreto

        if (jugadores[turno]._id == id){
            apreto=jugadores[turno];
            if(apreto.apreto == false){
                let ok= false;
                for(let i=0;i<jugadores.length;i++){
                    ok |= (apreto.posicion+numero == jugadores[i].posicion)
                }
                if(!ok){
                    par.dado=numero
                    const preg = await Pregunta.findById('6689c2419866c522394329df')
                    const lapregunta = preg.arr[par.preguntas[apreto.pregAct]]
                    aux.num=numero
                    aux.pregunta=lapregunta.pregunta
                    aux.opciones=lapregunta.opciones
                    aux.jugador.posicionDestino=apreto.posicion+numero
                    aux.jugador.color=apreto.color
                    aux.jugador.nombre=apreto.nombre
                    apreto.apreto = true
                    par.save()
                }
                else{
                    aux.num=10
                    aux.pregunta="Casilla ocupada, tire el dado nuevamente"
                    aux.opciones[0]=numero
                }
            }
            else {
                aux.pregunta="Debe responder la pregunta"
            }          
        }
        else {
            aux.pregunta="Aún no es su turno"
        }
    }
    return aux
}


async function validarRespuesta(cod,resp,id){
    const par = await Partida.findOne({codigoPartida:cod})
    let aux={correcta:false,avanza:0,proximoJugador:"",jugador:{nombre:"",color:"",posicionActual:0},exitoFalla:"Respuesta incorrecta"}
    const turno = par.jugadorActual 
    const jugadores = par.jugadores;
    const jugador=jugadores[turno]
    if(jugador._id ==id){
        if(jugador.apreto==true){
            const cant= jugadores.length
            if (turno<cant-1)
                par.jugadorActual++
            else   
                par.jugadorActual=0
            const preg = await Pregunta.findById('6689c2419866c522394329df')
            const estaPreg = preg.arr[par.preguntas[jugador.pregAct]]
            aux.jugador.posicionActual=jugador.posicion;
            aux.jugador.nombre=jugador.nombre;
            aux.jugador.color=jugador.color;
            aux.avanza=jugador.posicion+par.dado;
            if (estaPreg.opciones[estaPreg.respuesta_correcta] == resp){
                if(aux.avanza>21)
                    aux.avanza = 21
                jugador.posicion=aux.avanza
                jugador.pregAct++
                aux.correcta=true;
                if (aux.avanza<21)
                    aux.exitoFalla=`Respuesta correcta! Avanza a la casilla ${aux.avanza}.`
                else
                    aux.exitoFalla=`Ganador jugador ${jugador.nombre}!!!!!`
            }
            if(aux.avanza<21)
                jugadores[par.jugadorActual].apreto=false
           
            par.save()
        }
        else{
            aux.avanza =-1
            aux.exitoFalla="Debe tirar el dado para obtener su pregunta"
        }
    }
    aux.proximoJugador=jugadores[par.jugadorActual].nombre
    return aux
   
}

module.exports.validarRespuesta = validarRespuesta;
module.exports.validarDado = validarDado;
