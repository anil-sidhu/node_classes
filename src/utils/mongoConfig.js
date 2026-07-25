import mongoose from "mongoose";

const connectDB= async ()=>{
    try{
       await mongoose.connect(
        "mongodb+srv://webanilsidhu:GV81tKi6o7CuHFnD@cluster0.dqwwk5n.mongodb.net/company?appName=Cluster0"
    )
    console.log("mongodb connected ");
    
    } catch(error){
        console.log("some error", error);
        
    }
}

export default connectDB;
