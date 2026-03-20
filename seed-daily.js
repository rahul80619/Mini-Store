const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/mini-ecommerce';

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const generateDailyProducts = () => {
  const products = [];
  
  // Food (20 items)
  const foodNames = [
    'Organic Quinoa', 'Premium Olive Oil', 'Whole Wheat Pasta', 'Basmati Rice',
    'Canned Tomatos', 'Peanut Butter', 'Almond Milk', 'Organic Honey',
    'Rolled Oats', 'Canned Black Beans', 'Green Tea Packs', 'Roasted Coffee Beans',
    'Sea Salt', 'Black Pepper Grinder', 'Chicken Broth', 'Maple Syrup',
    'Granola Bar Pack', 'Trail Mix', 'Dark Chocolate Bar', 'Macaroni and Cheese'
  ];
  for (let i = 0; i < 20; i++) {
    products.push({
      name: foodNames[i],
      description: `High quality pantry essential: ${foodNames[i].toLowerCase()}. Sourced from premium ingredients for your everyday needs.`,
      price: Math.floor(Math.random() * 15) + 2.99,
      category: 'food',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      stock: Math.floor(Math.random() * 80) + 20
    });
  }

  // Fruit (20 items)
  const fruitNames = [
    'Fresh Bananas', 'Organic Apples', 'Sweet Strawberries', 'Navel Oranges',
    'Green Grapes', 'Red Seedless Grapes', 'Ripe Avocados', 'Fresh Blueberries',
    'Juicy Watermelon', 'Pineapple', 'Mangoes', 'Peaches',
    'Plums', 'Kiwis', 'Pears', 'Cherries',
    'Lemons', 'Limes', 'Grapefruit', 'Cantaloupe'
  ];
  for (let i = 0; i < 20; i++) {
    products.push({
      name: fruitNames[i],
      description: `Fresh, juicy, and naturally sweet ${fruitNames[i].toLowerCase()}. Perfect for a healthy snack or adding to your meals.`,
      price: Math.floor(Math.random() * 8) + 1.99,
      category: 'fruit',
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80',
      stock: Math.floor(Math.random() * 50) + 15
    });
  }

  // Dairy (20 items)
  const dairyNames = [
    'Whole Milk 1 Gallon', 'Unsalted Butter', 'Cheddar Cheese Block', 'Greek Yogurt',
    'Heavy Whipping Cream', 'Cream Cheese', 'Mozzarella Shredded', 'Sour Cream',
    'Skim Milk', 'Gouda Cheese', 'Swiss Cheese Slices', 'Parmesan Grated',
    'Cottage Cheese', 'Provolone Slices', 'Half and Half', 'String Cheese',
    'Evaporated Milk', 'Salted Butter', 'French Brie', 'Goat Cheese'
  ];
  for (let i = 0; i < 20; i++) {
    products.push({
      name: dairyNames[i],
      description: `Fresh dairy product: ${dairyNames[i].toLowerCase()}. Rich in flavor and essential nutrients for your daily routine.`,
      price: Math.floor(Math.random() * 10) + 2.49,
      category: 'dairy',
      image: 'https://images.unsplash.com/photo-1628088062826-c568971cb329?auto=format&fit=crop&w=400&q=80',
      stock: Math.floor(Math.random() * 40) + 10
    });
  }

  // Bakery (20 items)
  const bakeryNames = [
    'Sourdough Loaf', 'French Baguette', 'Croissants Pack', 'Chocolate Chip Cookies',
    'Whole Wheat Bread', 'Blueberry Muffins', 'Cinnamon Rolls', 'Rye Bread',
    'Plain Bagels', 'Everything Bagels', 'Garlic Bread', 'Dinner Rolls',
    'Pita Bread', 'English Muffins', 'Hamburger Buns', 'Hot Dog Buns',
    'Apple Pie', 'Brownies', 'Donuts Assorted', 'Biscotti'
  ];
  for (let i = 0; i < 20; i++) {
    products.push({
      name: bakeryNames[i],
      description: `Freshly baked ${bakeryNames[i].toLowerCase()}. Prepared daily with the finest ingredients for an authentic bakery taste.`,
      price: Math.floor(Math.random() * 12) + 3.99,
      category: 'bakery',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
      stock: Math.floor(Math.random() * 30) + 5
    });
  }

  // Vegetable (20 items)
  const vegetableNames = [
    'Fresh Spinach', 'Carrots Bunch', 'Broccoli Crowns', 'Red Bell Peppers',
    'Cherry Tomatoes', 'Yellow Onions', 'Garlic Bulbs', 'Russet Potatoes',
    'Cauliflower', 'Green Beans', 'Zucchini', 'Cucumbers',
    'Romaine Lettuce', 'Iceberg Lettuce', 'Celery Stalks', 'Sweet Potatoes',
    'Mushrooms Pack', 'Asparagus Bunch', 'Red Onions', 'Green Cabbage'
  ];
  for (let i = 0; i < 20; i++) {
    products.push({
      name: vegetableNames[i],
      description: `Farm fresh ${vegetableNames[i].toLowerCase()}. Packed with vitamins resulting in crisp and flavorful meals.`,
      price: Math.floor(Math.random() * 6) + 0.99,
      category: 'vegetable',
      image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=400&q=80',
      stock: Math.floor(Math.random() * 60) + 20
    });
  }

  return products;
};

async function seedDailyProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to Database');

    // We don't delete existing products to keep the first 60!
    // await Product.deleteMany({});
    
    // Instead we can remove old daily products to avoid duplicates during reruns (optional)
    await Product.deleteMany({ category: { $in: ['food', 'fruit', 'dairy', 'bakery', 'vegetable'] } });

    const products = generateDailyProducts();
    await Product.insertMany(products);
    console.log(`Successfully added ${products.length} daily products to the database!`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seedDailyProducts();
