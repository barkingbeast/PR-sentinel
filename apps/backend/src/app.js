import express from "express";
import cors from "cors";
import routes from "./routes/index.js"


const app = express();

app.use(

  cors({

    origin:

      "http://localhost:3000",
  })

);
app.use(express.json());
app.use("/api",routes);

app.get("/health", (req, res) => {
  res.json({
    success: true,

    message: "PR Sentinel Backend Running",
  });
});

export default app;
