const express = require('express');
const { userLogin, userSignup, refreshToken } = require('../controllers/loginController');
const { verifyToken } = require('../middlewares/auth');
const router = express.Router();

router.post('/signup', userSignup);
router.post('/login', userLogin);
router.get('refresh-token', verifyToken, refreshToken);

module.exports = router;