const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const validateRequest = require('../middlewares/validateRequest');
const { updateUser } = require('../validations/userValidation');

router.get('/:id',userController.getOne);
router.put('/:id',validateRequest(updateUser),userController.update);
router.delete('/:id',userController.remove);

module.exports = router