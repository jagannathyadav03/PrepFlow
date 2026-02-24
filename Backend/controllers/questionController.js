const Question = require("../models/Question");

exports.createQuestion = async (req, res) => {
    try {
        const newQuestion = new Question(req.body);
        const savedQuestion = await newQuestion.save();
        res.status(201).json(savedQuestion);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.reviseQuestion = async (req, res) => {
    try {
        const { score } = req.body;

        const updatedQuestion = await Question.findByIdAndUpdate(
            req.params.id,
            {
                $set: { confidence: score },
                $push: {
                    revisionHistory: {
                        score: score
                    }
                }
            },
            { new: true }
        );

        res.json(updatedQuestion);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getAllQuestions = async (req, res) => {
    try {
        const questions = await Question.find();
        res.json(questions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};