const Joi = require('joi')

const updateUser = Joi.object({
    email: Joi.string().email(),
    name: Joi.string().max(100).allow(null,''),
    password: Joi.string().min(8)
});

module.exports = { createUser, updateUser};