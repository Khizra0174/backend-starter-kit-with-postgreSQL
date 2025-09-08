const jwt = require('jsonwebtoken');
const config = require("./src/config/evn");

const authMiddleware = (req,res,next) =>{
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({success: false, message: 'Authorization header is missing'});
    }

    const token = authHeader.split(' ')[1];
    try{
        const userPayload = jwt.verify(token, config.secret_key);
        req.user = userPayload;
        next();
    }
    catch(err){
        return res.status(401).json({success: false, message: "Invalid or expired token"})
    }
}

module.exports = authMiddleware