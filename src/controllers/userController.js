const userService = require('../services/userServices');


const create = async (req, res, next) => {
    try {
        const payload = req.body;
        const user = await userService.createUser(payload);
        res.status(201).json({ success: true, data: user });
    } 
    catch (err) {
        // To handle unique constraint error for email
        if (err.code === 'P2002') {
           err.message='Email already in use';
        }
        next(err);
    }
};



const getOne = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user){
            return res.status(404).json({ success: false, message: 'User not found' });
        } 
        res.json({ success: true, data: user });
    } 
    catch (err) { 
        next(err); 
    }
};


const update = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user){
            return res.status(404).json({ success: false, message: 'User not found' });
        } 
        const updateduser = await userService.updateUser(req.params.id, req.body);
        res.json({ success: true, data: updateduser });
    } 
    catch (err) {
        next(err);
    }
};


const remove = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user){
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        await userService.deleteUser(req.params.id);
        res.status(204).send();
    } 
    catch (err) {
        next(err);
    }
};


module.exports = { create, getOne, update, remove };