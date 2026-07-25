import db from '../utils/dbConfig.js'
export const getStudent=async (req,resp)=>{
    let [rows] = await db.query('select * from students')
    resp.send({success:true,data:rows})
}

export const addStudent=async (req,resp)=>{
    const {name,email} =req.body;
    let [rows] = await db.query(
        `insert into students (name,email) values (?,?)`,
        [name,email]
    )
    resp.send({success:true,data:rows})
}

export const deleteStudent=async (req,resp)=>{
    const {id} = req.body
    let [rows] = await db.query('delete from students where id =?',[id])
    resp.send({success:true,data:rows})
}
export const updateStudent=async (req,resp)=>{
    const {id,name} = req.body
    let [rows] = await db.query('update  students set name =? where id =?',[name,id])
    resp.send({success:true,data:rows})
}

// search
// get user details with ID

// let users ={ name:'anil', age:29}

// let age1= users.age;
// let {age,name} = users;

// let array= ["anil","sam","sid"]
// let [user1, user2] = ["anil","sam","sid"]
// let user1 =  array[0]
