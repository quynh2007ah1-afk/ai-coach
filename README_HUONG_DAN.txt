HADA LABO AI COACH – WEBSITE MARKETING SỐ (BẢN DEMO)
===================================================
1. GIỚI THIỆU
- Trang đầu: visual chiến dịch có người mẫu và sản phẩm, mô phỏng (không phải quảng cáo chính thức).
- Soi da: chụp/tải ảnh, phân tích sắc độ và tín hiệu màu cơ bản từ vùng mẫu, 6 câu hỏi, routine sáng/tối.
- Danh mục, Starter Kit, Glow-up Routine, giỏ hàng, quy tắc giảm giá 10% / 15%.
- Mục Bài viết có 3 bài mẫu, giao diện đọc và công cụ soạn bài.
- Ảnh không gửi qua Netlify Forms; chức năng phân tích AI mới gửi ảnh qua Netlify Function khi người dùng đồng ý.

2. TRIỂN KHAI NETLIFY
- Giải nén ZIP. Upload NỘI DUNG THƯ MỤC HadaLabo_AI_Coach_FINAL (chứa index.html và assets) vào Netlify.
- Trong Netlify -> Deploys, tải nguyên thư mục; không upload file ZIP chưa giải nén.
- Trong Netlify -> Forms bật form detection / check form named hada-demo-orders. Tính năng Forms tùy vào cấu hình và giới hạn gói.
- Submit đơn chỉ là yêu cầu đặt hàng MÔ PHỎNG. Không thu tiền, không tự xác nhận, không kết nối vận chuyển.
- Để vận hành TMĐT thật cần tư cách người bán, kênh đặt hàng/fulfillment, chính sách, bảo mật, thanh toán, chấp thuận thương hiệu và backend.

3. ẢNH SẢN PHẨM
- Các ảnh ba sản phẩm tách từ poster thật NGƯỜI DÙNG CUNG CẤP, theo sản phẩm hiển thị trên poster.
- Sản phẩm còn lại cố ý để ảnh chờ. Không tự làm ảnh bao bì giả hoặc lấy một ảnh của sản phẩm khác gắn nhầm.
- Để bổ sung ảnh cụ thể, tải ảnh sản phẩm có quyền dùng từ hadalabo.com.vn/san-pham/; đặt tại assets/<ten>.webp, sau đó khai báo image trong catalog của index.html (hoặc công cụ quản lý demo rồi xuất JSON và nhập khi build).

4. GIÁ VÀ ƯU ĐÃI
- Giá trong trang là MỨC GIÁ GIẢ ĐỊNH cho bài tiểu luận, không xác nhận giá hãng.
- 1 sản phẩm: có thể hỗ trợ phí vận chuyển nếu đủ điều kiện (KHÔNG auto trừ phí ship).
- 2 sản phẩm: giảm 10%. 3 sản phẩm trở lên: giảm 15% (giả định). Quà nhỏ chỉ là gợi ý, không chắc chắn có.

5. BÀI VIẾT
- Mục 'Thêm bài viết' lưu vào localStorage của trình duyệt và xuất articles.json.
- Muốn bài viết xuất hiện cho MỌI khách truy cập, nội dung phải tích hợp vào source để redeploy; dữ liệu localStorage không tự đồng bộ lên Netlify.

6. GIỚI HẠN PHÂN TÍCH ẢNH
- Thuật toán lấy mẫu sắc độ trên hai vùng ước lượng gần má; FaceDetector chỉ có trên một số trình duyệt.
- Ghi nhận ánh sáng, sắc đỏ, chênh màu, vùng sẫm màu; KHÔNG phải mô hình AI dermatology được huấn luyện, không chẩn đoán da.
- KHÔNG thể xác định tin cậy mụn, nám, số lượng mụn, thiếu ẩm từ ảnh camera đơn lẻ. Các kết quả phải nêu điều kiện ánh sáng và mức không chắc chắn.
- Nếu cần nhận dạng mụn/vết thâm thực sự, phải tích hợp mô hình computer vision được đào tạo và đánh giá trên bộ dữ liệu, có quản trị bảo mật.

Liên kết tham khảo: https://hadalabo.com.vn/san-pham/
Tác phẩm demo độc lập, không phải website Hada Labo chính thức.


NÂNG CẤP SOI DA V2 (2026-10-21)
- Có nhận diện khuôn mặt bằng API FaceDetector nếu trình duyệt hỗ trợ; nếu không, thử MediaPipe Face Detection từ CDN jsDelivr miễn phí. Lần đầu mở cần Internet để tải thư viện và mô hình.
- Xử lý ảnh ngay trên thiết bị; file model tải từ CDN, ảnh khuôn mặt không gửi đến CDN.
- Chỉ hiển thị quan sát theo vùng khi nhận diện được đúng 1 khuôn mặt.
- Phân tích: sắc đỏ tại má, khác biệt sắc độ, bóng sáng vùng mũi, biến thiên chi tiết ảnh. Không thể đo độ ẩm hoặc kết luận mụn từ ảnh.
- Không dùng điểm số mẫu để suy diễn chẩn đoán. Nên dùng ảnh chính diện không filter, đủ sáng.
- Netlify: đưa toàn bộ thư mục chứa index.html và assets lên Deploys của project cũ.
- Website demo chưa có hệ thống xử lý thanh toán thật.


