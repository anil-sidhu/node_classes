import mongoose from "mongoose";
const employeeSchema = mongoose.Schema({
    name:{
        type:String,
        require:true
    },
     email:{
        type:String,
        require:true
    }
})


export default   mongoose.model('employees',employeeSchema)