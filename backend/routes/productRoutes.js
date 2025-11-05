import express from "express";
const router = express.Router()
import formidable from "express-formidable";
import checkId from "../middlewares/checkId.js";
import { authenticate, authorizedAdmin} from "../middlewares/authMiddleware.js";
import {
    addProduct,
    updateProduct,
    removeProduct,
    fetchProducts,
    fetchProductById,
    fetchAllProducts,
    addProductReview,
    fetchTopProducts,
    fetchNewProducts
} from "../controllers/productController.js"



router.route("/").get(fetchProducts).post(authenticate , authorizedAdmin , formidable(), addProduct)
router.route("/allproducts").get(fetchAllProducts)
router.route("/:id/reviews").post(authenticate , authorizedAdmin , checkId , addProductReview)
router.get("/top" , fetchTopProducts)
router.get("/new" , fetchNewProducts)
router.route("/:id").put(authenticate , authorizedAdmin , formidable(), updateProduct)
router.route("/:id").delete(authenticate , authorizedAdmin ,  removeProduct)
router.route("/:id").get(fetchProductById)




export default router