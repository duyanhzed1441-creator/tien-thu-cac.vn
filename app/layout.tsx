import type { Metadata } from 'next';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
export const metadata: Metadata = { title: 'Tiên Thư Các — Thư viện huyền huyễn', description: 'Không gian lưu giữ những câu chuyện tiên hiệp, huyền huyễn và võ đạo.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body><SiteHeader />{children}<footer className="footer">TIÊN THƯ CÁC · THƯ VIỆN CỦA NHỮNG KẺ CẦU ĐẠO</footer></body></html>; }