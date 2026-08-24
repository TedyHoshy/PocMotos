const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv").config();
const path = require("path");

const app = express();

const mecanicosRoutes = require("./routes/mecanicos.routes.js");
const repuestosRoutes = require("./routes/repuestos.routes.js");
const reparacionesRoutes = require("./routes/reparaciones.routes.js");
const pathIdRoutes = require("./routes/pathid.routes.js");
const calculofinalRoutes = require("./routes/calculofinal.routes.js");

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

app.use("/pathid", pathIdRoutes);
app.use("/mecanicos", mecanicosRoutes);
app.use("/repuestos", repuestosRoutes);
app.use("/reparaciones", reparacionesRoutes);
app.use("/calculofinal", calculofinalRoutes);

if (require.main === module) {
    app.listen(PORT, () => {
        console.log("Estamos en linea en el puerto: http://localhost:" + PORT);
    });
}

module.exports = app;