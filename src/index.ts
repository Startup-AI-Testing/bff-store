import express from "express";
import cors from "cors";
import storeRoutes from "./routes/storeRoutes";

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "bff-store" });
});

app.use("/bff", storeRoutes);

app.listen(PORT, () => {
  console.log(`bff-store running on port ${PORT}`);
  console.log(`Proxying to api-orders at: ${process.env.API_ORDERS_URL || "http://localhost:3001"}`);
});

export default app;
