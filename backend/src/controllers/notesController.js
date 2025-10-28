import Note from "../models/Note.js";


/* export function getAllNotes(req, res) {
    res.status(200).send("you got 25 notes");
}
*/

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });   // newest first
        console.log("resposne");
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getNoteById(req, res) {
        try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: "Note not found!" });
        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function createNote(req, res) {
   // res.status(201).json({ message: "Note created successfully"});
   try {
       const { title, content } = req.body;
       const note = new Note({ title:title, content:content });    
      
       const savedNote = await note.save();
       res.status(201).json(savedNote);
   } catch (error) {
        console.error("Error in createNote controller", error);
        res.status(500).json({ message: "Internal Server Error" });
   }
}

export async function updateNote(req, res) {
    // res.status(200).json({ message: "Note updated successfully"});
    try {
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            { title, content }, 
            {
                new: true,
            }
        );

        if (!updateNote) return res.status(404).json({ message: "Note not found" });

        res.status(200).json(updateNote);
        
    } catch (error) {
        console.error("Error in updateNote controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function deleteNote(req, res) {
    // res.status(200).json({ message: "Note deleted successfully"});
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);

        if (!deleteNote) return res.status(404).json({ message: "Note not found"});
        res.status(200).json({ message: "Note deleted successfully!" });
    } catch (error) {
        console.error("Error in deleteNote controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}


/*

GET ALL NOTES:

curl -X GET http://localhost:5001/api/notes

POST A NOTE:

curl -X POST http://localhost:5001/api/notes \
-H "Content-Type: application/json" \
-d '{"title": "My First Note", "content": "This is the content of my first note."}'

UPDATE A NOTE :

curl -X PUT http://localhost:5001/API/notes/68fba88d892782646bee49cc \
-H "Content-Type: application/json" \
-d '{"content": "Updated content."}'


DELETE A NOTE:

curl -X DELETE http://localhost:5001/api/notes/68fbbf82e0349ae73844fd2c

GET ONE NOTE:

curl -X GET http://localhost:5001/api/notes/68fba777892782646bee49c9


*/