import User from "../models/userModel.js";
import bcryptJSHashed from "../utility/hashingByBcrypt.js";
import bcrypt from "bcryptjs";
import jsonWebTokenGenerate from "../utility/jsonTokenGenerator.js";
import generateOtp from "../utility/otpGenerator.js";
import nodemailer from "nodemailer";


//api endpoint for user registeration
export async function registerUser(req,res){

    try {
        const {name,email,password,confirmPassword} = req.body;
        console.log(name,email,password);
        
        //check if all the fields are available or not
        if(!name || !email || !password || !confirmPassword){
            return res.status(404).send({
                success: false,
                message: 'Please fill up all the fields',
        
            });

        }

        //check password and confirmPassword
        if(password !== confirmPassword){
            return res.status(404).send({
                success: false,
                message: 'password and confirm password not matched',
        
            });
        }

        const isUserExist = await User.findOne({email});
        if(isUserExist){
            return res.status(500).send({
                success: false,
                message: 'User already esists',
                
            });

        
        }

        //hash password before store
        const hashedPassword = bcryptJSHashed();

        const newUser = await User.create({
            name,email,password: hashedPassword
        });

        res.status(201).send({
            success: true,
            message: 'User registertration successfull',
            newUser
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'User registertration api failed',
            error
        });
        
    }

}

//api endpoint for login user
export async function loginUser(req,res){
    try {
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(404).send({
                success: false,
                message: 'both email and password is required',
            });
        }

        const user = await User.findOne({email: email});

        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User not exist, please register'
            });
        }

        //check user passowrd through is matching or not
         const isMatch = await bcrypt.compare(password, user.password);
         if (!isMatch) {
             return res.status(400).json({ 
                message: 'Invalid credentials' 
            });
         }

        //generate token
       const token = jsonWebTokenGenerate(user._id);
       
       user.token = token;
       await user.save();

        res.status(200).send({
            success: true,
            message: 'User logged in successfully',
            user,
            token
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'User login api failed',
            error
        });
        
    }
}

//api ending point for forgot password
export async function forgetPassword(req,res){
    const { email } = req.body;
    if(!email){
        return res.status(404).send({
            success: false,
            message: 'email id is required',
        });
    }

    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).send({
                success: false,
                message: 'User does not exist',
            });
        }

        //generate otp and send it through email and store otp in db alongside user
        const otp = generateOtp();
        //10 minute otp expiration time
        const otpExpiary = Date.now() + 10 * 60 * 1000;

        //store otp in db with user
        user.otp = otp;
        user.otpExpiary = otpExpiary;
        user.save();

        //send email
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "soubir2018@gmail.com",
                password: process.env.GMAIL_AUTH_PASS
            }
        });

        await transporter.sendMail({
            from: "soubir2018@gmail.com",
            to: user.email,
            subject: "Password reset otp",
            text: `Your otp is ${otp}`
        });

        res.status(200).send({
            success: true,
            message: "Otp sent to email",
            user
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'forget pasword api failed',
            error
        });
           
    }
}

//api endpoint for verify otp
export async function verifyOtp(req,res){
    const {email,otp} = req.body;
    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(500).send({
                success: false,
                message: 'user not found',
                
            });
        }
        //compare user entered otp and sent otp
        if(user.otp !== otp){
            return res.status(400).send({
                success: false,
                message: 'Invalid Otp',
                
            });
        }
        //check if otp is expired or not
        if(user.otpExpiary < Date.now()){
            return res.status(400).send({
                success: false,
                message: 'Otp expired',
                
            });
        }
        //if otp matched then go the next page
        res.status(200).send({
            success: true,
            message: 'verify otp successfull',
            
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'verify otp api failed',
            error
        });
        
    }
}

//api end point for reset password
export async function resetPassword(req,res){
    const {email,newPassword,confirmPassword} = req.body;

    try {
        if(!newPassword || !confirmPassword) {
            return res.status(404).send({
                success: false,
                message: 'newPassword & confirmPassword is required',
               
            });
        }
        //check if both pasword is equal or not
        if(newPassword === confirmPassword) {
            return res.status(404).send({
                success: false,
                message: 'newPassword & confirmPassword is not equal',
               
            });
        }

        const user = await userModel.findOne({email});
        if(!user){
            return res.status(500).send({
                success: false,
                message: 'user not exixt',
               
            });
        }

        //hash new password through hashing function
        const newHashPass = bcryptJSHashed(newPassword);

        user.password = newHashPass;
        user.otp = undefined;
        user.otpExpiary = undefined;

        await user.save();

        res.status(200).send({
            success: true,
            message: 'Reset password successfull',
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'reset pasword api failed',
            error
        });
    }
}