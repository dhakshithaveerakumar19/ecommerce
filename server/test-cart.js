const axios = require('axios');

async function testCart() {
  console.log('🧪 Testing Cart Functionality...');
  
  try {
    // Test 1: Server connection
    console.log('\n1. Testing server connection...');
    const testResponse = await axios.get('http://localhost:5000/api/test');
    console.log('✅ Server is running:', testResponse.data.message);
    
    // Test 2: Create a test user
    console.log('\n2. Creating test user...');
    const signupData = {
      firstName: 'Cart',
      lastName: 'Test',
      phone: '9876543210',
      email: 'carttest@example.com',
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
      email: 'carttest@example.com',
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
    
    // Test 4: Add item to cart
    console.log('\n4. Adding item to cart...');
    const cartItem = {
      productId: null,
      name: 'Test Product',
      price: 99.99,
      quantity: 1
    };
    
    try {
      const addToCartResponse = await axios.post(`http://localhost:5000/api/cart/${userId}`, cartItem);
      console.log('✅ Item added to cart:', addToCartResponse.data.message);
      console.log('Cart items:', addToCartResponse.data.cart.length);
    } catch (addError) {
      console.log('❌ Add to cart failed:', addError.response?.data?.error || addError.message);
    }
    
    // Test 5: Get cart items
    console.log('\n5. Getting cart items...');
    try {
      const getCartResponse = await axios.get(`http://localhost:5000/api/cart/${userId}`);
      console.log('✅ Cart retrieved:', getCartResponse.data.cart.length, 'items');
      console.log('Cart items:', getCartResponse.data.cart);
    } catch (getError) {
      console.log('❌ Get cart failed:', getError.response?.data?.error || getError.message);
    }
    
    // Test 6: Update cart item quantity
    console.log('\n6. Updating cart item quantity...');
    try {
      const updateResponse = await axios.put(`http://localhost:5000/api/cart/${userId}/Test Product`, {
        quantity: 2
      });
      console.log('✅ Cart updated:', updateResponse.data.message);
      console.log('Updated cart:', updateResponse.data.cart);
    } catch (updateError) {
      console.log('❌ Update cart failed:', updateError.response?.data?.error || updateError.message);
    }
    
    // Test 7: Remove item from cart
    console.log('\n7. Removing item from cart...');
    try {
      const removeResponse = await axios.delete(`http://localhost:5000/api/cart/${userId}/Test Product`);
      console.log('✅ Item removed:', removeResponse.data.message);
      console.log('Cart after removal:', removeResponse.data.cart);
    } catch (removeError) {
      console.log('❌ Remove from cart failed:', removeError.response?.data?.error || removeError.message);
    }
    
    console.log('\n🎉 Cart testing completed!');
    
  } catch (error) {
    console.log('❌ Cart testing failed:', error.message);
    console.log('💡 Make sure the server is running: npm start');
  }
}

testCart(); 