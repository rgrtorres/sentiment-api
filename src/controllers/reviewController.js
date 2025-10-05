import Review from "../models/Review.js";
import { analyzeSentiment } from "../services/sentiment.js";

export async function createReview(req, res) {
  try {
    const { productId, userId, text } = req.body;
    const sentiment = await analyzeSentiment(text);

    const review = await Review.create({ productId, userId, text, sentiment });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getProductStats(req, res) {
  try {
    const { productId } = req.params;
    const stats = await Review.aggregate([
      { $match: { productId } },
      { $group: { _id: "$sentiment", count: { $sum: 1 } } },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
