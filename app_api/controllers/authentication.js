const passport = require('passport');
const User = require('../models/user');

const register = async (req, res) => {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    try {
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        const user = new User({
            name: name,
            email: email
        });

        user.setPassword(password);

        await user.save();

        return res.status(201).json({
            token: user.generateJwt()
        });

    } catch (err) {
        return res.status(500).json({
            message: 'Error registering user'
        });
    }
};

const login = (req, res) => {
    if (!req.body || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    passport.authenticate('local', { session: false },
        (err, user, info) => {
            if (err) {
                return res.status(500).json({
                    message: 'Authentication error'
                });
            }

            if (!user) {
                return res.status(401).json({
                    message: 'Incorrect email or password'
                });
            }

            return res.status(200).json({
                token: user.generateJwt()
            });
        }
    )(req, res);
};

module.exports = {
    register,
    login
};