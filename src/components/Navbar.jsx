import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav style={{ background: '#333', padding: '10px', color: 'white' }}>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'yellow' : 'white', marginRight: '15px' })}>
        Home
      </NavLink>
      <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? 'yellow' : 'white', marginRight: '15px' })}>
        About
      </NavLink>

      {isLoggedIn ? (
        <>
          <NavLink to="/products" style={({ isActive }) => ({ color: isActive ? 'yellow' : 'white', marginRight: '15px' })}>
            Products
          </NavLink>
          <button onClick={logout} style={{ color: 'white', background: 'red', border: 'none', padding: '5px 10px' }}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: 'white', marginRight: '15px' }}>Login</Link>
          <Link to="/register" style={{ color: 'white' }}>Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;