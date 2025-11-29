import React, { useEffect,useState } from 'react'
import NavBar from '../components/NavBar';
import RateLimitedUI from '../components/RateLimitedUI';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import NotesNotFound from '../components/NotesNotFound';

const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false);  
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotes = async () => {
          try {
            const response = await api.get('/notes');
            console.log(response.data);
            setNotes(response.data);
            setLoading(false);
            setIsRateLimited(false)
          } catch (error) {
            console.error('Error fetching notes:', error);
            if(error.response?.status === 429){
                setIsRateLimited(true);
            }else{
                toast.error("Something went wrong");
            }
            setLoading(false);
          }finally{
            setLoading(false);
          }
        };
        fetchNotes();
    }, []);
  return (
    <div className="nim-h-screen">
        <NavBar/>
        {isRateLimited && <RateLimitedUI/>}

        <div className='max-w-7xl mx-auto p-4 mt-6'>
            {loading && <div className="text-center text-primary">Loading Notes...</div>}
            {notes.length === 0 && !loading && <NotesNotFound/>}
            {notes.length > 0 && !isRateLimited && (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {notes.map((note) => (
                        <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                    ))}
                </div>
            )}
        </div>
    </div>
  )
}

export default HomePage