import User from "../models/userModel.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import bcrypt from "bcryptjs";
import createToken from "../utils/createToken.js";

export const createUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    throw new Error("please fill all the inputs");
  }
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400).send("user already exist");
    return;
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = new User({ username, email, password: hashedPassword });
  try {
    await newUser.save();
    createToken(res, newUser._id);
    

    res.status(200).json({
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      isAdmin: newUser.isAdmin,
    });
  } catch (error) {
    res.status(400);
    throw new Error("invalid user data");
  }
});

// login route
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (isPasswordValid) {
      createToken(res, existingUser._id);
      res.status(201).json({
        _id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
        isAdmin: existingUser.isAdmin,
      });
      return
    } else {
        res.send("invalid credientials")
    }
  }
  
});

// logout route
export const logOutUser = asyncHandler(async (req, res) => {
    res.cookie("token" , "" , {
        httpOnly: true,
        expires: new Date(0), 
    })
    res.status(200).json({message: "Logout Sucessfully"})
});


// get all user
export const getAllUsers = asyncHandler(async (req , res) => {
    const users = await User.find({})
    res.json(users)
})

// get user profile
export const getCurrentUserProfile = asyncHandler(async (req , res) => {
     const user = await User.findById(req.user._id)
     if(user) {
      res.json ({
        _id: user._id,
        username: user.username,
        email: user.email,
      })
     } else {
      res.status(400);
      throw new Error("User not found")
     }
})

// update user profile
export const updateCurrentUserProfile = asyncHandler(async (req , res) => {
     const user = await User.findById(req.user._id)
     
     if(user) {
      user.username = req.body.username || user.username
      user.email = req.body.email || user.email

      if(req.body.password) {
        const salt = await bcrypt.genSalt(10);
       const hashedPassword = await bcrypt.hash(req.body.password, salt);
        user.password = hashedPassword
      }
      const updatedUser = await user.save()
      res.json({
        _id: updatedUser._id,
        username: updatedUser.username,                   
        email: updatedUser.email,
        isAdmin: updatedUser.isAdmin
      })
     } else {
      res.status(400);
      throw new Error("User not found")
     }
})

// delete user by ID as admin
export const deleteUserbyID = asyncHandler(async (req , res) => {
     const user = await User.findById(req.params.id)
     
     if(user) {
      if(user.isAdmin) {
        res.status(400)
        throw new Error("Cannot delete admin user")
      }
      await User.deleteOne({_id: user._id})
      res.json({
        message:"user removed sucessfully"
      })
     } else {
      res.status(404);
      throw new Error("User not found")
     }
})

//get user by id as admin
export const getUserbyID = asyncHandler(async (req , res) => {
     const user = await User.findById(req.params.id).select("-password")
     
     if(user) {
      if(user.isAdmin) {
        res.status(400)
        throw new Error("Cannot get admin ")
      }
      await User.findById({_id: user._id})
      res.json(user)
     } else {
      res.status(404);
      throw new Error("User not found")
     }
})



// update user by id as an admin
export const updateUserByID = asyncHandler(async (req , res) => {
     const user = await User.findById(req.params.id)
     
     if(user) {
      user.username = req.body.username || user.username
      user.email = req.body.email || user.email
      user.isAdmin = Boolean(req.body.isAdmin)
      const updatedUser = await user.save()
      res.json({
        _id: updatedUser._id,
        username: updatedUser.username,                   
        email: updatedUser.email,
        isAdmin: updatedUser.isAdmin
      })
      
     } else {
      res.status(400);
      throw new Error("User not found")
     }
})