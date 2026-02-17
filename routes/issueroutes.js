const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const auth = require("../middleware/authMiddleware");

// All issues (admin)
router.get("/", auth, async (req,res)=>{
    const issues = await Issue.find();
    res.json(issues);
});

// Issue book (user)
router.post("/issue", auth, async (req,res)=>{
    const {bookId, bookTitle, userEmail} = req.body;
    try{
        const newIssue = await Issue.create({bookId, bookTitle, userEmail});
        res.json({message:"Book issued"});
    }catch(err){
        res.status(400).json({message:"Error issuing book"});
    }
});

// My issued books (user)
router.get("/my/:email", auth, async (req,res)=>{
    const issues = await Issue.find({userEmail:req.params.email});
    res.json(issues);
});

// Return book (user)
router.put("/return/:id", auth, async (req,res)=>{
    await Issue.findByIdAndUpdate(req.params.id,{status:"returned"});
    res.json({message:"Book returned"});
});

module.exports = router;
