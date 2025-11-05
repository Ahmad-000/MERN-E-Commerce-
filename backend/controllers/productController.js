import Product from "../models/productModel.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const addProduct = asyncHandler(async (req, res) => {
  try {
    const { name, description, price, category, quantity, brand } = req.fields;

    //validation
    switch (true) {
      case !name:
        return res.json({ error: "Name is required" });
      case !description:
        return res.json({ error: "description is required" });
      case !price:
        return res.json({ error: "price is required" });
      case !category:
        return res.json({ error: "category is required" });
      case !quantity:
        return res.json({ error: "quantity is required" });
      case !brand:
        return res.json({ error: "brand is required" });
    }

    const product = new Product({ ...req.fields });
    await product.save();
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(400).json(error.messge);
  }
});

//update product
export const updateProduct = asyncHandler(async (req, res) => {
  try {
    const { name, description, price, category, quantity, brand } = req.fields;

    //validation
    switch (true) {
      case !name:
        return res.json({ error: "Name is required" });
      case !description:
        return res.json({ error: "description is required" });
      case !price:
        return res.json({ error: "price is required" });
      case !category:
        return res.json({ error: "category is required" });
      case !quantity:
        return res.json({ error: "quantity is required" });
      case !brand:
        return res.json({ error: "brand is required" });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.fields },
      { new: true }
    );
    if (!product) {
      return res.status(400).json({ error: "Product not existed" });
    }
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(400).json(error.messge);
  }
});

//delete product
export const removeProduct = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "deleted sucessfully" });
  } catch (error) {
    console.error(error);
    res.status(400).json(error.messge);
  }
});

//fetch products
export const fetchProducts = asyncHandler(async (req, res) => {
  try {
    const pageSize = 6;
    const keyword = req.query.keyword
      ? { name: { $regex: req.query.keyword, $options: "i" } }
      : {};
    const product = await Product.find({ ...keyword }).limit(pageSize);
    console.log(product);
    if (!product) {
      return res.status(404).json({ message: "Product snot found" });
    }
    res.json({
      products,
      page: 1,
      pages: Math.ceil(count / pageSize),
      hasMore: false,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server error" });
  }
});

//fetch products by id
export const fetchProductById = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product snot found" });
    }
    res.json({ message: "Product Fetched", product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server error" });
  }
});

// Fetch all products
export const fetchAllProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({})
      .populate("category")
      .sort({ createdAt: -1 })
      .limit(12);

    if (products.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    res.status(200).json({
      message: "Products fetched successfully",
      products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Server error" });
  }
});

export const addProductReview = asyncHandler(async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // ✅ Check if user already reviewed this product
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      return res.status(400).json({ message: "Product already reviewed" });
    }

    // ✅ Create a new review object
    const review = {
      name: req.user.username,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;

    // ✅ Calculate average rating
    product.rating =
      product.reviews.reduce((acc, item) => acc + item.rating, 0) /
      product.reviews.length;

    await product.save();

    res.status(201).json({ message: "Review added successfully" });
  } catch (error) {
    console.error("Error adding review:", error.message);
    res
      .status(error.statusCode || 500)
      .json({ error: error.message || "Server error" });
  }
});


export const fetchTopProducts = asyncHandler(async(req , res) => {
  try {
    const products = await Product.find({}).sort({rating: -1}).limit(4)
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(400).json(error.message)
  }
})


export const fetchNewProducts = asyncHandler(async(req , res) => {
  try {
    const products = await Product.find().sort({_id: -1}).limit(5)
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(400).json(error.message)
  }
})