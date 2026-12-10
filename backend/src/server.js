import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import employeeRouter from "./routes/employee.route.js";

connectDB();

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api", employeeRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
