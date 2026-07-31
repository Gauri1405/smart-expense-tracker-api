const request = require("supertest");
const app = require("../server");

describe("Expense Tracker API", () => {

    test("GET /expenses", async () => {
        const res = await request(app).get("/expenses");
        expect(res.statusCode).toBe(200);
    });

    test("GET /expenses/total", async () => {
        const res = await request(app).get("/expenses/total");
        expect(res.statusCode).toBe(200);
    });

    test("POST /expenses", async () => {
        const res = await request(app)
            .post("/expenses")
            .send({
                title: "Book",
                amount: 500,
                category: "Education",
                date: "2026-07-31"
            });

        expect(res.statusCode).toBe(201);
    });
  test("GET /expenses?category=Food", async () => {

    const res = await request(app).get("/expenses?category=Food");

    expect(res.statusCode).toBe(200);
});


test("POST /expenses with invalid amount", async () => {

    const res = await request(app)
        .post("/expenses")
        .send({
            title: "Invalid",
            amount: -10,
            category: "Food",
            date: "2026-07-31"
        });

    expect(res.statusCode).toBe(400);
});
  test("DELETE invalid expense", async () => {

    const res = await request(app)
        .delete("/expenses/invalid-id");

    expect(res.statusCode).toBe(404);
});

});