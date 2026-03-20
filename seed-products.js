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

const generateProducts = () => {
  const products = [];
  
  // Electronics (20 items)
  const electronicsNames = [
    'Wireless Earbuds Pro', 'Smart 4K TV 55"', 'Gaming Laptop RTX 4070', 'Noise Cancelling Headphones',
    'Smartphone Ultra 5G', 'Mechanical Keyboard RGB', 'Wireless Gaming Mouse', 'Tablet Pro 11"',
    'Smartwatch Series 8', 'Digital Camera 4K', 'Portable Bluetooth Speaker', 'Drone with HD Camera',
    'VR Headset Advanced', 'Fitness Tracker Band', 'Home Security Camera', 'External SSD 2TB',
    'Power Bank 20000mAh', 'Wireless Charging Pad', 'USB-C Hub Multiport', 'Streaming TV Stick'
  ];
  const electronicsImages = [
    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df', 'https://images.unsplash.com/photo-1593784991095-a205069470b6',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    'https://images.unsplash.com/photo-1598327105666-5b89351cb31b', 'https://images.unsplash.com/photo-1595225476474-87563907a212',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46', 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1', 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9',
    'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac', 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6',
    'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb', 'https://images.unsplash.com/photo-1622445272461-c6580cab6efa',
    'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5', 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3',
    'https://images.unsplash.com/photo-1647427017066-51d08d98d024', 'https://images.unsplash.com/photo-1540340061722-9293d5163008'
  ];

  for (let i = 0; i < 20; i++) {
    products.push({
      name: electronicsNames[i],
      description: `High-quality ${electronicsNames[i].toLowerCase()} with premium features and excellent durability. Perfect for daily use and professional tasks.`,
      price: Math.floor(Math.random() * 900) + 49.99,
      category: 'electronics',
      image: `${electronicsImages[i]}?auto=format&fit=crop&w=400&q=80`,
      stock: Math.floor(Math.random() * 50) + 10
    });
  }

  // Fashion (20 items)
  const fashionNames = [
    'Classic Denim Jacket', 'Cotton Casual T-Shirt', 'Winter Puffer Coat', 'Slim Fit Jeans',
    'Running Sneakers', 'Leather Wallet', 'Aviator Sunglasses', 'Unisex Hoodie',
    'Formal Dress Shirt', 'Summer Floral Dress', 'Athletic Gym Shorts', 'Wool Scarf',
    'Canvas Backpack', 'Beanie Hat', 'Ankle Boots', 'Polo Shirt',
    'Varsity Jacket', 'Chino Pants', 'Yoga Leggings', 'Chronograph Watch'
  ];
  const fashionImages = [
    'https://images.unsplash.com/photo-1576995853123-5a10305d93c0', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    'https://images.unsplash.com/photo-1539533018447-63fcce2678e3', 'https://images.unsplash.com/photo-1542272604-787c3835535d',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff', 'https://images.unsplash.com/photo-1627123424574-724758594e93',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
    'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c', 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1',
    'https://images.unsplash.com/photo-1533659828870-95ee305cee3e', 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531',
    'https://images.unsplash.com/photo-1520639888713-7851133b1ed0', 'https://images.unsplash.com/photo-1618517351616-3898bd306016',
    'https://images.unsplash.com/photo-1559551409-dadc959f76b8', 'https://images.unsplash.com/photo-1624378439575-d5e0474ce8be',
    'https://images.unsplash.com/photo-1506629082955-511b1aa562c8', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d'
  ];

  for (let i = 0; i < 20; i++) {
    products.push({
      name: fashionNames[i],
      description: `Stylish and comfortable ${fashionNames[i].toLowerCase()}. Made with premium materials to ensure you look good and feel great all day.`,
      price: Math.floor(Math.random() * 150) + 19.99,
      category: 'fashion',
      image: `${fashionImages[i]}?auto=format&fit=crop&w=400&q=80`,
      stock: Math.floor(Math.random() * 100) + 20
    });
  }

  // Home (20 items)
  const homeNames = [
    'Coffee Maker', 'Ceramic Mug Set', 'Cotton Bed Sheets', 'Aromatherapy Diffuser',
    'Desk Lamp', 'Throw Pillows', 'Wool Throw Blanket', 'Minimalist Wall Clock',
    'Non-Stick Frying Pan', 'Kitchen Knife Set', 'Wooden Cutting Board', 'Scented Soy Candle',
    'Air Purifier', 'Robot Vacuum', 'Bathroom Towel Set', 'Woven Storage Basket',
    'Indoor Potted Plant', 'Picture Frame Set', 'Accent Chair', 'Area Rug'
  ];
  const homeImages = [
    'https://images.unsplash.com/photo-1517083049182-3e284a1ee3e2', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d',
    'https://images.unsplash.com/photo-1522771730849-fb3c7cd47f52', 'https://images.unsplash.com/photo-1608508122340-a1993effc4cd',
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c', 'https://images.unsplash.com/photo-1584100936553-73c7cbcc9e13',
    'https://images.unsplash.com/photo-1580136934891-62d100cbee91', 'https://images.unsplash.com/photo-1563861826-11f8cd53267d',
    'https://images.unsplash.com/photo-1584988581640-ee26aa4b1625', 'https://images.unsplash.com/photo-1593618998160-e34014e67546',
    'https://images.unsplash.com/photo-1629215037984-7a33edb1dbab', 'https://images.unsplash.com/photo-1603006905206-890251703bb3',
    'https://images.unsplash.com/photo-1597025807498-f4eeac2561fc', 'https://images.unsplash.com/photo-1589923188900-85dae523342b',
    'https://images.unsplash.com/photo-1616886472251-840bfeb5ad41', 'https://images.unsplash.com/photo-1601662528567-526cd06f6582',
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411', 'https://images.unsplash.com/photo-1583847291307-2ca1953250c6',
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c', 'https://images.unsplash.com/photo-1575414003593-eea4025ea2be'
  ];

  for (let i = 0; i < 20; i++) {
    products.push({
      name: homeNames[i],
      description: `Beautiful and functional ${homeNames[i].toLowerCase()} designed to elevate your home décor and make daily tasks easier.`,
      price: Math.floor(Math.random() * 200) + 14.99,
      category: 'home',
      image: `${homeImages[i]}?auto=format&fit=crop&w=400&q=80`,
      stock: Math.floor(Math.random() * 60) + 5
    });
  }

  return products;
};

async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to Database');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    const products = generateProducts();
    await Product.insertMany(products);
    console.log(`Successfully added ${products.length} products to the database!`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();
