const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const registermail = require('../mail/mailer')

exports.registeruser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body

        const checkExistUser = await User.findOne({ email })

        if (checkExistUser) {
            res.status(400).json({ message: 'this email already exist' })
        }

        if (password.length < 6) {
            res.status(400).json({ message: 'password length min should be 6' })
        }

        const hashedpassword = await bcrypt.hash(password, 6)
        const profileImage = req.file ? req.file.path : undefined;

        const saveduser = await User.create({ username, email, password: hashedpassword, profileImage })

        //send mail
        await registermail(email,username)

        res.status(201).json({ saveduser })
    }
    catch (err) {
        next(err)
    }
}

exports.loginUser = async (req, res,next) => {
    try {

        const { email, password } = req.body

        const existUser = await User.findOne({ email })

        if (!existUser) {
            res.status(400).json({ message: "not a valid email" })
        }
        const passwordMatch = await bcrypt.compare(password,existUser.password)

        if (!passwordMatch) {
            res.status(400).json({ message: "check credentials" })
        }

        const token = jwt.sign({ id: existUser._id }, process.env.JWT_SECRET, { expiresIn: "1h" })
        res.status(200).json({ token: token, data: existUser })

    } catch (err) {
        next(err)
    }
}

exports.userList = async (req, res,next) => {
    try {

        const userlist = await User.find()
        res.status(200).json({ success: true, data: userlist })

    } catch (err) {
        next(err)
    }
}