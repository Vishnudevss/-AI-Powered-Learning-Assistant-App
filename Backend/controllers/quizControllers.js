import { isArray } from "util";
import Quiz from "../models/Quiz.js";


//get all quizzes of a document
export const getQuizzes = async (req, res, next) => {
    try {
        const quizzes = await Quiz.find({
            userId: req.user._id,
            documentId: req.params.documentId
        }).populate("documentId", "title fileName")
            .sort({ createdAt: -1 });

        res.status(201).json({
            success: true,
            count: quizzes.length,
            data: quizzes,
        })

    } catch (error) {
        next(error)
    }
}



//individual quiz by id
export const getQuizById = async (req, res, next) => {
    try {

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: "quiz not found",
                statusCode: 404
            })
        };

        res.status(200).json({
            success: true,
            data: quiz,
        })
    } catch (error) {
        next(error)
    }
}

//submit quiz
export const submitQuiz = async (req, res, next) => {
    try {

        const { answers } = req.body;

        if (!Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                error: "please provide an answers array",
                statusCode: 400
            })
        };

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        })

        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: "quiz not found",
                statusCode: 404
            })
        };

        if (quiz.completeAt) {
            return res.status(404).json({
                success: false,
                error: "quiz already completed",
                statusCode: 404
            })
        }

        //process answer
        let correctCount = 0;
        const userAnswers = []

        answers.forEach(answer => {
            const { questionIndex, selectedAnswer } = answer;

            if (questionIndex < quiz.questions.length) {
                const question = quiz.questions[questionIndex];
                const selectedIndex = question.options.findIndex(
                    opt => opt.trim() === selectedAnswer.trim()
                );

                const correctIndex = parseInt(
                    question.correctAnswer.replace("O", "")
                ) - 1;

                const isCorrect = selectedIndex === correctIndex;


                if (isCorrect) correctCount++;


                userAnswers.push({
                    questionIndex,
                    selectedAnswer,
                    isCorrect,
                    answeredAt: new Date()
                })
            }
        })

        //calculate score 
        const score = Math.round((correctCount / quiz.totalQuestions) * 100)


        quiz.userAnswers = userAnswers;
        quiz.score = score,
            quiz.completeAt = new Date();

        await quiz.save();

        res.status(200).json({
            success: true,
            data: {
                quizId: quiz._id,
                score,
                correctCount,
                totalQuestions: quiz.totalQuestions,
                percentage: score,
                userAnswers
            },
            message: "quiz submitted successfully"
        });

    } catch (error) {
        next(error)
    }
}





//quiz result
export const getQuizResults = async (req, res, next) => {
    try {

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id,
        }).populate("documentId", "title");



        if (!quiz) {
            return res.status(404).json({
                success: false,
                error: "quiz not found",
                statusCode: 404
            })
        };

        if (!quiz.completeAt) {
            return res.status(404).json({
                success: false,
                error: "quiz not  completed",
                statusCode: 404
            })
        }


        //build detailed result

        const detailedResult = quiz.questions.map((question, index) => {
            const userAnswer = quiz.userAnswers.find(a => a.questionIndex === index);

            return {
                questionIndex: index,
                question: question.question,
                options: question.options,
                correctAnswer: question.correctAnswer,
                selectedAnswer: userAnswer?.selectedAnswer || null,
                isCorrect: userAnswer?.isCorrect || false,
                explanation: question.explanation
            };
        });

        res.status(200).json({
            success: true,
            data: {
                quiz: {
                    id: quiz._id,
                    title: quiz.title,
                    document: quiz.documentId,
                    score: quiz.score,
                    totalQuestions: quiz.totalQuestions,
                    completeAt: quiz.completeAt
                },
                results: detailedResult
            }
        });
    } catch (error) {
        next(error)
    }
}

//delete
export const deleteQuiz = async (req, res, next) => {
    try {

        const quiz = await Quiz.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!quiz) {
            return res.status(404).json({
                success: true,
                error: "quiz not found",
                statusCode: 404
            })
        }

        await quiz.deleteOne();

        res.status(200).json({
            success: true,
            message: "delted successfully",
        })


    } catch (error) {
        next(error)
    }
}
