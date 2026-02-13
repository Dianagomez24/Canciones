require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const Cancion = require("./models/cancion");

const app = express();


// CONFIG
app.set("view engine","ejs");

app.use(express.static("public"));

app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());


// CONEXION MONGO ATLAS
mongoose.connect(process.env.DB_URI)
.then(()=>console.log("MongoDB Atlas conectado"))
.catch(err=>console.log(err));


// VALIDACION SEGURA
function validar(nombre){

const regex=/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/;

return regex.test(nombre);

}


// RUTA PRINCIPAL
app.get("/", async(req,res)=>{

const canciones = await Cancion.find();

res.render("index",{canciones});

});


// CREAR
app.post("/crear", async(req,res)=>{

const nombre=req.body.nombre.trim();

if(!validar(nombre)){

return res.send("Solo letras permitidas");

}

await Cancion.create({nombre});

res.redirect("/");

});


// EDITAR
app.post("/editar/:id", async(req,res)=>{

const nombre=req.body.nombre.trim();

if(!validar(nombre)){

return res.send("Solo letras permitidas");

}

await Cancion.findByIdAndUpdate(req.params.id,{nombre});

res.redirect("/");

});


// ELIMINAR
app.get("/eliminar/:id", async(req,res)=>{

await Cancion.findByIdAndDelete(req.params.id);

res.redirect("/");

});


// SERVIDOR
app.listen(3000,()=>{

console.log("Servidor corriendo en http://localhost:3000");

});
