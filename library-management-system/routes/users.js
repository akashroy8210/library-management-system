const express=require("express")

const {users}=require("../data/users.json");
const { get } = require("./books");
const {getAllUsers,getUserById, addNewUser,updateUserById, deleteUserById,getSubscrptionDetails}=require("../controller/user-controller")
const router=express.Router();

//get all users
// router.get('/',(req,res)=>{
//     res.status(200).json({
//         success:true,
//         data:users
//     })
// })
router.get('/',getAllUsers);



//get user by id
// router.get('/:id',(req,res)=>{
//     const {id}=req.params;
//     const user=users.find((each)=>each.id===id)

//     if(!user){
//         return res.status(404).json({
//                 success:false,
//                 message:"user not found"
//         })
//     }
//     res.status(200).json({
//         success:true,
//         data:user
//     })
// })

router.get('/:id',getUserById);
//create user
// router.post('/',(req,res)=>{
//     const {id,name,surname,email,subscriptiontype,subscriptiondate}=req.body;
//     if(!id || !name || !surname || !subscriptiondate ||!subscriptiontype ||!email){
//         return res.status(400).json({
//             success:false,
//             message:"please provide all the required fields"
//         })
//     }
//     const user=users.find((each)=>each.id===id)
//     if(user){
//         return res.status(409).json({
//             success:false,
//             message:`user already exists with id :${id}`
//         })
//     }
//     users.push({id,name,surname,email,subscriptiontype,subscriptiondate})
//     res.status(200).json({
//         success:true,
//         message:"user created successfully"
//     })

// })


router.post('/',addNewUser)
//update user
// router.put('/:id',(req,res)=>{
//     const {id}=req.params;
//     const {data}=req.body;
//     const user=users.find((each)=>each.id===id);
//     if(!user){
//         res.status(404).json({
//             success:false,
//             message:`user not found fo id :${id}`
//         })
//     }
//     //if user exist update the user data
//     //with spread operator
//     const updatedUser=users.map((each)=>{
//         if(each.id===id){
//             return{
//                 ...each,
//                 ...data
//             }
//         }
//         return each
//     })
//     res.status(200).json({
//         success:true,
//         message:"data updated successfully",
//         data:updatedUser
//     })

// })

router.put('/:id',updateUserById)
//delete user
// router.delete('/:id',(req,res)=>{
//     const {id}=req.params;
//     const user=users.find((each)=>each.id===id);
//     if(!user){
//         res.status(404).json({
//             success:false,
//             message:`user not found for id :${id}`
//         })
//     }
//     const updateUser=users.filter((each)=>each.id!==id);
//     res.status(200).json({
//         success:true,
//         message:"user deleted successfully",
//         data:updateUser
//     })
// })

router.delete('/:id',deleteUserById);
//get subscription details
// router.get("/subscription-details/:id",(req,res)=>{
//     const {id}=req.params;

//     const user=users.find((each)=>each.id===id);
//     if(!user){
//         return res.status(404).json({
//             success:false,
//             message:`user not found for id :${id}`
//         })
//     }
    
//     const getDateInDays=(data='')=>{
//         //get date in days
//         let date;
//         //if data is provided
//         if(data){
//             date=new Date(data);
//         }
//         //if data is not provided
//         else{
//             date=new Date();
//         }
//         //get date in days
//         let days=Math.floor(date/(100*60*60*24));
//         //return date in days
//         return days
//     }

//     const subscriptionType=(date)=>{
//         if(user.subscriptiontype==="Basic"){
//             date=date+90
//         }else if(user.subscriptiontype==="standard"){
//             date=date+180
//         }else if(user.subscriptiontype==="premium"){
//             date=date+365
//         }
//         return date;
//     }

//     let returnDate=getDateInDays(user.returndate);
//     let currentDate=getDateInDays();
//     let subscriptionDate=getDateInDays(user.subscriptionDate);
//     let subscriptionExpiration=subscriptionType(subscriptionDate);

//     const data={
//         ...user,
//         subscriptionExpired: subscriptionDate<currentDate,
//         subscriptionDaysLeft:subscriptionExpiration-currentDate,
//         daysLeftForExpiration:returnDate-currentDate,
//         returnDate: returnDate<currentDate ? "book is overdue":returnDate,
//         fine:returnDate<currentDate? subscriptionExpiration<=currentDate?200:100:0
//     }

//     res.status(200).json({
//         success:true,
//         data:data
//     })

// })

router.get("/subscription-details/:id",getSubscrptionDetails)
module.exports=router;