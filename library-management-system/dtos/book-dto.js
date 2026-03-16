//this file is for exporting all the dtos

class IssuedBook{
    _id;
    title;
    genre;
    author;
    price;
    issuedate;
    issuedby;
    returndate;
    constructor(user){
        this._id=user.IssuedBook._id;
        this.title=user.IssuedBook.title;
        this.genre=user.IssuedBook.genre;
        this.author=user.IssuedBook.author;
        this.price=user.IssuedBook.price;
        this.issuedate=user.issuedate;
        this.issuedby=user.title;
        this.returndate=user.returndate;
    }
}