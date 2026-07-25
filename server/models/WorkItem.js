const mongoose = require('mongoose');

const workItemSchema = new mongoose.Schema({
    title: { type: String, required: true },
    tag: String,
    tagColor: String,
    description: String,
    videoUrl: String,
    thumbnail: String,
    order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('WorkItem', workItemSchema);
