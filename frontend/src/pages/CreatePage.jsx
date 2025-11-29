import api from '../lib/axios.js';
import { ArrowLeftIcon } from 'lucide-react';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast'

const CreatePage = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!title.trim() || !content.trim()){
      toast.error('Title and content are required');
      return
    }
    setLoading(true);
    try{
        await api.post('/notes', {
          title,
          content
        });
        toast.success('Note created successfully');
        setTitle('');
        setContent('');
        setLoading(false);
        navigate('/');
    }catch(err){
        console.log(err);
        if(err.response?.status === 429){
            toast.error('Too many requests, Please try again after some time.',
              {
                duration: 5000,
                icon: '🚫',
              }
            );
        }else{
            toast.error('Something went wrong');
        }
        setLoading(false);
    }finally{
        setLoading(false);
    } 

  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
          <div className='max-w-2xl mx-auto'>
              <Link to={'/'} className='btn btn-ghost mb-6'>
                  <ArrowLeftIcon className='size-5'/>
                  Back to Notes
              </Link>
              <div className='card bg-base-100'>
                  <div className='card-body'>
                    <h2 className='card-title text-2xl mb-4'>Create Note</h2>
                    <form onSubmit={handleSubmit}>
                        <div className='form-control mb-4'>
                          <label className="label">
                              <span className="label-text">Title</span>
                          </label>
                          <input type="text" placeholder="Note Title" className="input input-bordered" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)}
                          />
                        </div>

                        <div className='form-control mb-4'>
                          <label className="label">
                              <span className="label-text">Content</span>
                          </label>
                          <textarea type="text" placeholder="Write something" className="input input-bordered" 
                            value={content} 
                            onChange={(e) => setContent(e.target.value)}
                          />
                        </div>

                        <div className="card-actions justify-end">
                          <button className="btn btn-primary" type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Note'}
                          </button>
                        </div>

                    </form>
                  </div>
              </div>
          </div>
      </div>
    </div>
  )
}

export default CreatePage