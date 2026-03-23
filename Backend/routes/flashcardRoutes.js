import express from "express";
import{
    getFlashcards,
    getAllFlashcardSets,
    reviewFlashcard,
    toggleStartFlashcard,
    deleteFlashcardSet,
} from "../controllers/flashcardControllers.js"

import protect from "../middleware/auth.js";

const router=express.Router();

router.use(protect);

router.get('/',getAllFlashcardSets);
router.get("/:documentId",getFlashcards);
router.post("/:cardId/review",reviewFlashcard);
router.put("/:cardId/star",toggleStartFlashcard);
router.delete("/:id",deleteFlashcardSet)

export default router;