import express from "express";
const router = express.Router();
import {
  createShortUrl,
  shortcodeRedirect,
  getAllCodes,
  deleteUrl,
} from "../controller/url.controller.js";
import { authentication } from "../middleware/auth.middleware.js";

// router.use(authentication);
router.post("/shorten", authentication, createShortUrl);

router.get("/code/:shortcode", shortcodeRedirect);

router.get("/user/", authentication, getAllCodes);

router.delete("/delete/:id", authentication, deleteUrl);

export default router;
