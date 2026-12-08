import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav
      style={{
        backgroundColor: '#1e293b',
        color: '#ffffff',
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link
          to={token ? '/my-parcels' : '/'}
          style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 700, fontSize: '18px' }}
        >
          SwiftParcel
        </Link>

        {!token && (
          <Link to="/" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '14px' }}>
            Login
          </Link>
        )}

        {token && (
          <>
            <Link to="/book" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '14px' }}>
              Book Parcel
            </Link>
            <Link
              to="/my-parcels"
              style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '14px' }}
            >
              My Parcels
            </Link>
            <Link to="/agent" style={{ color: '#e2e8f0', textDecoration: 'none', fontSize: '14px' }}>
              Agent Panel
            </Link>
          </>
        )}
      </div>

      {token && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '13px', color: '#cbd5e1' }}>
            {customer?.name} ({role})
          </span>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#ef4444',
              color: '#ffffff',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
