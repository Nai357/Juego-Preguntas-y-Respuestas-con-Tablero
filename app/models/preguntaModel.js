const mongoose = require('mongoose')

const preguntas = new mongoose.Schema ({
    id:Number,
    pregunta:String,
    opciones:[String],
    respuesta_correcta:Number
})

const preguntasSchema = new mongoose.Schema({
    arr:[preguntas]
})
const Pregunta = mongoose.model('Pregunta', preguntasSchema);

module.exports=Pregunta;