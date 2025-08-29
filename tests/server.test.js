const request = require("supertest");
const app = require("../server");

// register.test.js
jest.mock("../models/User");
const User = require("../models/User");

test("should register a new user", async () => {
  User.create.mockResolvedValue({
    username: "arun",
    email: "arun@example.com",
    password: "hashed123",
    _id: "mocked_id"
  });

  const res = await request(app)
    .post("/auth/register")
    .send({ username: "arun", email: "arun@example.com", password: "123456" });

  expect(res.status).toBe(201);
  expect(res.body.saveduser.username).toBe("arun"); // ✅ test passes
});

