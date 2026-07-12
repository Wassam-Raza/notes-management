import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import api from '../services/api';
import { Search, Plus, FileText } from 'lucide-react';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const response = await api.get('notes');
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSaveNote = async (noteData) => {
    try {
      if (currentNote) {
        const response = await api.put(`notes/${currentNote._id}`, noteData);
        setNotes(notes.map(n => n._id === currentNote._id ? response.data : n));
      } else {
        const response = await api.post('notes', noteData);
        setNotes([response.data, ...notes]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await api.delete(`notes/${id}`);
        setNotes(notes.filter(n => n._id !== id));
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  const openModal = (note = null) => {
    setCurrentNote(note);
    setIsModalOpen(true);
  };

  const filteredNotes = useMemo(() => {
    return notes.filter(note => 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  return (
    <div className="main-container">
      <Navbar />
      
      <main className="content-container">
        {/* Header Actions */}
        <div className="header-actions">
          <div className="search-wrapper">
            <div className="search-icon-container">
              <Search size={20} />
            </div>
            <input
              type="text"
              className="input-field pl-10"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <button 
            onClick={() => openModal()}
            className="btn-primary w-auto flex items-center justify-center"
          >
            <Plus size={20} style={{ marginRight: '0.5rem' }} />
            New Note
          </button>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="empty-state">
            <FileText className="empty-icon" />
            <h3 className="empty-title">No notes found</h3>
            <p>
              {searchQuery 
                ? "Try adjusting your search query" 
                : "Create your first note to get started"}
            </p>
          </div>
        ) : (
          <div className="note-grid">
            {filteredNotes.map(note => (
              <NoteCard 
                key={note._id}
                note={note}
                onEdit={openModal}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </main>

      <NoteModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        note={currentNote}
      />
    </div>
  );
};

export default Home;
