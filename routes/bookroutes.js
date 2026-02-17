const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");

// Get all books
router.get("/", auth, async (req,res)=>{
    const books = await Book.find();
    res.json(books);
});

// Add book
router.post("/add", auth, async (req,res)=>{
    const {title,author,category} = req.body;
    try{
        await Book.create({title,author,category});
        res.json({message:"Book added"});
    }catch(err){
        res.status(400).json({message:"Error adding book"});
    }
});

// Delete book
router.delete("/delete/:id", auth, async (req,res)=>{
    const {id} = req.params;
    await Book.findByIdAndDelete(id);
    res.json({message:"Book deleted"});
});

module.exports = router;
