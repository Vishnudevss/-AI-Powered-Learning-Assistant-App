import jwt from "jsonwebtoken";
import User from "../models/User.js"

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {

            token = req.headers.authorization.split(" ")[1];


            //verify the token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded._id);


            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    error: "user not found",
                    statusCode: 401,
                })
            }

            next()
        } 
        catch (error) {
            return res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }
}


export default protect;