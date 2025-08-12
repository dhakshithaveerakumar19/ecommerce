const axios = require('axios');

async function testEndpoints() {
  console.log('Testing server endpoints...');
  
  try {
    // Test 1: Check if server is running
    console.log('\n1. Testing server connection...');
    const testResponse = await axios.get('http://localhost:5000/api/test');
    console.log('✅ Server is running:', testResponse.data);
    
    // Test 2: Test signup
    console.log('\n2. Testing signup...');
    const signupData = {
      firstName: 'John',
      lastName: 'Doe',
      phone: '1234567890',
      email: 'john.doe@example.com',
      password: 'password123'
    };
    
    try {
      const signupResponse = await axios.post('http://localhost:5000/api/signup', signupData);
      console.log('✅ Signup successful:', signupResponse.data);
    } catch (signupError) {
      if (signupError.response?.status === 400 && signupError.response?.data?.error === 'User already exists') {
        console.log('✅ Signup endpoint working (user already exists)');
      } else {
        console.log('❌ Signup failed:', signupError.response?.data || signupError.message);
      }
    }
    
    // Test 3: Test login
    console.log('\n3. Testing login...');
    const loginData = {
      email: 'john.doe@example.com',
      password: 'password123'
    };
    
    try {
      const loginResponse = await axios.post('http://localhost:5000/api/login', loginData);
      console.log('✅ Login successful:', loginResponse.data);
    } catch (loginError) {
      console.log('❌ Login failed:', loginError.response?.data || loginError.message);
    }
    
  } catch (error) {
    console.log('❌ Server connection failed:', error.message);
    console.log('Make sure the server is running on port 5000');
  }
}

testEndpoints(); 