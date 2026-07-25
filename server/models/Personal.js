const mongoose = require('mongoose');

const personalSchema = new mongoose.Schema({
    name: String,
    shortName: String,
    title: String,
    email: String,
    phone: String,
    location: String,
    instagram: String,
    youtube: String,
    twitter: String,
    linkedin: String,
}, { timestamps: true });

module.exports = mongoose.model('Personal', personalSchema);
