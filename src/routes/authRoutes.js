const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validateRequest = require('../middlewares/validateRequest');
const { registerUser, loginUser} = require('../validations/authValidation');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/register',validateRequest(registerUser),authController.register);
router.post('/login',validateRequest(loginUser),authController.login);
router.get('/profile',authMiddleware,authController.profile);

module.exports = router;