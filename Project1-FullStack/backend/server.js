const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

// 1. MIDDLEWARE
app.use(cors()); // Cho phép Frontend (React) từ port khác gọi vào API này
app.use(express.json()); // Hỗ trợ xử lý dữ liệu định dạng JSON

// 2. CẤU HÌNH DATABASE
// Sử dụng các biến môi trường (Environment Variables) giúp bảo mật và linh hoạt
const dbConfig = {
    host: process.env.DB_HOST || 'db', // Trong Docker, host là tên service 'db'
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'testdb',
    port: 3306,
    connectTimeout: 3000 // Sau 3 giây không thấy DB thì bỏ qua để tránh treo server
};

let dbConnection = null;
let isDbConnected = false;

// 3. HÀM KẾT NỐI AN TOÀN (Fail-safe Connection)
function connectDB() {
    dbConnection = mysql.createConnection(dbConfig);
    dbConnection.connect(err => {
        if (err) {
            // Nếu lỗi (thường gặp khi chạy trên Render mà không có DB đi kèm)
            console.log('⚠️ Không kết nối được MySQL (Chạy chế độ Mock Data)');
            isDbConnected = false;
        } else {
            console.log('✅ Đã kết nối MySQL thành công!');
            isDbConnected = true;
            
            // TỰ ĐỘNG KHỞI TẠO CẤU TRÚC DỮ LIỆU
            const sql = "CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255))";
            dbConnection.query(sql, (err) => {
                if (!err) {
                    // Kiểm tra nếu bảng rỗng thì thêm vài dữ liệu mẫu ban đầu (Seed data)
                    dbConnection.query("SELECT COUNT(*) AS count FROM users", (err2, results) => {
                        if (!err2 && results[0].count === 0) {
                            const seed = [['Alice'], ['Bob'], ['Charlie']];
                            dbConnection.query("INSERT INTO users (name) VALUES ?", [seed], (err3) => {
                                if (!err3) console.log('Đã seed dữ liệu mẫu cho bảng users!');
                            });
                        }
                    });
                }
            });
        }
    });
}
connectDB();

// 4. ĐỊNH NGHĨA CÁC ROUTE (API Endpoints)

// Route kiểm tra server có sống không
app.get('/', (req, res) => res.send('Backend Node.js Running!'));

// API chính mà React App của bạn đang gọi
app.get('/api/data', (req, res) => {
    if (isDbConnected) {
        // TRƯỜNG HỢP 1: CÓ KẾT NỐI DATABASE (Dùng cho Docker Local)
        // Mỗi lần gọi API, ta thêm 1 bản ghi mới để thấy số lượng (records) tăng lên
        dbConnection.query("INSERT INTO users (name) VALUES ('User from Docker')", () => {
             dbConnection.query("SELECT * FROM users", (err, results) => {
                if (err) return res.json({ message: "Lỗi Query DB" });
                // Trả về chuỗi đúng định dạng để Regex của React có thể tách được số
                res.json({ message: `Dữ liệu thật từ MySQL (Docker): ${results.length} records` });
            });
        });
    } else {
        // TRƯỜNG HỢP 2: KHÔNG CÓ DATABASE (Dùng khi deploy nhanh lên Cloud)
        res.json({ message: "Hello from Cloud! (Mock Data Mode)" });
    }
});

// 5. KHỞI CHẠY SERVER
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));