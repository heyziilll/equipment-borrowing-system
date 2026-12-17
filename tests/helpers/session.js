const request = require("supertest");
const app = require("../../app");

// Returns an agent (keeps cookies) that is already logged in.
async function loginAs(email, password = "test-password") {
    const agent = request.agent(app);
    const res = await agent
        .post("/api/auth/login")
        .send({ email, password });

    if (![200, 302, 303].includes(res.status)) {
        throw new Error(`Login failed for ${email} (status ${res.status}): ${JSON.stringify(res.body)}`);
    }
    return agent;
}

module.exports = { loginAs };