const authServices = require('../services/authServices');

const register = async (req, res, next) => {
    try {
        const userData = req.body;
        const token = await authServices.registerUser(userData);
        return res.status(201).json({ success: true, data: token });
    } 
    catch (err) {
        // To handle unique constraint error for email
        if (err.code === 'P2002') {
            err.status = 409;
            err.message='Email already in use';
        }
        next(err);
    }
};

const login = async (req, res, next) => {
  try {
    const userData = req.body;
    const token = await authServices.loginUser(userData);
    return res.json({success: true,data: token});
  } 
  catch (err) {
    next(err);
  }
};

const profile = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    if (!userId){
        const err = new Error("Unauthorized");
        err.status = 401;
        throw err;
    }
    const user = await authServices.userProfile(userId);
    return res.json({ success: true, data: user });
  } 
  catch (err) {
    next(err);
  }
};


module.exports = {register, login, profile}