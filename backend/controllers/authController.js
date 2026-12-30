import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists!! Please login",
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = await User.create({
      name: name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User Not Found",
      });
    }

    const isPasswordCorrect = await bcryptjs.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const isProd = process.env.NODE_ENV === "production";
    const token = generateToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      path:"/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

const getMe=async (req,res)=>{
  try{
    const user=await User.findById(req.user);
    if(!user){
      return res.status(404).json({
        success:false,
        message:"User not found"
      });
    }

    return res.status(200).json({
      success:true,
      user:{
        id:user._id,
        name:user.name,
        email:user.email
      }
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:"Server error"
    });
  }
};

const logout=async (req,res)=>{
  try{
    const isProd = process.env.NODE_ENV === "production";
    res.clearCookie("token",{
      httpOnly:true,
      secure:isProd,
      sameSite:isProd ? "none" : "lax",
      path:"/"
    });

    return res.status(200).json({
      success:true,
      message:"Logout successfully"
    })
  }
  
  catch(error){
    return res.status(500).json({
      success:false,
      message:"Server error"
    })
  }
}

export { registerUser, loginUser,getMe,logout };
