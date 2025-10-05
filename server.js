import dotenv from 'dotenv'
import mongoose from 'mongoose';
import express from "express";
import reviewRoutes from "./src/routes/reviews.js";
dotenv.config()

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use("/api/reviews", reviewRoutes);

app.listen(port, () =>
    console.log(`Server running on port ${port}`)
)

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB connected")

    app.listen(port, () => 
        console.log(`Server running on port ${port}`)
    )
}).catch(error => console.error(error))