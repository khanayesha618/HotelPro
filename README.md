# HotelPro
My Hotel Booking Website
# 🏨 HotelPro - Online Hotel Booking Platform

A full-stack hotel booking application. Users can search hotels, view rooms, select dates, book rooms, complete payment, and manage their bookings. Admin can manage hotels, rooms and bookings.

## ✨ Features
- ✅ User registration and login with JWT authentication
- ✅ Hotel listing with photos, price, rating and facilities
- ✅ Search hotel by city and check-in / check-out date
- ✅ Room selection with Single, Double and Deluxe pricing
- ✅ Checkout with UPI, Card, Net Banking (simulated)
- ✅ My Bookings with cancellation
- ✅ Admin panel for hotels, rooms and bookings
- ✅ Responsive design for mobile and desktop

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | React | UI library |
| Frontend | HTML, CSS, JavaScript | Design |
| Backend | Node.js | Runtime |
| Backend | Express.js | REST API |
| Database | MongoDB | Data store |

## 📁 Project Structure
HotelPro/
├── client/ - React Frontend
│   ├── src/pages/ - Home, Hotels, Booking, Login
│   └── src/components/ - Navbar, HotelCard
├── server/ - Express Backend
│   ├── models/ - User, Hotel, Booking
│   ├── routes/ - auth, hotels, bookings
│   └── server.js

## 🏗️ Architecture
Frontend (React) -> Backend (Express API) -> Database (MongoDB)

## 🔄 Booking Flow
1. User Login
2. Search Hotel by City and Date
3. Select Hotel and Room
4. Confirm Payment
5. Booking Saved in My Bookings

## 🗂️ ER Diagram
User -> Booking -> Hotel -> Room
User (id, name, email, password)
Hotel (id, name, city, price, image)
Booking (id, userId, hotelId, checkIn, checkOut, totalPrice)

## 🚀 How To Run Project
1. Clone the repo
2. npm install
3. npm start

## 👩‍💻 Developed By
Ayesha Khan