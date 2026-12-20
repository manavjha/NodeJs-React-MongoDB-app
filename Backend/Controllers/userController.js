import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const getAllUsers = async (req, res) => {
    try {
       const todo =  await User.find();
        res.status(200).json({ message: "Users fetched successfully !!!",todo });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const Signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        bcrypt.hash(password, 10, async (err, hashedPassword) => {
            if (err) {
                return res.status(500).json({ message: "Error hashing password" });
            }
            const todo = await User.create({ name, email, password: hashedPassword });
            res.status(201).json({ message: "Users Sign up successfully !!!", todo });
        });
       //
     //  const todo =  await User.create({ name, email, password });
     //   res.status(201).json({ message: "Users Sign up successfully !!!",todo });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
       const user =  await User.findOne({ email});
       if(!user || !(await bcrypt.compare(password, user.password))) {
         res.status(401).json({ message: "Invalid email or password !!!" });
       }
      const token =  jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      console.log(token);
      // const todo =  await User.findOne({ email, password });
        res.status(201).json({ message: "Users Login successfully !!!",token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

/* export const createUser = async (req, res) => {
   // const user = new User(req.body);
   const { name, email, password } = req.body;
   const user = new User({
       name,
       email,
       password
   });
   const userval = await User.createUser(user);
   //const existingUser = await User.findOne({ email: email });
   await User.findOne({ email: email }).then((existingUser) => {
       if (existingUser) {
           return res.status(400).json({ message: 'User already exists' });
       }
   });      
    try {
        const newUser = await user.save();
        res.status(201).json(userval);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
} */

/* export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const updateUserById = async (req, res) => {
  //  const { name } = req.params
    try {                               
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(updatedUser);
    } catch (error) {           
        res.status(400).json({ message: error.message });
    }
}

export const deleteUserById = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
} */