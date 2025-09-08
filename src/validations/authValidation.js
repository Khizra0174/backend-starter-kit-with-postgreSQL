const Joi = require('joi');

const registerUser = Joi.object({
    name: Joi.string().max(100).allow(null,''),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
});

const loginUser = Joi.object({
    email:Joi.string().email().required(),
    password: Joi.string().min(8).required()
});

module.exports = { registerUser, loginUser};