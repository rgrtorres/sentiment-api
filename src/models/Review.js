import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    productId: String,
    userId: String,
    text: String,
    sentiment: String
}, { timestamps: true })

export default mongoose.model("Review", reviewSchema)