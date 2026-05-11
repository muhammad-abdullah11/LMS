const {query,validationResult} = require("express-validator")


const addNewCourse = ()=>{
    query.apply("title").notEmpty()
    
    
}

module.exports = {
    addNewCourse
}