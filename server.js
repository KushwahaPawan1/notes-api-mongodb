require("dotenv").config();

const express = require("express");
const connectDB=require("./config/db");
const Note = require("./models/note.model"); 

const app = express();

app.use(express.json());

connectDB();

app.get("/notes", async (req, res) => {
    try {
        const notes = await Note.find();

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

// GET karna id ka use krke

app.get("/notes/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
           if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (error) {
                console.log(error); // ye add karo

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});



app.post("/notes", async (req, res) => {
    try {
        const note = await Note.create({
            title: req.body.title,
            description: req.body.description
        });

        res.status(201).json({
            message: "Note created successfully",
            note
        });
        } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

  app.put("/notes/:id", async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                description: req.body.description
            },
            { new: true }
        );

        res.status(200).json({
            message: "Note updated successfully",
            updatedNote
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.delete("/notes/:id", async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

// saare note delete krna ek baar me without id

app.delete("/notes", async (req, res) => {
    try {
        await Note.deleteMany({});

        res.status(200).json({
            message: "All notes deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});
    



app.listen(3000,()=>{
    console.log("Server is runnin on port 3000");
});
