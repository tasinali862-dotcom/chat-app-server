import jwt from 'jsonwebtoken'
import User from '../models/User.js';


// Middleware to protect Routes
export const protectRoute = async (req,res,next) => {
    try {
        const token = req.headers.token;

        // const decoded = jwt.verify(token,process.env.JWT_SECRET);
        let decoded;
        if (token) {
            decoded = jwt.verify(token,process.env.JWT_SECRET);
        } else return res.json({success:false,message:"User Was not found"});


        const user = await User.findById(decoded.userId).select("-password");

        if (!user) return res.json({success:false,message:"User Was not found"});

        req.user = user;
        next();
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message});
    }
}


