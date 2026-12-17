import { app } from "./app";

const port = Number.parseInt(process.env.PORT ?? "3000", 10);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

app.listen(port, () => {
  // Avoid logging secrets or request payloads.
  console.log(`customer-api listening on port ${port}`);
});
