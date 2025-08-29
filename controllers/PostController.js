const express = require('express');
const Post = require('../models/Post')
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require('socket.io');
const io = new Server(server);

exports.createPost = async (req, res, next) => {

    try {

        const { caption, token } = req.body;
        const decoded = jwt.verify(token, 'secret');
        const post = new Post({ userId: decoded.id, caption, image: req.file.filename });
        await post.save();

        // Emit notification to all connected users
        io.emit('newPost', { message: `New post by user ${decoded.id}`, post });

        res.json({ message: 'Post created' });

    } catch (err) {
        next(err)
    }

}

exports.postList = async (req, res, next) => {
    try {
        const posts = await Post.find().sort({ _id: -1 });
        res.json(posts);
    } catch (err) {
        next(err)
    }
}

exports.postLikes = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        post.likes += 1;
        await post.save();

        io.emit('liked', { message: `Post ${post._id} got a like`, likes: post.likes });

        res.json({ message: 'Liked', likes: post.likes });
    } catch (err) {
        next(err)
    }
}

// Socket.io connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});