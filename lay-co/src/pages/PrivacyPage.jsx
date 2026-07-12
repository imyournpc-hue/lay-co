// ── Chính sách quyền riêng tư ──────────────────────
// Bắt buộc phải có URL công khai của trang này khi đăng ký
// Facebook Login / Facebook Instant Games / Google Play.
export default function PrivacyPage({ nav }) {
  return (
    <div className="min-h-dvh max-w-md mx-auto px-5 pb-10">
      <div className="sticky top-0 bg-cham-dam/95 py-3 flex items-center gap-3">
        <button
          className="w-9 h-9 rounded-full bg-cham border border-kem/20 font-bold"
          onClick={() => nav('home')}
        >
          ←
        </button>
        <h1 className="font-extrabold text-xl">Chính sách quyền riêng tư</h1>
      </div>

      <div className="space-y-3 text-sm leading-relaxed text-kem/90">
        <p className="text-kem/50 text-xs">Cập nhật: tháng 7/2026 — áp dụng cho game Lày cỏ.</p>

        <h2 className="font-extrabold text-vang text-lg pt-2">Dữ liệu chúng tôi thu thập</h2>
        <p>
          <b>Chơi với máy:</b> không thu thập gì. Cài đặt (chế độ ra tay, độ khó) chỉ lưu trên máy của
          bạn (localStorage), không gửi đi đâu.
        </p>
        <p>
          <b>Chơi online:</b> tên hiển thị bạn tự nhập và lựa chọn ra tay trong ván được gửi tới server
          để ghép trận. Dữ liệu ván đấu chỉ tồn tại trong bộ nhớ khi phòng đang mở và bị xóa khi phòng
          đóng. Chúng tôi không lưu lịch sử trò chuyện, không theo dõi vị trí.
        </p>
        <p>
          <b>Đăng nhập Google/Facebook (nếu dùng):</b> chúng tôi chỉ nhận tên, ảnh đại diện và email do
          nhà cung cấp trả về, dùng để hiển thị hồ sơ và đồng bộ tiến trình. Không bao giờ có mật khẩu
          của bạn.
        </p>

        <h2 className="font-extrabold text-vang text-lg pt-2">Quảng cáo & thanh toán</h2>
        <p>
          Bản miễn phí có thể hiển thị quảng cáo qua đối tác (Google AdMob / Audience Network); các đối
          tác này có chính sách riêng về dữ liệu quảng cáo. Gói premium gỡ toàn bộ quảng cáo, thanh
          toán xử lý qua Google Play — chúng tôi không thấy và không lưu thông tin thẻ.
        </p>

        <h2 className="font-extrabold text-vang text-lg pt-2">Xóa dữ liệu</h2>
        <p>
          Muốn xóa tài khoản và toàn bộ dữ liệu liên quan, gửi email tới{' '}
          <b>imyournpc@gmail.com</b> với tiêu đề "Xóa dữ liệu Lày cỏ". Chúng tôi xử lý trong 30 ngày.
        </p>

        <h2 className="font-extrabold text-vang text-lg pt-2">Trẻ em</h2>
        <p>
          Game phù hợp mọi lứa tuổi, không có nội dung cờ bạc ăn tiền — lày cỏ là trò chơi dân gian
          giao lưu. Chúng tôi không cố ý thu thập dữ liệu của trẻ dưới 13 tuổi.
        </p>
      </div>
    </div>
  );
}
