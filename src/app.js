import express from "express";
import cors from "cors";
import notFoundMiddleware from "./middlewares/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import routes from "./routes/index.js";

const app = express();

// Request body parse middleware
app.use(express.json());

app.use(cors());

app.get("/", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Student LMS API is running",
  });
});

app.use("/api/v1", routes);

// check unknown routes middleware
app.use(notFoundMiddleware);

// error middleware
app.use(errorMiddleware);

export default app;
