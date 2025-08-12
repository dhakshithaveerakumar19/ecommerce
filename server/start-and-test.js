const { spawn } = require('child_process');
const axios = require('axios');

console.log('🚀 Starting Ecommerce Backend Server...');

// Start the server
const server = spawn('node', ['Server.js'], {
  stdio: 'pipe',
  cwd: __dirname
});

server.stdout.on('data', (data) => {
  const output = data.toString();
  console.log(output);
  
  // Check if server is ready
  if (output.includes('Server running on port 5000')) {
    console.log('\n✅ Server is ready! Testing endpoints...');
    setTimeout(testEndpoints, 2000); // Wait 2 seconds for server to fully start
  }
});

server.stderr.on('data', (data) => {
  console.error('❌ Server error:', data.toString());
});

async function testEndpoints() {
  console.log('\n🧪 Testing Login/Signup Endpoints...');
  
  try {
    // Test 1: Server connection
    console.log('\n1. Testing server connection...');
    const testResponse = await axios.get('http://localhost:5000/api/test');
    console.log('✅ Server is running:', testResponse.data.message);
    
    // Test 2: Signup
    console.log('\n2. Testing signup...');
    const signupData = {
      firstName: 'Test',
      lastName: 'User',
      phone: '1234567890',
      email: 'testuser@example.com',
      password: 'password123'
    };
    
    try {
      const signupResponse = await axios.post('http://localhost:5000/api/signup', signupData);
      console.log('✅ Signup successful:', signupResponse.data.message);
    } catch (signupError) {
      if (signupError.response?.status === 400 && signupError.response?.data?.error === 'User already exists') {
        console.log('✅ Signup endpoint working (user already exists)');
      } else {
        console.log('❌ Signup failed:', signupError.response?.data?.error || signupError.message);
      }
    }
    
    // Test 3: Login
    console.log('\n3. Testing login...');
    const loginData = {
      email: 'testuser@example.com',
      password: 'password123'
    };
    
    try {
      const loginResponse = await axios.post('http://localhost:5000/api/login', loginData);
      console.log('✅ Login successful:', loginResponse.data.message);
      console.log('✅ User ID:', loginResponse.data.userId);
    } catch (loginError) {
      console.log('❌ Login failed:', loginError.response?.data?.error || loginError.message);
    }
    
    console.log('\n🎉 Testing completed!');
    console.log('\n📝 Next steps:');
    console.log('1. Open your React app in the browser');
    console.log('2. Try to signup/login from the frontend');
    console.log('3. Check the server console for any error messages');
    console.log('\n💡 If you see errors, check:');
    console.log('- MongoDB is running (mongod command)');
    console.log('- All required fields are filled in the form');
    console.log('- Email format is valid');
    console.log('- Password is at least 6 characters (for signup)');
    
  } catch (error) {
    console.log('❌ Testing failed:', error.message);
    console.log('💡 Make sure MongoDB is running: mongod');
  }
}

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.kill();
  process.exit();
});

server.on('close', (code) => {
  console.log(`\n🛑 Server process exited with code ${code}`);
}); 