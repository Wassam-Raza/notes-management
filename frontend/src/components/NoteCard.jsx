import { Pencil, Trash2, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="glass-panel note-card hover-effect">
      <div className="note-header">
        <h3 className="note-title">
          {note.title}
        </h3>
        <div className="note-actions">
          <button 
            onClick={() => onEdit(note)}
            className="note-action-btn edit"
          >
            <Pencil size={16} />
          </button>
          <button 
            onClick={() => onDelete(note._id)}
            className="note-action-btn delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <p className="note-desc">
        {note.description}
      </p>
      
      <div className="note-footer">
        <Clock size={12} className="note-footer-icon" />
        {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
      </div>
    </div>
  );
};

export default NoteCard;
