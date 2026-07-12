import { useAuth } from '../context/AuthContext';
import { LogOut, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <div className="navbar-brand-icon">
              <BookOpen size={24} />
            </div>
            <span className="navbar-brand-text">
              NoteSync
            </span>
          </div>
          
          <div className="navbar-actions">
            <span className="navbar-user">
              Hello, {user?.name}
            </span>
            <button 
              onClick={handleLogout}
              className="navbar-logout"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
