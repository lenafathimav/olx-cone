import { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase/firebase';
import './Home.css';


const CATEGORIES = ['Cars', 'Motorcycles', 'Mobile Phones', 'Electronics', 'Furniture', 'Fashion', 'Books', 'Sports', 'Properties', 'Jobs'];


const Home = () => {

 const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const [adsSnap, productsSnap] = await Promise.all([
          getDocs(query(collection(db, 'ads'), orderBy('createdAt', 'desc'))),
          getDocs(collection(db, 'products'))
        ]);
        const ads = adsSnap.docs.map(doc => ({ id: doc.id, source: 'ads', ...doc.data() }));
        const products = productsSnap.docs.map(doc => ({ id: doc.id, source: 'products', ...doc.data() }));
        setAds([...ads, ...products]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAds();
  }, []);


    const filtered = activeCategory === 'All' ? ads : ads.filter(a => a.category === activeCategory);

    const grouped = CATEGORIES.reduce((acc, cat) => {
    const items = filtered.filter(a => a.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  if (loading) return <div className="home-loading">Loading...</div>;

  
  return (
     <div className="home-page">

      <div className="home-cats">
        <button className={`home-cat-btn ${activeCategory === 'All' ? 'active' : ''}`} onClick={() => setActiveCategory('All')}>All</button>
        {CATEGORIES.map(cat => (
          <button key={cat} className={`home-cat-btn ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
        ))}
      </div>

      {ads.length === 0 ? (
        <p className="home-empty">No ads posted yet.</p>
      ) : activeCategory === 'All' ? (
      
        Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="home-section">
            <div className="home-section-header">
              <h2 className="home-section-title">{cat}</h2>
              <button className="home-view-all" onClick={() => setActiveCategory(cat)}>View All</button>
            </div>
            <div className="home-grid">
              {items.slice(0, 6).map(ad => (
                <div key={ad.id} className="ad-card" onClick={() => navigate(`/product/${ad.source}/${ad.id}`)}>
                  {ad.imageUrl ? (
                    <img src={ad.imageUrl} alt={ad.title} className="ad-img" />
                  ) : (
                    <div className="ad-img-placeholder">📷</div>
                  )}
                  <div className="ad-info">
                    <p className="ad-price">₹ {Number(ad.price).toLocaleString()}</p>
                    <p className="ad-title">{ad.title}</p>
                    <p className="ad-meta">{ad.category} · {ad.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      ) : (
    
        <div className="home-section">
          <h2 className="home-section-title">{activeCategory}</h2>
          <div className="home-grid">
            {filtered.map(ad => (
              <div key={ad.id} className="ad-card" onClick={() => navigate(`/product/${ad.source}/${ad.id}`)}>
                {ad.imageUrl ? (
                  <img src={ad.imageUrl} alt={ad.title} className="ad-img" />
                ) : (
                  <div className="ad-img-placeholder">📷</div>
                )}
                <div className="ad-info">
                  <p className="ad-price">₹ {Number(ad.price).toLocaleString()}</p>
                  <p className="ad-title">{ad.title}</p>
                  <p className="ad-meta">{ad.category} · {ad.location}</p>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && <p className="home-empty">No ads in this category.</p>}
        </div>
      )}
    </div>

  )
}

export default Home
