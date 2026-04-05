# API Documentation

Complete API reference for the E-commerce Backend.

## Base URL
```
http://localhost:5000/api
```

## Authentication
Protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
Creates a new user account with mobile number.

**Endpoint:** `POST /auth/register`

**Body:**
```json
{
  "mobileNumber": "9876543210",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "mobileNumber": "9876543210",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Login User
Authenticates user with mobile number and password.

**Endpoint:** `POST /auth/login`

**Body:**
```json
{
  "mobileNumber": "9876543210",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "mobileNumber": "9876543210",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Get Profile
Retrieves the authenticated user's profile.

**Endpoint:** `GET /auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "mobileNumber": "9876543210",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "profileImage": "url",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "postalCode": "10001",
      "country": "USA"
    },
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### Update Profile
Updates the authenticated user's profile information.

**Endpoint:** `PUT /auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "email": "john.smith@example.com",
  "profileImage": "url",
  "address": {
    "street": "456 Oak Ave",
    "city": "Los Angeles",
    "state": "CA",
    "postalCode": "90001",
    "country": "USA"
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": { /* updated user object */ }
}
```

---

## 📦 Product Endpoints

### Get All Products
Retrieves all products with optional filters.

**Endpoint:** `GET /products`

**Query Parameters:**
- `category` (optional): women, men, kids
- `subCategory` (optional): clothes, sandals, slippers, shoes
- `trending` (optional): true/false

**Example:**
```
GET /products?category=women&trending=true
```

**Response (200):**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "id": "p-101",
      "slug": "linen-wrap-midi-dress",
      "name": "Linen Wrap Midi Dress",
      "brand": "Urban Weave",
      "category": "women",
      "subCategory": "clothes",
      "trending": true,
      "price": 2599,
      "originalPrice": 3999,
      "rating": 4.6,
      "reviews": 184,
      "isNew": true,
      "colors": ["Ivory", "Sage", "Coral"],
      "sizes": ["XS", "S", "M", "L"],
      "description": "A soft drape midi dress...",
      "details": ["55% linen, 45% cotton", "Machine wash cold"],
      "images": ["url1", "url2"],
      "stock": 50,
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### Get Trending Products
Retrieves trending products.

**Endpoint:** `GET /products/trending`

**Query Parameters:**
- `category` (optional): Filter by category

**Response (200):**
```json
{
  "success": true,
  "message": "Trending products retrieved successfully",
  "data": [ /* array of products */ ]
}
```

---

### Search Products
Searches products by name, brand, or description.

**Endpoint:** `GET /products/search`

**Query Parameters:**
- `q` (required): Search term (minimum 2 characters)

**Example:**
```
GET /products/search?q=dress
```

**Response (200):**
```json
{
  "success": true,
  "message": "Search results retrieved successfully",
  "data": [ /* matching products */ ]
}
```

---

### Get Products by Category
Retrieves all products in a specific category.

**Endpoint:** `GET /products/category/:category`

**Parameters:**
- `category`: women, men, or kids

**Response (200):**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [ /* products in category */ ]
}
```

---

### Get Products by Sub-Category
Retrieves products in a specific sub-category within a category.

**Endpoint:** `GET /products/category/:category/:subCategory`

**Parameters:**
- `category`: women, men, or kids
- `subCategory`: clothes, sandals, slippers, or shoes

**Response (200):**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [ /* products in sub-category */ ]
}
```

---

### Get Product by ID
Retrieves a specific product by its database ID.

**Endpoint:** `GET /products/id/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": { /* product object */ }
}
```

---

### Get Product by Slug
Retrieves a specific product by its slug.

**Endpoint:** `GET /products/slug/:slug`

**Example:**
```
GET /products/slug/linen-wrap-midi-dress
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": { /* product object */ }
}
```

---

### Create Product (Admin)
Creates a new product.

**Endpoint:** `POST /products`

**Body:**
```json
{
  "id": "p-401",
  "slug": "new-product",
  "name": "New Product",
  "brand": "Brand Name",
  "category": "women",
  "subCategory": "clothes",
  "trending": true,
  "price": 1999,
  "originalPrice": 2999,
  "rating": 4.5,
  "reviews": 0,
  "isNew": true,
  "colors": ["Color1", "Color2"],
  "sizes": ["S", "M", "L"],
  "description": "Product description",
  "details": ["Detail 1", "Detail 2"],
  "images": ["url1", "url2"],
  "stock": 100
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": { /* created product object */ }
}
```

---

### Update Product (Admin)
Updates an existing product.

**Endpoint:** `PUT /products/id/:id`

**Body:**
```json
{
  "price": 1799,
  "stock": 75,
  "description": "Updated description"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": { /* updated product object */ }
}
```

---

### Delete Product (Admin)
Soft deletes a product by setting isActive to false.

**Endpoint:** `DELETE /products/id/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": { /* product object */ }
}
```

---

## 🛒 Cart Endpoints

All cart endpoints require authentication.

### Get Cart
Retrieves the authenticated user's cart.

**Endpoint:** `GET /cart`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Cart retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "items": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "productId": "507f1f77bcf86cd799439014",
        "productSlug": "linen-wrap-midi-dress",
        "productName": "Linen Wrap Midi Dress",
        "price": 2599,
        "originalPrice": 3999,
        "color": "Ivory",
        "size": "M",
        "quantity": 1,
        "image": "url",
        "addedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "totalItems": 1,
    "totalPrice": 2599,
    "lastUpdated": "2024-01-15T10:30:00Z"
  }
}
```

