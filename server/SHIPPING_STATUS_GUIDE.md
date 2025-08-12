# Shipping Status Functionality Guide

## Overview

The shipping status feature allows tracking the delivery progress of ordered products. Each order now includes a `shippingStatus` field that tracks the current shipping state.

## Shipping Status Values

### Available Statuses:
1. **`pending`** - Order placed, waiting for processing
2. **`processing`** - Order is being prepared for shipping
3. **`shipped`** - Order has been shipped from warehouse
4. **`out_for_delivery`** - Package is out for delivery
5. **`delivered`** - Package has been delivered to customer
6. **`returned`** - Package has been returned

## API Endpoints

### 1. Update Shipping Status
**PUT** `/api/orders/:orderId/shipping-status`

**Request Body:**
```json
{
  "shippingStatus": "shipped"
}
```

**Response:**
```json
{
  "message": "Shipping status updated successfully",
  "order": {
    "_id": "order_id",
    "orderNumber": "ORD1234567890ABC12",
    "shippingStatus": "shipped",
    "orderStatus": "shipped",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 2. Get Order Details
**GET** `/api/orders/:orderId/details`

**Response:**
```json
{
  "_id": "order_id",
  "orderNumber": "ORD1234567890ABC12",
  "shippingStatus": "shipped",
  "orderStatus": "shipped",
  "items": [...],
  "shippingAddress": {...},
  "orderDate": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## Database Schema Updates

### Order Model (`server/models/Order.js`)
```javascript
const orderSchema = new mongoose.Schema({
  // ... existing fields
  shippingStatus: { 
    type: String, 
    default: 'pending' 
  }, // 'pending', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'returned'
  // ... other fields
});
```

## Automatic Order Status Updates

The system automatically updates the `orderStatus` based on shipping status:

- **`shipped`** → `orderStatus` becomes `"shipped"`
- **`delivered`** → `orderStatus` becomes `"delivered"`

## How to Test

### 1. Start the Server
```bash
cd server
npm start
```

### 2. Test Shipping Status Updates
```bash
npm run test-shipping
```

### 3. Manual Testing with curl
```bash
# Create an order first, then update shipping status
curl -X PUT http://localhost:5000/api/orders/ORDER_ID/shipping-status \
  -H "Content-Type: application/json" \
  -d '{"shippingStatus": "shipped"}'

# Get order details
curl http://localhost:5000/api/orders/ORDER_ID/details
```

## Frontend Integration

### Display Shipping Status
```javascript
const getShippingStatusColor = (status) => {
  switch (status) {
    case 'pending': return '#ff9800';
    case 'processing': return '#2196f3';
    case 'shipped': return '#4caf50';
    case 'out_for_delivery': return '#9c27b0';
    case 'delivered': return '#4caf50';
    case 'returned': return '#f44336';
    default: return '#757575';
  }
};

const getShippingStatusText = (status) => {
  switch (status) {
    case 'pending': return 'Pending';
    case 'processing': return 'Processing';
    case 'shipped': return 'Shipped';
    case 'out_for_delivery': return 'Out for Delivery';
    case 'delivered': return 'Delivered';
    case 'returned': return 'Returned';
    default: return 'Unknown';
  }
};
```

### Update Shipping Status (Admin)
```javascript
const updateShippingStatus = async (orderId, newStatus) => {
  try {
    const response = await fetch(`http://localhost:5000/api/orders/${orderId}/shipping-status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ shippingStatus: newStatus }),
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('Shipping status updated:', data);
      return data;
    } else {
      throw new Error('Failed to update shipping status');
    }
  } catch (error) {
    console.error('Error updating shipping status:', error);
    throw error;
  }
};
```

## Error Handling

### Invalid Status
```json
{
  "error": "Invalid shipping status"
}
```

### Order Not Found
```json
{
  "error": "Order not found"
}
```

## Validation Rules

1. **Status Validation**: Only predefined statuses are allowed
2. **Order Existence**: Order must exist before updating status
3. **Automatic Updates**: Order status updates automatically based on shipping status

## Testing Scenarios

### ✅ Valid Test Cases
- Update status from `pending` to `processing`
- Update status from `processing` to `shipped`
- Update status from `shipped` to `out_for_delivery`
- Update status from `out_for_delivery` to `delivered`
- Update status to `returned`

### ❌ Invalid Test Cases
- Invalid status value
- Non-existent order ID
- Missing status in request body

## Benefits

1. **Real-time Tracking**: Customers can track their order progress
2. **Automated Updates**: Order status updates automatically
3. **Admin Control**: Admins can update shipping status manually
4. **Audit Trail**: All status changes are timestamped
5. **Flexible Workflow**: Supports various shipping scenarios

## Future Enhancements

1. **Email Notifications**: Send status update emails to customers
2. **SMS Notifications**: Send SMS for critical status changes
3. **Tracking Numbers**: Add carrier tracking number support
4. **Estimated Delivery**: Add estimated delivery dates
5. **Shipping History**: Track all status change history 