
const mongoose = require('mongoose');

// Try with password '1234567890'
const uri = "mongodb://duongducthang142_db_user:1234567890@ac-ahzahkx-shard-00-00.quqiwcq.mongodb.net:27017/nest-auth?ssl=true&authSource=admin";

console.log("Đang thử kết nối với PASS 1234567890...");
console.log("URI: ", uri.replace(/:([^:@]+)@/, ":****@")); 

mongoose.connect(uri, { 
    serverSelectionTimeoutMS: 5000,
    family: 4
})
  .then(() => {
    console.log("✅ KẾT NỐI THÀNH CÔNG! (Password Correct)");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ KẾT NỐI THẤT BẠI!");
    console.error("Lỗi:", err.message);
    process.exit(1);
  });
