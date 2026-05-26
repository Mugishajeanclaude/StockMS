const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDb = require("./conf/Connection");

dotenv.config();

const PORT = process.env.PORT || 3000;
const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");
const stockinRoutes = require("./routes/stockinRoutes");
const stockoutRoutes = require("./routes/stockoutRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());


connectDb();

//Routes
app.use('/api/users', userRoutes)
app.use('/api/items', itemRoutes)
app.use('/api/stockin', stockinRoutes)
app.use('/api/stockout', stockoutRoutes)
app.use('/api/auth', authRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});