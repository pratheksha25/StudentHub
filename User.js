const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required: true
    },

    registerNumber: {
        type: String
    },

    facultyId: {
        type: String
    },

    department: {
        type: String,
        required: true
    },

    year: {
        type: String
    },

    designation: {
        type: String
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["student", "faculty", "admin"],
        default: "student"
    },

    profileImage: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);