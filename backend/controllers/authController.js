const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Validation

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        // Check existing user

        const existingUser = await User.findOne({
            email
        });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash password

        const hashedPassword =
            await bcrypt.hash(password, 10);

        // Create user

        const user = new User({

            name,

            email,

            password: hashedPassword

        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

const login=async(req,res)=>{

    try{

        const{
            email,
            password
        }=req.body;

        if(
            !email||
            !password
        ){

            return res.status(400).json({
                message:"Please fill all fields"
            });

        }

        const user=await User.findOne({
            email
        });

        if(!user){

            return res.status(400).json({
                message:"Invalid Credentials"
            });

        }

        const isMatch=
        await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){

            return res.status(400).json({
                message:"Invalid Credentials"
            });

        }

        const token=jwt.sign(

            {
                id:user._id
            },

             process.env.JWT_SECRET,

            {
                expiresIn:"1d"
            }

        );

        res.json({

            token,

            message:"Login Successful"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({
            message:"Server Error"
        });

    }

};
module.exports = {
    register, login
};