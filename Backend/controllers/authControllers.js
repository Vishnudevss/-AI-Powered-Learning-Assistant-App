import jwt from "jsonwebtoken";
import User from "../models/User.js"

const generateToken = (id) => {
    return jwt.sign({_id: id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXP
    });

}
//user registration,public
export const register = async (req, res, next) => {
    try {

        const { username, email, password } = req.body;

        //if already user checking

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({
                success: false,
                error:
                    userExist.email === email ?
                        "Email already exist" :
                        "username already exist",

                statuscode: 400
            })
        }

        //creating user
        const user = await User.create({
            username,
            email,
            password
        })

        //generate4 token
        const token = generateToken(user._id);

        res.status(201).json({
            sucess: true,
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    profileimgae: user.profileImage,
                    createdAt: user.createdAt
                },
                token
            },
            message: "user registered successfully",
        })


    }
    catch (error) {
        next(error)
    }
}


//user login,public
export const login = async (req, res, next) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: "please provide email or password",
                statuscode: 400
            })
        }

        //find user
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                error: "invalid credentials",
                statuscode: 401
            })
        }

        //chech password-User model function used
        const isMatched = await user.matchPassword(password);

        if (!isMatched) {
            return res.status(401).json({
                success: false,
                error: "invalid credentials",
                statuscode: 401
            })
        }

        //generating token
        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileimgae: user.profileImage,
            },
            token,
            message:"Login Success"
        })

    }
    catch (error) {
        next(error)
    }
}

//private routes 

//getuserprofile
export const getProfile = async (req, res, next) => {
    try {

        const user = await User.findById(req.user._id);

        return res.status(200).json({
            success: true,
            data: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileimgae: user.profileImage,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            }
        })

    }
    catch (error) {
        next(error)
    }

}

//update
export const updateProfile = async (req, res, next) => {
    try {

        const { username, email, profileImage } = req.body;

        const user = await User.findById(req.user._id);

        if (username) user.username = username;
        if (email) user.email = email;
        if (profileImage) user.profileImage = profileImage

        await user.save();


        return res.status(200).json({
            success: true,
            data: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileimgae: user.profileImage,
           
            }
        })
    }
    catch (error) {
        next(error)
    }
}

//changepassword
export const changePassword = async (req, res, next) => {
    try {
      const {currentPassword,newPassword}=req.body;

     if(!currentPassword||!newPassword){
        return res.status(400).json({
            success:false,
            error:"enter current password or newpassword",
            statuscode:400
        })
     }


     const user=await User.findById(req.user._id).select("+password");

     const isMatched=await user.matchPassword(currentPassword)

     if(!isMatched){
        return res.status(400).json({
            success:false,
            error:"password incorrect"
        })
     }

     //update
     user.password=newPassword;
     await user.save();

     return res.status(200).json({
        success:true,
        message:"password updated successfully"
     })

    }
    catch (error) {
        next(error)
    }
};