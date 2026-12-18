import mongoose from "mongoose";

const connectDB=async ()=>{
    try{
        const url=process.env.MONGODB_URI;
        await mongoose.connect(url);
        console.log("MONGODB Connected SUCCESSFULLY!");
    }
    catch(error){
        console.log("MONGODB Connection Failed",error.message);
        process.exit(1);

    }

}

export default connectDB;