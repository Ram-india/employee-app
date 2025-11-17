const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
   

    const { username, email, password, role } = req.body;

    // Step 1: Validate input
    if (!username || !email || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Step 2: Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: "User already exists" });
    }

    // Step 3: Create new user (password will be hashed in model)
    const user = await User.create({ username, email, password, role });

    // Step 4: Return success response
    res.status(201).json({
      message: "User Registered Successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal server error",
      details: console.error("Signup Error:", error),
      
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: Check if email and password provided
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Step 2: Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    // Step 3: Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Step 4: Generate JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );

    // Step 5: Send token
    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
};

// Get user Info
const getUserInfo = async(req, res)=>{
  try{
    const{user}= req;
    res.status(200).json({user});
  }catch(error){
    res.status(500).json({error:"Internal server error."})
  }
}


module.exports = {
  registerUser,
  loginUser,
  getUserInfo
};