import Flashcard from "../models/Flashcard.js";

//   getFlashcards,
//     getAllFlashcardSets,
//     reviewFlashcard,
//     toggleStartFlashcard,
//     deleteFlashcardSet,

//to get individuak flashcard of a  document
export const getFlashcards = async (req, res, next) => {

    try {

        const flashcards = await Flashcard.find({
            userId:req.user._id,
            documentId: req.params.documentId
        })
             .populate("documentId", "title fileName")
             .sort({ createdAt: -1 });

        if(!flashcards){
            return res.status(400).json({
                success:false,
                error:"flashcard not founded",
                documentId: req.params.documentId,
                userId:req.user._id,

            })
        }

        res.status(200).json({
            success: true,
            count: flashcards.length,
            data: flashcards
        })

    } catch (error) {
      next(error)
    }
};

//all document of user
export const getAllFlashcardSets = async (req, res, next) => {
    try {

        const flashcardSets = await Flashcard.find({ userId: req.user._id })
            .populate("documentId", "title")
            .sort({})

        res.status(200).json({
            success: true,
            count: flashcardSets.length,
            data: flashcardSets,
        })

    } catch (error) {
        next(error)

    }
}

//mark flashcard is reviwed
export const reviewFlashcard = async (req, res, next) => {
    try {

        const flashcardSet = await Flashcard.findOne({
            "cards._id": req.params.cardId,
            userId: req.user._id,
        });

        if (!flashcardSet) {
             return res.status(404).json({
                success: false,
                error: "flashcard not found",
                statusCode: 404,
            });
        }

        const cardIndex = flashcardSet.cards.findIndex(card => card._id.toString() === req.params.cardId);

        if (cardIndex == -1) {
                return res.status(400).json({
                success: false,
                error: "card not found in set",
                statusCode: (400)
            })
        }

        flashcardSet.cards[cardIndex].lastReviewed = new Date();
        flashcardSet.cards[cardIndex].reviewCount += 1;

         await flashcardSet.save()

        res.status(200).json({
            success: true,
            data: flashcardSet,
            message: "flashcard reviwed successfuly"

        })
    } catch (error) {
        next(error);

    }
}

export const toggleStartFlashcard = async (req, res, next) => {
    try {

        const flashcardSet = await Flashcard.findOne({
            "cards._id": req.params.cardId,
            userId: req.user._id,
        })

        if (!flashcardSet) {
               return res.status(404).json({
                success: false,
                error: "flashcard not found",
                statusCode: 404,
            });
        }

        const cardIndex = flashcardSet.cards.findIndex(card => card._id.toString() === req.params.cardId);

        if (cardIndex == -1) {
                return  res.status(400).json({
                success: false,
                error: "card not found in set",
                statusCode: (400)
            })
        }

        //if issatred true,become false and viceversa
        flashcardSet.cards[cardIndex].isStarted = !flashcardSet.cards[cardIndex].isStarted;

        await flashcardSet.save()

        res.status(200).json({
            success: true,
            data: flashcardSet,
            message: `flashcard ${flashcardSet.cards[cardIndex].isStarted ? "stared" : "unstared"}`,
        })
    } catch (error) {
        next(error)
    }
}

export const deleteFlashcardSet = async (req, res, next) => {
    try {

        const flashcardSet = await Flashcard.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!flashcardSet) {
                return res.status(404).json({
                success: false,
                error: "flashcard set not found",
                statusCode: 404,
            })
        }

        await flashcardSet.deleteOne();

        res.status(200).json({
            success: true,
            message: "flashcardset deleted successfully",
        });

    } catch (error) {
        next(error);
    }
}