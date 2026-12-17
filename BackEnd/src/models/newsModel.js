const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const newsSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    game: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const newsModel = mongoose.model("New", newsSchema, "news");

module.exports = newsModel;