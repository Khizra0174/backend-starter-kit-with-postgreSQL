const Joi = require('joi')

const createUser = Joi.object({
    email: Joi.string().email().required(),
    name: Joi.string().max(100).allow(null,''),
    password: Joi.string().min(8).required()
});

const updateUser = Joi.object({
    email: Joi.string().email(),
    name: Joi.string().max(100).allow(null,''),
    password: Joi.string().min(8)
});

module.exports = { createUser, updateUser};