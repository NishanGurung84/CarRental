import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        console.log("🔐 Protect middleware called");
        console.log("📋 All headers:", req.headers);
        
        const token = req.headers.authorization;
        console.log("📝 Token received:", token);
        
        if (!token) {
            console.log("❌ No token found");
            return res.json({ success: false, message: 'Unauthorized - No token provided' });
        }

        console.log("🔍 Verifying token with secret:", process.env.JWT_SECRET);
        const userId = jwt.verify(token, process.env.JWT_SECRET);
        console.log("✅ Token verified, userId:", userId);
        
        if (!userId) {
            console.log("❌ userId is falsy");
            return res.json({ success: false, message: 'Unauthorized - Invalid token' });
        }

        console.log("👤 Finding user with ID:", userId);
        req.user = await User.findById(userId).select('-password');
        console.log("✅ User found:", req.user);
        
        if (!req.user) {
            console.log("❌ User not found in database");
            return res.json({ success: false, message: 'Unauthorized - User not found' });
        }

        console.log("✅ Calling next()...");
        next();

    } catch (error) {
        console.log('❌ Auth error:', error.message);
        console.log('❌ Full error:', error);
        return res.json({ success: false, message: 'Unauthorized - Token verification failed: ' + error.message });
    }
}