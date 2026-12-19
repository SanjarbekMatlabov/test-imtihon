/* Hisob va qurilmalararo sinxronizatsiya sozlamasi.
   Bu yerga Supabase loyihangizning ikki qiymatini qo'ying — README dagi
   "Hisob va sinxronizatsiya" bo'limida qadamma-qadam yozilgan.

   Bo'sh qoldirsangiz ilova avvalgidek ishlayveradi: hamma narsa shu
   qurilmaning o'zida saqlanadi, hisob tugmasi ko'rinmaydi. */
window.CLOUD_CONFIG = {
  // Masalan: 'https://abcdefghijklm.supabase.co'
  url: '',
  // "anon public" kalit. U ochiq kalit — brauzerda turishi normal,
  // ma'lumotni himoya qiladigan narsa bu kalit emas, RLS qoidalari.
  anonKey: ''
};
