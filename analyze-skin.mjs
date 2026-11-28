const cors = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const json = (statusCode, body) => ({ statusCode, headers: cors, body: JSON.stringify(body) });
const validImage = v => typeof v === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(v) && v.length < 2_500_000;
export async function handler(event) {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });
  if (!process.env.OPENAI_API_KEY) return json(503, { error: "Website chưa cấu hình OPENAI_API_KEY trong Netlify. Hãy thêm API key ở Site configuration → Environment variables rồi deploy lại." });
  let body; try { body = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "Dữ liệu gửi lên không hợp lệ." }); }
  const images = body.images || {};
  if (![images.front, images.left, images.right].every(validImage)) return json(400, { error: "Cần đủ 3 ảnh chính diện, nghiêng trái và nghiêng phải; mỗi ảnh phải là JPG, PNG hoặc WebP và nhỏ hơn giới hạn cho phép." });
  const answers = body.answers || {};
  const prompt = `Bạn là hệ thống hỗ trợ quan sát da qua ảnh cho mục đích giáo dục và gợi ý mỹ phẩm. Không chẩn đoán bệnh, không khẳng định nám/mụn nang/viêm da. Phân tích 3 ảnh cùng một người: chính diện, nghiêng trái, nghiêng phải. Chỉ mô tả tổn thương nhìn thấy rõ; không suy diễn vùng bị tóc che, ảnh mờ, ánh sáng màu hoặc trang điểm. Đếm ước tính, không bịa số; nếu không thể phân biệt thì count_estimate=null và ghi lý do. Tách rõ comedones_open (mụn đầu đen), comedones_closed (mụn đầu trắng/comedone đóng), papules (sẩn đỏ), pustules (mụn mủ), nodules_cysts (tổn thương sâu nghi ngờ - không chẩn đoán). Không coi lỗ chân lông là mụn. Sắc tố: chỉ mô tả đốm nâu/vùng không đều màu có thể nhìn thấy; không kết luận melasma/nám. Khô: chỉ nêu bề mặt có vẻ bong/tróc nếu quan sát được; ảnh không đo độ ẩm. Phân tích từng vùng: forehead, left_cheek, right_cheek, nose, chin, perioral. Trả JSON object đúng cấu trúc sau, tiếng Việt ở các mô tả: {"confidence":"Cao|Trung bình|Thấp","summary":{"skin_type":"Da dầu|Da khô|Da hỗn hợp|Da thường|Chưa đủ dữ liệu","note":"..."},"zones":[{"zone":"Trán","severity":"Nhẹ|Trung bình|Nổi bật|Không đánh giá được","findings":"mô tả","tags":["dầu","mụn"]}],"acne":{"total_estimate":0,"distribution":["..."],"types":{"Mụn đầu đen":{"count_estimate":0,"severity":"...","note":"..."},"Mụn đầu trắng":{"count_estimate":0,"severity":"...","note":"..."},"Sẩn đỏ":{"count_estimate":0,"severity":"...","note":"..."},"Mụn mủ":{"count_estimate":0,"severity":"...","note":"..."},"Tổn thương sâu nghi ngờ":{"count_estimate":null,"severity":"Không kết luận","note":"..."}}},"pigmentation":{"level":"Ít|Vừa|Rõ|Không đánh giá được","description":"..."},"dryness":{"description":"..."},"oiliness":{"description":"..."},"recommendation_tags":["acne","comedones","dryness","dehydration","pigmentation","sensitivity","oiliness"],"limitations":"..."}. recommendation_tags chỉ chọn các tag được hỗ trợ bởi ảnh và câu trả lời; không thêm tag nếu không có dấu hiệu. Nếu câu trả lời mâu thuẫn ảnh, nói rõ. 5 câu trả lời tự khai: ${JSON.stringify(answers)}. Trả lời thận trọng, không đưa hướng điều trị bệnh.`;
  const content = [{ type: "input_text", text: prompt }, ...[images.front, images.left, images.right].map((image_url, i) => ({ type: "input_image", image_url, detail: "high" }))];
  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST", headers: { authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_VISION_MODEL || "gpt-4.1-mini", input: [{ role: "user", content }], text: { format: { type: "json_object" } }, max_output_tokens: 2200 })
    });
    const data = await upstream.json();
    if (!upstream.ok) return json(502, { error: data?.error?.message || "Dịch vụ phân tích ảnh đang gặp lỗi. Vui lòng thử lại sau." });
    const text = (data.output || []).flatMap(x => x.content || []).find(x => x.type === "output_text")?.text;
    if (!text) return json(502, { error: "AI không trả về báo cáo hợp lệ. Vui lòng thử lại với ảnh rõ hơn." });
    let analysis; try { analysis = JSON.parse(text); } catch { return json(502, { error: "Không đọc được cấu trúc báo cáo từ AI. Vui lòng thử lại." }); }
    return json(200, { analysis });
  } catch (e) { return json(502, { error: "Không kết nối được dịch vụ phân tích ảnh. Kiểm tra cấu hình Netlify Functions." }); }
}
