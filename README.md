# YHQ Imtihon — B toifa

O'zbekiston haydovchilik guvohnomasi nazariy imtihoniga tayyorgarlik platformasi.
1260 ta rasmiy savol · 63 bilet · uch tilda (lotin / kirill / rus) · 737 ta rasm.

## Ishga tushirish

```
node server.js
```

Keyin brauzerda oching: **http://localhost:5173**

`index.html` ni to'g'ridan-to'g'ri ikki marta bosib ham ochsa bo'ladi — ma'lumot `.js`
fayl sifatida yuklanadi, shuning uchun server shart emas. Lekin server orqali ochish
tavsiya etiladi (rasm keshlash to'g'ri ishlaydi).

## Tez yodlash tizimi (asosiy)

Platformaning yuragi — **interval takrorlash** (Leitner tizimi). Savolni xohlagancha
emas, aynan **unutish arafasida** qaytarib ko'rsatadi. Yodlashning eng tez usuli shu:
bilgan savolingizga vaqt sarflamaysiz, unutayotganingizni esa o'tkazib yubormaysiz.

Har bir savol o'z **qutisi** bo'yicha harakatlanadi:

| Quti | Keyingi takror |
|---|---|
| 1 | ertaga |
| 2 | 3 kundan keyin |
| 3 | 7 kundan keyin |
| 4 | 16 kundan keyin |
| 5 | 35 kundan keyin — yodlangan hisoblanadi |

To'g'ri javob — savol bir pog'ona yuqoriga chiqadi. Xato — nolga tushadi va **o'sha
kuniyoq** qaytib keladi. Qaysi rejimda javob berishingizdan qat'i nazar hisobga olinadi.

### «Bugun» paneli

Bosh sahifadagi asosiy blok. Bir tugma bilan bugungi navbatni boshlaydi:
muddati kelgan takrorlar + kunlik yangi ulush. Eng ko'p adashgan savollar navbat
boshiga chiqadi.

Panelda: kunlik halqa, **ketma-ket kunlar**, yodlangan va ko'rilgan savollar soni.

### Imtihon sanasi rejasi

Sanani kiritsangiz, qolgan savollarni qolgan kunlarga bo'lib, **kuniga nechta yangi
savol kerakligini** hisoblaydi. Kunlik me'yoringiz yetarli bo'lsa yashil, yetmasa
amber rangda ogohlantiradi — me'yorni o'sha yerdan oshirasiz.

## Rejimlar

| Rejim | Tavsif |
|---|---|
| **Bugun** | Interval takrorlash navbati. Kundalik ish shu yerdan boshlanadi. |
| **Tezkor mashq** | 25 savol, har biriga 10 soniya. Izoh yo'q, sakrash yo'q — tanib olish tezligini oshiradi. |
| **Qiyin savollar** | 2 va undan ko'p marta adashgan savollaringiz. Vaqtni eng foydali sarflash joyi. |
| **Imtihon** | Tasodifiy bilet (20 savol), 25 daqiqa, javob qulflanadi, izoh yo'q. 3-xatoda darhol to'xtaydi. |
| **Aralash imtihon** | 1260 savoldan 20 tasi tasodifiy tanlanadi. Eng qiyin rejim. |
| **Biletlar** | 1–63 bilet, o'rgatuvchi rejim: javobdan keyin to'g'ri variant va izoh ko'rsatiladi. |
| **Marafon** | Barcha 1260 savol ketma-ket, to'xtagan joyingiz eslab qolinadi. |
| **Mavzuli mashq** | 20 ta mavzu (belgilar, chorraha, ustunlik, tezlik...). Faqat tanlangan turdagi savollar. |
| **Xatolarim** | Xato qilgan savollaringiz. To'g'ri javob bersangiz ro'yxatdan chiqadi. |

## Imtihon qoidalari (haqiqiy imtihondagidek)

- 20 savol, 25 daqiqa
- 2 tagacha xatoga ruxsat — 3-xatoda imtihon to'xtaydi
- Javob bir marta tanlanadi va qulflanadi, o'zgartirib bo'lmaydi
- Vaqt tugasa avtomatik yakunlanadi

**Navigator ranglari.** Yuqoridagi raqamlar javob berilishi bilan rang oladi:
yashil — to'g'ri, qizil — xato, amber halqa — hozirgi savol, kulrang — javobsiz.
Imtihon rejimida ham shunday: qaysi savolda xato qilganingiz darhol ko'rinadi
(xato hisoblagichi allaqachon buni bildirib turardi). To'g'ri variantning o'zi
va izoh esa faqat yakunda ochiladi.
