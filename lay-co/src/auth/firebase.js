// ── Firebase Authentication (đăng nhập Google / Facebook) ──
// Config dưới đây là KHÓA CÔNG KHAI của project lay-co (không phải bí mật).
// Firebase chỉ cho đăng nhập từ các tên miền đã khai báo trong
// Authentication → Settings → Authorized domains (mặc định có localhost).
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyC049gV_J_fFNe9xyafBEm0n8gmx84RJFE',
  authDomain: 'lay-co.firebaseapp.com',
  projectId: 'lay-co',
  storageBucket: 'lay-co.firebasestorage.app',
  messagingSenderId: '962776309413',
  appId: '1:962776309413:web:bdec1cf8a8ebbc544db74c'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const dangNhapGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());
export const dangNhapFacebook = () => signInWithPopup(auth, new FacebookAuthProvider());
export const dangXuat = () => signOut(auth);
/** Theo dõi trạng thái đăng nhập; trả về hàm hủy đăng ký */
export const theoDoiUser = (cb) => onAuthStateChanged(auth, cb);

/** Dịch mã lỗi Firebase sang thông báo tiếng Việt thân thiện */
export function dichLoi(e) {
  switch (e?.code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return null; // người dùng tự đóng, không cần báo
    case 'auth/operation-not-allowed':
      return 'Cách đăng nhập này chưa được bật trên hệ thống.';
    case 'auth/unauthorized-domain':
      return 'Địa chỉ web này chưa được phép đăng nhập (dùng localhost hoặc tên miền chính thức).';
    case 'auth/account-exists-with-different-credential':
      return 'Email này đã đăng nhập bằng cách khác trước đó — hãy dùng đúng cách cũ.';
    case 'auth/network-request-failed':
      return 'Lỗi mạng — kiểm tra kết nối Internet.';
    default:
      return 'Không đăng nhập được: ' + (e?.code ?? 'lỗi không rõ');
  }
}
