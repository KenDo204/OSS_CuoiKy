import React, { useEffect, useState, useCallback } from 'react';

function App() {
  // 1. KHAI BÁO STATE
  // msg: Lưu trữ thông báo từ backend (ví dụ: "Connected to DB")
  const [msg, setMsg] = useState('Loading...');
  // count: Lưu trữ số lượng bản ghi được tách ra từ thông báo của backend
  const [count, setCount] = useState(null);

  // 2. ĐỊNH NGHĨA API URL
  // Ưu tiên dùng link Render (Production), nếu không có thì dùng localhost (Development)
  const API_URL = 'https://oss-node.onrender.com' || 'http://localhost:5000';

  // 3. HÀM LẤY DỮ LIỆU (API Fetching)
  // useCallback giúp ghi nhớ hàm này, tránh việc tạo lại hàm vô ích mỗi khi component render lại
  const fetchData = useCallback(() => {
    setMsg('Loading...'); // Hiển thị trạng thái đang tải khi nhấn nút
    
    fetch(`${API_URL}/api/data`)
      .then(res => res.json()) // Chuyển đổi phản hồi sang định dạng JSON
      .then(data => {
        setMsg(data.message); // Cập nhật thông báo vào state msg

        // LOGIC TÁCH SỐ: Tìm số lượng bản ghi trong chuỗi (ví dụ: "Found 10 records")
        // Dùng Regex tìm các chữ số đi kèm với chữ "records"
        const match = /([0-9]+) records/.exec(data.message);
        setCount(match ? Number(match[1]) : null);
      })
      .catch(() => {
        // Trường hợp không kết nối được tới Backend
        setMsg('Backend not connected');
        setCount(null);
      });
  }, [API_URL]); // Hàm này chỉ thay đổi nếu API_URL thay đổi

  // 4. TỰ ĐỘNG CHẠY KHI VỪA MỞ TRANG
  // useEffect này sẽ gọi hàm fetchData ngay khi component App được hiển thị lần đầu
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 5. GIAO DIỆN (UI)
  return (
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <h1>PROJECT 1: REACT & NODE</h1>
      <h1>Đỗ Tiến Anh Khôi - Ca cuối</h1>
      
      {/* Hiển thị thông báo với màu xanh dương */}
      <h2 style={{color: 'blue'}}>{msg}</h2>
      
      {/* Hiển thị số lượng bản ghi nếu tìm thấy (điều kiện &&) */}
      {count !== null && (
        <div style={{margin:'16px', fontSize:18}}>
          Số lượng bản ghi thực tế: <b>{count}</b>
        </div>
      )}
      
      {/* Nút bấm để người dùng chủ động tải lại dữ liệu mới nhất */}
      <button 
        onClick={fetchData} 
        style={{padding:'8px 20px', fontSize:16, cursor: 'pointer'}}
      >
        Làm mới dữ liệu
      </button>
    </div>
  );
}

export default App;