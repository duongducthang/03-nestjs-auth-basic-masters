
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Use the working connection string
const uri = "mongodb://duongducthang142_db_user:1234567890@ac-ahzahkx-shard-00-00.quqiwcq.mongodb.net:27017/nest-auth?ssl=true&authSource=admin&retryWrites=true&w=majority";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});
const User = mongoose.model('User', userSchema);

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, family: 4 })
  .then(async () => {
    console.log("Connected to DB...");
    
    const email = 'hoidanit@gmail.com';
    const rawPassword = '123456';
    
    // Hash password
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(rawPassword, salt);
    
    // Check if user exists
    let user = await User.findOne({ email });
    
    if (user) {
        console.log(`User ${email} exists. Updating password...`);
        user.password = hashPassword;
        user.name = "eric update"; // Match video
        await user.save();
        console.log("✅ User updated successfully!");
    } else {
        console.log(`User ${email} not found. Creating new user...`);
        user = await User.create({
            name: "eric update",
            email: email,
            password: hashPassword
        });
        console.log("✅ User created successfully!");
    }

    console.log("User Info in DB:");
    console.log("ID:", user._id);
    console.log("Email:", user.email);
    console.log("Password Hash:", user.password);

    process.exit(0);
  })
  .catch(err => {
    console.error("Error:", err);
    process.exit(1);
  });
