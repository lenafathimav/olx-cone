import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase/firebase';
import { useAuth } from '../../context/AuthContext';

import './MyAds.css'

const MyAds = () => {

const { user } = useAuth();
  const navigate = useNavigate();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchMyAds();
  }, [user]);

  const fetchMyAds = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'ads'), where('userId', '==', user.uid));
      const snap = await getDocs(q);
      setAds(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ad?')) return;
    try {
      await deleteDoc(doc(db, 'ads', id));
      setAds(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (ad) => {
    setEditingId(ad.id);
    setEditForm({ title: ad.title, category: ad.category, price: ad.price, description: ad.description, location: ad.location });
  };

  const handleEditChange = (e) => {
    setEditForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditSave = async (id) => {
    try {
      setSaving(true);
      await updateDoc(doc(db, 'ads', id), { ...editForm, price: Number(editForm.price) });
      setAds(prev => prev.map(a => a.id === id ? { ...a, ...editForm, price: Number(editForm.price) } : a));
      setEditingId(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="myads-loading">Loading...</div>;

  return (
    <div className="myads-page">
      <h2 className="myads-title">My Ads</h2>

      {ads.length === 0 ? (
        <div className="myads-empty">
          <p>You haven't posted any ads yet.</p>
          <button className="myads-sell-btn" onClick={() => navigate('/sell')}>Post an Ad</button>
        </div>
      ) : (
        <div className="myads-list">
          {ads.map(ad => (
            <div key={ad.id} className="myad-card">

              {editingId === ad.id ? (
                // Edit Mode
                <div className="myad-edit-form">
                  <input className="myad-input" name="title" value={editForm.title} onChange={handleEditChange} placeholder="Title" />
                  <select className="myad-input" name="category" value={editForm.category} onChange={handleEditChange}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input className="myad-input" name="price" type="number" value={editForm.price} onChange={handleEditChange} placeholder="Price" />
                  <textarea className="myad-input myad-textarea" name="description" value={editForm.description} onChange={handleEditChange} placeholder="Description" />
                  <input className="myad-input" name="location" value={editForm.location} onChange={handleEditChange} placeholder="Location" />
                  <div className="myad-edit-actions">
                    <button className="myad-save-btn" onClick={() => handleEditSave(ad.id)} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
                    <button className="myad-cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                // View Mode
                <>
                  <div className="myad-img-wrap">
                    {ad.imageUrl ? (
                      <img src={ad.imageUrl} alt={ad.title} className="myad-img" />
                    ) : (
                      <div className="myad-img-placeholder">📷</div>
                    )}
                    </div>
                  <div className="myad-info">
                    <p className="myad-price">₹ {Number(ad.price).toLocaleString()}</p>
                    <p className="myad-name">{ad.title}</p>
                    <p className="myad-meta">{ad.category} · {ad.location}</p>
                    <p className="myad-desc">{ad.description}</p>
                  </div>
                  <div className="myad-actions">
                    <button className="myad-edit-btn" onClick={() => handleEditClick(ad)}>✏️ Edit</button>
                    <button className="myad-delete-btn" onClick={() => handleDelete(ad.id)}>🗑️ Delete</button>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyAds
