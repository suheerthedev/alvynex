const mongoose = require('mongoose');

const faqItemSchema = new mongoose.Schema({
    question: { type: String, required: true },
    answer: String,
    order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('FaqItem', faqItemSchema);
