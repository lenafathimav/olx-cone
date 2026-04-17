import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { useAuth } from '../../context/AuthContext';
import './Sell.css'

const CATEGORIES = ['Cars', 'Motorcycles', 'Mobile Phones', 'Electronics', 'Furniture', 'Fashion', 'Books', 'Sports', 'Properties', 'Jobs'];




const Sell = () => {

  const { user } = useAuth();
  const [form, setForm] = useState({ title: '', category: '', price: '', description: '', location: '' });
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.values(form).some(v => !v)) {
      setError('Please fill in all fields.');
      return;
    }
    try {
      setLoading(true);
      await addDoc(collection(db, 'ads'), {
        ...form,
        price: Number(form.price),
        imageUrl: preview || '',
        userId: user.uid,
        userEmail: user.email || '',
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
    } catch (err) {
      setError('Failed to post ad. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({ title: '', category: '', price: '', description: '', location: '' });
    setPreview(null);
    setSubmitted(false);
    setError('');
  };

  if (submitted) {
    return (
      <div className="sell-success">
        <div className="sell-success-card">
          <div className="sell-success-icon">✓</div>
          <h2>Ad Posted!</h2>
          {preview && <img src={preview} alt="preview" className="sell-success-img" />}
          <p><strong>{form.title}</strong> listed in <strong>{form.category}</strong> for <strong>₹{form.price}</strong></p>
          <button className="sell-btn" onClick={handleReset}>Post Another</button>
           <button className="sell-btn" onClick={() => window.location.href = '/'}>Go to Home</button>
        </div>
      </div>
    );
  }
  return (
     <div className="sell-page">
      <div className="sell-card">
        <h2 className="sell-title">Post Your Ad</h2>
        <form onSubmit={handleSubmit} className="sell-form">

          <div className="sell-image-upload" onClick={() => document.getElementById('img-input').click()}>
            {preview ? (
              <img src={preview} alt="preview" className="sell-image-preview" />
            ) : (
              <><span className="sell-upload-icon">📷</span><span>Click to add photo</span></>
            )}
            <input id="img-input" type="file" accept="image/*" onChange={handleImage} hidden />
          </div>

          <label className="sell-label">Title</label>
          <input className="sell-input" name="title" placeholder="Enter ad title" value={form.title} onChange={handleChange} />

          <label className="sell-label">Category</label>
          <select className="sell-input" name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <label className="sell-label">Price (₹)</label>
          <input className="sell-input" name="price" type="number" placeholder="Enter price" value={form.price} onChange={handleChange} />

          <label className="sell-label">Description</label>
          <textarea className="sell-input sell-textarea" name="description" placeholder="Describe your item" value={form.description} onChange={handleChange} />

          <label className="sell-label">Location</label>
          <input className="sell-input" name="location" placeholder="Enter location" value={form.location} onChange={handleChange} />

          {error && <p className="sell-error">{error}</p>}
          <button type="submit" className="sell-btn" disabled={loading}>
            {loading ? 'Posting...' : 'Post Ad'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Sell
