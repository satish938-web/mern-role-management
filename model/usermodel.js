import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    status:{
        type:String,

        enum:["active","blocked"],
        default:"active"
    }
},{timestamps:true})

export default mongoose.model("User",userSchema);
