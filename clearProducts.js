const mongoose = require("mongoose");

// Connect to MongoDB database
mongoose
  .connect(
    "mongodb+srv://shuklaaashish90:Aman123@mydatabase.jx3c3fn.mongodb.net/?retryWrites=true&w=majority&appName=MyDatabase",
    {}
  )
  .then(() => {
    console.log("Connected to MongoDB database");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB database:", err);
  });

// Define mongoose schema and model for products
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  artisan: String,
  category: String,
  imageUrl: String,
});

const Product = mongoose.model("Product", productSchema);

// Delete all products
const deleteAllProducts = async () => {
  try {
    const result = await Product.deleteMany({});
    console.log(`Deleted ${result.deletedCount} products from the database`);
    process.exit(0);
  } catch (error) {
    console.error("Error deleting products:", error);
    process.exit(1);
  }
};

deleteAllProducts();
