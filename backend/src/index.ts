import express from "express";
import cors from "cors";
import routes from "./routes";
import { createSchema } from "./schema";

const app = express();

app.use(cors()); // 👈 VERY IMPORTANT
app.use(express.json());

createSchema();
app.use("/api", routes);

app.listen(3001, () => {
  console.log("🚀 Backend running on http://localhost:3001");
});
