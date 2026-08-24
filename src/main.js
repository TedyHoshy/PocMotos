// instalaciones
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv").config();
const z = require("zod");

const { suma, calculoRepuestos, tarifaTotal } = require("./calculos.js");

// datos
const mecanicos = require("./datos/data.json");
const repuestos = require("./datos/repuestos.json");

// configs and middleware
const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const createUserSchema = z.object({
    name: z.string().min(1, "name is required"),
});

// RUTA - RES JSON - LOGICA

app.get("/", (req, res) => {
    res.json({
        ms: "Welcome to the jungle :D"
    });
});

// http://localhost:3000/pathid/1?anio=2026&info=hola%20a%20todos
app.get("/pathid/:id", (req, res) => {
    let id = req.params.id;
    let { anio, info } = req.query;
    res.json({
        "ms":"datos de ID",
        "id":id,
        "anio": anio,
        "informatiom": info
    });
});

app.post("/pathid", (req, res) => {
    let { name, age, phone, email } = req.body;
    res.json({
        "ms":"datos de body",
        "name": name,
        "age": age,
        "phone": phone,
        "email": email
    });
});

app.get("/calculofinal/:mecanico", (req, res) => {

    const mecanico = parseInt(req.params.mecanico);

    const calculorepuestos = calculoRepuestos(repuestos);

    const vhm = mecanicos[mecanico]["price_hour"];

    const final = tarifaTotal(vhm, 2.5, calculorepuestos);

    res.json({
        ms: "Resultado del calculo",
        mecanico: mecanicos[mecanico],
        res: final
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log("Estamos en linea en el puerto: http://localhost:" + PORT);
    });
}

module.exports = app;

module.exports = app;