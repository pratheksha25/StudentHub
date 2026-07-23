const Achievement = require("../models/Achievement");

// Add Achievement
const addAchievement = async (req, res) => {

    try {

        const {
            title,
            description,
            category,
            date
        } = req.body;

        const achievement = new Achievement({
            title,
            description,
            category,
            date,
            file: req.file ? req.file.filename : null
        });

        await achievement.save();

        res.status(201).json({
            message: "Achievement added successfully",
            achievement
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Get All Achievements
const getAchievements = async (req,res)=>{

    try{

        const achievements = await Achievement.find();

        res.json(achievements);

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};


module.exports = {
    addAchievement,
    getAchievements
};