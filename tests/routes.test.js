const request = require("supertest");
const app = require("../app");
const { loginAs } = require("./helpers/session");

describe("API Health & Auth", () => {
    test("GET /health responds with database connected", async () => {
        const res = await request(app).get("/health");
        expect([200, 503]).toContain(res.status);
        expect(res.body.checks.database).toBe("connected");
    });

    test("POST /api/auth/login rejects wrong password", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: "s1@my.cspc.edu.ph", password: "wrong-password" });
        expect(res.status).toBe(401);
    });

    test("POST /api/auth/login succeeds with seeded student account", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: "s1@my.cspc.edu.ph", password: "test-password" });
        expect(res.status).toBe(200);
    });

    test("GET /api/reservations rejects unauthenticated requests", async () => {
        const res = await request(app).get("/api/reservations");
        expect(res.status).toBe(401);
    });

    test("Unknown route returns 404 JSON", async () => {
        const res = await request(app).get("/api/does-not-exist");
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Route not found.");
    });

    test("Student 2 cannot access Student 1's reservation", async () => {
        const s2 = await loginAs("s2@my.cspc.edu.ph");
        const res = await s2.get("/api/reservations/7");
        expect([403, 404]).toContain(res.status);
    });
});