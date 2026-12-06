/* Logo, judul, subtitle, ikon sosial, tab Home/Shop (semua dari Supabase) */
const ProfileHeader = {
    props: { profile: Object, tab: String },
    computed: {
        logo() {
            return this.profile.logo_url || LOGO;
        },
        /* ★ TEKS: JUDUL katalog di halaman publik.
           Utama diisi dari admin (#admin → Edit profil → Nama). Teks "Katalog Produk" di bawah
           hanya dipakai bila kolom Nama di admin masih kosong. Ganti di sini untuk judul bawaan. */
        title() {
            return this.profile.name || "Katalog Rockster Wear";
        },
        /* ★ TEKS: BIO / deskripsi di bawah judul.
           Utama diisi dari admin (#admin → Edit profil → Bio). Teks di bawah hanya dipakai bila
           kolom Bio di admin kosong. Ganti di sini untuk bio bawaan. */
        bio() {
            return (
                this.profile.bio ||
                "Koleksi kaos, jacket, dan celana levis bergaya rock untuk kamu yang berani tampil beda. Lihat katalog lengkap dan amankan stoknya."
            );
        },
        socials() {
            return SOCIAL_ORDER.filter((k) => SOCIAL_ALWAYS || this.profile[k]).map(
                (k) => ({
                    k,
                    on: !!this.profile[k],
                    href: this.profile[k] ? socHref(k, this.profile[k]) : null,
                    icon: ICON[k],
                }),
            );
        },
    },
    template: `<header :class="{hasbanner:!!profile.banner_url}">
  <img v-if="profile.banner_url" class="banner" :src="profile.banner_url" alt="Banner">
  <img class="logo" :src="logo" alt="Logo">
  <h1>{{ title }}</h1>
  <p class="bio">{{ bio }}</p>
  <nav class="social" aria-label="Media sosial">
   <a v-for="s in socials" :key="s.k" :href="s.href" :class="{off:!s.on}" :target="s.on?'_blank':null" rel="noopener" :aria-label="s.k"><svg viewBox="0 0 24 24" v-html="s.icon"></svg></a>
  </nav>
  <div class="tabs"><a href="#home" :class="{on:tab==='home'}">Home</a><a href="#shop" :class="{on:tab==='shop'}">Shop</a></div>
 </header>`,
};