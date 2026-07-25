import connectDB from '../utils/mongoConfig.js'
import userSchema from '../models/employeeSchema.js'

export const employee=async (req,resp)=>{
   await  connectDB();
   let data =  await userSchema.find();
   console.log(data);
    resp.send({success:true,data:data})
}