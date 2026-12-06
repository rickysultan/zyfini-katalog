/* Konfigurasi: isi SB_URL dan SB_KEY dari Supabase (Project Settings > API) */
const SB_URL = "https://kzotczxaejlkpxyhddbq.supabase.co";
const SB_KEY = "sb_publishable_Or_JQIT9gvYd_X4i2TOfyg_ptHxZEgs";
const DEFAULT_SHOPEE = "https://shopee.co.id/";
const LOGO = "assets/logo.jpg";
/* Format harga (accounting): simbol di kiri, angka rata kanan, pemisah ribuan titik.
   PRICE_DECIMALS: 0 => "Rp  150.000"   2 => "Rp  150.000,00"  */
const PRICE_SYMBOL = "Rp";
const PRICE_DECIMALS = 0;
/* Ikon sosial di header. SOCIAL_ALWAYS=false: hanya ikon yang sudah diisi di admin yang tampil (isi 1 atau beberapa saja). true: kelima ikon selalu tampil, yang kosong pudar. */
const SOCIAL_ORDER = ["instagram", "tiktok", "threads", "email", "whatsapp"];
const SOCIAL_ALWAYS = false;
/* Banner & 2 background (web / HP) disimpan sebagai file kecil di storage -> tidak perlu ubah tabel Supabase */
const SETTINGS_FILE = "settings/site.json";
const SETTING_KEYS = ["banner_url", "bg_web_url", "bg_mobile_url"];

/* ==================================================================================================
   ★ 2 BACKGROUND — cara mengedit (pilih salah satu):
   (A) Lewat ADMIN (paling mudah): #admin → Edit profil → "Background WEB" dan "Background HP".
   (B) Lewat KODE: isi URL gambar di bawah. Dipakai hanya bila kolom di admin masih kosong.
       - BG_WEB_DEFAULT    = background WEB: latar penuh di belakang kartu di layar komputer (>= 768px).
       - BG_MOBILE_DEFAULT = background HP : latar layar penuh di HP, juga latar kartu di tampilan web.
       Contoh: const BG_WEB_DEFAULT="https://situs-kamu.com/bg-web.jpg";
   (C) Tanpa gambar, warnanya diatur di css/style.css BLOK 7:
       --pc-bg-web  = warna background WEB   |   --pc-bg (BLOK 6) = warna background HP & kartu
   ================================================================================================== */
const BG_WEB_DEFAULT = "";
const BG_MOBILE_DEFAULT = "";