const mongoose = require('mongoose')
// MongoDB connection
const dbConfig = async () => {

    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/social')
        console.log('db connected')
    }
    catch (err) {
        console.log('db not connected')
    }
};

module.exports = dbConfig
