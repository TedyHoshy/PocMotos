// instalaciones
const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv").config()
const z = require("zod")


// datos
const mecanicos = require("./datos/data.json")
const repuestos = require("./datos/repuestos.json")

// configs and middleware
const app = express()
PORT = process.env.PORT || 3000; 

app.use(cors()); // linea de configuración a cors
app.use(express.json()); // linea de configuración de json

const createUserSchema = z.object({ // linea de configuración del z
    name: z.string().min(1, 'name is required'),
});

// body o routes POC (PRUEBA DE CONCEPTO)

calculoRepuestos = (x) => {
    let iterando = 0
    for (const itera of x) {
        iterando += itera["precio"]
    }
    return iterando
}

tarifaTotal = (vhm, th, cr) => {
    return (vhm * th) + cr
}

// RUTA - RES JSON - LOGICA
app.get("/", (req, res) => {
    res.json({"ms": "Welcome to the jungle :D"})
})

app.get("/calculofinal/:mecanico", (req, res) => {
    mecanico = parseInt( req.params.mecanico )
    calculorepuestos = calculoRepuestos(repuestos);
    vhm = mecanicos[mecanico]["price_hour"]
    final = tarifaTotal(vhm, 2.5, calculorepuestos) 
    res.json({
        "ms": "Resultado del calculo",
        "mecanico": mecanicos[mecanico],
        "res": final
    })
})


app.listen(PORT, () => {
    console.log("Estamos en linea en el puerto: http://localhost:" + PORT);
})


module.exports = app; 
