const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

const sampleProducts = [
  {
    name: 'Classic White T-Shirt',
    description: 'Premium cotton t-shirt with a modern fit. Perfect for everyday wear.',
    price: 29.99,
    category: 'men',
    subcategory: 'shirts',
    brand: 'Fashion Store',
    sizes: [
      { size: 'S', stock: 50 },
      { size: 'M', stock: 100 },
      { size: 'L', stock: 75 },
      { size: 'XL', stock: 50 },
    ],
    colors: [
      {
        name: 'White',
        hexCode: '#FFFFFF',
        images: ['https://via.placeholder.com/600x800/FFFFFF/000000?text=White+T-Shirt'],
      },
    ],
    images: ['https://via.placeholder.com/600x800/FFFFFF/000000?text=White+T-Shirt'],
    stock: 275,
    featured: true,
    newArrival: true,
    tags: ['casual', 'basic', 'cotton'],
  },
  {
    name: 'Slim Fit Jeans',
    description: 'Comfortable stretch denim jeans with a modern slim fit.',
    price: 79.99,
    salePrice: 59.99,
    category: 'men',
    subcategory: 'pants',
    brand: 'Fashion Store',
    sizes: [
      { size: '30', stock: 40 },
      { size: '32', stock: 60 },
      { size: '34', stock: 50 },
      { size: '36', stock: 30 },
    ],
    colors: [
      {
        name: 'Dark Blue',
        hexCode: '#1E3A8A',
        images: ['https://via.placeholder.com/600x800/1E3A8A/FFFFFF?text=Dark+Blue+Jeans'],
      },
      {
        name: 'Black',
        hexCode: '#000000',
        images: ['https://via.placeholder.com/600x800/000000/FFFFFF?text=Black+Jeans'],
      },
    ],
    images: ['https://via.placeholder.com/600x800/1E3A8A/FFFFFF?text=Jeans'],
    stock: 180,
    bestSeller: true,
    tags: ['denim', 'casual', 'stretch'],
  },
  {
    name: 'Floral Summer Dress',
    description: 'Light and breezy floral dress perfect for warm weather.',
    price: 89.99,
    category: 'women',
    subcategory: 'dresses',
    brand: 'Fashion Store',
    sizes: [
      { size: 'XS', stock: 30 },
      { size: 'S', stock: 50 },
      { size: 'M', stock: 60 },
      { size: 'L', stock: 40 },
    ],
    colors: [
      {
        name: 'Pink Floral',
        hexCode: '#FFC0CB',
        images: ['https://via.placeholder.com/600x800/FFC0CB/000000?text=Floral+Dress'],
      },
    ],
    images: ['https://via.placeholder.com/600x800/FFC0CB/000000?text=Floral+Dress'],
    stock: 180,
    featured: true,
    newArrival: true,
    tags: ['summer', 'floral', 'feminine'],
  },
  {
    name: 'Leather Crossbody Bag',
    description: 'Genuine leather crossbody bag with adjustable strap.',
    price: 129.99,
    salePrice: 99.99,
    category: 'accessories',
    subcategory: 'bags',
    brand: 'Fashion Store',
    sizes: [{ size: 'One Size', stock: 80 }],
    colors: [
      {
        name: 'Brown',
        hexCode: '#8B4513',
        images: ['https://via.placeholder.com/600x800/8B4513/FFFFFF?text=Brown+Bag'],
      },
      {
        name: 'Black',
        hexCode: '#000000',
        images: ['https://via.placeholder.com/600x800/000000/FFFFFF?text=Black+Bag'],
      },
    ],
    images: ['https://via.placeholder.com/600x800/8B4513/FFFFFF?text=Leather+Bag'],
    stock: 80,
    bestSeller: true,
    tags: ['leather', 'accessories', 'crossbody'],
  },
  {
    name: 'Casual Sneakers',
    description: 'Comfortable canvas sneakers for everyday wear.',
    price: 69.99,
    category: 'men',
    subcategory: 'shoes',
    brand: 'Fashion Store',
    sizes: [
      { size: '40', stock: 20 },
      { size: '41', stock: 30 },
      { size: '42', stock: 40 },
      { size: '43', stock: 30 },
      { size: '44', stock: 20 },
    ],
    colors: [
      {
        name: 'White',
        hexCode: '#FFFFFF',
        images: ['https://via.placeholder.com/600x800/FFFFFF/000000?text=White+Sneakers'],
      },
    ],
    images: ['https://via.placeholder.com/600x800/FFFFFF/000000?text=Sneakers'],
    stock: 140,
    newArrival: true,
    tags: ['shoes', 'casual', 'comfortable'],
  },
  {
    name: 'Elegant Evening Gown',
    description: 'Stunning floor-length gown perfect for special occasions.',
    price: 249.99,
    category: 'women',
    subcategory: 'dresses',
    brand: 'Fashion Store',
    sizes: [
      { size: 'XS', stock: 10 },
      { size: 'S', stock: 20 },
      { size: 'M', stock: 25 },
      { size: 'L', stock: 15 },
    ],
    colors: [
      {
        name: 'Emerald Green',
        hexCode: '#0F9D58',
        images: ['https://via.placeholder.com/600x800/0F9D58/FFFFFF?text=Evening+Gown'],
      },
    ],
    images: ['https://via.placeholder.com/600x800/0F9D58/FFFFFF?text=Evening+Gown'],
    stock: 70,
    featured: true,
    tags: ['formal', 'elegant', 'evening'],
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany();
    console.log('🗑️  Products cleared');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('✅ Sample products added');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();


