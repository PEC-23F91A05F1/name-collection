
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Person = require("./models/Person");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas Connected Successfully");
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
    });

// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Submit Person Name
app.post("/api/people", async (req, res) => {
    try {
        const fullName = req.body.fullName?.trim();

        if (!fullName || fullName.length < 2 || fullName.length > 100) {
            return res.status(400).json({
                message: "Please enter a valid full name."
            });
        }

        const person = new Person({
            fullName: fullName
        });

        await person.save();

        res.status(201).json({
            message: "Name submitted successfully!",
            person: person
        });

    } catch (error) {
        res.status(500).json({
            message: "Error saving name."
        });
    }
});

// Get All Submitted Names
app.get("/api/people", async (req, res) => {
    try {
        const people = await Person.find().sort({ createdAt: -1 });

        res.status(200).json(people);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching names."
        });
    }
});

// Start Server After Database Connection
const PORT = process.env.PORT || 5000;

mongoose.connection.once("open", () => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
