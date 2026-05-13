import express from "express";
import { createSpeeker, deleteSpeeker, getSpeeker, showSpeeker, updateSpeeker } from "../controllers/pembicaraController";

const router = express.Router();

router.get("/", getSpeeker);
router.post("/", createSpeeker);
router.get("/:id", showSpeeker);
router.put("/:id", updateSpeeker);
router.delete("/:id", deleteSpeeker);

export default router;