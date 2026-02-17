const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
    bookTitle: String,
    userEmail: String,
    status: { type: String, enum: ["issued","returned"], default: "issued" },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Issue", issueSchema);
