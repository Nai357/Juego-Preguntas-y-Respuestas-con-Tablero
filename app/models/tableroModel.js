const mongoose = require('mongoose');
const Schema=mongoose.Schema;

// Definición del esquema para los tableros
const jugadorSchema=new mongoose.Schema({  
  nombre:String,
  color: String,
  posicion: Number,
  pregAct:Number,
  apreto:Boolean
});

const tableroSchema = new Schema({
  codigoPartida: Number,
  jugadores: [jugadorSchema],  
  jugadorActual: Number,
  preguntas: [Number], 
  preguntaActual:Number, 
  dado:Number,
  completa:Number
});

// Modelo basado en el esquema del tablero
const Partida = mongoose.model('Tablero', tableroSchema);

module.exports=Partida;
