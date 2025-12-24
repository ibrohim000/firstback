const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://umarxojayevibrohim700_db_user:DlMlviXMlZ3V1KFz@cluster0.gzcqmp7.mongodb.net/",
        );
        console.log("MongoDB Connected ✅");
    } catch (err) {
        console.log("MongoDB Error ❌", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
