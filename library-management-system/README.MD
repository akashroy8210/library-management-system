# libary-management-system
    
    this is a library management API Backend for the 
    management of users and the books

# Routes and the Endpoints

## /users
GET: Get all the list of user in the system
POST:Create/register a new user in the system


## /user{id}
GET: Get a user by their ID
PUT: Update a user by their ID
DELETE: Delete a user by their ID(check if the user still has and issued book ) && is there nay fine/penalty to be collected

## /user/subscription-details/{id}
Get: Get a user subscription details by their ID
    >>Date of subscription
    >>valid till?
    >>fine if any?

## /books
GET: Get all the list of books in the system
POST: Create a new book in the system

## /book{id}
GET: Get a book by its ID
PUT: Update a book by its ID
DELETE: Delete a book by its ID

## /book/issued

GET: Get all the list of issued books in the system

## /book/issued/withFine
GET: Get all the list of issued books with fine amount in the system
 
### subscription Types
    >>Basci (3 months) 
    >>Standard (6 months)
    >>Premium (12 months)

>>if a user missed the renewal date ,then user should  be collected with $100
>>If a user missed his subscription, then user is expected to pay $100
>>if a user missed both the subscription and the renewal date, then user is expected to pay $200


## commands:
npm init
npm install express
npm i nodemon --save-dev


npm run dev

To restore node module and package-locl.json file--> npm i/install

npm i mongose 
npm install mongodb

for .env

npm i dotenv


