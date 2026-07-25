const mongoose = require('mongoose');

const impactItemSchema = new mongoose.Schema({
    clientName: { type: String, required: true },
    metric: String,
    thumbnail: String,
    videoUrl: String,
    order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('ImpactItem', impactItemSchema);
