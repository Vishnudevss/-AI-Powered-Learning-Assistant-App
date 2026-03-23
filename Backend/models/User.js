import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Please provide a username"],
        unique:true,
        trim:true,
        minlength:[3,"require atleast 3 characters"]
    },
    email:{
        type:String,
        required:[true,"please provide email"],
        unique:true,
    },
    password:{
        type:String,
        require:[true,"please provide a password"],
        unique:true,
        minlength:[6,"require atleast 3 characters"],
        select:false
    },
    profileImage:{
        type:String,
        default:null
    },
},{timestamps:true});

//hashing the password

userSchema.pre("save",async function(next){
    if(!this.isModified('password')){
        return null
    }
    const salt=await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
});

userSchema.methods.matchPassword=async function(enteredpassword){
    return await bcrypt.compare(enteredpassword,this.password);
}

const User=mongoose.model("User",userSchema);

export default User;