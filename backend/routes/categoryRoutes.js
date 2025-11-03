import express from "express";
const router = express.Router()
import {createCategory ,getAllCategory , updateCategory , deleteCategory , getSingleCategory} from "../controllers/categoryController.js"
import {
  authenticate,
  authorizedAdmin,
} from "../middlewares/authMiddleware.js";

router
    .route("/")
    .post(authenticate ,authorizedAdmin , createCategory)
router.route("/categories").get(getAllCategory)
router.route("/:categoryId").get(getSingleCategory)
router.route("/:categoryId").put(authenticate , authorizedAdmin , updateCategory)
router.route("/:categoryId").delete(authenticate , authorizedAdmin , deleteCategory)


export default router