---

### Add to Cart
Adds a product to the user's cart.

**Endpoint:** `POST /cart/add`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "productId": "507f1f77bcf86cd799439014",
  "color": "Ivory",
  "size": "M",
  "quantity": 1
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Item added to cart successfully",
  "data": { /* updated cart object */ }
}
```

---

### Remove from Cart
Removes an item from the cart.

**Endpoint:** `DELETE /cart/item/:itemId`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Item removed from cart successfully",
  "data": { /* updated cart object */ }
}
```

---

### Update Cart Item Quantity
Updates the quantity of an item in the cart.

**Endpoint:** `PUT /cart/item/:itemId`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "quantity": 3
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Cart item quantity updated successfully",
  "data": { /* updated cart object */ }
}
```

---

### Clear Cart
Removes all items from the cart.

**Endpoint:** `DELETE /cart/clear`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Cart cleared successfully",
  "data": { /* empty cart object */ }
}
```

---

## 📋 Booking Endpoints

All booking endpoints require authentication.

### Create Booking
Creates a new booking for a product.

**Endpoint:** `POST /bookings`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "productId": "507f1f77bcf86cd799439014",
  "color": "Ivory",
  "size": "M",
  "quantity": 1,
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA"
  },
  "notes": "Please deliver in the morning"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439015",
    "userId": "507f1f77bcf86cd799439012",
    "productId": "507f1f77bcf86cd799439014",
    "productSlug": "linen-wrap-midi-dress",
    "productName": "Linen Wrap Midi Dress",
    "price": 2599,
    "color": "Ivory",
    "size": "M",
    "quantity": 1,
    "image": "url",
    "status": "pending",
    "bookingDate": "2024-01-15T10:30:00Z",
    "deliveryDate": null,
    "notes": "Please deliver in the morning",
    "deliveryAddress": { /* address object */ },
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### Get User Bookings
Retrieves all bookings for the authenticated user.

**Endpoint:** `GET /bookings/user`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User bookings retrieved successfully",
  "data": [ /* array of booking objects */ ]
}
```

---

### Get Booking by ID
Retrieves a specific booking by its ID.

**Endpoint:** `GET /bookings/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Booking retrieved successfully",
  "data": { /* booking object */ }
}
```

---

### Update Booking
Updates booking details.

**Endpoint:** `PUT /bookings/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "deliveryAddress": {
    "street": "456 Oak Ave",
    "city": "Los Angeles",
    "state": "CA",
    "postalCode": "90001",
    "country": "USA"
  },
  "notes": "Updated delivery notes"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Booking updated successfully",
  "data": { /* updated booking object */ }
}
```

---

### Cancel Booking
Cancels a booking by changing its status to "cancelled".

**Endpoint:** `DELETE /bookings/:id/cancel`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": { /* updated booking object with status: "cancelled" */ }
}
```

---

### Get All Bookings (Admin)
Retrieves all bookings with optional filters.

**Endpoint:** `GET /bookings`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): pending, confirmed, shipped, delivered, cancelled
- `userId` (optional): User ID to filter bookings

**Response (200):**
```json
{
  "success": true,
  "message": "All bookings retrieved successfully",
  "data": [ /* array of booking objects */ ]
}
```

---

### Update Booking Status (Admin)
Updates the status of a booking.

**Endpoint:** `PUT /bookings/:id/status`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "status": "confirmed"
}
```

**Valid Status Values:**
- `pending`: Initial status
- `confirmed`: Order confirmed
- `shipped`: Shipped to customer
- `delivered`: Delivered
- `cancelled`: Order cancelled

**Response (200):**
```json
{
  "success": true,
  "message": "Booking status updated successfully",
  "data": { /* updated booking object */ }
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Error Codes

- **400 Bad Request**: Invalid input or missing required fields
- **401 Unauthorized**: Invalid or missing authentication token
- **403 Forbidden**: User doesn't have permission to access resource
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

---

## Rate Limiting & Best Practices

1. **Token Expiration**: Tokens expire after 7 days. Users need to login again.
2. **Password Security**: Passwords should be at least 6 characters.
3. **Mobile Number Format**: Must be 10 digits.
4. **Search Term**: Must be at least 2 characters.
5. **Pagination**: Not implemented yet, consider adding for large datasets.

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "mobileNumber": "9876543210",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "mobileNumber": "9876543210",
    "password": "password123"
  }'
```

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Add to Cart (with token)
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "608f1f77bcf86cd799439011",
    "color": "Ivory",
    "size": "M",
    "quantity": 1
  }'
```

---

## Support & Next Steps

For API updates, database migration, or feature requests, refer to the main README.md file.
