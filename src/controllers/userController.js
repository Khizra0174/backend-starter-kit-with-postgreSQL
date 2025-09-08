const userService = require('../services/userServices');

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
        const removedUser = await userService.deleteUser(req.params.id);
        res.status(204).send({ success: true, data: removedUser});
    } 
    catch (err) {
        next(err);
    }
};


module.exports = { getOne, update, remove };