const db = require('../models');

exports.getAllUsers = async () => {
    return await db.User.findAll();
};

exports.getUserById = async (id) => {
    return await db.User.findByPk(id);
};

exports.createUser = async (data) => {
    return await db.User.create({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email
    });
};

exports.updateUser = async (id, data) => {
    const user = await db.User.findByPk(id);
    if (!user) return null;
    user.firstName = data.firstName;
    user.lastName = data.lastName;
    user.email = data.email;
    await user.save();
    return user;
};

exports.deleteUser = async (id) => {
    const user = await db.User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return true;
};