require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const sampleProducts = require('./seed/sampleProducts');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Middleware
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Shoes Shop API is running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Auto-seed sample shoes and default admin if database is empty
const ensureInitialData = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(sampleProducts);
      console.log(`Auto-seeded ${sampleProducts.length} sample shoe products.`);
    }

    const adminExists = await User.findOne({ email: 'admin@shoesshop.com' });
    if (!adminExists) {
      await User.create({
        name: 'Store Admin',
        email: 'admin@shoesshop.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Auto-created default admin: admin@shoesshop.com / admin123');
    }
  } catch (err) {
    console.error('Initial data seed warning:', err.message);
  }
};

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  await ensureInitialData();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
