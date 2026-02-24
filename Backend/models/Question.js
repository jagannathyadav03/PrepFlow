const { Mongoose } = require("mongoose");

const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question : {
        type : String, 
        reqired : true,
        trim: true
    }, 

    category : {
        type : String, 
        required : true,
        trim: true
    },

    answer : {
        type : String,
        required : true,
        trim: true
    }, 

    explaination : {
        type : String, 
        required : true
    }, 
    
    confidence : {
        type : Number, 
        min :0, 
        max : 5,
        default : 0
    },

    revisionHistory : [
        {
            score: Number, 
            revisedAt: {
                type : Date, 
                default : Date.now
            }
        }
    ]

}, {timestamps : true}); 

module.exports = mongoose.model("Question", questionSchema); 