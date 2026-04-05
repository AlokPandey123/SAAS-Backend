const fs = require('fs');
const path = require('path');

// Sample product data matching frontend structure
const sampleProducts = [
  {
    id: 'p-101',
    slug: 'linen-wrap-midi-dress',
    name: 'Linen Wrap Midi Dress',
    brand: 'Urban Weave',
    category: 'women',
    subCategory: 'clothes',
    trending: true,
    price: 2599,
    originalPrice: 3999,
    rating: 4.6,
    reviews: 184,
    isNew: true,
    colors: ['Ivory', 'Sage', 'Coral'],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'A soft drape midi dress with breathable linen blend and easy waist tie.',
    details: ['55% linen, 45% cotton', 'Machine wash cold', 'Model wears size S', 'Designed for warm weather layering'],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1000&q=80',
    ],
    stock: 50,
  },
  {
    id: 'p-104',
    slug: 'classic-pleated-trouser',
    name: 'Classic Pleated Trouser',
    brand: 'Line Society',
    category: 'women',
    subCategory: 'clothes',
    trending: true,
    price: 1999,
    originalPrice: 2799,
    rating: 4.5,
    reviews: 141,
    isNew: false,
    colors: ['Black', 'Beige'],
    sizes: ['26', '28', '30', '32', '34'],
    description: 'Tailored high-rise trouser with front pleats and fluid straight leg.',
    details: ['Viscose blend fabric', 'Front hook closure', 'Belt loops included', 'Office-to-evening silhouette'],
    images: [
      'https://images.unsplash.com/photo-1551163943-3f7e29e9f7e4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=80',
    ],
    stock: 40,
  },
  {
    id: 'p-105',
    slug: 'floral-puff-sleeve-top',
    name: 'Floral Puff Sleeve Top',
    brand: 'Bloom Studio',
    category: 'women',
    subCategory: 'clothes',
    trending: false,
    price: 1299,
    originalPrice: 1899,
    rating: 4.3,
    reviews: 95,
    isNew: true,
    colors: ['Pink', 'White', 'Lavender'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Light floral blouse with puffed inset sleeves and a relaxed hemline.',
    details: ['100% viscose', 'Delicate floral all-over print', 'Regular fit', 'Machine washable'],
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603217192279-f3d00e4d96dd?auto=format&fit=crop&w=1000&q=80',
    ],
    stock: 35,
  },
  {
    id: 'p-201',
    slug: 'oxford-cotton-shirt',
    name: 'Oxford Cotton Shirt',
    brand: 'Classic Threads',
    category: 'men',
    subCategory: 'clothes',
    trending: true,
    price: 1599,
    originalPrice: 2299,
    rating: 4.7,
    reviews: 267,
    isNew: false,
    colors: ['White', 'Navy', 'Sky Blue'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Crisp oxford cloth shirt with button-down collar. Perfect for the office or weekend.',
    details: ['100% cotton', 'Button-down collar', 'Machine washable', 'Tailored fit'],
    images: [
      'https://images.unsplash.com/photo-1596362051490-86df5d6e06fd?auto=format&fit=crop&w=1000&q=80',
    ],
    stock: 60,
  },
];

// Generate seed file content
const seedContent = `require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const products = ${JSON.stringify(sampleProducts, null, 2)};

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(mongoUri);
    console.log('✓ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('✓ Cleared existing products');

    // Insert sample products
    await Product.insertMany(products);
    console.log(\`✓ Inserted \${products.length} products\`);

    console.log('✓ Database seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
`;

// Write seed file
const seedPath = path.join(__dirname, '..', 'scripts', 'seed.js');
const scriptsDir = path.dirname(seedPath);

if (!fs.existsSync(scriptsDir)) {
  fs.mkdirSync(scriptsDir, { recursive: true });
}

fs.writeFileSync(seedPath, seedContent);
console.log('✓ Seed script created at src/scripts/seed.js');
