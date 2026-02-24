const express = require("express");
const router = express.Router();

const {
    createQuestion,
    reviseQuestion,
    getAllQuestions 
} = require("../controllers/questionController");

router.get("/", getAllQuestions);
router.post("/", createQuestion);
router.post("/:id/revise", reviseQuestion);

module.exports = router;