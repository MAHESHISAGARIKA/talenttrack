const request = require("supertest");
const app = require("../src/app");

describe("Auth Validation", () => {
  it("should reject registration with invalid email", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "wrong-email",
        password: "123456",
        role: "student"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Validation failed");
  });

  it("should reject registration with short password", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@gmail.com",
        password: "123",
        role: "student"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it("should reject login without password", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@gmail.com"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });
});