const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const validateRequest = require('../middlewares/validateRequest');
const { updateUser } = require('../validations/userValidation');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/:id',authMiddleware,userController.getOne);
router.put('/:id',authMiddleware,validateRequest(updateUser),userController.update);
router.delete('/:id',authMiddleware,userController.remove);

module.exports = router