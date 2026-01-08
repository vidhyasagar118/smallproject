import express from "express";
import cors from "cors";

const app = express();
const port = 3000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // or the port your React app runs on
  methods: ["GET", "POST"],
}));
app.use(express.json()); // parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // parse form-urlencoded bodies

// Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/", (req, res) => {
  console.log("Received POST data:", req.body); // ✅ Correct way
  res.send("Hello from POST!");
});

// Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
