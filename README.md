# 📦 Order API (Node.js + Express + MongoDB)

A simple and scalable REST API to manage and fetch order details using **Node.js, Express, and MongoDB Atlas**.

---

## 🚀 Features

* Fetch all orders
* Fetch order by ID
* MongoDB Atlas integration
* Clean MVC folder structure
* Optimized queries with indexing
* Environment-based configuration

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* dotenv
* Nodemon

---

## 📁 Folder Structure

```
order-api/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Order.js
│   └── OrderItem.js
│
├── controllers/
│   └── orderController.js
│
├── routes/
│   └── orderRoutes.js
│
├── app.js
├── server.js
├── .env
└── package.json
```

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/order-api.git
cd order-api
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Setup environment variables

Create a `.env` file in root:

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority
PORT=3001
```

---

### 4️⃣ Run the server

```
npm run dev
```

---

## 🌐 API Endpoints

### 🔹 Get All Orders

```
GET /orders
```

📌 Example:

```
http://localhost:3001/orders
```

---

### 🔹 Get Order by ID

```
GET /orders/:id
```

📌 Example:

```
http://localhost:3001/orders/660000000000000000000001
```

---

## 🧾 Sample Data

Insert this into MongoDB (`orders` collection):

```json
{
  "userId": "650000000000000000000001",
  "totalAmount": 1200,
  "status": "Pending",
  "createdAt": "2026-03-25T10:00:00Z"
}
```

---

## ⚡ Database Indexing

Indexes are added for better performance:

* `userId`
* `status`
* `createdAt`

Example:

```js
orderSchema.index({ userId: 1, createdAt: -1 });
```

---

## 🧪 Testing

Use:

* Browser
* Postman

Test URL:

```
http://localhost:3001/orders
```

---

## ❗ Common Issues & Fixes

### 1. Cannot GET /

👉 Use `/orders` endpoint

---

### 2. Empty array []

👉 No data in database → Insert data in MongoDB Atlas

---

### 3. Connection error

👉 Check:

* `.env` file
* MongoDB URI
* Network access (0.0.0.0/0)

---

### 4. Wrong URL

❌ `//orders`
✅ `/orders`

---

## 🔐 Security Notes

* Do NOT expose your MongoDB password
* Use environment variables
* Rotate credentials if leaked

---

## 🚀 Future Enhancements

* Create Order API (POST)
* Update/Delete Order
* Authentication (JWT)
* Pagination & Filtering
* Order + Items JOIN using `$lookup`

---

## 👩‍💻 Author

Thahira Sherin

---

## ⭐ Acknowledgements

Built as part of backend practice for MERN stack development.

---
