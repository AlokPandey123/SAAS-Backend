# Quick Start Guide for Backend

Follow these steps to set up and run the e-commerce backend.

## 1️⃣ Prerequisites

- **Node.js** v14 or higher
- **npm** or **yarn** package manager
- **MongoDB** (local installation or cloud URI like MongoDB Atlas)

## 2️⃣ Installation

### Step 1: Install Dependencies
```bash
npm install
```

This installs all required packages: express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv, nodemon

### Step 2: Create Environment File
Copy the example environment file:
```bash
cp .env.example .env
```

### Step 3: Configure MongoDB

**Option A: Local MongoDB**
- Install MongoDB locally
- Default connection: `mongodb://localhost:27017/ecommerce`

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/ecommerce`
4. Update `.env` file with your connection string

### Step 4: Update .env File
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
NODE_ENV=development
JWT_SECRET=your_super_secret_key_here_12345
JWT_EXPIRE=7d
```

## 3️⃣ Start the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Expected Output:
```
✓ MongoDB connected successfully
✓ Server started successfully on port 5000
✓ Environment: development
✓ API Base URL: http://localhost:5000/api
```

## 4️⃣ Seed Sample Data

Populate the database with sample products:
```bash
npm run seed
```

This will insert:
- 5 sample products
- Women's category (Dresses, Tops, Trousers)
- Men's category (Shirts, Jeans)
- Kids' category (T-shirts)

## 5️⃣ Test the API

### Check Health
```bash
curl http://localhost:5000/api/health
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Register a User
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

## 6️⃣ API Base URL

Once running, all API endpoints are available at:
```
http://localhost:5000/api
```

### Main Endpoints:
- **Auth**: `/auth` (register, login, profile)
- **Products**: `/products` (all products, categories)
- **Cart**: `/cart` (add, remove, manage items) - requires auth
- **Bookings**: `/bookings` (create, view, manage) - requires auth

## 7️⃣ Connect Frontend

In your frontend (React app), update API calls to use:
```javascript
const API_BASE_URL = 'http://localhost:5000/api'
```

### Example Cart API Call:
```javascript
// Add to cart
const response = await fetch(`${API_BASE_URL}/cart/add`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    productId: productId,
    color: selectedColor,
    size: selectedSize,
    quantity: 1
  })
})
```

## 🆘 Troubleshooting

### "Cannot connect to MongoDB"
- Check if MongoDB is running locally: `mongod`
- Or verify your MongoDB Atlas connection string in `.env`

### "Address already in use"
- Port 5000 is already in use
- Change PORT in `.env` to 5001 or another port

### "npm install fails"
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Or use: `npm install --legacy-peer-deps`

### "CORS errors in frontend"
- Backend already has CORS enabled
- Make sure frontend is making requests to correct URL: `http://localhost:5000/api`

## 📚 Documentation

- **API Reference**: See `API_DOCUMENTATION.md`
- **Project Structure**: See `README.md`
- **Models**: Check `src/models/` folder

## 🚀 Development Tips

### Watch File Changes
The `npm run dev` command uses nodemon, which automatically restarts the server when you save changes.

### Debug Mode
Add console.logs in controllers/services and check terminal output.

### MongoDB Compass
Use MongoDB Compass (GUI tool) to view and manage database:
- Download: https://www.mongodb.com/products/compass
- Connect to `mongodb://localhost:27017`

## 🔐 Security Notes

- Change `JWT_SECRET` in production
- Use environment-specific `.env` files
- Never commit `.env` to git
- Use strong JWT_SECRET (at least 32 characters)
- Update `NODE_ENV` to "production" when deploying

## ✅ Next Steps

1. ✓ Install dependencies
2. ✓ Configure MongoDB
3. ✓ Start server with `npm run dev`
4. ✓ Seed sample data with `npm run seed`
5. ✓ Test API endpoints
6. ✓ Connect frontend to backend
7. ✓ Update authentication in frontend to use backend

---

**Need Help?**
- Check API_DOCUMENTATION.md for endpoint details
- Review code structure in src/ folder
- Check console output for error messages
