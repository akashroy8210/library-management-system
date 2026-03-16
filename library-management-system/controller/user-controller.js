const userModel=require("../models/user-model");
const bookModel=require("../models/book-model");


exports.getAllUsers=async(req,res)=>{
    const users=await userModel.find();
    return res.status(200).json({
        success:true,
        data:users
    })
}

exports.getUserById=async(req,res)=>{
    const {id}=req.params;
    const user=await userModel.findById(id);
    if(user.length===0){
        return res.status(404).json({
            success:false,
            message:`user not found for id :${id}`
        })
    }
    res.status(200).json({
        success:true,
        data:user
    })
}




exports.addNewUser=async(req,res)=>{
    const {data}=req.body;
    if(!data || Object.keys(data).length===0){
        return res.status(404).json({
            success:false,
            message:"Please enter all the details"
        })
    }

    await userModel.create(data);
    const allUsers=await userModel.find();
    res.status(200).json({
        success:true,
        message:"user added successfully",
        data:allUsers
    })
}

exports.updateUserById=async(req,res)=>{
    const {id}=req.params;
    const {data}=req.body;
    if(!data || Object.keys(data).length===0){
        return  res.status(404).json({
            success:false,
            message:"Please enter all the details"
        })
    }
    const user=await userModel.findById(id);
    if(user.length===0){
        return res.status(404).json({
            success:false,
            message:`user not found for id :${id}`
        })
    }
    const updateUser=await userModel.findByIdAndUpdate(
        {_id:id},
        data,
        {new:true}
    )
    res.status(200).json({
        success:true,
        message:"user updated successfully",
        data:updateUser
    })
}

exports.deleteUserById=async(req,res)=>{
    const {id}=req.params;
    const user=await userModel.findById(id);

    if(user.length===0){
        return res.status(404).json({
            success:false,
            message:`user not found for id :${id}`
        })
    }
    await userModel.findByIdAndDelete(id);
    const users=await userModel.find();
    res.status(200).json({
        success:true,
        message:"user deleted successfully",
        data:users
    })
}

exports.getSubscrptionDetails=async(req,res)=>{
    const {id}=req.params;
    const user=await userModel.findById(id);
    if(user.length===0){
        return res.status(404).json({
            success:false,
            message:`user not found for id :${id}`
        })
    }
    const getDateInDays=(data='')=>{
        let date;
        if(data){
            date=new Date(data);
        }else{
            date=new Date();
        }
        let days=Math.floor(date/(100*60*60*24));
        return days
    }

    const subscriptionType=(date)=>{
        if(user.subscriptiontype==="Basic"){
            date=date+90
        }else if(user.subscriptiontype==="standard"){
            date=date+180
        }else if(user.subscriptiontype==="premium"){
            date=date+365
        }
        return date;
    }

    let returndate=getDateInDays(user.returndate);
    let currentDate=getDateInDays();
    let subscriptiondate=getDateInDays(user.subscriptiondate);
    let subscriptionExpiration=subscriptionType(subscriptiondate);

    const data={
        ...user._doc,
        subscriptionExpired: subscriptiondate<currentDate,
        subscriptionDaysLeft:subscriptionExpiration-currentDate,
        daysLeftForExpiration:returndate-currentDate,
        returndate: returndate<currentDate ? "book is overdue":returndate,
        fine:returndate<currentDate? subscriptionExpiration<=currentDate?200:100:0
    }

    res.status(200).json({
        success:true,
        data
    })

}

