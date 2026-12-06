-- ★ Jalankan SEKALI di Supabase SQL Editor bila database SUDAH berisi data lama.
-- (schema.sql hanya mengisi data awal untuk database baru; data yang sudah ada tidak ditimpa.)
-- Alternatif tanpa SQL: ubah semuanya lewat admin (#admin).

UPDATE public.profile SET
    name = 'Katalog Rockster Wear',
    bio  = 'Koleksi kaos, jacket, dan celana levis bergaya rock untuk kamu yang berani tampil beda. Lihat katalog lengkap dan amankan stoknya.'
WHERE id = 1;

UPDATE public.links SET
    title    = 'Explore Rockster Wear on Google Maps',
    subtitle = 'Alun-Alun Sidoarjo, Kabupaten Sidoarjo',
    url      = 'https://www.google.com/maps/search/?api=1&query=Alun-Alun+Sidoarjo'
WHERE title ILIKE '%Google Maps%';

-- Nama koleksi lama -> baru (urutan sort 1, 2, 3). Produk di dalamnya tetap ikut.
UPDATE public.collections SET title = 'Kaos'         WHERE sort = 1;
UPDATE public.collections SET title = 'Jacket'       WHERE sort = 2;
UPDATE public.collections SET title = 'Celana Levis' WHERE sort = 3;
