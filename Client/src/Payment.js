import React, { useState } from 'react';

function Payment({ amount = 4999, hotelName = "HotelPro Booking", onSuccess }) {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [paid, setPaid] = useState(false);

  const handlePay = (e) => {
    e.preventDefault();
    if (!cardName || !cardNumber || !expiry || !cvv) {
      alert('Please fill all card details');
      return;
    }
    // Demo Payment Gateway - No real money deducted
    setPaid(true);
    if (onSuccess) onSuccess();
  };

  if (paid) {
    return (
      <div style={{ maxWidth: 400, margin: '40px auto', textAlign: 'center', padding: 20, border: '1px solid #ddd', borderRadius: 10 }}>
        <h2>✅ Payment Successful!</h2>
        <p>{hotelName}</p>
        <p>Amount Paid: ₹{amount}</p>
        <p>Booking Confirmed! Thank you.</p>
        <p style={{ fontSize: 12, color: '#888' }}>Demo Payment - No real money deducted</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 20, border: '1px solid #ddd', borderRadius: 10 }}>
      <h2>Secure Payment</h2>
      <p>{hotelName} - ₹{amount}</p>
      <form onSubmit={handlePay}>
        <label>Card Holder Name</label><br/>
        <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Ayesha Khan" style={{ width: '100%', padding: 8, marginBottom: 10 }} /><br/>
        <label>Card Number</label><br/>
        <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="4242 4242 4242 4242" maxLength="19" style={{ width: '100%', padding: 8, marginBottom: 10 }} /><br/>
        <label>Expiry</label><br/>
        <input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" style={{ width: '100%', padding: 8, marginBottom: 10 }} /><br/>
        <label>CVV</label><br/>
        <input value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" maxLength="3" type="password" style={{ width: '100%', padding: 8, marginBottom: 15 }} /><br/>
        <button type="submit" style={{ width: '100%', padding: 10, background: '#2563eb', color: 'white', border: 'none', borderRadius: 5 }}>
          Pay ₹{amount}
        </button>
        <p style={{ fontSize: 12, color: '#888', textAlign: 'center' }}>Demo Payment Gateway for College Project</p>
      </form>
    </div>
  );
}

export default Payment;