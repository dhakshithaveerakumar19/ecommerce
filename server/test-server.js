const mongoose = require('mongoose');
const axios = require('axios');

async function testServer() {
  console.log('Testing server connection...');
  
  try {
    // Test server endpoint
    const response = await axios.get('http://localhost:5000/api/test');
    console.log('✅ Server is running:', response.data);
    
    // Test MongoDB connection
    await mongoose.connect('mongodb://localhost:27017/signup-app');
    console.log('✅ MongoDB connected successfully');
    
    // Test signup endpoint
    const signupData = {
      firstName: 'Test',
      lastName: 'User',
      phone: '1234567890',
      email: 'test@example.com',
      password: 'password123'
    };
    
    try {
      const signupResponse = await axios.post('http://localhost:5000/api/signup', signupData);
      console.log('✅ Signup test successful:', signupResponse.data);
    } catch (signupError) {
      if (signupError.response?.status === 400 && signupError.response?.data?.error === 'User already exists') {
        console.log('✅ Signup endpoint working (user already exists)');
      } else {
        console.log('❌ Signup test failed:', signupError.response?.data || signupError.message);
      }
    }
    
    // Test login endpoint
    const loginData = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    try {
      const loginResponse = await axios.post('http://localhost:5000/api/login', loginData);
      console.log('✅ Login test successful:', loginResponse.data);
    } catch (loginError) {
      console.log('❌ Login test failed:', loginError.response?.data || loginError.message);
    }
    
  } catch (error) {
    console.log('❌ Server test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Test completed');
  }
}

testServer(); 