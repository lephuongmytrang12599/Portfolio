import express from "express";
import {
  getMessage,
  createMessage,
  updateMessage,
  deleteMessage,
} from "../controllers/messageController.js";

const router = express.Router();

router.get("/message", getMessage);
router.post("/message", createMessage);
router.post("/message/:id", updateMessage);
router.delete("/message/:id", deleteMessage);

export default router;
