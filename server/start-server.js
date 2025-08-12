const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Category = require('./models/Category');
const { sampleProducts, sampleCategories } = require('./data/sampleData');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running', timestamp: new Date().toISOString() });
});

// Signup Route
app.post('/api/signup', async (req, res) => {
  console.log('Signup request received:', req.body);
  const { firstName, lastName, phone, email, password } = req.body;

  try {
    // Validate required fields
    if (!firstName || !lastName || !phone || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('User already exists:', email);
      return res.status(400).json({ error: 'User already exists' });
    }

    const newUser = new User({ firstName, lastName, phone, email, password, cart: [] });
    await newUser.save();
    console.log('User created successfully:', email);
    res.status(201).json({ message: 'User registered successfully' });

  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

// Login Route
app.post('/api/login', async (req, res) => {
  console.log('Login request received:', req.body);
  const { email, password } = req.body;
  
  try {
    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email, password });
    if (!user) {
      console.log('Invalid credentials for:', email);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    console.log('Login successful for:', email);
    res.status(200).json({ message: 'Login successful', userId: user._id });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

// Start server
const PORT = 5000;

async function startServer() {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/signup-app');
    console.log('✅ Connected to MongoDB successfully');
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`✅ Test endpoint: http://localhost:${PORT}/api/test`);
      console.log(`✅ Signup endpoint: http://localhost:${PORT}/api/signup`);
      console.log(`✅ Login endpoint: http://localhost:${PORT}/api/login`);
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    console.error('Make sure MongoDB is running on localhost:27017');
    process.exit(1);
  }
}

startServer(); 