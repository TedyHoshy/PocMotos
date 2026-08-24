const express = require("express");
const z = require("zod");

const router = express.Router();
const pathIds = new Map();
let nextPathId = 1;
const pathIdSchema = z.object({
    name: z.string({ error: "name is required" }).trim().min(1, "name is required"),
    age: z.union([z.string(), z.number()]).optional(),
    phone: z.string().optional(),
    email: z.string().email("email must be valid").optional(),
    anio: z.union([z.string(), z.number()]).optional(),
    info: z.string().optional(),
});

router.get("/", (req, res) => res.json(Array.from(pathIds.values())));

router.post("/", (req, res) => {
    const result = pathIdSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    const id = String(nextPathId++);
    const record = { id, ...result.data };
    pathIds.set(id, record);
    return res.status(201).json({ ms: "datos de body", ...record });
});

router.get("/:id", (req, res) => {
    const record = pathIds.get(req.params.id);
    if (!record) return res.status(404).json({ error: "pathid not found" });
    return res.json({ ms: "datos de ID", ...record });
});

router.put("/:id", (req, res) => {
    if (!pathIds.has(req.params.id)) return res.status(404).json({ error: "pathid not found" });
    const result = pathIdSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ error: result.error.issues[0].message });

    const record = { id: req.params.id, ...result.data };
    pathIds.set(req.params.id, record);
    return res.json({ ms: "pathid updated", ...record });
});

router.delete("/:id", (req, res) => {
    if (!pathIds.delete(req.params.id)) return res.status(404).json({ error: "pathid not found" });
    return res.status(204).send();
});

module.exports = router;
