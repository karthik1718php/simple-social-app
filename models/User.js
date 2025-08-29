const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    username: { type: String, required: [true, 'username is missing'] },
    email: { type: String, required: [true, 'email should not be null'] },
    password: String,
    profileImage: {
        type: String, // store URL or path to uploaded image
        default: "default-profile.png", // optional default image
    },
});

module.exports = new mongoose.model('User', userSchema)
