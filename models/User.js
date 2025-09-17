//User model, using this model we will save the data of user in the databse

import mongoose from "mongoose";
import { unique } from "next/dist/build/utils";

const userSchema = new mongosse.Schema({
    id:{type:String, required:true},
    email:{type:String, required:true,unique:true},
    name :{type:String, required:true},
    imageUrl :{type:String, required:true},
    cartItems:{type:Array, default:{}},
},{minimize : false})

const User = mongoose.models.User  ||  mongoose.model('User',userSchema)
//agar already existing hai toh wahi model use nhi hai toh naya model create karenge

export default User;

