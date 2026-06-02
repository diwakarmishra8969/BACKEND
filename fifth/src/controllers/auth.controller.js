const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


async function registerUser(req, res) {

    const {email, password, username, role = 'user'} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            {email},
            {username}
        ]
    })

    if (isUserAlreadyExists) {
        return res.status(409).json({
            message: "User with this email or username already exists"
        })
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        email,
        password: hash,
        username,
        role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message:"User register successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role:user.role,
        }
    })
}

async function loginUser(req, res) {

    const {username, email, password} = req.body;

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })
        
    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })

    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message:"User login successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role:user.role,
        }
    })
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
}

module.exports = { registerUser, loginUser, logoutUser }