NÂNG CẤP WEBSITE – 28/11/2026
- Thêm 10 bài kiến thức SEO thành trang HTML tĩnh riêng tại /kien-thuc/<slug>/. Mỗi bài có title, meta description, canonical, Open Graph và Article JSON-LD.
- Có sitemap.xml và robots.txt; cập nhật domain trong các file này nếu đổi tên Netlify.
- Danh mục đã bổ sung ảnh sản phẩm cụ thể theo từng mã sản phẩm từ Rohto/nhà bán lẻ tại Việt Nam. Các ảnh liên kết từ nguồn bên ngoài; website cần Internet để tải. Kiểm tra quyền sử dụng ảnh trước khi triển khai thương mại.
- Công cụ khảo sát đã rút gọn còn đúng 5 câu bắt buộc: cảm giác sau rửa mặt, vùng tiết dầu, khô ráp/bong tróc, tình trạng mụn/bít tắc và phản ứng với mỹ phẩm.
- Kết quả phân tích theo thứ tự: loại da chính (khô/dầu/hỗn hợp/thường/chưa đủ dấu hiệu), biểu hiện tiết dầu, khô ráp, xu hướng mụn/bít tắc, xu hướng nhạy cảm và nhu cầu chăm sóc ưu tiên. Sau đó mới đề xuất routine Hada Labo.
- Phân loại là đánh giá tham khảo từ tự khai, không phải chẩn đoán y khoa; các thanh điểm thể hiện mức tương thích giữa câu trả lời và nhóm dấu hiệu, không phải xác suất mắc bệnh.
- Các bài viết được tích hợp sẵn trong source. Công cụ thêm bài viết trong trang vẫn lưu localStorage của trình duyệt; bài mới cần tạo trang tĩnh và redeploy để được index.
- Giá sản phẩm trong giỏ vẫn là giá demo giả định, không phải giá bán xác thực.


CẬP NHẬT KHẢO SÁT 5 CÂU – 28/11/2026
- Đã bỏ câu tự chọn loại da và các câu về mục tiêu, độ dài routine, chống nắng, lỗ chân lông, cảm nhận sau dưỡng ẩm.
- Loại da được suy ra từ câu 1–3; tình trạng mụn/bít tắc từ câu 4; xu hướng nhạy cảm từ câu 5.
- Gợi ý routine được suy ra từ các vấn đề nổi bật, không yêu cầu người dùng tự chẩn đoán hoặc tự chọn mục tiêu trước.
- Không diễn giải kết quả như chẩn đoán bệnh da liễu. Mụn viêm, đau, lan rộng hoặc để lại sẹo cần được bác sĩ da liễu đánh giá.


NÂNG CẤP AI PHÂN TÍCH 3 GÓC – 28/11/2026
- Bộ phân tích hỗ trợ 3 ảnh: chính diện, nghiêng trái, nghiêng phải; khảo sát giữ đúng 5 câu.
- Ảnh được nén trên trình duyệt, sau khi người dùng đồng ý mới gửi tới Netlify Function /.netlify/functions/analyze-skin.
- Netlify Function gọi OpenAI Responses API bằng biến môi trường OPENAI_API_KEY; không đưa API key vào JavaScript phía trình duyệt. Model mặc định gpt-4.1-mini, có thể đổi bằng OPENAI_VISION_MODEL.
- CẦN CẤU HÌNH TRƯỚC KHI DÙNG: Netlify → Site configuration → Environment variables → Add variable OPENAI_API_KEY; đặt giá trị API key của chủ website; deploy lại. Có thể thêm OPENAI_VISION_MODEL nếu muốn đổi model.
- Không có API key thì báo cáo ảnh không chạy; khảo sát 5 câu vẫn hoạt động.
- AI chỉ ước tính số tổn thương nhìn thấy từ ảnh, có thể sai lệch; không xác định chính xác độ ẩm, không chẩn đoán mụn nang, nám hay bệnh da. Cần kiểm định trên bộ ảnh gán nhãn chuyên môn trước khi dùng cho mục đích lâm sàng/thương mại.
- Ảnh chỉ được gửi theo từng yêu cầu và không được website lưu vào cơ sở dữ liệu; việc xử lý bởi nhà cung cấp API tuân theo chính sách dữ liệu của nhà cung cấp.
- Gói này là bản sẵn sàng triển khai, chưa tự deploy lên tài khoản Netlify của chủ website.
