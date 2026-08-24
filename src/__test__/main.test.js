const app = require("../main.js");
const request = require("supertest");

const {
    suma,
    calculoRepuestos,
    tarifaTotal
} = require("../calculos.js");

const repuestos = require("../datos/repuestos.json");
const mecanicos = require("../datos/data.json");

describe("Health", () => {

    it("test para ver si corre jest", async () => {
        expect(1).toEqual(1);
    });

    it("suma de dos numeros", async () => {
        const suma1 = suma(1, 3);
        expect(suma1).toEqual(4);
    });

    it("Prueba unitaria Calculo Repuestos", async () => {
        const calculo = calculoRepuestos(repuestos);

        expect(calculo).toEqual(repuestos.reduce((total, repuesto) => total + repuesto.precio, 0));
    });

    it("Prueba unitaria Tarifa Total", async () => {
        const cr = calculoRepuestos(repuestos);

        const vhm = mecanicos[1]["price_hour"];

        const final = tarifaTotal(vhm, 2.5, cr);

        expect(final).toEqual((vhm * 2.5) + cr);
    });

});

describe("CRUD /pathid", () => {

    it("crea, lista, consulta, actualiza y elimina un registro", async () => {
        const data = {
            name: "Ana",
            age: 28,
            phone: "3001234567",
            email: "ana@example.com",
            anio: 2026,
            info: "cliente"
        };

        const createResponse = await request(app)
            .post("/pathid")
            .send(data);

        expect(createResponse.status).toBe(201);
        expect(createResponse.body).toMatchObject(data);

        const { id } = createResponse.body;
        const listResponse = await request(app).get("/pathid");
        expect(listResponse.body).toEqual(
            expect.arrayContaining([expect.objectContaining({ id, name: "Ana" })])
        );

        const getResponse = await request(app).get(`/pathid/${id}`);
        expect(getResponse.status).toBe(200);
        expect(getResponse.body).toMatchObject({ id, name: "Ana" });

        const updateResponse = await request(app)
            .put(`/pathid/${id}`)
            .send({ ...data, name: "Ana Maria" });
        expect(updateResponse.status).toBe(200);
        expect(updateResponse.body.name).toBe("Ana Maria");

        const deleteResponse = await request(app).delete(`/pathid/${id}`);
        expect(deleteResponse.status).toBe(204);

        const missingResponse = await request(app).get(`/pathid/${id}`);
        expect(missingResponse.status).toBe(404);
    });

    it("rechaza crear un registro sin nombre", async () => {
        const response = await request(app)
            .post("/pathid")
            .send({ age: 28 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("name is required");
    });
});

describe("POST /reparaciones", () => {

    it("calcula VHM, TR, CR y total", async () => {
        const response = await request(app)
            .post("/reparaciones")
            .send({ mecanico: mecanicos[1].id, tr: 2.5, repuestos: [repuestos[0].id, repuestos[1].id] });

        const cr = repuestos[0].precio + repuestos[1].precio;
        expect(response.status).toBe(201);
        expect(response.body).toMatchObject({
            vhm: mecanicos[1].price_hour,
            tr: 2.5,
            cr,
            total: mecanicos[1].price_hour * 2.5 + cr
        });

        await request(app).delete(`/reparaciones/${response.body.id}`);
    });
});