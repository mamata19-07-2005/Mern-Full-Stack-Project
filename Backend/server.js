const express = require("express");
const CORS = require("cors");

const dbConnect = require("./Database/dbConnection.js");

const CUSTOMER = require('./Models/customerModel')
const FOODITEM =require('./Models/foodModel')


const app = express();

app.use(express.json()); //middleware
app.use(CORS()); // middleware

//Database connection
dbConnect()


app.get("/", function (request, response) {
  response.send("Welcome to BCAQuickBite Server");
});

app.post("/user/loginCredentials", function (request, response) {
  console.log("Login Data from Frontend:", request.body);

  CUSTOMER.findOne(request.body)
    .then(function (results) {
      if (results) {
        response
          .status(201)
          .json({ message: "Login Successfull", data: results });
      } else {
        response.status(203).json({ message: "Invalid Credentials" });
      }
    })
    .catch(function (error) {
      response.json({ message: "Error while login user server" });
    });

  // response.send("Login Route is working")
});

app.post("/user/registerData", function (request, response) {
  console.log("Register Data: ", request.body);

  CUSTOMER.findOne({ email: request.body.email })
    .then(function (results) {
      if (results) {
        response.status(203).json({ message: "User Already Exists!" });
      } else {
        CUSTOMER.insertOne(request.body)
          .then(function (result) {
            console.log("Customer data inserted Successfully: ", result);
            response.status(201).json({ message: "Successfully Registered" });
          })
          .catch(function (error) {
            console.log("Error while inserting customer data:", error);
            response
              .status(404)
              .json({ message: "Some Error in Register API" });
          });
      }
    })
    .catch(function (error) {
      response
        .status(404)
        .json({ message: "Got some error while registering" });
    })
})

app.post("/food/addNewDish", function(request,response){
    console.log("Food item data:", request.body)
    FOODITEM.insertOne(request.body)
    .then(function(results){
      response.json({message:"Inserted data successfully"})
    })
   .catch(function(error){
    response.json({message:"Got some error while adding the food item."})
   })
})

app.get("/api/food", function (request, response) {

    console.log('Queries from frotend: ', request.query)
    let { filterQuery, searchQuery } = request.query

    if (filterQuery === 'all' && searchQuery === "") {
        FOODITEM.find()
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })
    }
    else if (filterQuery === 'all' && searchQuery !== '') {
        FOODITEM.find({ name: { $regex: searchQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })

    }
    else {
        FOODITEM.find({ name: { $regex: searchQuery, $options: "i" }, category: { $regex: filterQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })


    }


})




app.delete("/api/food/deleteFoodItem/:id", function (request,response){
    console.log("Id from frontend: ",request.params)
    FOODITEM.deleteOne({_id: request.params.id})
    .then(function(results){
    response.json({message:"Data deleted successfully"})
    })
    .catch(function(error){
        response.json({message:"Error while deleting food item in server"})
    })

    })







const PORT = 9900;
app.listen(PORT, function () {
  console.log(`Your server is running in http://localhost:${PORT}`);
});
