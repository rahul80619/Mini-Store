const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/mini-ecommerce';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' }
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function seedAdmin() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to DB');

  const email = process.argv[2] || 'admin@example.com';
  
  const user = await User.findOne({ email });
  if (!user) {
    console.log(`User ${email} not found. Please register first.`);
  } else {
    user.role = 'admin';
    await user.save();
    console.log(`Successfully made ${email} an admin!`);
  }

  mongoose.connection.close();
}

seedAdmin();
