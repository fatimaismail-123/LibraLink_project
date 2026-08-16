const jwt = require('jsonwebtoken');
const { promisify } = require('util');

const generateToken = (id) => {
    return jwt.sign({
        id,
        role,
    }, process.env.JWT_SECRET, 
    {
        expiresIn: process.env.JWT_EXPIRES_IN

    }
);
};
module.exports = generateToken;
