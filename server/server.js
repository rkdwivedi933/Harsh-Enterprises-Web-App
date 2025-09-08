const express = require('express');
require('dotenv').config();
const cors = require('cors');
const mongoose = require('mongoose');

const contactRouter = require('./App/routes/web/contactRoutes');
const checkOutRouter = require('./App/routes/web/checkOutRoutes');
const authRoutes = require("./App/routes/web/userAuthRoutes");

const app = express();

app.use(express.json());
app.use(cors());

// routes
app.use('/api/website/contactUs', contactRouter);
app.use('/api/website/checkOut', checkOutRouter);
app.use("/api/website/auth", authRoutes);

// connect mongoose
mongoose.connect(process.env.MONGO_URI, {})
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(" MongoDB Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
