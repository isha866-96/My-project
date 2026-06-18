import express from "express"; 
import { 
registerUser, 
loginUser,
getMe 
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddlewar.js";
const router = express.Router(); 
router.post("/register", registerUser); 
router.post("/login", loginUser);
router.get("/me", authMiddleware, getMe);
export default router;