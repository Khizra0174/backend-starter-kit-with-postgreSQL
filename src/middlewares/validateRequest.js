//validateRequest.js is a wrapper that is used to run Joi Schema

const validateRequest = (schema) => {
    return (req,res,next) => {
        const result = schema.validate(req.body, { abortEarly: false, allowUnknown: false});
        if(result.error){
            const errorDetails = result.error.details.map(e => e.message);
            return res.status(400).json({success: false, errors: errorDetails});
        }
        next();
    }
}

module.exports = validateRequest;