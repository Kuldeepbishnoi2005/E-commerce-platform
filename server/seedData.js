import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const users = [
  {
    name: 'Admin User',
    email: 'admin@demo.com',
    password: 'password123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'user@demo.com',
    password: 'password123',
    role: 'user'
  }
];

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life. Experience crystal clear audio with deep bass and comfortable over-ear design.',
    price: 129.99,
    category: 'Electronics',
    brand: 'TechSound',
    stock: 50,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500'
    ],
    isFeatured: true,
    discount: 15
  },
  {
    name: 'Smart Watch Pro',
    description: 'Advanced fitness tracking, heart rate monitoring, GPS, and 7-day battery life. Water-resistant up to 50m.',
    price: 299.99,
    category: 'Electronics',
    brand: 'SmartTech',
    stock: 35,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500'
    ],
    isFeatured: true,
    discount: 10
  },
  {
    name: 'Classic Denim Jacket',
    description: 'Timeless style denim jacket made from premium cotton. Perfect for all seasons with a comfortable regular fit.',
    price: 79.99,
    category: 'Clothing',
    brand: 'UrbanStyle',
    stock: 100,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500'
    ],
    isFeatured: false,
    discount: 0
  },
  {
    name: 'Leather Messenger Bag',
    description: 'Handcrafted genuine leather messenger bag with multiple compartments. Perfect for work or travel.',
    price: 149.99,
    category: 'Clothing',
    brand: 'LeatherCraft',
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500'
    ],
    isFeatured: true
  },
  {
    name: 'The Art of Programming',
    description: 'Comprehensive guide to modern programming practices. Perfect for beginners and experienced developers.',
    price: 39.99,
    category: 'Books',
    brand: 'TechBooks Publishing',
    stock: 200,
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'
    ],
    isFeatured: false
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra thick non-slip yoga mat with carrying strap. Perfect for yoga, pilates, and floor exercises.',
    price: 34.99,
    category: 'Sports',
    brand: 'FitLife',
    stock: 75,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
      'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500'
    ],
    isFeatured: true,
    discount: 20
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated water bottle keeps drinks cold for 24h or hot for 12h. BPA-free and leak-proof design.',
    price: 24.99,
    category: 'Sports',
    brand: 'HydroMax',
    stock: 150,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500'
    ],
    isFeatured: false
  },
  {
    name: 'Indoor Plant Collection',
    description: 'Set of 3 air-purifying indoor plants in decorative ceramic pots. Low maintenance and pet-friendly.',
    price: 49.99,
    category: 'Home & Garden',
    brand: 'GreenHome',
    stock: 40,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
      'https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=500'
    ],
    isFeatured: true
  },
  {
    name: 'Aromatherapy Diffuser',
    description: 'Ultrasonic essential oil diffuser with LED lights. Creates a relaxing atmosphere with your favorite scents.',
    price: 29.99,
    category: 'Home & Garden',
    brand: 'ZenHome',
    stock: 60,
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500',
      'https://images.unsplash.com/photo-1608571607321-3c4e5912cf5c?w=500'
    ],
    isFeatured: false,
    discount: 25
  },
  {
    name: 'Wireless Gaming Mouse',
    description: 'High-precision gaming mouse with RGB lighting and programmable buttons. 20,000 DPI sensor.',
    price: 79.99,
    category: 'Electronics',
    brand: 'GameTech',
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
      'https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500'
    ],
    isFeatured: true
  },
  {
    name: 'Mechanical Keyboard RGB',
    description: 'Premium mechanical keyboard with customizable RGB backlighting and Cherry MX switches.',
    price: 159.99,
    category: 'Electronics',
    brand: 'GameTech',
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500'
    ],
    isFeatured: false,
    discount: 10
  },
  {
    name: 'Running Shoes Pro',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper. Perfect for long-distance running.',
    price: 119.99,
    category: 'Sports',
    brand: 'SpeedRun',
    stock: 80,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500'
    ],
    isFeatured: true,
    discount: 15
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create users
    const createdUsers = await User.insertMany(users);
    console.log('✅ Users created');

    // Create products
    const createdProducts = await Product.insertMany(products);
    console.log('✅ Products created');

    console.log('\n🎉 Database seeded successfully!');
    console.log(`📊 Created ${createdUsers.length} users and ${createdProducts.length} products`);
    console.log('\n👤 Demo Login Credentials:');
    console.log('   Admin: admin@demo.com / password123');
    console.log('   User: user@demo.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();