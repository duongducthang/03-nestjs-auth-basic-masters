
const mongoose = require('mongoose');
const uri = "mongodb://duongducthang142_db_user:h1XsBWSxFyx0sUaY@ac-ahzahkx-shard-00-00.quqiwcq.mongodb.net:27017,ac-ahzahkx-shard-00-01.quqiwcq.mongodb.net:27017,ac-ahzahkx-shard-00-02.quqiwcq.mongodb.net:27017/nest-auth?ssl=true&replicaSet=atlas-ahzahkx-shard-0&authSource=admin&retryWrites=true&w=majority";

console.log("Đang thử kết nối tới MongoDB...");
mongoose.connect(uri)
  .then(() => {
    console.log("Kết nối THÀNH CÔNG!");
    process.exit(0);
  })
  .catch(err => {
    console.error("Kết nối THẤT BẠI!");
    console.error("Lỗi:", err.message);
    console.error("Mã lỗi:", err.code);
    console.error("Nguyên nhân có thể:");
    if (err.message.includes("bad auth")) console.error("- Sai Username hoặc Password");
    if (err.message.includes("timed out") || err.message.includes("ECONNREFUSED")) console.error("- IP của bạn chưa được Whitelist trên MongoDB Atlas");
    process.exit(1);
  });
