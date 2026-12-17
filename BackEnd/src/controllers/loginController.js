const userModel = require('../models/usersModel');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } = require("../utils/utils");

const userSignup = async (req, res) => {
    try {
        const { name, surname,email, password, role} = req.body;
        const newUser = {
            name,
            surname,
            email,
            password: await bcrypt.hash(password, 10),
            role
        }
        
        await userModel.create(newUser);
    } catch (error) {
        res.status(500).send({ status: "Failed", error: error.message});
    }
};

const userLogin = async (req, res) => {
    try {
        const { email, password} = req.body;
        const user = await userModel.findOne({email: email});
        if(!user){
            return res.status(404).send("Wrong user or password, try again");
        }
        const validatePassword = await bcrypt.compare(password, user.password);
    
        if(!validatePassword){
            res.status(400).send("Wrong user or password, try again");
        }

        const payload = {
            _id: user._id,
            name: user.name,
            role: user.role
        }
        const token = generateToken(payload, false);
        const refreshToken = generateToken(payload, true);
        return res.status(200).send({user, token, refreshToken});
    } catch (error) {
        return res.status(500).send({ status: "Failed", error: error.message});
    }
}

const refreshToken = (req, res) => {
    try {
        
        const payload = {
            _id: req.payload._id,
            name: req.payload.name,
            role: req.payload.role
        }
        const token = generateToken(req.payload, false);
        const refreshToken = generateToken(req.payload, true);
        res.status(200).send("Token refreshed");
    } catch (error) {
        res.status(500).send({status:"Failed", error: error.message});
    }
}

module.exports = {userSignup, userLogin, refreshToken};