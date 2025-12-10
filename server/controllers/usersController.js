import userModel from "../models/userModel.js";
class userController {
  static getAllUsers= async(req, res) =>{
    try {
        const allUsers = await userModel.find({});
        if(allUsers){
            return res.status(200).json(allUsers);
        }
    } catch (error) {
        return res.status(400).json(error);
        
    }
};
   static createUser= async(req, res) =>{
    const {name, email, age} = req.body;
    try {
        if(name && email && age){
            const newUser = new userModel({
                name:name, 
                email:email,
                age:age,
            });
            const savedUser = await newUser.save();
            if(savedUser){
                return res.status(201).json({message: "User created successfully", user: savedUser});
            }
            else{
                return res.status(400).json({message: "Something went wrong"});
            }
        }
        else{
            return res.status(400).json({message: "All fields are required"});
        }

    } catch (error) {
        return res.status(400).json(error);
    }
};
   static getSingleUser= async(req, res) =>{
    const {id} = req.params;    
    try {
        if(id)
            {
                const getSingleUser = await userModel.findById(id);
                return res.status(200).json(getSingleUser);
            }
        else{
            return res.status(400).json({message: "User id not found"});
        }
        
    } catch (error) {
        return res.status(400).json(error);
    }
};
   static updateUser= async(req, res) =>{
    const {id} = req.params;
    try {
        if(id)
            {
                const getUpdatedData = await userModel.findByIdAndUpdate(id, req.body);
                return res.status(200).json(getUpdatedData);
            }
        else{
            return res.status(400).json({message: "User id not found"});
        }
        
    } catch (error) {
        return res.status(400).json(error);
    }
   }
   static deleteUser= async(req, res) =>{
    const {id} = req.params;
    try {
        if(id)
            {
                const getDeletedData = await userModel.findByIdAndDelete(id);
                return res.status(200).json(getDeletedData);
            }
        else{
            return res.status(400).json({message: "User id not found"});
        }
        
    } catch (error) {
        return res.status(400).json(error);
    }
   }
};

export default userController;