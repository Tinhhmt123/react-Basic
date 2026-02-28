import { useParams } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams(); // Lấy id từ URL

  return (
    <div>
      <h1>Chi tiết sản phẩm ID: {id}</h1>
      <p>Đây là sản phẩm số {id} (giả lập).</p>
    </div>
  );
}