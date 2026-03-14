const express=require('express');
const {users}=require("./data/users.json")
const usersRouter=require("./routes/users")
const booksRouter=require("./routes/books")
const server=express();

const port=8081;
server.use(express.json());

server.use("/users",usersRouter);
server.use("/books",booksRouter);
server.get('/',(req,res)=>{
    res.status(200).json({
        message:"home page:-)"
    });
});

server.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${port}`);
})