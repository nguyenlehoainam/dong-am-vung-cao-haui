# Xuân yêu thương – Đông ấm vùng cao

Landing page kêu gọi đồng hành cùng chương trình của **Trường Công Nghệ Thông Tin và Truyền Thông – Đại Học Công Nghiệp Hà Nội**, kèm công cụ tạo và tải thiệp cảm ơn PNG.

## Chạy trên máy

Cần Node.js. Không cần cài thêm thư viện hoặc chạy bước build.

```powershell
cd xuan-yeu-thuong
node serve.mjs
```

Mở [http://127.0.0.1:4173](http://127.0.0.1:4173). Nhấn `Ctrl+C` để dừng server.

## Deploy lên Vercel

Import repository từ GitHub, chọn nhánh `main` và để **Root Directory** là `./`. File `vercel.json` ở thư mục gốc đã cấu hình phục vụ website tĩnh:

- **Application Preset:** `Other`.
- **Build Command:** để trống, không cần chạy `node serve.mjs`.
- **Install Command:** để trống.
- **Output Directory:** `xuan-yeu-thuong/dist`.
- **Environment Variables:** không cần.

Có thể đặt Project Name là `dong-am-vung-cao-haui`, sau đó bấm **Deploy**. Nếu đã đặt các giá trị override khác trên giao diện Vercel, sửa lại theo các giá trị trên.

## Thư mục dự án

- `images/`: bộ ảnh gốc.
- `xuân yêu thương/<năm>/`: ảnh gốc của mục Hành trình (2024, 2025, 2026).
- `xuan-yeu-thuong/dist/`: website tĩnh, gồm HTML, CSS, JavaScript và ảnh được dùng trên web.
- `xuan-yeu-thuong/dist/photos.js`: danh sách ảnh cho chức năng tạo thiệp.
- `xuan-yeu-thuong/dist/assets/`: ảnh, logo và khung thiệp được website tải trực tiếp.
- `xuan-yeu-thuong/examples/`: thiệp mẫu đã xuất.
- `xuan-yeu-thuong/ARTWORK.md`: thông tin tài nguyên minh họa.

Thêm ảnh vào `images/` chưa tự đưa ảnh đó lên giao diện; cần bổ sung bản ảnh phục vụ website trong `dist/assets/` và cập nhật danh sách hoặc đường dẫn tương ứng.

## Cập nhật ảnh Hành trình

Đặt ảnh JPG/PNG vào thư mục `xuân yêu thương/<năm>/`, rồi chạy từ thư mục gốc repo bằng PowerShell 7 trên Windows:

```powershell
pwsh -File ./scripts/sync-journey-images.ps1
```

Script giữ nguyên ảnh gốc và tạo bản xem trước, bản xem lớn cùng danh sách `xuan-yeu-thuong/dist/journey-data.js`. Năm mới trong danh sách sẽ tự hiện thành một mục chọn năm. Các bản ảnh phục vụ web nằm trong `dist/assets/journey/`; tên tệp dựa trên nội dung ảnh để tránh dùng nhầm bản lưu đệm cũ.

Mục Hành trình hiện một cuốn album đóng bìa. Bấm năm 2024, 2025 hoặc 2026 để mở album của năm đó; mỗi lần lật trang hiện tối đa hai ảnh. Bấm ảnh để xem lớn, dùng phím trái/phải để chuyển ảnh và `Esc` để đóng trình xem ảnh lớn. Hiệu ứng mở bìa và lật trang được rút gọn khi thiết bị bật chế độ giảm chuyển động.

Có thể phục vụ trực tiếp nội dung thư mục `xuan-yeu-thuong/dist/` bằng hosting tĩnh. Cấu hình Sites hiện tại nằm trong `xuan-yeu-thuong/.openai/hosting.json`.

Thông tin tài khoản tiếp nhận ủng hộ và lịch trình chưa được cung cấp; website hiện chưa tiếp nhận tiền hoặc ghi nhận đăng ký đóng góp.
