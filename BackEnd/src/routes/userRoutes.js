const express = require('express');
const router = express.Router();

const {getAllUsers, addNewUser, getUserById, updateUser, deleteUser} = require('../controllers/usersController');
const { verifyToken, verifyAdmin } = require('../middlewares/auth');

router.get('/user',verifyAdmin, getAllUsers);
router.post('/user', addNewUser);
router.get('/user/myprofile', verifyToken, getUserById);
router.patch('/user', verifyToken, updateUser);
router.delete('/user', verifyToken, deleteUser);

module.exports = router;