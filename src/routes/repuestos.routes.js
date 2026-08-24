const express = require("express");
const {
    repuestos,
    repuestosFile,
    saveData,
    repuestoSchema,
} = require("../dataStore.js");

const router = express.Router();

router.get("/", (req, res) => res.json(repuestos));

router.post("/", (req, res) => {
    const result = repuestoSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    const repuesto = { id: repuestos.length, ...result.data };
    repuestos.push(repuesto);
    saveData(repuestosFile, repuestos);
    return res.status(201).json(repuesto);
});

router.put("/:id", (req, res) => {
    const index = repuestos.findIndex((item) => item.id === Number(req.params.id));
    const result = repuestoSchema.safeParse(req.body);
    if (index === -1) return res.status(404).json({ error: "repuesto not found" });
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    repuestos[index] = { id: repuestos[index].id, ...result.data };
    saveData(repuestosFile, repuestos);
    return res.json(repuestos[index]);
});

router.delete("/:id", (req, res) => {
    const index = repuestos.findIndex((item) => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: "repuesto not found" });

    repuestos.splice(index, 1);
    saveData(repuestosFile, repuestos);
    return res.status(204).send();
});

module.exports = router;
