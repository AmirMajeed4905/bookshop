import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./routes.js";
// import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api", routes);

// Health check
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Error middleware (LAST)
// app.use(errorHandler);

export default app;
