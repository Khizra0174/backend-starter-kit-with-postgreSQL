const prisma = require('../../prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config/evn');

const SALT_ROUNDS = 10;

const registerUser = async(data) =>{
    const {email, name, password} = data;
    const generatedSalt = await bcrypt.genSalt(SALT_ROUNDS);
    const hashedPassword = await bcrypt.hash(password,generatedSalt);

    const user  = await prisma.user.create({
        data: {
            email,
            name,
            password: hashedPassword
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

const loginUser = async(data) =>{
    const {email, password} = data;
    const user = await prisma.user.findUnique({where : {email}});
    if(!user){
        const err = new Error('Invalid email or password');
        err.status = 401;
        throw err;
    }

    const ispasswordMatch = await bcrypt.compare(password,user.password);
    if(!ispasswordMatch){
        const err = new Error('Invalid password');
        err.status = 401;
        throw err;
    }

    const token = jwt.sign({userId:user.id},config.secret_key,{expiresIn: config.secret_key_expires_in});
    return token;
}


const userProfile = async(id) =>{
    const userId = Number(id);
    const user = await prisma.user.findUnique({
        where: {id : userId},
        select: {id: true, name: true, email: true}
    });
    if(!user){
        const err = new Error('User not found');
        err.status = 404;
        throw err;
    }
    return user;
}
module.exports = {registerUser, loginUser, userProfile}