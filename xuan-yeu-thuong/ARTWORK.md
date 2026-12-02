# Tài nguyên hình ảnh bản 2

Ảnh chụp trên trang và trong thiệp chỉ sử dụng 20 ảnh `48…_n.jpg` do người dùng bổ sung ngày 30/11/2026. Bản gốc được sao chép, không tạo lại khuôn mặt. `dist/photos.js` lưu danh sách; 12 ảnh có các em được dùng trong bộ chọn ngẫu nhiên không lặp hết lượt.

## Tệp đã lưu

- Khung giấy vẽ: `dist/assets/crayon-paper-v2.png`.
- Logo làm nét: `dist/assets/school-logo-v2.png`, từ ảnh gốc `473328615_573335708794396_2703300424296203217_n.jpg`. Đây là bản phục dựng từ ảnh cung cấp, không phải tệp vector gốc. Ứng dụng lấy phần nội dung logo, bỏ khoảng trong suốt khi hiển thị.
- Thiệp mẫu đã xuất và kiểm tra: `examples/thiep-ve-tay.png` (1200 × 1500).
- Ảnh chụp chương trình: `dist/assets/event-01.jpg` đến `event-20.jpg`.

Hai tài nguyên minh họa/logo được tạo hoặc phục dựng bằng công cụ Imagegen tích hợp, không dùng CLI. Phần ảnh thật và chữ cá nhân hóa được ghép tại trình duyệt; ảnh các em không được đưa qua mô hình tạo ảnh.

## Prompt khung giấy vẽ

Use case: illustration-story. Create a portrait 4:5 blank thank-you postcard BACKGROUND illustration for a Vietnamese mountain-children charity, to be composited with a real photograph and editable text later. No photograph, no words, no letters, no logos, no watermark. Entire image is a real sheet of slightly fibrous pale off-white drawing paper, viewed perfectly straight-on, edge-to-edge, no table or shadow outside. Style: authentic charming naive children's colored pencil and wax crayon drawing, scratchy scribbles, imperfect outlines, uneven wax pigment, little visible paper grain; not polished vector, no 3D. Layout: keep a very large entirely BLANK white central region spanning x=8%-92%, y=9%-82%. All colored decorations confined to outer margins and bottom 17%. Small orange hand-scribbled sun with thin blue pencil rays at upper right (x90%, y5%). A couple small light blue scribbled clouds at upper left. Sparse tiny turquoise dots and a small coral heart in outer side margins. Along bottom 17%: a continuous hand-drawn Vietnamese highland landscape, green and gold mountains with scribbled strokes, a big friendly green leafy tree at bottom left, a tiny village house at bottom right, narrow paths, a few tiny flowers. Keep mountains low, not entering blank middle. Beautifully tactile wax-crayon marks, nostalgic primary school art, joyful and earnest. Restricted colors forest green, grass green, sky blue, warm yellow, coral orange on white paper. The center must be pure quiet blank paper with NO decorations, to allow our program to insert photos and handwriting. Full bleed flat stationery asset, high resolution portrait.

## Prompt phục dựng logo

Edit target: the attached existing official HaUI School of Information & Communications Technology logo. Precise restoration/upscale of the SAME logo only. Remove the large blank white margins above/below and crop tightly to the horizontal wordmark with a small 3% clear margin. Remove the white background entirely; output a genuinely transparent PNG, very wide horizontal aspect ratio about 9:1, at high resolution, at least 2400 pixels wide. Sharpen/restorate pixel-blurred edges into clean crisp flat-color brand artwork without redesigning anything. Preserve the exact shapes, proportions, placement and colors: left gold square university emblem with red crest; big dark blue HaUI wordmark; thin red vertical separator; dark blue uppercase two-line English text. Exact text on the right first line: SCHOOL OF INFORMATION. Exact second line: & COMMUNICATIONS TECHNOLOGY. No letters added, removed, swapped, misspelled or altered. Preserve original crest details as much as source permits, do not invent new detail or text inside crest. No 3D, no shadows, no decorative frame. This is an official identity, so fidelity to original more important than stylization. Output only the restored transparent horizontal logo.

## Kiểm tra

- Đổi ảnh ngẫu nhiên 6 lượt: nhận 6 ảnh khác nhau, mỗi lượt chỉ có một thumbnail được chọn.
- Tải PNG thành công; xem trực tiếp cả mẫu mặc định và mẫu tên/lời nhắn dài, hai màu chữ.
- Kiểm tra viewport điện thoại 390 × 844: không tràn ngang, không có ảnh lỗi.
- Tên trường và đại học xuất hiện ở đầu trang, chân trang và thiệp.
