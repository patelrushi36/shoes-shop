# StrideHub — Shoes Shop E-Commerce Website

A modern, beginner-friendly **Shoes Shopping Website** built with **React.js**, **Node.js**, **Express.js**, **MongoDB**, and **CSS**.

---

## Features

- **Home Page**: Hero banner, featured shoes, latest collections by category, and Shop Now call-to-action.
- **Products Page**: Search by shoe name, filter by brand, category, and max price, and sort by price (Low to High / High to Low) or newest.
- **Product Details**: Large shoe preview, description, stock availability, interactive US shoe size selector, quantity control, and Add to Cart.
- **Shopping Cart**: Add/remove items, increase/decrease quantity, automatic total calculation, and checkout simulation.
- **User Authentication**: Registration, login, logout, client & server validation, bcrypt password hashing, and JWT authentication.
- **Admin Panel**: Add new shoes, edit shoe details, delete shoes, and manage stock inventory.
- **Responsive Design**: Clean, modern UI for desktop, tablet, and mobile screens.

---

## Project Structure

```text
shoes-shop/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Cart.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   └── productRoutes.js
│   ├── seed/
│   │   ├── sampleProducts.js
│   │   └── seedProducts.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ShoeImage.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/
│   │   │   ├── AdminPage.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductDetailsPage.jsx
│   │   │   └── ProductsPage.jsx
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **MongoDB** (local MongoDB Community Server or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

---

## Installation & Setup

### 1. Configure Environment Variables

In `backend/`, copy `.env.example` to `.env` (already created for local development) and set your `MONGODB_URI`.

#### Option A: MongoDB Atlas (Free Cloud Database)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free **M0** cluster.
2. In **Database Access**, create a database user with a username and password.
3. In **Network Access**, click **Add IP Address** and choose **Allow Access from Anywhere** (`0.0.0.0/0`) for development (or add your current IP).
4. In **Database -> Connect -> Drivers**, copy your connection string and paste it into `backend/.env` with `/shoes_shop` as the database name:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/shoes_shop?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this
CLIENT_URL=http://localhost:5173
```

#### Option B: Local MongoDB

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/shoes_shop
JWT_SECRET=your_super_secret_jwt_key_change_this
CLIENT_URL=http://localhost:5173
```

In `frontend/`, `.env.example` is provided if you want to customize the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies

Open two terminals (or run sequentially):

```bash
# Backend
cd shoes-shop/backend
npm install

# Frontend
cd shoes-shop/frontend
npm install
```

### 3. Seed Sample Data (Optional)

The backend automatically seeds **10 sample shoe products** and a **default admin account** on first startup if the database is empty. You can also run the seed script manually:

```bash
cd shoes-shop/backend
npm run seed
```

### 4. Run the Application

**Start the Backend Server** (runs on `http://localhost:5000`):

```bash
cd shoes-shop/backend
npm run dev
```

**Start the Frontend Dev Server** (runs on `http://localhost:5173`):

```bash
cd shoes-shop/frontend
npm run dev
```

Open your browser and visit: **http://localhost:5173**

---

## Demo Admin Account

To test the **Admin Panel** (Add, Update, Delete shoes & manage inventory):

- **Email:** `admin@shoesshop.com`
- **Password:** `admin123`

---

## REST API Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | API health check | Public |
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Login user & get JWT | Public |
| `POST` | `/api/auth/logout` | Logout user | Public |
| `GET` | `/api/auth/me` | Get current user profile | Private |
| `GET` | `/api/products` | List, search, filter & sort shoes | Public |
| `GET` | `/api/products/filters` | Get distinct brands & categories | Public |
| `GET` | `/api/products/:id` | Get single shoe details | Public |
| `POST` | `/api/products` | Create new shoe | Admin |
| `PUT` | `/api/products/:id` | Update shoe or stock | Admin |
| `DELETE` | `/api/products/:id` | Delete shoe | Admin |
| `GET` | `/api/cart` | Get user's cart | Private |
| `POST` | `/api/cart` | Add item to cart | Private |
| `PUT` | `/api/cart/:itemId` | Update cart item quantity | Private |
| `DELETE` | `/api/cart/:itemId` | Remove item from cart | Private |
| `POST` | `/api/cart/checkout` | Checkout & clear cart | Private |
