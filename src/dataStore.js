const fs = require("fs");
const path = require("path");
const z = require("zod");

const mecanicos = require("./datos/data.json");
const repuestos = require("./datos/repuestos.json");
const reparaciones = require("./datos/reparaciones.json");
const mecanicosFile = path.join(__dirname, "datos/data.json");
const repuestosFile = path.join(__dirname, "datos/repuestos.json");
const reparacionesFile = path.join(__dirname, "datos/reparaciones.json");

mecanicos.forEach((mecanico, index) => { mecanico.id = index; });
repuestos.forEach((repuesto, index) => { repuesto.id = index; });

const saveData = (file, data) => {
    fs.writeFileSync(file, JSON.stringify(data, null, 4) + "\n");
};

const mecanicoSchema = z.object({
    name: z.string({ error: "name is required" }).trim().min(1, "name is required"),
    level: z.string({ error: "level is required" }).trim().min(1, "level is required"),
    price_hour: z.coerce.number().positive("price_hour must be positive"),
});

const repuestoSchema = z.object({
    modelo: z.string({ error: "modelo is required" }).trim().min(1, "modelo is required"),
    repuesto: z.string({ error: "repuesto is required" }).trim().min(1, "repuesto is required"),
    precio: z.coerce.number().positive("precio must be positive"),
});

const reparacionSchema = z.object({
    mecanico: z.coerce.number().int().nonnegative(),
    tr: z.coerce.number().positive("tr must be positive"),
    repuestos: z.array(z.coerce.number().int().nonnegative()).default([]),
});

module.exports = {
    mecanicos,
    repuestos,
    reparaciones,
    mecanicosFile,
    repuestosFile,
    reparacionesFile,
    saveData,
    mecanicoSchema,
    repuestoSchema,
    reparacionSchema,
};
