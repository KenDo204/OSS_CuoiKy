# 1. Chọn hệ điều hành nền: Node.js bản 18 chạy trên Linux Alpine (siêu nhẹ)
FROM node:18-alpine

# 2. Tạo và chuyển vào thư mục /app bên trong container để làm việc
WORKDIR /app

# 3. Copy file định nghĩa thư viện vào trước để tận dụng Docker Cache
# Dấu * giúp copy cả package.json và package-lock.json
COPY package*.json ./

# 4. Chạy lệnh cài đặt các thư viện (dependencies) đã khai báo
RUN npm install

# 5. Sao chép toàn bộ mã nguồn từ máy tính vào thư mục /app của container
COPY . .

# 6. Thông báo rằng container sẽ lắng nghe ở cổng 5000 (chỉ mang tính chỉ dẫn)
EXPOSE 5000

# 7. Lệnh thực thi chính để khởi động ứng dụng khi container bắt đầu chạy
CMD ["node", "server.js"]