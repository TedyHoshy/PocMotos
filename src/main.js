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