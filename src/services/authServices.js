const prisma = require('../../prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config/evn');

const SALT_ROUNDS = 10;

const registerUser = async(data) =>{
    const {email, name, password} = data;
    const generatedSalt = await bcrypt.genSalt(SALT_ROUNDS);
    const hashedPasasword = await bcrypt.hash(password,generatedSalt);

    const user  = await prisma.user.create({
        data: {
            email,
            name,
            password: hashedPasasword
        },
        select:{
            id: true,
            name:true,
            email: true,
            createdAt: true,
            updatedAt: true
        }
    });

    const token = jwt.sign({userId:user.id},config.secret_key,{expiresIn: config.secret_key_expires_in});
    return {token ,user};

}

module.exports = {registerUser}