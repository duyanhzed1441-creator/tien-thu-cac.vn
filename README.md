# Tiên Thư Các 2.0
Thư viện truyện tiên hiệp/huyền huyễn xây dựng bằng Next.js 15 và Supabase.

## Chức năng
- Trang chủ, thư viện, tìm kiếm, trang chi tiết và trình đọc chương.
- Đăng nhập Supabase Auth; trang quản trị chỉ dành cho tài khoản có role admin.
- Tạo tác phẩm và chương, lưu nháp hoặc xuất bản.
- PostgreSQL RLS và bucket ảnh bìa `story-covers`.

## Cấu hình môi trường
Thiết lập trên Vercel: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
Migration: `supabase/migrations/0001_initial_schema.sql`.

## Cấp quyền quản trị
Tạo tài khoản trong Supabase Authentication → Users. Sau đó chạy SQL, thay UUID:
```sql
insert into public.profiles(id,role) values ('AUTH_USER_UUID','admin')
on conflict(id) do update set role='admin';
```
Không đưa mật khẩu hoặc service-role key vào GitHub.

## Chạy local
Node.js 20.9+
```bash
npm install
npm run dev
```
Dữ liệu localStorage từ prototype v1 chưa được tự động nhập vào Supabase; cần backup và chuyển riêng.
