import React, { useState, useEffect } from 'react';
import Payment from './Payment';
function App() {
  const [hotels, setHotels] = useState([]);
 const [showPayment, setShowPayment] =            useState(false);
 const [selectedHotel, setSelectedHotel] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedHotel, setSelectedHotel] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/hotels')
      .then(res => res.json())
      .then(data => setHotels(data))
      .catch(() => {
        setHotels([
          { _id: '1', name: 'Hotel Taj Palace', city: 'Jaipur', price: 2500, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800' },
          { _id: '2', name: 'Hotel Royal Stay', city: 'Delhi', price: 1800, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800' },
          { _id: '3', name: 'Hotel Lake View', city: 'Udaipur', price: 3200, image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800' }
        ]);
      });

const bookNow = async (hotel) => {
  if (!name || !phone) {
    alert('Pehle Naam aur Phone bharo!');
    return;
  }
  setSelectedHotel(hotel);
  setShowPayment(true);
};
alert(`Booking Done!...`);
};
if (showPayment) {
  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setShowPayment(false)} style={{ padding: '8px 15px', marginBottom: 10 }}>Back</button>
      <Payment amount={selectedHotel.price} hotelName={selectedHotel.name} onSuccess={() => { setShowPayment(false); alert(`Booking Done! ${selectedHotel.name} - ${name}`); }} />
    </div>
  );
}

  return (
    <div style={{ fontFamily: 'Arial', background: '#f5f5f5', minHeight: '100vh', paddingBottom: 40 }}>
      <div style={{ background: '#1a237e', color: 'white', padding: '30px 20px', textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 36 }}>🏨 HotelPro</h1>
        <p>Best Hotels, Best Price - Book Karo Aasani Se!</p>
      </div>

      <div style={{ maxWidth: 600, margin: '20px auto', background: 'white', padding: 20, borderRadius: 12 }}>
        <h3>📝 Apni Details Bharo</h3>
        <input placeholder="Apna Naam" value={name} onChange={e => setName(e.target.value)} style={{ width: '95%', padding: 12, marginBottom: 10, borderRadius: 8, border: '1px solid #ddd' }} />
        <input placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '95%', padding: 12, borderRadius: 8, border: '1px solid #ddd' }} />
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center', padding: '0 15px' }}>
        {hotels.map(h => (
          <div key={h._id} style={{ background: 'white', width: 300, borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <img src={h.image} alt={h.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: 15 }}>
              <h3 style={{ margin: '0 0 5px' }}>{h.name}</h3>
              <p style={{ color: '#666', margin: '0 0 10px' }}>📍 {h.city}</p>
              <p style={{ fontSize: 20, fontWeight: 'bold', color: '#1a237e' }}>₹{h.price} <span style={{ fontSize: 12, color: '#888', fontWeight: 'normal' }}>/ night</span></p>
              <button onClick={() => bookNow(h)} style={{ width: '100%', padding: 12, background: '#ff6d00', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 'bold' }}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
      <p style={{ textAlign: 'center', color: '#888', marginTop: 30 }}>Made with ❤️ by HotelPro</p>
    </div>
  );
}

export default App;
