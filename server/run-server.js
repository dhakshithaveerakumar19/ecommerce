const { spawn } = require('child_process');
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Test data
let userId = null;
let productId = null;

async function waitForServer() {
  console.log('⏳ Waiting for server to start...');
  for (let i = 0; i < 30; i++) {
    try {
      await axios.get(`${BASE_URL}/test`);
      console.log('✅ Server is ready!');
      return true;
    } catch (error) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  throw new Error('Server failed to start within 30 seconds');
}

async function runTests() {
  console.log('🚀 Starting API Tests...\n');

  try {
    // Test 1: Server Test
    console.log('1. Testing Server Connection...');
    const serverTest = await axios.get(`${BASE_URL}/test`);
    console.log('✅ Server is running:', serverTest.data.message);
    console.log('');

    // Test 2: Seed Database
    console.log('2. Seeding Database...');
    const seedData = await axios.post(`${BASE_URL}/seed-data`);
    console.log('✅ Database seeded:', seedData.data.message);
    console.log('');

    // Test 3: User Signup
    console.log('3. Testing User Signup...');
    const signupData = {
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      email: 'john.doe@example.com',
      password: 'password123'
    };
    const signup = await axios.post(`${BASE_URL}/signup`, signupData);
    console.log('✅ User registered:', signup.data.message);
    console.log('');

    // Test 4: User Login
    console.log('4. Testing User Login...');
    const loginData = {
      email: 'john.doe@example.com',
      password: 'password123'
    };
    const login = await axios.post(`${BASE_URL}/login`, loginData);
    userId = login.data.userId;
    console.log('✅ User logged in, userId:', userId);
    console.log('');

    // Test 5: Get Products
    console.log('5. Getting Products...');
    const products = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Found ${products.data.products.length} products`);
    console.log('');

    // Test 6: Get First Product ID
    console.log('6. Getting First Product ID...');
    const firstProduct = await axios.get(`${BASE_URL}/products/first/id`);
    productId = firstProduct.data.productId;
    console.log('✅ First product ID:', productId, 'Name:', firstProduct.data.name);
    console.log('✅ Product ID type:', typeof productId);
    console.log('✅ Product ID length:', productId.length);
    console.log('');

    // Test 7: Add to Cart
    console.log('7. Testing Add to Cart...');
    const cartData = {
      productId: productId,
      name: 'Sample Product',
      price: 99.99,
      quantity: 1
    };
    const addToCart = await axios.post(`${BASE_URL}/cart/${userId}`, cartData);
    console.log('✅ Item added to cart');
    console.log('');

    // Test 8: Get Cart
    console.log('8. Getting Cart Items...');
    const cart = await axios.get(`${BASE_URL}/cart/${userId}`);
    console.log('✅ Cart items:', cart.data.cart.length);
    console.log('');

    // Test 9: Create Order
    console.log('9. Testing Order Creation...');
    const orderData = {
      userId: userId,
      items: [
        {
          productId: productId, // This should be a valid ObjectId from the database
          name: firstProduct.data.name, // Use the actual product name
          price: 99.99,
          quantity: 1
        }
      ],
      subtotal: 99.99,
      tax: 8.99,
      shippingCharge: 5.99,
      total: 114.97,
      paymentMethod: 'credit_card',
      shippingAddress: {
        fullName: 'John Doe',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        pincode: '10001',
        phone: '+1234567890'
      }
    };
    const order = await axios.post(`${BASE_URL}/orders`, orderData);
    console.log('✅ Order created successfully!');
    console.log('Order Number:', order.data.order.orderNumber);
    console.log('');

    // Test 10: Get User Orders
    console.log('10. Getting User Orders...');
    const userOrders = await axios.get(`${BASE_URL}/orders/${userId}`);
    console.log(`✅ Found ${userOrders.data.length} orders for user`);
    console.log('');

    console.log('🎉 All tests completed successfully!');
    console.log('\n📊 Test Summary:');
    console.log('- Server: ✅ Running');
    console.log('- Database: ✅ Seeded');
    console.log('- User: ✅ Created & Logged in');
    console.log('- Products: ✅ Retrieved');
    console.log('- Cart: ✅ Items added');
    console.log('- Order: ✅ Created successfully');
    console.log('- Orders: ✅ Retrieved');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.error('Status:', error.response?.status);
  }
}

function startServer() {
  console.log('🚀 Starting Ecommerce Backend Server...\n');
  
  const server = spawn('node', ['Server.js'], {
    stdio: 'pipe',
    cwd: __dirname
  });

  server.stdout.on('data', (data) => {
    const output = data.toString();
    console.log(output);
    
    if (output.includes('Server running on port 5000')) {
      console.log('✅ Server started successfully!\n');
      waitForServer().then(() => {
        runTests().then(() => {
          console.log('\n🏁 Tests completed. Server will continue running.');
          console.log('Press Ctrl+C to stop the server.');
        });
      }).catch((error) => {
        console.error('❌ Failed to start server:', error.message);
        server.kill();
        process.exit(1);
      });
    }
  });

  server.stderr.on('data', (data) => {
    console.error('Server Error:', data.toString());
  });

  server.on('close', (code) => {
    console.log(`Server process exited with code ${code}`);
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Stopping server...');
    server.kill();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n🛑 Stopping server...');
    server.kill();
    process.exit(0);
  });
}

// Start the server and run tests
startServer(); 