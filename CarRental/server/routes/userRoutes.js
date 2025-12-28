import express from "express";
import { loginUser, registerUser, getUserData } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
import User from "../models/User.js";  // ✅ Add this

const userRoutes = express.Router();

userRoutes.get('/test', (req, res) => {
  console.log("✅ /api/user/test hit!");
  res.json({ message: "User route test works!" });
});

userRoutes.post('/register', registerUser);
userRoutes.post('/login', loginUser);

userRoutes.get('/data', protect, async (req, res) => {
  console.log("🔍 /data route hit");
  try {
    console.log("👤 User from protect:", req.user?._id);
    
    if (!req.user) {
      return res.json({ success: false, message: "No user in request" });
    }
    
    const user = await User.findById(req.user._id).select('-password');
    console.log("✅ User found:", user?._id);
    
    return res.json({ success: true, user });
  } catch (error) {
    console.log("❌ Error:", error.message);
    return res.json({ success: false, message: error.message });
  }
});

export default userRoutes;