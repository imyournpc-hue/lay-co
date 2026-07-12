/** Bảng màu lấy cảm hứng vùng cao: chàm + đỏ thổ cẩm + màu tre */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cham: '#2b3a67',       // xanh chàm
        'cham-dam': '#1e2a4a', // chàm đậm (nền)
        tho: '#c0392b',        // đỏ thổ cẩm
        kem: '#f5ecd7',        // kem (chữ)
        vang: '#e9b44c',       // vàng nghệ (nhấn)
        tre: '#d9b382'         // màu que tre
      }
    }
  },
  plugins: []
};
