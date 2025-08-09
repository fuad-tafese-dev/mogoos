const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/fruitsDB")
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.error("Connection error:", err));

// Define the Fruit schema and model with validation
const fruitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"], // Validation: name must be provided
  },
  rating: {
    type: Number,
    min: [1, "Rating must be at least 1"], // Validation: minimum value is 1
    max: [10, "Rating cannot exceed 10"], // Validation: maximum value is 10
    required: [true, "Rating is required"], // Validation: rating must be provided
  },
  review: {
    type: String,
    minlength: [3, "Review must be at least 3 characters long"], // Validation: min length of review
    maxlength: [200, "Review can't exceed 200 characters"], // Validation: max length of review
  },
});

const Fruit = mongoose.model("Fruit", fruitSchema);

// Create a fruit with invalid data to test validation
const apple = new Fruit({
  name: "", // Missing name
  rating: 11, // Invalid rating (too high)
  review: "ok", // Too short for the min length
});

// Save the fruit and handle validation errors
apple
  .save()
  .then((result) => {
    console.log("Fruit saved:", result);
  })
  .catch((err) => {
    // Handle validation errors
    console.error("Error saving fruit:", err.errors);
    for (let field in err.errors) {
      console.error(
        `Validation error for ${field}: ${err.errors[field].message}`
      );
    }
  })
  .finally(() => {
    mongoose.connection.close();
  });
