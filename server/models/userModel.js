import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,}, 
    age: {
        type: Number,
    },
});

const userModel = mongoose.model("users", userSchema);

export default userModel;