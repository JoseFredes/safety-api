import { Hono } from "hono";
import { cors } from "hono/cors";
import routes from "./api/routes";

const app = new Hono();

app.use("*", cors());
app.route("/", routes);

app.get("/", (c) => c.json({ name: "safety-api", status: "ok" }));

export default app;
