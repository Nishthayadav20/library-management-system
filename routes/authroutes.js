const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
require("dotenv").config();

// Register
router.post("/register", async (req,res)=>{
    const {name,email,password,role} = req.body;
    const hashed = await bcrypt.hash(password,10);
    try{
        const user = await User.create({name,email,password:hashed,role});
        res.json({message:"User registered"});
    }catch(err){
        res.status(400).json({message:"Error registering user", err});
    }
});

// Login
router.post("/login", async (req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:"User not found"});
    const valid = await bcrypt.compare(password,user.password);
    if(!valid) return res.status(400).json({message:"Wrong password"});
    const token = jwt.sign({id:user._id,email:user.email,role:user.role},process.env.JWT_SECRET);
    res.json({token, role:user.role, userEmail:user.email});
});

module.exports = router;
