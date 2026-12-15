
const mongoose = require("mongoose");

const personSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        }
    },
    {
        timestamps: true
    }
);

const Person = mongoose.model("Person", personSchema);

module.exports = Person;
