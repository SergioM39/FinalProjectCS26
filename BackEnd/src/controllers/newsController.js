const NewsModel = require('../models/newsModel');

const getNews = async (req, res) => {
    try {
        const news = await NewsModel.find();
        res.status(200).json(news);
    } catch (error) {
        res.status(500).json({ error: "Error getting news" });
    }
}

const getNewsById = async (req, res) => {
    try {
        const newId = req.params.newId;
        const newItem = await NewsModel.findById(newId);
        if (!newItem) {
            return res.status(404).json({ error: 'New item not found' });
        }
        res.status(200).json(newItem);
    } catch (error) {
        res.status(500).json({ error: "Error getting the selected new" });
    }
}

const createNews = async (req, res) => {
    try {
        const newItem = req.body;
        await NewsModel.create(newItem);
        res.status(201).json({ message: 'New has been created successfully' });
    } catch (error) {
        res.status(500).json({ error: "Error creating a new"  });
    }
}

const updateNews = async (req, res) => {
    try {
        const newId = req.params.id;
        const updatedData = req.body;
        const updatedNew = await NewsModel.findByIdAndUpdate(
            newId,
            updatedData,
            { new: true }
        );
        if (!updatedNew) {
            return res.status(404).json({ message: 'New item not found' });
        }
        res.status(200).send({
            message: 'New updated successfully',
            newsItem: updatedNew
        })
    } catch (error) {
        res.status(500).json({ error: "Error updating the news item" });
    }
}

const deleteNews = async (req, res) => {
    try {
        const newId = req.params.id;
        const newItem = await NewsModel.findByIdAndDelete(newId);
        if (!newItem) {
            return res.status(404).json({ error: 'New item not found' });
        }
        res.status(200).json({ message: 'New deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: "Error deleting the news item" });
    }
}

module.exports = {
    getNews,
    getNewsById,
    createNews,
    updateNews,
    deleteNews
};