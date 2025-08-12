// seedDatabase.js
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const { sampleProducts, sampleCategories } = require('./data/sampleData');

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/signup-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');
    
    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log('Cleared existing data');
    
    // Insert categories
    const categories = await Category.insertMany(sampleCategories);
    console.log(`✅ Categories seeded: ${categories.length}`);
    
    // Insert products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Products seeded: ${products.length}`);
    
    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Total Categories: ${categories.length}`);
    console.log(`📊 Total Products: ${products.length}`);
    
    // Display some sample data
    console.log('\n📋 Sample Categories:');
    categories.forEach(cat => {
      console.log(`  - ${cat.name} (${cat.slug})`);
    });
    
    console.log('\n📋 Sample Products:');
    products.slice(0, 5).forEach(product => {
      console.log(`  - ${product.name} (₹${product.price})`);
    });
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the seeding
seedDatabase(); 