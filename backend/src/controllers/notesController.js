import Note from "../models/Note.js";

export async function getAllNotes(_, res){ //_ insted of req if we are not using.
    try{
        const notes = await Note.find().sort({createdAt: -1});//newest first
        res.status(200).json(notes);
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export async function getNoteById(req, res){
    try{
        const notes = await Note.findById(req.params.id);
        res.status(200).json(notes);
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export async function createNotes(req, res){
    try{
        const {title, content} = req.body;
        const newNote = new Note({title, content});
        await newNote.save();
        res.status(201).json(newNote);
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export async function updateNotes(req, res){
    try{    
        const {title, content} = req.body;
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content},
            {new: true}
        );
        (!note) ? res.status(404).json({message: "Note not found"}) : '';
        res.status(200).json(note);

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export async function deleteNotes(req, res){
    try{
        const note = await Note.findByIdAndDelete(req.params.id);
        (!note) ? res.status(404).json({message: "Note not found"}) : '';
        res.status(200).json({message: "Note deleted successfully"});
    }catch(err){
        res.status(500).json({message: err.message})
    }
}
