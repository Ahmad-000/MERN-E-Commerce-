import express from "express";
import {
  createUser,
  loginUser,
  logOutUser,
  getAllUsers,
  getCurrentUserProfile,
  updateCurrentUserProfile,
  deleteUserbyID,
  getUserbyID,
  updateUserByID,
} from "../controllers/userController.js";
import {
  authenticate,
  authorizedAdmin,
} from "../middlewares/authMiddleware.js";
const router = express.Router();

// router.route("/").post(createUser).get(authenticate , authorizedAdmin , getAllUsers);
router.post("/", createUser);
router.get("/", authenticate, authorizedAdmin, getAllUsers);
router.post("/auth", loginUser);
router.post("/logout", logOutUser);
router.get("/profile", authenticate, getCurrentUserProfile);
router.put("/profile", authenticate, updateCurrentUserProfile);

//admin routes
router
  .route("/:id")
  .delete(authenticate, authorizedAdmin, deleteUserbyID)
  .get(authenticate, authorizedAdmin, getUserbyID)
  .put(authenticate, authorizedAdmin, updateUserByID);

export default router;
