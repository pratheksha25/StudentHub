const express = require("express");
const router = express.Router();

const {
    addAchievement,
    getAchievements
} = require("../controllers/achievementController");

const upload = require("../middleware/upload");


// Add Achievement
router.post(
    "/add",
    upload.single("file"),
    addAchievement
);


// Get Achievements
router.get(
    "/",
    getAchievements
);


module.exports = router;