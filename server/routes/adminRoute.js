import express from "express";
import { 
  getAllBookings, 
  getAllContacts,
  deleteContact,
  deleteBooking,
  getAllBlogs,
  createBlog,
  deleteBlog,
  updateBlog
} from "../controllers/adminCntrl.js";

const router = express.Router();

router.get("/bookings", getAllBookings);
router.delete("/bookings/:id", deleteBooking);

router.get("/contacts", getAllContacts);
router.delete("/contacts/:id", deleteContact);

router.get("/blogs", getAllBlogs);
router.post("/blogs", createBlog);
router.put("/blogs/:id", updateBlog);
router.delete("/blogs/:id", deleteBlog);

export { router as adminRoute };
