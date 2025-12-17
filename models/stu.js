const mongoose= require('mongoose');

const stuSchema=new mongoose.Schema(
    {
        stuName:{
            type:String,
        },
       
        stuEmail:{
            type:String,
        },
        stuBook:{
            type:String,
        },
        stuDate:{
            type:String,
        }
    }
);

module.exports= mongoose.model('stu', stuSchema);