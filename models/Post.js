const mongoose = require('mongoose')
const postSchema = new mongoose.Schema({
    userId: String, image: String, caption: String, likes: { type: Number, default: 0 }
});

module.exports = new mongoose.model('Post', postSchema)
