const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Category = require('./models/Category');
const { sampleProducts, sampleCategories } = require('./data/sampleData');

const app = express();
app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect('mongodb://localhost:27017/signup-app')
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    console.error('Make sure MongoDB is running on localhost:27017');
  });

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running', timestamp: new Date().toISOString() });
});

// Seed data endpoint (for development)
app.post('/api/seed-data', async (req, res) => {
  try {
    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});
    
    // Insert categories
    const categories = await Category.insertMany(sampleCategories);
    console.log('Categories seeded:', categories.length);
    
    // Insert products
    const products = await Product.insertMany(sampleProducts);
    console.log('Products seeded:', products.length);
    
    res.json({ message: 'Data seeded successfully', categories: categories.length, products: products.length });
  } catch (error) {
    console.error('Error seeding data:', error);
    res.status(500).json({ error: 'Failed to seed data' });
  }
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sort, limit = 20, page = 1 } = req.query;
    let query = { isActive: true };
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    
    let sortQuery = {};
    if (sort === 'price_asc') sortQuery.price = 1;
    else if (sort === 'price_desc') sortQuery.price = -1;
    else if (sort === 'rating') sortQuery.rating = -1;
    else sortQuery.createdAt = -1;
    
    const skip = (page - 1) * limit;
    const products = await Product.find(query)
      .sort(sortQuery)
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Product.countDocuments(query);
    
    res.json({
      products,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Get first product ID for testing
app.get('/api/products/first/id', async (req, res) => {
  try {
    const product = await Product.findOne({ isActive: true }).select('_id name');
    if (!product) {
      return res.status(404).json({ error: 'No products found' });
    }
    res.json({ productId: product._id, name: product.name });
  } catch (error) {
    console.error('Error fetching first product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Get categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort('sortOrder');
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Create order
app.post('/api/orders', async (req, res) => {
  try {
    console.log('Order creation request received:', req.body);
    const { userId, items, subtotal, tax, shippingCharge, total, paymentMethod, shippingAddress } = req.body;
    
    // Validate required fields
    if (!userId || !items || items.length === 0) {
      console.log('Validation failed:', { userId, itemsCount: items?.length });
      return res.status(400).json({ error: 'Missing required fields: userId and items are required' });
    }

    // Validate payment method
    const validPaymentMethods = ['card', 'upi', 'cod'];
    if (!paymentMethod || !validPaymentMethods.includes(paymentMethod)) {
      return res.status(400).json({ error: 'Invalid payment method' });
    }

    // Validate shipping address
    if (!shippingAddress) {
      return res.status(400).json({ error: 'Shipping address is required' });
    }
    const { fullName, address, city, state, phone } = shippingAddress;
    // Normalize phone to digits and handle +91 prefix
    const digitsOnly = (phone || '').replace(/\D/g, '');
    const normalizedPhone = digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly;
    const mobileOk = /^\d{10}$/.test(normalizedPhone);
    const addressOk = (address || '').trim().length >= 10;
    const cityOk = /^[A-Za-z\s'.-]{2,}$/.test((city || '').trim());
    const INDIAN_STATES = new Set([
      'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand',
      'Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
      'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
      'Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'
    ]);
    const stateOk = INDIAN_STATES.has(state || '');
    if (!addressOk || !mobileOk || !cityOk || !stateOk) {
      return res.status(400).json({ error: 'Invalid address, city, state, or phone' });
    }
    // Replace phone with normalized version before saving
    shippingAddress.phone = normalizedPhone;

    // Clean up items array and handle productId properly
    const cleanedItems = items.map(item => {
      let productId = item.productId;
      
      // If productId is a string name (not a valid ObjectId), set it to undefined
      if (productId && typeof productId === 'string' && !mongoose.Types.ObjectId.isValid(productId)) {
        console.log(`Invalid productId format: ${productId}, setting to undefined`);
        productId = undefined;
      }
      
      return {
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        productId: productId || undefined, // Allow undefined productId
        total: item.price * item.quantity // Calculate item total
      };
    });

    console.log('Cleaned items:', cleanedItems);

    console.log('Creating order with data:', {
      userId,
      itemsCount: cleanedItems.length,
      subtotal,
      total
    });

    // Create order with explicit orderNumber generation
    const timestamp = Date.now();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    const orderNumber = `ORD${timestamp}${random}`;
    
    console.log('Generated order number:', orderNumber);

    const order = new Order({
      userId,
      orderNumber, // Explicitly set orderNumber
      items: cleanedItems,
      subtotal,
      tax,
      shippingCharge,
      total,
      paymentMethod,
      shippingAddress
    });
    
    await order.save();
    console.log('Order saved successfully:', order.orderNumber);
    
    // Clear user's cart after order
    const user = await User.findById(userId);
    if (user) {
      user.cart = [];
      await user.save();
      console.log('User cart cleared');
    }
    
    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order: ' + error.message });
  }
});

// Get user orders
app.get('/api/orders/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .sort({ orderDate: -1 })
      .populate('items.productId');
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Update shipping status
app.put('/api/orders/:orderId/shipping-status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { shippingStatus } = req.body;
    
    console.log('Update shipping status request:', { orderId, shippingStatus });
    
    // Validate shipping status
    const validStatuses = ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'returned'];
    if (!validStatuses.includes(shippingStatus)) {
      return res.status(400).json({ error: 'Invalid shipping status' });
    }
    
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    order.shippingStatus = shippingStatus;
    order.updatedAt = new Date();
    
    // Update order status based on shipping status
    if (shippingStatus === 'shipped') {
      order.orderStatus = 'shipped';
    } else if (shippingStatus === 'delivered') {
      order.orderStatus = 'delivered';
    }
    
    await order.save();
    console.log('Shipping status updated:', order.shippingStatus);
    
    res.status(200).json({ 
      message: 'Shipping status updated successfully', 
      order: {
        _id: order._id,
        orderNumber: order.orderNumber,
        shippingStatus: order.shippingStatus,
        orderStatus: order.orderStatus,
        updatedAt: order.updatedAt
      }
    });
  } catch (error) {
    console.error('Error updating shipping status:', error);
    res.status(500).json({ error: 'Failed to update shipping status: ' + error.message });
  }
});

// Get order by ID with shipping details
app.get('/api/orders/:orderId/details', async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await Order.findById(orderId)
      .populate('items.productId')
      .populate('userId', 'firstName lastName email');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ error: 'Failed to fetch order details' });
  }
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

// Add item to cart
app.post('/api/cart/:userId', async (req, res) => {
  const { userId } = req.params;
  const { productId, name, price, quantity } = req.body;
  
  console.log('Add to cart request:', { userId, productId, name, price, quantity });
  
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    // Check if product already in cart (by name since productId might be null)
    const existingItem = user.cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += quantity;
      console.log('Updated existing item quantity:', existingItem.quantity);
    } else {
      user.cart.push({ productId, name, price, quantity });
      console.log('Added new item to cart');
    }
    await user.save();
    res.status(200).json({ message: 'Cart updated', cart: user.cart });
  } catch (err) {
    console.error('Error adding to cart:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

// Update cart item quantity
app.put('/api/cart/:userId/:itemName', async (req, res) => {
  const { userId, itemName } = req.params;
  const { quantity } = req.body;
  
  console.log('Update cart request:', { userId, itemName, quantity });
  
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const cartItem = user.cart.find(item => item.name === itemName);
    if (!cartItem) return res.status(404).json({ error: 'Item not found in cart' });
    
    if (quantity <= 0) {
      // Remove item if quantity is 0 or negative
      user.cart = user.cart.filter(item => item.name !== itemName);
      console.log('Removed item from cart');
    } else {
      cartItem.quantity = quantity;
      console.log('Updated item quantity:', quantity);
    }
    
    await user.save();
    res.status(200).json({ message: 'Cart updated', cart: user.cart });
  } catch (err) {
    console.error('Error updating cart:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

// Remove item from cart
app.delete('/api/cart/:userId/:itemName', async (req, res) => {
  const { userId, itemName } = req.params;
  
  console.log('Remove from cart request:', { userId, itemName });
  
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    user.cart = user.cart.filter(item => item.name !== itemName);
    await user.save();
    
    console.log('Item removed from cart');
    res.status(200).json({ message: 'Item removed from cart', cart: user.cart });
  } catch (err) {
    console.error('Error removing from cart:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

// Clear entire cart
app.delete('/api/cart/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    user.cart = [];
    await user.save();
    
    res.status(200).json({ message: 'Cart cleared', cart: user.cart });
  } catch (err) {
    console.error('Error clearing cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get cart items
app.get('/api/cart/:userId', async (req, res) => {
  const { userId } = req.params;
  
  console.log('Get cart request for user:', userId);
  
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    console.log('Cart items found:', user.cart.length);
    res.status(200).json({ cart: user.cart });
  } catch (err) {
    console.error('Error getting cart:', err);
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

app.listen(5000, () => {
  console.log('✅ Server running on port 5000');
  console.log('✅ Test endpoint: http://localhost:5000/api/test');
  console.log('✅ Signup endpoint: http://localhost:5000/api/signup');
  console.log('✅ Login endpoint: http://localhost:5000/api/login');
});

