
const mongoose = require('mongoose');

// Use the Single Shard connection string that worked
const uri = "mongodb://duongducthang142_db_user:1234567890@ac-ahzahkx-shard-00-00.quqiwcq.mongodb.net:27017/nest-auth?ssl=true&authSource=admin&retryWrites=true&w=majority";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});
const User = mongoose.model('User', userSchema);

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, family: 4 })
  .then(async () => {
    console.log("Connected to DB. Checking for user 'hoidanit@gmail.com'...");
    
    const user = await User.findOne({ email: 'hoidanit@gmail.com' });
    
    if (user) {
        console.log("✅ USER FOUND:");
        console.log("ID:", user._id);
        console.log("Email:", user.email);
        console.log("Password Hash:", user.password);
    } else {
        console.log("❌ USER NOT FOUND in Database!");
        console.log("This means the user was never created successfully.");
    }

    const allUsers = await User.find({});
    console.log(`Total users in DB: ${allUsers.length}`);
    allUsers.forEach(u => console.log(`- ${u.email} (${u.name})`));

    process.exit(0);
  })
  .catch(err => {
    console.error("Connection Error:", err);
    process.exit(1);
  });
