const axios = require('axios');

async function testOrderCreation() {
  console.log('🧪 Testing Order Creation...');
  
  try {
    // Test 1: Server connection
    console.log('\n1. Testing server connection...');
    const testResponse = await axios.get('http://localhost:5000/api/test');
    console.log('✅ Server is running:', testResponse.data.message);
    
    // Test 2: Create a test user
    console.log('\n2. Creating test user...');
    const signupData = {
      firstName: 'Order',
      lastName: 'Test',
      phone: '9876543211',
      email: 'ordertest@example.com',
      password: 'password123'
    };
    
    let userId;
    try {
      const signupResponse = await axios.post('http://localhost:5000/api/signup', signupData);
      console.log('✅ User created:', signupResponse.data.message);
    } catch (signupError) {
      if (signupError.response?.status === 400 && signupError.response?.data?.error === 'User already exists') {
        console.log('✅ User already exists, proceeding with login...');
      } else {
        console.log('❌ Signup failed:', signupError.response?.data?.error || signupError.message);
        return;
      }
    }
    
    // Test 3: Login to get userId
    console.log('\n3. Logging in...');
    const loginData = {
      email: 'ordertest@example.com',
      password: 'password123'
    };
    
    try {
      const loginResponse = await axios.post('http://localhost:5000/api/login', loginData);
      userId = loginResponse.data.userId;
      console.log('✅ Login successful, User ID:', userId);
    } catch (loginError) {
      console.log('❌ Login failed:', loginError.response?.data?.error || loginError.message);
      return;
    }
    
    // Test 4: Create order
    console.log('\n4. Creating order...');
    const orderData = {
      userId: userId,
      items: [
        {
          productId: null,
          name: 'Test Product 1',
          price: 99.99,
          quantity: 2,
          total: 199.98
        },
        {
          productId: null,
          name: 'Test Product 2',
          price: 149.99,
          quantity: 1,
          total: 149.99
        }
      ],
      subtotal: 349.97,
      tax: 34.997,
      shippingCharge: 50,
      total: 434.967,
      paymentMethod: 'card',
      shippingAddress: {
        fullName: 'Test User',
        address: '123 Test Street',
        city: 'Test City',
        state: 'Test State',
        pincode: '123456',
        phone: '9876543211'
      }
    };
    
    try {
      const orderResponse = await axios.post('http://localhost:5000/api/orders', orderData);
      console.log('✅ Order created successfully!');
      console.log('Order details:', orderResponse.data.order);
      console.log('Order number:', orderResponse.data.order.orderNumber);
    } catch (orderError) {
      console.log('❌ Order creation failed:', orderError.response?.data?.error || orderError.message);
      console.log('Full error:', orderError.response?.data);
    }
    
    console.log('\n🎉 Order testing completed!');
    
  } catch (error) {
    console.log('❌ Order testing failed:', error.message);
    console.log('💡 Make sure the server is running: npm start');
  }
}

testOrderCreation(); 