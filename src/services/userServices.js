const prisma = require('../../prisma/client');

const getUserById = async (id) => {
    const userId = Number(id);
    if(Number.isNaN(userId)){
        const err= new Error("Invalid user id");
        err.status = 400;
        throw err;
    }
    const user = await prisma.user.findUnique({ 
        where: { id: userId },
        select: { id: true, email: true, name: true, createdAt: true, updatedAt: true }
     });
    if (!user) {
      const err = new Error('User is not found');
      err.status = 404;
      throw err;
    }
    return user;
};

const updateUser = async (id, data) => {
    const userId = Number(id);
    if(Number.isNaN(userId)){
        const err= new Error("Invalid user id");
        err.status = 400;
        throw err;
    }
    const updatedUser = await prisma.user.update({ 
        where: { id: userId },
        data,
        select: { id: true, email: true, name: true, createdAt: true, updatedAt: true }
    });
    return updatedUser;
};


const deleteUser = async (id) => {
    const userId = Number(id);
    if(Number.isNaN(userId)){
        const err= new Error("Invalid user id");
        err.status = 400;
        throw err;
    }
    const user = await prisma.user.findUnique({ 
        where: { id: userId },
        select: { id: true, email: true, name: true, createdAt: true, updatedAt: true }
    });
    if (!user) {
      const err = new Error('User not found');
      err.status = 404;
      throw err;
    }
    await prisma.user.delete({ where: { id: Number(id) } });
    return user;
};


module.exports = { getUserById, updateUser, deleteUser };