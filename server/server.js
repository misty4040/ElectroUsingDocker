require("dotenv").config();
const express = require('express')

const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const payloadRoutes = require("./routes/payloadroutes.js");

const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  "http://127.0.0.1:5175",
  "https://electro-using-docker-6m25ofxq4-misty-sonis-projects.vercel.app"
];

// Middleware
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, origin || true);
    }

    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/payload", payloadRoutes);

// router.post("/custom-systems", auth, async (req, res) => {
//   try {
//     console.log("reached server");
//     const userId = req.user.id;   // from JWT middleware

//     // 1. Create new system document
//     const system = await CustomSystem.create(req.body);

//     // 2. Attach system ID to user
//     await User.findByIdAndUpdate(userId, {
//       $push: { customSystems: system._id }
//     });

//     res.json({
//       message: "Custom system saved successfully",
//       system
//     });

//   } catch (err) {
//     console.error(err)
//     res.status(500).json({ error: "Failed to save system" });
//   }
// });


app.listen(PORT,()=>{console.log(`server started on port ${PORT}`) })
