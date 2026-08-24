const express = require("express");
const {
    mecanicos,
    mecanicosFile,
    saveData,
    mecanicoSchema,
} = require("../dataStore.js");

const router = express.Router();

router.get("/", (req, res) => res.json(mecanicos));

router.post("/", (req, res) => {
    const result = mecanicoSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    const mecanico = { id: mecanicos.length, ...result.data };
    mecanicos.push(mecanico);
    saveData(mecanicosFile, mecanicos);
    return res.status(201).json(mecanico);
});

router.put("/:id", (req, res) => {
    const index = mecanicos.findIndex((item) => item.id === Number(req.params.id));
    const result = mecanicoSchema.safeParse(req.body);
    if (index === -1) return res.status(404).json({ error: "mecanico not found" });
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    mecanicos[index] = { id: mecanicos[index].id, ...result.data };
    saveData(mecanicosFile, mecanicos);
    return res.json(mecanicos[index]);
});

router.delete("/:id", (req, res) => {
    const index = mecanicos.findIndex((item) => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: "mecanico not found" });

    mecanicos.splice(index, 1);
    saveData(mecanicosFile, mecanicos);
    return res.status(204).send();
});

module.exports = router;
