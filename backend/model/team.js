const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    teamName: {
        type: String,
        required: true,
        trim: true
    },

    teamLead: {
        type: String,
        default : ""
    },

    teamMembers: [{
        type: String
    }],

    teamInvitations: [{
        user: {
            type: String
        },
        role: {
            type: String
        },
        status: {
            type: String,
            default: "pending"
        }
    }]

});

module.exports = mongoose.model("Team", teamSchema);