const mongoose = require('mongoose');

let Schema = mongoose.Schema;

let contactSchema = new Schema ({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:Number,
        required:true
    },
    subject:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }
//     addition:{
//          number1: { type: Number, required: true },
//   number2: { type: Number, required: true },
//   userAnswer: { type: Number, required: true }

//     }



})
let contactModel=mongoose.model('Contact',contactSchema)
module.exports=contactModel;