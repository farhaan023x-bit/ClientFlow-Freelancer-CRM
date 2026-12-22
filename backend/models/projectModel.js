import mongoose from "mongoose";

const projectSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },

    description:{
        type:String,
        trim:true
    },

    status:{
        type:String,
        enum:["Pending","In Progress","Commpleted"],
        default:"Pending",
    },

    deadline:{
        type:Date,

    },

    client:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Client",
        required:true
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{timestamps:true});

const Project=mongoose.model("Project",projectSchema);

export default Project;