# Ecommerce Backend API

This is an Express.js backend for the ecommerce application with MongoDB integration.

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
```

### 3. Start the Server
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/signup` - Register a new user
- `POST /api/login` - Login user

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product

### Categories
- `GET /api/categories` - Get all categories

### Cart Management
- `POST /api/cart/:userId` - Add item to cart
- `GET /api/cart/:userId` - Get user's cart
- `PUT /api/cart/:userId/:productId` - Update cart item quantity
- `DELETE /api/cart/:userId/:productId` - Remove item from cart
- `DELETE /api/cart/:userId` - Clear entire cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:userId` - Get user's orders
- `GET /api/orders/:orderId/details` - Get order details with shipping info
- `PUT /api/orders/:orderId/shipping-status` - Update shipping status

### Data Management
- `POST /api/seed-data` - Seed database with sample data
- `GET /api/test` - Test server connection

## Testing the API

### Quick Start (Recommended)
Run the complete server with automatic testing:

```bash
# Install dependencies
npm install

# Start server and run tests automatically
npm run run
```

This will:
1. Start the Express server
2. Wait for server to be ready
3. Run all API tests automatically
4. Keep server running for manual testing

### Alternative Testing Methods

#### Method 1: Test Only (Server must be running)
```bash
# Start server in one terminal
npm start

# Run tests in another terminal
npm test
```

#### Method 2: Test Specific Features
```bash
# Test cart functionality
npm run test-cart

# Test order creation
npm run test-order

# Test shipping status updates
npm run test-shipping
```

#### Method 2: Manual Testing with curl

#### Test Server Connection
```bash
curl http://localhost:5000/api/test
```

#### Seed Database
```bash
curl -X POST http://localhost:5000/api/seed-data
```

#### User Signup
```bash
curl -X POST http://localhost:5000/api/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

#### User Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

#### Get Products
```bash
curl http://localhost:5000/api/products
```

#### Get First Product ID
```bash
curl http://localhost:5000/api/products/first/id
```

#### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "items": [
      {
        "productId": "YOUR_PRODUCT_ID",
        "name": "Sample Product",
        "price": 99.99,
        "quantity": 1
      }
    ],
    "subtotal": 99.99,
    "tax": 8.99,
    "shippingCharge": 5.99,
    "total": 114.97,
    "paymentMethod": "credit_card",
    "shippingAddress": {
      "fullName": "John Doe",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "pincode": "10001",
      "phone": "+1234567890"
    }
  }'
```

## API Request Examples

### User Signup
```json
POST /api/signup
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

### User Login
```json
POST /api/login
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

### Get Products with Filters
```
GET /api/products?category=electronics&search=laptop&sort=price_asc&limit=10&page=1
```

### Add to Cart
```json
POST /api/cart/:userId
{
  "productId": "product_id_here",
  "name": "Product Name",
  "price": 99.99,
  "quantity": 1
}
```

### Create Order
```json
POST /api/orders
{
  "userId": "user_id_here",
  "items": [
    {
      "productId": "product_id_here",
      "name": "Product Name",
      "price": 99.99,
      "quantity": 1
    }
  ],
  "subtotal": 99.99,
  "tax": 8.99,
  "shippingCharge": 5.99,
  "total": 114.97,
  "paymentMethod": "credit_card",
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Database Schema

### User Model
- firstName, lastName, phone, email, password
- cart: array of cart items

### Product Model
- name, description, price, category, brand
- images, rating, reviews, stock

### Order Model
- userId, items, subtotal, tax, shippingCharge, total
- paymentMethod, shippingAddress, orderDate
- shippingStatus (pending, processing, shipped, out_for_delivery, delivered, returned)
- orderStatus (pending, confirmed, shipped, delivered, cancelled)

### Category Model
- name, description, sortOrder, isActive

## Troubleshooting

### Login/Signup Issues

If you're getting "An error occurred" during login or signup:

#### 1. Check if MongoDB is running
Make sure MongoDB is installed and running on your system:
- **Windows**: Check if MongoDB service is running in Services
- **Mac/Linux**: Run `mongod` in terminal

#### 2. Check if server is running
Test the server connection:
```bash
curl http://localhost:5000/api/test
```

#### 3. Test endpoints manually
Use the simple test script:
```bash
node simple-test.js
```

#### 4. Check server logs
Start the server and watch for error messages:
```bash
npm start
```

#### 5. Common Issues and Solutions

**Issue: "MongoDB connection error"**
- Solution: Start MongoDB service
- Windows: Start MongoDB service from Services
- Mac/Linux: Run `mongod` command

**Issue: "Server error" during signup/login**
- Check if all required fields are provided
- Check if email format is valid
- Check if password meets requirements (6+ characters for signup)

**Issue: "User already exists"**
- This is normal if you've already registered with that email
- Try with a different email address

**Issue: "Invalid credentials"**
- Make sure you're using the correct email and password
- Check if you've registered the user first

### General Issues

1. **MongoDB Connection Error**: Ensure MongoDB is running
2. **Port Already in Use**: Change port in Server.js or kill existing process
3. **CORS Issues**: CORS is enabled for all origins in development
4. **Data Not Loading**: Run the seed-data endpoint first

## Development Notes

- The server uses CORS for cross-origin requests
- All endpoints are prefixed with `/api`
- MongoDB connection string: `mongodb://localhost:27017/signup-app`
- Server runs on port 5000 by default 