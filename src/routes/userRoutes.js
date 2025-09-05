const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const validateRequest = require('../middlewares/validateRequest');
const { createUser, updateUser } = require('../validations/userValidation');

router.post('/',validateRequest(createUser),userController.create);
router.get('/:id',userController.getOne);
router.put('/:id',validateRequest(updateUser),userController.update);
router.delete('/:id',userController.remove);

module.exports = router