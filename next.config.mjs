/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    // 🛑 ใช้ remotePatterns แทน domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'contents.mediadecathlon.com', // โดเมนเดิมที่คุณต้องการ
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images-cdn.ubuy.qa', // ✅ เพิ่มโดเมนที่ทำให้เกิด error เข้าไป
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;