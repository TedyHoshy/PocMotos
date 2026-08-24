const express = require("express");
const { calculoRepuestos, tarifaTotal } = require("../calculos.js");
const {
    mecanicos,
    repuestos,
    reparaciones,
    reparacionesFile,
    saveData,
    reparacionSchema,
} = require("../dataStore.js");

const router = express.Router();

router.get("/", (req, res) => res.json(reparaciones));

const saveRepair = (req, res, index = null) => {
    const result = reparacionSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    const mecanico = mecanicos.find((item) => item.id === result.data.mecanico);
    if (!mecanico) return res.status(404).json({ error: "mecanico not found" });

    const repuestosUsados = repuestos.filter((item) => result.data.repuestos.includes(item.id));
    const cr = calculoRepuestos(repuestosUsados);
    const total = tarifaTotal(mecanico.price_hour, result.data.tr, cr);
    const reparacion = {
        id: index === null ? reparaciones.length : reparaciones[index].id,
        mecanico_id: mecanico.id,
        mecanico: mecanico.name,
        vhm: mecanico.price_hour,
        tr: result.data.tr,
        cr,
        total,
        repuestos: repuestosUsados,
    };
    if (index === null) reparaciones.push(reparacion);
    else reparaciones[index] = reparacion;
    saveData(reparacionesFile, reparaciones);

    return res.status(index === null ? 201 : 200).json(reparacion);
};

router.post("/", (req, res) => saveRepair(req, res));

router.put("/:id", (req, res) => {
    const index = reparaciones.findIndex((item) => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: "reparacion not found" });
    return saveRepair(req, res, index);
});

router.delete("/:id", (req, res) => {
    const index = reparaciones.findIndex((item) => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: "reparacion not found" });

    reparaciones.splice(index, 1);
    saveData(reparacionesFile, reparaciones);
    return res.status(204).send();
});

module.exports = router;
