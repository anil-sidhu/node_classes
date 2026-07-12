export const product=(req,resp)=>{
    const userData={name:'peter',email:"test@test.com"}
    resp.send(userData)
}