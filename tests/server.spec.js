const request = require("supertest");
const server = require("../index");


describe("Operaciones CRUD de cafes", () => {

    //1
        it("GET /cafes devuelve 200 y un arreglo con mínimo un objeto", async () => {
        const { statusCode, body } = await request(server).get("/cafes").send()

        expect(statusCode).toBe(200)
        expect(body).toBeInstanceOf(Array)
        expect(body.length).toBeGreaterThan(0)
    })

    //2
    it("DELETE /cafes/:id devuelve 404 si el café no existe", async () => {
    const jwt = "token-falso"
    const idInexistente = 222 //Elegir id que no exista ejemplo 222

    const response = await request(server)
        .delete(`/cafes/${idInexistente}`)
        .set("Authorization", jwt)
        .send()

    expect(response.statusCode).toBe(404)
    })

    //3
    it("POST /cafes agrega un nuevo café y devuelve 201", async () => {
    const id = Math.floor(Math.random() * 9999) //Crear un objeto nuevoCafe con id aleatorio para evitar colisiones
    const nuevoCafe = { id, nombre: "Probando cafés" }

    const response = await request(server)
        .post("/cafes")
        .send(nuevoCafe)

    expect(response.statusCode).toBe(201)
    expect(response.body).toContainEqual(nuevoCafe) //El servidor devuelve el array completo y confirmamos que incluye el objeto enviado
    })

    //4
    it("PUT /cafes/:id devuelve 400 si el id del payload no coincide", async () => {
    const cafeActualizado = {
        id: 100, //Elegir un id diferente al de la URL
        nombre: "Café para el testing"
    }

    const response = await request(server)
        .put("/cafes/101")
        .send(cafeActualizado)

    expect(response.statusCode).toBe(400)
    })




});


