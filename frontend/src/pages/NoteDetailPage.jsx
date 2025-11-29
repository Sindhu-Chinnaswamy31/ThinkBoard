import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react';

const NoteDetailPage = () => {
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const naviagte = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await api.get(`/notes/${id}`);
        console.log(response.data);
        setNote(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching note:', error);
        toast.error("Something went wrong");
        setLoading(false);
      }finally{
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    try{
        await api.delete(`/notes/${id}`);
        toast.success('Note deleted successfully');
        naviagte('/');
    }catch(err){
        console.log(err);
        toast.error('Something went wrong');
    }
  }

  const handleSave = async () => {
    if(!note.title.trim() || !note.content.trim()){
      toast.error('Title and content are required');
      return
    } 

    setSaving(true);
    
    try{
        await api.put(`/notes/${id}`, note);
        toast.success('Note saved successfully');
        setSaving(false);
        naviagte('/');
    }catch(err){
        console.log(err);
        toast.error('Something went wrong');
        setSaving(false);
    }
  }

  if(loading){
    <div className='min-h-screen bg-base-200 flex items-center justify-center'>
          <LoaderIcon className="animate-spin size-10" />

      </div>
  }
  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
           <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <Link to="/" className="btn btn-ghost">
                  <ArrowLeftIcon className="h-5 w-5" />
                  Back to Notes
                </Link>
                <button onClick={handleDelete} className="btn btn-error btn-outline">
                  <Trash2Icon className="h-5 w-5" />
                  Delete Note
                </button>
              </div>

              <div className="card bg-base-100">
                  <div className='card-body'>
                        <div className='form-control mb-4'>
                          <label className="label">
                              <span className="label-text">Title</span>
                          </label>
                          <input type="text" placeholder="Note Title" className="input input-bordered" 
                            value={note.title} 
                            onChange={(e) => setNote({...note, title: e.target.value})}
                          />
                        </div>

                        <div className='form-control mb-4'>
                          <label className="label">
                              <span className="label-text">Content</span>
                          </label>
                          <textarea type="text" placeholder="Write something" className="input input-bordered" 
                            value={note.content} 
                            onChange={(e) => setNote({...note, content: e.target.value})}
                          />
                        </div>

                        <div className="card-actions justify-end">
                          <button className="btn btn-primary" type="submit" disabled={saving} onClick={handleSave}>
                            {saving ? 'Saving...' : 'Save Note'}
                          </button>
                        </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  )
}

export default NoteDetailPage