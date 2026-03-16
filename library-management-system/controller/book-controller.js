const {bookModel,userModel}=require("../models/index");


// const getAllBooks=()=>{

// }
// const getSingleBookById=()=>{

// }



// module.exports={
//     getAllBooks,
//     getSingleBookById
// }

// to directly export the functions
exports.getAllBooks=async(req,res)=>{
    const books=await bookModel.find();
    if(books.length===0){
        return res.status(400).json({
            success:false,
            message:"no books in the system"
        })
    }
    res.status(200).json({
        success:true,
        data:books
    })
}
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
exports.getSingleBookById= async(req,res)=>{
    const {id}=req.params
    const book= await bookModel.findById(id);
    if(book.length===0){
        return res.status(400).json({
            success:false,
            message:`book not found for id :${id}`
        })
    }
    res.status(200).json({
        success:true,
        data:book
    })
}

exports.getAllIssuedBooks=async(req,res)=>{
    const users=await userModel.find({
        issuedbook:{$exists:true}
    }).populate("issuedbook");
    
    const issuedBooks=users.map((each)=>{
        return new IssuedBook(each);
    })
    if(issuedBooks.length===0){
        return res.status(400).json({
            success:false,
            message:"no book issued yet"
        })
    }
    res.status(200).json({
        success:true,
        data: issuedBooks
    })
}

exports.addNewbook=async(req,res)=>{
    const {data}=req.body;  

    if(!data || Object.keys(data).length===0){
        return res.status(404).json({
            success:false,
            message:"Please enter all the details"
        })
    }
    await bookModel.create(data);

    const allBooks=await bookModel.find();
    res.status(200).json({
        success:true,
        message:"book added successfully",
        data:allBooks
    })
}


exports.updateBookById=async(req,res)=>{
    const {id}=req.params
    const {data}=req.body;

    if(!data || Object.keys(data).length===0){
        return res.status(404).json({
            success:true,
            message:"Please enter all the details"
        })
    }
    
    // const book=await findById(id)
    // if(book.length===0){
    //     return res.status(404).json({
    //         success:true,
    //         message:"book not found for id :${id"
    //     })
    // }
    //this is the one method to update
    // await bookModel.findByIdAndUpdate(id,data);

    //this is the another method to update
    // Object.assign(book,data);
    // await book.save();

    //this is the another method to update
    const updateBook=await bookModel.findOneAndUpdate(
        {_id:id},
        data,
        {new:true}
    )

    // const allBooks=await bookModel.find();
    res.status(200).json({
        success:true,
        message:"book updated successfully",
        data:updateBook
    })
}

exports.deleteBookById=async(req,res)=>{
    const {id}=req.params;

    const book=await bookModel.findById(id);
    if(book.length===0){
        return res.status(404).json({
            success:false,
            message:`book not found for id :${id}`
        })
    }
    await bookModel.findByIdAndDelete(id);
    const allBooks=await bookModel.find();
    res.status(200).json({
        success:true,
        message:"data deleted successfully",
        data:allBooks
    })
}