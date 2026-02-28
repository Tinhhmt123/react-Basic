import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login(); // Giả lập đăng nhập thành công
    navigate('/products'); // Chuyển về Products
  };

  return (
    <div>
      <h1>Đăng Nhập</h1>
      <button onClick={handleLogin}>Đăng nhập ngay (giả lập)</button>
    </div>
  );
}