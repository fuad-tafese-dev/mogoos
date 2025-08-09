const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/fruitsDB")
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.error("Connection error:", err));

// Define the Fruit schema and model
const fruitSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  review: String,
});
const Fruit = mongoose.model("Fruit", fruitSchema);

// Define the Person schema and model
const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
});
const Person = mongoose.model("Person", personSchema);

// Array of fruits to insert
    const fruitsArray = [
      { name: "Banana", rating: 8, review: "Great fruit." },
      { name: "Orange", rating: 6, review: "Too sour for me." },
      { name: "Mango", rating: 9, review: "Best fruit ever!" },
];
    
// Insert fruits
// Fruit.insertMany(fruitsArray)
//   .then((fruitsResult) => {
//     console.log("Fruits inserted:", fruitsResult);
//   })
//   .catch((err) => {
//     console.log("Error inserting fruits:", err);
//   });


// Create a person
const john = new Person({
  name: 'John',
  age: 37
});


// Save the person
// john
//   .save()
//   .then((personResult) => {
//     console.log("Person saved:", personResult);
//   })
//   .catch((err) => {
//     console.log("Error saving person:", err);
//   });

Fruit.find({}, { name: 1, _id: 0 })
  .then((fruits) => {
    // Print only the names of the fruits
    fruits.forEach((fruit) => {
      console.log(fruit.name);
    });
  })
  .catch((err) => {
    console.error(err);
  });




