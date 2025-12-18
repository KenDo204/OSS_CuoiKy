import React, { useEffect, useState, useCallback } from 'react';

function App() {
  const [msg, setMsg] = useState('Loading...');
  const [count, setCount] = useState(null);
  const API_URL = 'https://oss-node.onrender.com' || 'http://localhost:5000';

  const fetchData = useCallback(() => {
    fetch(`${API_URL}/api/data`)
      .then(res => res.json())
      .then(data => {
        setMsg(data.message);
        // Tìm số lượng bản ghi nếu có
        const match = /([0-9]+) records/.exec(data.message);
        setCount(match ? Number(match[1]) : null);
      })
      .catch(() => {
        setMsg('Backend not connected');
        setCount(null);
      });
  }, [API_URL]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <h1>PROJECT 1: REACT & NODE</h1>
      <h2 style={{color: 'blue'}}>{msg}</h2>
      {count !== null && <div style={{margin:'16px', fontSize:18}}>Số lượng bản ghi thực tế: <b>{count}</b></div>}
      <button onClick={fetchData} style={{padding:'8px 20px', fontSize:16}}>Làm mới dữ liệu</button>
    </div>
  );
}
export default App;