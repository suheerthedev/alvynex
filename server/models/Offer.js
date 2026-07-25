const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    features: [String],
    ctaText: String,
    ctaLink: String,
    order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Offer', offerSchema);
