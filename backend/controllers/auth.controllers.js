import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken  from "../config/token.js";
export const signUp = async (req, res)=>{

    try{
        const {name,email,password}=req.body;
        const existEmail=await User.findOne({email});
        if(existEmail){
            return res.status(400).json({message:"email already exists!"})
        }
        if(password.length<6){
            return res.status(400).json({message:"Password must be at least 6 characters !"})
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user = await User.create({
            name,password:hashedPassword,email
        })
        const token =await genToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:false

        })
        return res.status(201).json(user)
        
    }
    catch(error){
        return res.status(500).json({message:`sign up error ${error}`})

    }

}



import jwt from "jsonwebtoken";

export const Login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false, // localhost
  });

  res.status(200).json({ message: "Login successful" });
};


export const logout = async (req, res)=>{
    try{
        res.clearCookie("token")
        return res.status(200).json({message:"Logout Success"})


    }
    catch(error){
        return res.status(500).json({message:`Logout error ${error}`})
    }

}
