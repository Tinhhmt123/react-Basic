import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Register() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // fake register, then login
    localStorage.setItem('token', 'fake-jwt-token');
    navigate('/');
  };

  return (
    <main>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Username:
            <input
              type="text" value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit">Create account</button>
      </form>
    </main>
  );
}
