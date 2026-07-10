import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "./api";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  async function fetchProduct() {
    try {
      setLoading(true);
      setError("");

      const data = await getProductById(id);

      setProduct(data);
    } catch (error) {
      console.error(error);
      setError("Failed to load product.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <h2 className="status">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="status">{error}</h2>;
  }

  return (
    <main className="container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-card">
        {/* Left */}

        <div className="detail-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        {/* Right */}

        <div className="detail-info">
          <h1>{product.title}</h1>

          <div className="price-rating">
            <h2>${product.price}</h2>

            <span className="detail-rating">⭐ {product.rating}</span>
          </div>

          <div className="product-meta">
            <p>
              <strong>Brand:</strong> {product.brand}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>
          </div>

          <hr />

          <div className="description">
            <h3>Description</h3>

            <p>{product.description}</p>
          </div>

          {product.reviews?.length > 0 && (
            <>
              <hr />

              <div className="reviews">
                <h3>Reviews</h3>

                {product.reviews.map((review, index) => (
                  <div key={index} className="review-card">
                    <h4>
                      {review.reviewerName}

                      <span>⭐ {review.rating}</span>
                    </h4>

                    <p>{review.comment}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
