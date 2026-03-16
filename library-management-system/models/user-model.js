const mongoose=require("mongoose");

const Schema=mongoose.Schema;

const userShema=new Schema({
    name:{
        type:String,
        required:true
    },
    surname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    issuedbook:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"book",
        required:false
    },
    issuebook:{
        type:String,
        required:false
    },
    issuedate:{
        type:Date,
        required:false
    },
    returndate:{
        type:Date,
        required:false
    },
    subscriptiontype:{
        type:String,
        required:true
    },
    subscriptiondate:{
        type:Date,
        required:true
    }
},{
    timestamps:true
})

module.exports=mongoose.model("user",userShema)