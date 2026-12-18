import express, { type Request, type Response } from "express";

export const app = express();
app.use(express.json());

type Customer = {
  id: string;
  name: string;
  email: string;
};

// In-memory sample data only. Replace with a repository/data-access layer for real use.
const customers: Customer[] = [
  { id: "cust-001", name: "Ana Pérez", email: "ana@example.com" },
  { id: "cust-002", name: "Luis Torres", email: "luis@example.com" },
];

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok", service: "customer-api" });
});

app.get("/customers", (_req: Request, res: Response) => {
  res.status(200).json({ data: customers });
});

app.get("/customers/:id", (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;

  if (!/^cust-\d{3}$/.test(id)) {
    res.status(400).json({
      error: { code: "INVALID_ID", message: "Customer id must match cust-NNN" },
    });
    return;
  }

  const customer = customers.find((item) => item.id === id);
  if (!customer) {
    res.status(404).json({ error: { code: "NOT_FOUND", message: "Resource not found" } });
    return;
  }

  res.status(200).json({ data: customer });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: { code: "NOT_FOUND", message: "Resource not found" } });
});
