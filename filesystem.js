const fs = require('fs');

// fs.writeFileSync("files/user_sync.txt","File with sync function");

// fs.writeFile("files/user.txt", "Hello node js", (err) => {
//     if (err) {
//         console.log(err);

//     } else {
//         console.log("file created");

//     }
// })

// fs.readFile("files/data.txt","utf-8",(error,data)=>{
// console.log(data);

// }) 
// let data= fs.readFileSync("files/data.txt","utf-8");
// console.log(data);

// fs.appendFile("files/data.txt","\nthis is node js",(error)=>{
//    if(error){
//     console.log("this is some error");
    
//    }else{
//     console.log("file has been updated");
    
//    }
// })

// fs.appendFileSync("files/data11111.txt","file updated with sync method")
// fs.unlink("files/data11111.txt",(error)=>{
//     if(error){
//         console.log("some error");
        
//     }else{
//         console.log("file removed");
        
//     }

// })

// if(fs.existsSync("data11")){
//     console.log(" folder exist");
    
// }else{
// fs.mkdir("data11",(error)=>{
//     if(error){
//         console.log("some error occur ",error);
//     }else{
//     console.log("folder created");

//     }
// })

// }



// fs.writeFileSync("data/user_sync.txt","File with sync function");

fs.readdir("files",(error,files)=>{
    console.log(files);
    files.forEach((item)=>{
        console.log(item);
        
    })
    
})

