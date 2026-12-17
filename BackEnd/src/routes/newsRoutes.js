const express = require('express');
const router = express.Router();
const { getNews, getNewsById, createNews, updateNews, deleteNews } = require('../controllers/newsController');
const { verifyAdmin} = require('../middlewares/auth');


router.get('/news', getNews);
router.get('/news/:id', getNewsById);
router.post('/news',verifyAdmin, createNews);
router.put('/news/:id',verifyAdmin, updateNews);
router.delete('/news/:id',verifyAdmin, deleteNews);

module.exports = router;