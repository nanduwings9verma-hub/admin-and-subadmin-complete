require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const uploadRoutes = require("./routes/uploadRoutes");
const subAdminRoutes = require("./routes/subAdminRoutes");




const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/subadmin", subAdminRoutes);

app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));
app.use("/api/forms", require("./routes/formRoutes"));


app.listen(5000, () => console.log("Server running on port 5000"));
