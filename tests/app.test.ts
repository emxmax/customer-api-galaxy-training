import { afterAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app";

describe("customer-api", () => {
  const server = app.listen(0);

  afterAll(() => {
    server.close();
  });

  it("returns a healthy status", async () => {
    const response = await request(server).get("/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", service: "customer-api" });
  });

  it("returns a list of customers", async () => {
    const response = await request(server).get("/customers");
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    expect(response.body.data[0]).toHaveProperty("id");
  });

  it("returns a customer by id", async () => {
    const response = await request(server).get("/customers/cust-001");
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({
      id: "cust-001",
      name: "Ana Pérez",
      email: "ana@example.com",
    });
  });

  it("rejects a customer id with an invalid format", async () => {
    const response = await request(server).get("/customers/invalid");
    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: { code: "INVALID_ID", message: "Customer id must match cust-NNN" },
    });
  });

  it("returns not found for a valid customer id that does not exist", async () => {
    const response = await request(server).get("/customers/cust-999");
    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: { code: "NOT_FOUND", message: "Resource not found" },
    });
  });

  it("returns a consistent 404 response for unknown routes", async () => {
    const response = await request(server).get("/does-not-exist");
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});
