import React, { useEffect, useState } from "react";
import axios from "axios";
import { Star, User, Trash2 } from "lucide-react";
import toast from "react-hot-toast"; // Assuming you use toast for alerts

const ProductReviews = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Fetch Reviews
  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/reviews/${productId}`);
      setReviews(response.data);
    } catch (error) {
      console.error("Failed to load reviews", error);
    }
  };

  useEffect(() => {
    if (productId) {
      fetchReviews();
    }
  }, [productId]);

  // 2. Submit Review
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please select a star rating");
      return;
    }
    setLoading(true);

    const reviewData = {
      productId: productId,
      rating: rating,
      comment: comment,
      userEmail: "user@example.com", // Replace with actual user info from your Auth Context
    };

    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/reviews`, reviewData);
      toast.success("Review added!");
      setComment("");
      setRating(0);
      fetchReviews(); // Refresh list
    } catch (error) {
      toast.error("Failed to add review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 max-w-4xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Customer Reviews</h2>

      {/* --- ADD REVIEW FORM --- */}
      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8">
        <h3 className="font-semibold text-lg mb-4">Write a Review</h3>
        
        {/* Star Selector */}
        <div className="flex gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="transition-transform hover:scale-110 focus:outline-none"
            >
              <Star
                size={24}
                fill={star <= rating ? "#FBBF24" : "none"} // Yellow fill if selected
                className={star <= rating ? "text-yellow-400" : "text-gray-300"}
              />
            </button>
          ))}
        </div>

        {/* Comment Input */}
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
          rows="3"
          placeholder="Share your thoughts on this product..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="mt-4 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Post Review"}
          </button>
        </div>
      </div>

      {/* --- REVIEWS LIST --- */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <p className="text-gray-500 italic text-center py-4">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="border-b border-gray-100 pb-6 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                    <User size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{review.userEmail}</p>
                    <p className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString()}</p>
                  </div>
                </div>
                {/* Star Display */}
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < review.rating ? "#FBBF24" : "none"}
                      className={i < review.rating ? "text-yellow-400" : "text-gray-200"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mt-2">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviews;