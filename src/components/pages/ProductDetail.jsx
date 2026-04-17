import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import './ProductDetail.css';

const ProductDetail = () => {

const { source, id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const snap = await getDoc(doc(db, source, id));
        if (snap.exists()) setProduct({ id: snap.id, ...snap.data() });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [source, id]);

  if (loading) return <div className="detail-loading">Loading...</div>;
  if (!product) return <div className="detail-loading">Product not found.</div>;


  return (
<div className="detail-page">
      <button className="detail-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-wrapper">

        {/* Image */}
        <div className="detail-img-wrap">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.title} className="detail-img" />
          ) : (
            <div className="detail-img-placeholder">📷</div>
          )}
        </div>

        {/* Info */}
        <div className="detail-info">
          <p className="detail-price">₹ {Number(product.price).toLocaleString()}</p>
          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-divider" />

          <div className="detail-meta-row">
            <span className="detail-label">Category</span>
            <span className="detail-value">{product.category}</span>
          </div>
          <div className="detail-meta-row">
            <span className="detail-label">Location</span>
            <span className="detail-value">📍 {product.location}</span>
          </div>
          {product.userEmail && (
            <div className="detail-meta-row">
              <span className="detail-label">Seller</span>
              <span className="detail-value">{product.userEmail}</span>
            </div>
          )}

          <div className="detail-divider" />

          <h3 className="detail-desc-title">Description</h3>
          <p className="detail-desc">{product.description}</p>

          <button className="detail-contact-btn">Contact Seller</button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetail
