const express = require('express')
const router = express.Router()
const upload = require('../middlewares/FileUpload')
const auth = require('../middlewares/AuthMiddleware')

const { createPost, postList, postLikes } = require('../controllers/PostController')
router.post('/create', upload.single('image'), auth, createPost)
router.get('/', auth, postList)
router.get('/like/:id', auth, postLikes)
module.exports = router