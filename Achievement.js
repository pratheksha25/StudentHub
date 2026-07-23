const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    eventName: {
        type: String
    },

    organizer: {
        type: String
    },

    achievementDate: {
        type: Date
    },

    certificate: {
        type: String
    },

    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending"
    },

    facultyRemark: {
        type: String,
        default: ""
    }

}, { timestamps: true });

module.exports = mongoose.model("Achievement", achievementSchema);