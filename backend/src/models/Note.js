import mongoose from "mongoose";

//schema
const noteSchema = mongoose.Schema({
    title: {
        type: String,
        required:true
    },
    content: {
        type: String,
        required: true
    },
},
{
    timestamps: true //createdAt, updatedAt
})


//model based on schema
const Note = mongoose.model('Note', noteSchema);

export default Note;