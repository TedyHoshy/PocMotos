const express = require("express");
const { calculoRepuestos, tarifaTotal } = require("../calculos.js");
const { mecanicos, repuestos } = require("../dataStore.js");

const router = express.Router();

router.get("/:mecanico", (req, res) => {
    const mecanico = mecanicos.find((item) => item.id === parseInt(req.params.mecanico));
    if (!mecanico) return res.status(404).json({ error: "mecanico not found" });

    const calculorepuestos = calculoRepuestos(repuestos);
    const final = tarifaTotal(mecanico.price_hour, 2.5, calculorepuestos);
    return res.json({ ms: "Resultado del calculo", mecanico, res: final });
});

module.exports = router;
