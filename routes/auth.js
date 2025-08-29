const express = require('express')
const upload = require("../middlewares/FileUpload");

const router = express.Router()
const authMiddleware = require('../middlewares/AuthMiddleware')
const { registeruser, loginUser, userList } = require('../controllers/AuthController')
router.post('/register', upload.single("profileImage"), registeruser)
router.post('/login', loginUser)
router.get('/userlist', authMiddleware, userList)

module.exports = router