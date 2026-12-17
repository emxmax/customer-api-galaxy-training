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

  it("returns a consistent 404 response for unknown routes", async () => {
    const response = await request(server).get("/does-not-exist");
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});
