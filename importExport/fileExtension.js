const path= require('path')

const getFileExt=()=>{
    return path.extname(path.basename("./app.js"))
}

module.exports={
    getFileExt 
}