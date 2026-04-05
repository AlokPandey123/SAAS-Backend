# E-commerce Backend API

A comprehensive backend API for an e-commerce platform built with **Node.js**, **Express**, and **MongoDB**. This API supports user authentication, product management, shopping cart, and booking features.

## 🏗️ Project Structure

```
src/
├── app.js                 # Express app setup and middleware
├── server.js              # Server entry point
├── config/
│   └── database.js        # MongoDB connection config
├── models/
│   ├── User.js            # User schema with auth
│   ├── Product.js         # Product schema
│   ├── Cart.js            # Cart schema
│   └── Booking.js         # Booking schema
├── controllers/
│   ├── authController.js      # Authentication logic
│   ├── productController.js   # Product operations
│   ├── cartController.js      # Cart operations
│   └── bookingController.js   # Booking operations
├── services/
│   ├── authService.js         # Auth business logic
│   ├── productService.js      # Product business logic
│   ├── cartService.js         # Cart business logic
│   └── bookingService.js      # Booking business logic
├── routes/
│   ├── authRoutes.js      # Auth endpoints
│   ├── productRoutes.js   # Product endpoints
│   ├── cartRoutes.js      # Cart endpoints
│   └── bookingRoutes.js   # Booking endpoints
├── middleware/
│   └── authMiddleware.js  # JWT verification
└── utils/
    ├── jwt.js             # JWT token utils
    └── response.js        # Response formatter
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create `.env` file** (copy from `.env.example`):
```bash
cp .env.example .env
```

3. **Update `.env` with your MongoDB URI:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
```

4. **Start the server:**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user with mobile number
- `POST /login` - Login with mobile number and password
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)

### Products (`/api/products`)
- `GET /` - Get all products (with filters: category, subCategory, trending)
- `GET /trending` - Get trending products
- `GET /search?q=keyword` - Search products
- `GET /category/:category` - Get products by category
- `GET /category/:category/:subCategory` - Get products by sub-category
- `GET /id/:id` - Get product by ID
- `GET /slug/:slug` - Get product by slug
- `POST /` - Create product (admin)
- `PUT /id/:id` - Update product (admin)
- `DELETE /id/:id` - Delete product (admin)

### Cart (`/api/cart`) - All protected
- `GET /` - Get user's cart
- `POST /add` - Add item to cart
- `DELETE /item/:itemId` - Remove item from cart
- `PUT /item/:itemId` - Update item quantity
- `DELETE /clear` - Clear entire cart

### Bookings (`/api/bookings`) - All protected
- `POST /` - Create booking
- `GET /user` - Get user's bookings
- `GET /:id` - Get booking by ID
- `PUT /:id` - Update booking
- `DELETE /:id/cancel` - Cancel booking
- `GET /` - Get all bookings (admin)
- `PUT /:id/status` - Update booking status (admin)

## 🔐 Authentication

All protected routes require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

The token is returned after successful login/registration.

## 📝 Request/Response Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "mobileNumber": "9876543210",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "mobileNumber": "9876543210",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGc..."
  }
}
```

### Add to Cart
```bash
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "64f1a2b3c4d5e6f7g8h9i0j1",
  "color": "Ivory",
  "size": "M",
  "quantity": 1
}
```

### Create Booking
```bash
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "64f1a2b3c4d5e6f7g8h9i0j1",
  "color": "Ivory",
  "size": "M",
  "quantity": 1,
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA"
  }
}
```

## 🗄️ Database Models

### User
- Mobile number (unique)
- Password (hashed)
- First name, Last name
- Email, Address
- Phone numbers
- Profile image
- Active status
- Timestamps

### Product
- ID, Slug (unique)
- Name, Brand
- Category (women, men, kids)
- Sub-category (clothes, sandals, slippers, shoes)
- Price, Original price
- Rating, Reviews
- Colors, Sizes
- Description, Details
- Images
- Stock
- Active status
- Timestamps

### Cart
- User ID (reference)
- Items array (with product details, color, size, quantity)
- Total items, Total price
- Last updated timestamp

### Booking
- User ID (reference)
- Product ID (reference)
- Product details (name, price, color, size, quantity)
- Status (pending, confirmed, shipped, delivered, cancelled)
- Delivery address
- Booking date, Delivery date
- Notes
- Timestamps

## 🛠️ Development

### Environment Variables
See `.env.example` for all required variables.

### Scripts
```bash
npm start      # Run production server
npm run dev    # Run with nodemon for development
```

### Code Structure
- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic
- **Models**: Database schemas
- **Routes**: API endpoint definitions
- **Middleware**: Cross-cutting concerns (auth, logging)
- **Utils**: Helper functions

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin requests
- **dotenv**: Environment variables

## 🔮 Future Enhancements

- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Inventory management
- [ ] Analytics and reporting

## 📄 License

ISC

## 👤 Author

Alok Pandey
