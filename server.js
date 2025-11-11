const express = require("express");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user")
const cookieParser = require("cookie-parser");
 

dotenv.config();
const app = express();

app.use(express.json()); 

app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes)

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
