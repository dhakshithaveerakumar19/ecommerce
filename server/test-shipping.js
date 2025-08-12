const axios = require('axios');

async function testShippingStatus() {
  console.log('🚚 Testing Shipping Status Functionality...');
  
  try {
    // Test 1: Server connection
    console.log('\n1. Testing server connection...');
    const testResponse = await axios.get('http://localhost:5000/api/test');
    console.log('✅ Server is running:', testResponse.data.message);
    
    // Test 2: Create a test user
    console.log('\n2. Creating test user...');
    const signupData = {
      firstName: 'Shipping',
      lastName: 'Test',
      phone: '9876543212',
      email: 'shippingtest@example.com',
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
      email: 'shippingtest@example.com',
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
          name: 'Test Product for Shipping',
          price: 199.99,
          quantity: 1,
          total: 199.99
        }
      ],
      subtotal: 199.99,
      tax: 19.999,
      shippingCharge: 50,
      total: 269.989,
      paymentMethod: 'card',
      shippingAddress: {
        fullName: 'Shipping Test User',
        address: '456 Shipping Street',
        city: 'Shipping City',
        state: 'Shipping State',
        pincode: '654321',
        phone: '9876543212'
      }
    };
    
    let orderId;
    try {
      const orderResponse = await axios.post('http://localhost:5000/api/orders', orderData);
      orderId = orderResponse.data.order._id;
      console.log('✅ Order created successfully!');
      console.log('Order ID:', orderId);
      console.log('Initial shipping status:', orderResponse.data.order.shippingStatus);
    } catch (orderError) {
      console.log('❌ Order creation failed:', orderError.response?.data?.error || orderError.message);
      return;
    }
    
    // Test 5: Update shipping status to processing
    console.log('\n5. Updating shipping status to processing...');
    try {
      const updateResponse = await axios.put(`http://localhost:5000/api/orders/${orderId}/shipping-status`, {
        shippingStatus: 'processing'
      });
      console.log('✅ Shipping status updated to processing');
      console.log('Updated order:', updateResponse.data.order);
    } catch (updateError) {
      console.log('❌ Update failed:', updateError.response?.data?.error || updateError.message);
    }
    
    // Test 6: Update shipping status to shipped
    console.log('\n6. Updating shipping status to shipped...');
    try {
      const updateResponse = await axios.put(`http://localhost:5000/api/orders/${orderId}/shipping-status`, {
        shippingStatus: 'shipped'
      });
      console.log('✅ Shipping status updated to shipped');
      console.log('Updated order:', updateResponse.data.order);
    } catch (updateError) {
      console.log('❌ Update failed:', updateError.response?.data?.error || updateError.message);
    }
    
    // Test 7: Update shipping status to out for delivery
    console.log('\n7. Updating shipping status to out for delivery...');
    try {
      const updateResponse = await axios.put(`http://localhost:5000/api/orders/${orderId}/shipping-status`, {
        shippingStatus: 'out_for_delivery'
      });
      console.log('✅ Shipping status updated to out for delivery');
      console.log('Updated order:', updateResponse.data.order);
    } catch (updateError) {
      console.log('❌ Update failed:', updateError.response?.data?.error || updateError.message);
    }
    
    // Test 8: Update shipping status to delivered
    console.log('\n8. Updating shipping status to delivered...');
    try {
      const updateResponse = await axios.put(`http://localhost:5000/api/orders/${orderId}/shipping-status`, {
        shippingStatus: 'delivered'
      });
      console.log('✅ Shipping status updated to delivered');
      console.log('Updated order:', updateResponse.data.order);
    } catch (updateError) {
      console.log('❌ Update failed:', updateError.response?.data?.error || updateError.message);
    }
    
    // Test 9: Get order details
    console.log('\n9. Getting order details...');
    try {
      const detailsResponse = await axios.get(`http://localhost:5000/api/orders/${orderId}/details`);
      console.log('✅ Order details retrieved');
      console.log('Final shipping status:', detailsResponse.data.shippingStatus);
      console.log('Final order status:', detailsResponse.data.orderStatus);
    } catch (detailsError) {
      console.log('❌ Get details failed:', detailsError.response?.data?.error || detailsError.message);
    }
    
    // Test 10: Test invalid shipping status
    console.log('\n10. Testing invalid shipping status...');
    try {
      const invalidResponse = await axios.put(`http://localhost:5000/api/orders/${orderId}/shipping-status`, {
        shippingStatus: 'invalid_status'
      });
      console.log('❌ Should have failed with invalid status');
    } catch (invalidError) {
      console.log('✅ Correctly rejected invalid shipping status:', invalidError.response?.data?.error);
    }
    
    console.log('\n🎉 Shipping status testing completed!');
    
  } catch (error) {
    console.log('❌ Shipping status testing failed:', error.message);
    console.log('💡 Make sure the server is running: npm start');
  }
}

testShippingStatus(); 