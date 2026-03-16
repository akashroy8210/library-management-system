const express=require("express")
const {users} =require("../data/users.json")
const {books}=require("../data/books.json")
// const usermodel=require("../models/user-model")
// const bookmodel=require("../models/book-model")
const {bookModel,userModel}=require("../models/index")
const {getAllBooks, getSingleBookById,getAllIssuedBooks,addNewbook,updateBookById,deleteBookById}=require("../controller/book-controller")
const router=express.Router();


//get all books
// router.get('/',(req,res)=>{
//     res.status(200).json({
//         success:true,
//         data:books
//     })
// })

router.get('/',getAllBooks)
//get book by id
// router.get('/:id',(req,res)=>{
//     const {id}=req.params;
//     const book= books.find((each)=>each.id===id);
//     if(!book){
//         res.status(404).json({
//             success:false,
//             message:`book not found for id :${id}`
//         })
//     }

//     res.status(200).json({
//         success:true,
//         data:book
//     })
// })

router.get('/:id',getSingleBookById)


//add book
// router.post('/',(req,res)=>{
//     const {id,title,author,genre,price}=req.body;
//     if(!id||!title||!author||!genre||!price){
//         res.status(400).json({
//             success:false,
//             message:"all fields are required"
//         })
//     }

//     const book=books.find((each)=>each.id===id);
//     if(book){
//         res.status(400).json({
//             success:false,
//             message:`book already exist for id:${id}`
//         })
//     }

//     books.push({
//         id,
//         title,
//         author,
//         genre,
//         price,
//         available:true
//     })
//     res.status(200).json({
//         success:true,
//         message:"book added successfully"
//     })
// })

router.post('/',addNewbook)
//update book by id

// router.put('/:id',(req,res)=>{
//     const {id}=req.params;
//     const {data}=req.body;
//     const book=books.find((each)=>each.id===id);
//     if(!book){
//         res.status(404).json({
//             success:false,
//             message:`book not found for id :${id}`
//         })
//     }
//     //if book exist update the book data
//     //with spread operator
//     const updatedBook=books.map((each)=>{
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
//         data:updatedBook
//     })
// })
router.put('/:id',updateBookById)

//delete book by id
// router.delete('/:id',(req,res)=>{
//     const {id}=req.params;
//     const book=books.find((each)=>each.id===id);
//     if(!book){
//         res.status(404).json({
//             success:false,
//             message:`book not found for id :${id}`
//         })
//     }
//     const updatedBook=books.filter((each)=>each.id!==id);
//     res.status(200).json({
//         success:true,
//         message:"data deleted successfully",
//         data:updatedBook
//     })
// })
router.delete('/:id',deleteBookById)

//get all issued books
// router.get('/issued/for-users',(req,res)=>{
//     const userWithIssuedBooks=users.filter((each)=>{
//         if(each.issuedbook){
//             return each;
//         }
//     });
//     const issuedBooks=[];

//     userWithIssuedBooks.forEach((each)=>{
//         const book=books.find((book)=>book.id===each.issuedbook)
//         book.issuedBy=each.name;
//         book.issuedDate=each.issuedate;
//         book.returnDate=each.returndate;
//         issuedBooks.push(book);
//     })
//     if(!issuedBooks===0){
//         return res.status(404).json({
//             success:false,
//             message:"no book issued yet"
//         })
//     }
//     res.status(200).json({
//         success:true,
//         data: issuedBooks
//     })
// })

router.get('/issued/for-users',getAllIssuedBooks)

module.exports=router;