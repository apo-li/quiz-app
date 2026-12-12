const Quiz = require('../models/quiz')
const Question = require('../models/question')

exports.showHost = async (req, res) => {
    // const {quizId} = req.params;
    // const foundQuiz = await Quiz.findOne(quizId);
    // const {title, description, creator, questions} = foundQuiz;
    // // for (i=0; i<2; i++){
    // //     const foundQuestion+i = await Question.findOne(questions[i])
    // // }

    // const foundQuestions = await Question.findOne(questions[0]);

    // const {answers} = foundQuestion;
    // for (i=0; i<4; i++){
        
    // }

    res.render('user/hostUser', 
        {
        // id: quizId, 
        // title: title, 
        // desc: description, 
        // creator: creator,
        // questions: questions,
        // questionText: foundQuestions.text,
        // questionAns: foundQuestions.options
        // // answer1: answers[0]
    })
}

//just experimenting with ejs yet - not a usable file right now