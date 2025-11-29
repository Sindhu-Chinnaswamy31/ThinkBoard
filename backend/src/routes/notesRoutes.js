import express from "express";
const router = express.Router();

import {getAllNotes, createNotes, updateNotes, deleteNotes, getNoteById} from '../controllers/notesController.js';

router.get('/', getAllNotes);
router.get('/:id', getNoteById);
router.post('/', createNotes)
router.put('/:id', updateNotes)
router.delete('/:id', deleteNotes)

router.put('/:id', (req,res) => { //update
    res.status(200).json({message : 'Successfully updated'});
})

router.delete('/:id', (req,res) => {
    res.status(200).json({messgage : 'Successfully Deleted'});
})

export default router;