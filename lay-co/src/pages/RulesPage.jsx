import { KHAU_NGU } from '../game/calls.js';

const H = ({ children }) => <h2 className="font-extrabold text-vang text-lg pt-3">{children}</h2>;

// ── Trang luật chơi + nguồn gốc văn hóa ────────────
export default function RulesPage({ nav }) {
  return (
    <div className="min-h-dvh max-w-md mx-auto px-5 pb-10">
      <div className="sticky top-0 bg-cham-dam/95 py-3 flex items-center gap-3">
        <button
          className="w-9 h-9 rounded-full bg-cham border border-kem/20 font-bold"
          onClick={() => nav('home')}
        >
          ←
        </button>
        <h1 className="font-extrabold text-xl">Luật chơi lày cỏ</h1>
      </div>

      <div className="space-y-2.5 text-sm leading-relaxed text-kem/90">
        <H>Nguồn gốc</H>
        <p>
          <b>Lày cỏ</b> (còn gọi là sai mạ) là trò chơi dân gian lâu đời của người <b>Tày, Nùng</b> ở
          vùng núi phía Bắc, đặc biệt là <b>Cao Bằng</b>. Trò chơi thường xuất hiện trong đám cưới, lễ
          hội, những cuộc vui bên mâm rượu — nơi tiếng hô dồn dập, rộn ràng trở thành một nét văn hóa
          không thể thiếu.
        </p>

        <H>Cách chơi</H>
        <p>
          Mỗi vòng, hai người chơi <b>đồng thời và bí mật</b> chọn: số ngón tay xòe ra (0–5) và một con
          số hô lên (0–10). Hết đếm ngược 5 giây, cả hai cùng mở tay.
        </p>
        <p>
          Ai hô đúng <b>tổng số ngón tay của cả hai người</b> thì thắng vòng — gọi là{' '}
          <b className="text-vang">pắt mạ</b> 🐴 (bắt được ngựa).
        </p>
        <p>
          Cả hai cùng hô đúng → hòa, gọi là <b>thồng sinh</b>, không ai mất điểm. Không ai hô đúng
          (kể cả khi hai bên hô trùng số) → không ai được điểm, chơi tiếp vòng mới. Hết giờ mà chưa
          chốt lựa chọn → thua vòng đó.
        </p>

        <H>Tính điểm bằng que đũa</H>
        <p>
          Mỗi bên bắt đầu hiệp với <b>2 que</b>. Thua một vòng → đưa 1 que cho đối phương. Ai gom đủ{' '}
          <b>4 que</b> thắng hiệp. Thua trắng không còn que nào mà chưa thắng vòng nào trong hiệp là{' '}
          <b className="text-tho">pạc pản</b> — thua đậm nhất!
        </p>
        <p>Trận đấu gồm 3 hiệp, bên nào thắng 2 hiệp trước là thắng trận.</p>

        <H>Khẩu ngữ Tày – Nùng</H>
        <p>Khi hô số, người chơi thường hô bằng khẩu ngữ truyền thống:</p>
        <div className="rounded-xl bg-cham/60 border border-kem/10 divide-y divide-kem/10">
          {Object.entries(KHAU_NGU).map(([so, khau]) => (
            <div key={so} className="flex items-center px-4 py-2">
              <div className="w-8 font-extrabold text-vang">{so}</div>
              <div className="italic">“{khau}”</div>
            </div>
          ))}
        </div>
        <p className="text-kem/50 text-xs">
          Các con số khác hiện hiển thị bằng số thường — sẽ bổ sung khi sưu tầm được khẩu ngữ xác thực.
        </p>

        <H>Hai cách ra tay trong game</H>
        <p>
          <b>Đoán ngón</b> (dễ cho người mới): chọn số ngón mình xòe, rồi đoán đối phương xòe mấy ngón —
          máy tự tính số hô. <b>Hô số</b> (truyền thống): tự chọn ngón xòe và tự hô số như chơi thật.
          Đổi trong phần Cài đặt.
        </p>
      </div>

      <button className="btn-main bg-tho text-kem mt-6" onClick={() => nav('game')}>
        🎮 Chơi thử ngay
      </button>
    </div>
  );
}
