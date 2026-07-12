import { useEffect, useState } from 'react';
import { dangNhapGoogle, dangNhapFacebook, dangXuat, theoDoiUser, dichLoi } from '../auth/firebase.js';

// ── Khối đăng nhập nhỏ gọn trên menu chính ─────────
export default function AuthBox() {
  const [user, setUser] = useState(null);
  const [loi, setLoi] = useState(null);
  const [dangCho, setDangCho] = useState(false);

  useEffect(() => theoDoiUser(setUser), []);

  const dangNhap = async (fn) => {
    setLoi(null);
    setDangCho(true);
    try {
      await fn();
    } catch (e) {
      setLoi(dichLoi(e));
    } finally {
      setDangCho(false);
    }
  };

  if (user) {
    return (
      <div className="flex items-center gap-2 bg-cham/60 border border-kem/15 rounded-full pl-1.5 pr-3 py-1.5">
        {user.photoURL ? (
          <img src={user.photoURL} alt="" className="w-7 h-7 rounded-full" referrerPolicy="no-referrer" />
        ) : (
          <div className="w-7 h-7 rounded-full bg-vang text-cham-dam font-bold flex items-center justify-center">
            {(user.displayName ?? '?')[0]}
          </div>
        )}
        <span className="text-sm font-semibold max-w-[130px] truncate">{user.displayName}</span>
        <button className="text-xs text-kem/50 underline" onClick={dangXuat}>
          Thoát
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex gap-2">
        <button
          className="rounded-full bg-kem text-cham-dam text-sm font-bold px-4 py-2 active:scale-95 transition-transform disabled:opacity-50"
          disabled={dangCho}
          onClick={() => dangNhap(dangNhapGoogle)}
        >
          Đăng nhập Google
        </button>
        <button
          className="rounded-full bg-[#1877f2] text-white text-sm font-bold px-4 py-2 active:scale-95 transition-transform disabled:opacity-50"
          disabled={dangCho}
          onClick={() => dangNhap(dangNhapFacebook)}
        >
          Facebook
        </button>
      </div>
      {loi && <div className="text-tho text-xs text-center max-w-[280px]">{loi}</div>}
      <div className="text-kem/40 text-[11px]">Không bắt buộc — đăng nhập để lưu hồ sơ</div>
    </div>
  );
}
