
import express from "express";
import { createServer } from "http";

const app = express();

app.use(express.json());

const httpServer = createServer(app);


app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "live-presence",
  });
});


httpServer.listen(3000, () => {
  console.log("Server running on port 3000");
});
