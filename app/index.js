const express = require ('express');
const path = require('path');
const mongoose = require('mongoose');
const http = require('http');  
const { Server } = require('socket.io');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;   

const juego = require('./controllers/juegoController.js')

const app = express();

app.use(express.json());  

const serv = http.createServer(app);
const io = new Server(serv); 

//Conectarse a mongoose usando MONGO_URI desde .env o fallback local
main().then(() => console.log('Conexion exitosa a la base de datos!')).catch(err => console.log('Error al conectarse a BBDD',err));
async function main() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/juego-preguntas-y-respuestas';
  await mongoose.connect(mongoUri);
}

//Middleware para archivos static
const project_dir = require('path').resolve(__dirname, '..'); 
app.use(express.static(path.join(project_dir,'public')))  

//Middleware para las rutas a los endpoints
const routesTest = require('./routes/routes.js');
app.use('/', routesTest);

//Conexion WS para el dado
io.on('connection', (socket) => {
  console.log('a user connected');

  socket.on('mensaje', ({num,id}) => {  
    let numero = Math.floor(Math.random() * 6) + 1;
    async function val(){
    let per = await juego.validarDado(num,id,numero)
    let ob=({partida:num,preg:per,id:id})
    io.emit('mensaje',ob);  
     }
    val()
  });

  socket.on('respuesta',({cod,resp,id})=>{
    async function res(){
      let valida = await juego.validarRespuesta(cod,resp,id)
      let objExitoFalla={cod:cod,id:id,valida:valida}
      io.emit('exitoFalla',objExitoFalla)
    }
    res()
  })

  socket.on('ficha',(fichaOb) =>{
    io.emit('ficha',fichaOb)
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

//Servidor con variable serv por WS
serv.listen(PORT, () => {
  console.log(`El servidor esta escuchando en el puerto ${PORT}..`)
})
