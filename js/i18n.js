/* Interfeys matnlari uch tilda: l = lotin, c = kirill, r = rus.
   Ishlatish:  T('modeExam')  yoki  T('heroP', {q:1260, n:20}) */
(function () {
'use strict';

var STR = {
  /* ---------- bosh sahifa ---------- */
  hero1:          { l: 'Haqiqiy imtihon',  c: 'Ҳақиқий имтиҳон',  r: 'Тренируйтесь в условиях' },
  hero2:          { l: 'muhitida mashq qiling', c: 'муҳитида машқ қилинг', r: 'настоящего экзамена' },
  heroP:          { l: '{q} ta rasmiy savol · 63 bilet · uch tilda. {n} savol, {m} daqiqa, {e} tagacha xatoga ruxsat.',
                    c: '{q} та расмий савол · 63 билет · уч тилда. {n} савол, {m} дақиқа, {e} тагача хатога рухсат.',
                    r: '{q} официальных вопроса · 63 билета · на трёх языках. {n} вопросов, {m} минут, до {e} ошибок.' },
  statExams:      { l: 'imtihon',  c: 'имтиҳон',  r: 'экзамен' },
  statPass:       { l: 'o‘tish',   c: 'ўтиш',     r: 'сдано' },
  statErr:        { l: 'xato',     c: 'хато',     r: 'ошибки' },

  badgeMain:      { l: 'ASOSIY',   c: 'АСОСИЙ',   r: 'ГЛАВНОЕ' },

  /* ---------- "Bugun" paneli: tez yodlash ---------- */
  todayTitle:     { l: 'Bugun', c: 'Бугун', r: 'Сегодня' },
  todaySub:       { l: '{d} ta takror · {n} ta yangi savol. Yodda qolishi uchun aynan shu bugun ishlanishi kerak.',
                    c: '{d} та такрор · {n} та янги савол. Ёдда қолиши учун айнан шу бугун ишланиши керак.',
                    r: '{d} на повторение · {n} новых. Именно сегодня — чтобы отложилось в памяти.' },
  todayDone:      { l: 'Bugungi reja bajarildi. Xohlasangiz qo‘shimcha mashq qiling.',
                    c: 'Бугунги режа бажарилди. Хоҳласангиз қўшимча машқ қилинг.',
                    r: 'План на сегодня выполнен. При желании — дополнительная практика.' },
  todayStart:     { l: 'Boshlash', c: 'Бошлаш', r: 'Начать' },
  todayExtra:     { l: 'Qo‘shimcha mashq', c: 'Қўшимча машқ', r: 'Ещё практика' },
  modeToday:      { l: 'Bugungi takror', c: 'Бугунги такрор', r: 'Повторение на сегодня' },

  stStreak:       { l: 'kun ketma-ket', c: 'кун кетма-кет', r: 'дней подряд' },
  stLearned:      { l: 'yodlangan', c: 'ёдланган', r: 'выучено' },
  stSeen:         { l: 'ko‘rilgan', c: 'кўрилган', r: 'пройдено' },

  cfgExam:        { l: 'Imtihon sanasi', c: 'Имтиҳон санаси', r: 'Дата экзамена' },
  cfgDaily:       { l: 'Kuniga yangi', c: 'Кунига янги', r: 'Новых в день' },
  planLine:       { l: 'Imtihongacha {d} kun — kuniga {n} ta yangi savol ulgurishingiz kerak.',
                    c: 'Имтиҳонгача {d} кун — кунига {n} та янги савол улгуришингиз керак.',
                    r: 'До экзамена {d} дн. — нужно осваивать по {n} новых вопросов в день.' },
  planToday:      { l: 'Imtihon bugun. Omad!', c: 'Имтиҳон бугун. Омад!', r: 'Экзамен сегодня. Удачи!' },
  planAsk:        { l: 'Imtihon sanasini belgilang — kunlik rejani o‘zim hisoblab beraman.',
                    c: 'Имтиҳон санасини белгиланг — кунлик режани ўзим ҳисоблаб бераман.',
                    r: 'Укажите дату экзамена — рассчитаю дневной план сам.' },

  zoomHint:       { l: 'G‘ildirak yoki ikki barmoq bilan kattalashtiring · sudrab suring · Esc — yopish',
                    c: 'Ғилдирак ёки икки бармоқ билан катталаштиринг · судраб суринг · Esc — ёпиш',
                    r: 'Колесо или два пальца — масштаб · перетаскивание — сдвиг · Esc — закрыть' },

  /* ---------- hisob va sinxronizatsiya ---------- */
  acctTitle:      { l: 'Hisob', c: 'Ҳисоб', r: 'Аккаунт' },
  acctOffP:       { l: 'Kiring — progressingiz barcha qurilmalarda bir xil bo‘ladi. Telefonda ishlaganingiz kompyuterda ham ko‘rinadi.',
                    c: 'Киринг — прогрессингиз барча қурилмаларда бир хил бўлади. Телефонда ишлаганингиз компьютерда ҳам кўринади.',
                    r: 'Войдите — прогресс станет одинаковым на всех устройствах. Что решили на телефоне, увидите и на компьютере.' },
  acctOnP:        { l: 'Progress avtomatik saqlanmoqda. Boshqa qurilmada ham shu hisobga kiring.',
                    c: 'Прогресс автоматик сақланмоқда. Бошқа қурилмада ҳам шу ҳисобга киринг.',
                    r: 'Прогресс сохраняется автоматически. На другом устройстве войдите в тот же аккаунт.' },
  acctSignIn:     { l: 'Kirish', c: 'Кириш', r: 'Войти' },
  acctSignUp:     { l: 'Ro‘yxatdan o‘tish', c: 'Рўйхатдан ўтиш', r: 'Регистрация' },
  acctSignOut:    { l: 'Chiqish', c: 'Чиқиш', r: 'Выйти' },
  acctEmail:      { l: 'Pochta', c: 'Почта', r: 'Почта' },
  acctPass:       { l: 'Parol', c: 'Парол', r: 'Пароль' },
  acctSyncNow:    { l: 'Sinxronlash', c: 'Синхронлаш', r: 'Синхронизировать' },
  acctSyncing:    { l: 'Sinxronlanmoqda…', c: 'Синхронланмоқда…', r: 'Синхронизация…' },
  acctWait:       { l: 'Kuting…', c: 'Кутинг…', r: 'Подождите…' },
  acctLast:       { l: 'Oxirgi sinxron', c: 'Охирги синхрон', r: 'Последняя синхронизация' },
  acctConfirm:    { l: 'Pochtangizga tasdiqlash xati yuborildi. Havolani bosing, so‘ng shu yerdan kiring.',
                    c: 'Почтангизга тасдиқлаш хати юборилди. Ҳаволани босинг, сўнг шу ердан киринг.',
                    r: 'На почту отправлено письмо. Перейдите по ссылке, затем войдите здесь.' },

  /* Supabase xatolarining tushunarli tarjimasi */
  errNotConfirmed:{ l: 'Pochta hali tasdiqlanmagan. Xatdagi havolani bosing.',
                    c: 'Почта ҳали тасдиқланмаган. Хатдаги ҳаволани босинг.',
                    r: 'Почта ещё не подтверждена. Перейдите по ссылке из письма.' },
  errBadLogin:    { l: 'Pochta yoki parol noto‘g‘ri.', c: 'Почта ёки парол нотўғри.', r: 'Неверная почта или пароль.' },
  errExists:      { l: 'Bu pochta allaqachon ro‘yxatdan o‘tgan. «Kirish» ni tanlang.',
                    c: 'Бу почта аллақачон рўйхатдан ўтган. «Кириш» ни танланг.',
                    r: 'Эта почта уже зарегистрирована. Выберите «Войти».' },
  errShortPass:   { l: 'Parol kamida 6 ta belgidan iborat bo‘lsin.',
                    c: 'Парол камида 6 та белгидан иборат бўлсин.',
                    r: 'Пароль должен быть не короче 6 символов.' },
  errBadEmail:    { l: 'Pochta manzili noto‘g‘ri.', c: 'Почта манзили нотўғри.', r: 'Неверный адрес почты.' },
  errTooMany:     { l: 'Juda ko‘p urinish. Bir oz kutib qayta urining.',
                    c: 'Жуда кўп уриниш. Бир оз кутиб қайта уриниб кўринг.',
                    r: 'Слишком много попыток. Подождите и попробуйте снова.' },
  errNetwork:     { l: 'Internet bilan aloqa yo‘q. Keyinroq o‘zi sinxronlanadi.',
                    c: 'Интернет билан алоқа йўқ. Кейинроқ ўзи синхронланади.',
                    r: 'Нет связи с интернетом. Синхронизируется позже.' },

  secExam:        { l: 'Imtihon rejimlari', c: 'Имтиҳон режимлари', r: 'Режимы экзамена' },

  modeDrill:      { l: 'Tezkor mashq', c: 'Тезкор машқ', r: 'Блиц' },
  modeDrillP:     { l: '{n} ta savol, har biriga {s} soniya. Javobni o‘ylamay topish tezligini oshiradi.',
                    c: '{n} та савол, ҳар бирига {s} сония. Жавобни ўйламай топиш тезлигини оширади.',
                    r: '{n} вопросов, по {s} секунд на каждый. Разгоняет скорость узнавания.' },
  modeHard:       { l: 'Qiyin savollar', c: 'Қийин саволлар', r: 'Трудные вопросы' },
  modeHardP:      { l: 'Siz ko‘p adashgan {n} ta savol. Vaqtni aynan shularga sarflash eng foydali.',
                    c: 'Сиз кўп адашган {n} та савол. Вақтни айнан шуларга сарфлаш энг фойдали.',
                    r: '{n} вопросов, где вы чаще всего ошибались. Время выгоднее тратить именно на них.' },
  modeHardNo:     { l: 'Hali qiyin savol to‘planmagan. Bir-ikki mashqdan keyin paydo bo‘ladi.',
                    c: 'Ҳали қийин савол тўпланмаган. Бир-икки машқдан кейин пайдо бўлади.',
                    r: 'Трудные вопросы ещё не накопились. Появятся после пары тренировок.' },

  modeExam:       { l: 'Imtihon',  c: 'Имтиҳон',  r: 'Экзамен' },
  modeExamP:      { l: 'Tasodifiy bilet, {m} daqiqa taymer, javob qulflanadi. {k}-xatoda imtihon to‘xtaydi.',
                    c: 'Тасодифий билет, {m} дақиқа таймер, жавоб қулфланади. {k}-хатода имтиҳон тўхтайди.',
                    r: 'Случайный билет, таймер {m} минут, ответ фиксируется. На {k}-й ошибке экзамен прерывается.' },
  modeMixed:      { l: 'Aralash imtihon', c: 'Аралаш имтиҳон', r: 'Смешанный экзамен' },
  modeMixedP:     { l: 'Butun bazadan {n} ta tasodifiy savol. Eng qiyin rejim.',
                    c: 'Бутун базадан {n} та тасодифий савол. Энг қийин режим.',
                    r: '{n} случайных вопросов из всей базы. Самый сложный режим.' },
  modeMarathon:   { l: 'Marafon',  c: 'Марафон',  r: 'Марафон' },
  modeMarathonP:  { l: 'Barcha {q} savol ketma-ket. Izoh bilan, joyi eslab qolinadi',
                    c: 'Барча {q} савол кетма-кет. Изоҳ билан, жойи эслаб қолинади',
                    r: 'Все {q} вопросов подряд. С пояснением, место запоминается' },
  marathonAt:     { l: ' — hozir {n}-savolda', c: ' — ҳозир {n}-саволда', r: ' — сейчас вопрос {n}' },
  modeMistakes:   { l: 'Xatolarim', c: 'Хатоларим', r: 'Мои ошибки' },
  modeMistakesP:  { l: '{n} ta savolda xato qildingiz. To‘g‘ri javob bersangiz ro‘yxatdan chiqadi.',
                    c: '{n} та саволда хато қилдингиз. Тўғри жавоб берсангиз рўйхатдан чиқади.',
                    r: 'Вы ошиблись в {n} вопросах. Ответите правильно — вопрос уйдёт из списка.' },
  modeMistakesNo: { l: 'Hozircha xato yo‘q. Imtihon topshiring.',
                    c: 'Ҳозирча хато йўқ. Имтиҳон топширинг.',
                    r: 'Пока ошибок нет. Сдайте экзамен.' },

  secTopics:      { l: 'Mavzular', c: 'Мавзулар', r: 'Темы' },
  secTopicsSub:   { l: 'Zaif mavzuni tanlab, faqat shu turdagi savollarni mashq qiling. Halqa — mavzuni qanchalik o‘zlashtirganingiz.',
                    c: 'Заиф мавзуни танлаб, фақат шу турдаги саволларни машқ қилинг. Ҳалқа — мавзуни қанчалик ўзлаштирганингиз.',
                    r: 'Выберите слабую тему и отрабатывайте только её вопросы. Кольцо — насколько тема освоена.' },
  secTickets:     { l: 'Biletlar', c: 'Билетлар', r: 'Билеты' },
  secTicketsSub:  { l: 'O‘rgatuvchi rejim — javobdan keyin darhol izoh ko‘rsatiladi, taymer yo‘q.',
                    c: 'Ўргатувчи режим — жавобдан кейин дарҳол изоҳ кўрсатилади, таймер йўқ.',
                    r: 'Обучающий режим — пояснение сразу после ответа, без таймера.' },
  tkNone:         { l: 'topshirilmagan', c: 'топширилмаган', r: 'не сдан' },
  tkBest:         { l: 'eng yaxshi: {n}/20', c: 'энг яхши: {n}/20', r: 'лучший: {n}/20' },
  tkSolved:       { l: '{a}/{b} savol yechilgan', c: '{a}/{b} савол ечилган', r: 'решено {a}/{b} вопросов' },
  solvedOf:       { l: '{a} / {b} savol yechilgan', c: '{a} / {b} савол ечилган', r: 'решено {a} / {b} вопросов' },
  restart:        { l: 'Boshidan', c: 'Бошидан', r: 'Сначала' },
  restartTitle:   { l: 'Boshidan boshlansinmi?', c: 'Бошидан бошлансинми?', r: 'Начать сначала?' },
  restartWarn:    { l: 'Yechilgan {n} ta savol belgisi olib tashlanadi va progress nolga tushadi.',
                    c: 'Ечилган {n} та савол белгиси олиб ташланади ва прогресс нолга тушади.',
                    r: 'Отметки с {n} решённых вопросов будут сняты, прогресс обнулится.' },
  yesRestart:     { l: 'Ha, boshidan', c: 'Ҳа, бошидан', r: 'Да, сначала' },

  /* ---------- imtihon ekrani ---------- */
  quit:           { l: 'Chiqish', c: 'Чиқиш', r: 'Выйти' },
  livesTitle:     { l: 'Ruxsat etilgan xatolar', c: 'Рухсат этилган хатолар', r: 'Допустимые ошибки' },
  titleExam:      { l: '{t}-bilet · imtihon', c: '{t}-билет · имтиҳон', r: 'билет {t} · экзамен' },
  titleTicket:    { l: '{t}-bilet', c: '{t}-билет', r: 'билет {t}' },
  titleMistakes:  { l: 'Xatolar ustida ishlash', c: 'Хатолар устида ишлаш', r: 'Работа над ошибками' },
  qword:          { l: 'savol', c: 'савол', r: 'вопрос' },
  izoh:           { l: 'Izoh', c: 'Изоҳ', r: 'Пояснение' },
  imgAlt:         { l: 'savol rasmi', c: 'савол расми', r: 'изображение к вопросу' },
  prev:           { l: 'Oldingi', c: 'Олдинги', r: 'Назад' },
  next:           { l: 'Keyingi', c: 'Кейинги', r: 'Далее' },
  finishBtn:      { l: 'Yakunlash', c: 'Якунлаш', r: 'Завершить' },
  hintAnswer:     { l: 'javob', c: 'жавоб', r: 'ответ' },
  hintMove:       { l: 'harakat', c: 'ҳаракат', r: 'навигация' },
  hintNext:       { l: 'keyingi', c: 'кейинги', r: 'далее' },

  /* ---------- tasdiqlash oynasi ---------- */
  confirmTitle:   { l: 'Haqiqatdan boshlamoqchimisiz?', c: 'Ҳақиқатдан бошламоқчимисиз?', r: 'Точно начать экзамен?' },
  confirmRandom:  { l: 'butun bazadan tasodifiy savollar', c: 'бутун базадан тасодифий саволлар', r: 'случайные вопросы из всей базы' },
  confirmLine:    { l: '{n} savol · {m} daqiqa · {e} tagacha xatoga ruxsat',
                    c: '{n} савол · {m} дақиқа · {e} тагача хатога рухсат',
                    r: '{n} вопросов · {m} минут · до {e} ошибок' },
  confirmWarn:    { l: 'Taymer darhol ishga tushadi, javobni o‘zgartirib bo‘lmaydi.',
                    c: 'Таймер дарҳол ишга тушади, жавобни ўзгартириб бўлмайди.',
                    r: 'Таймер запустится сразу, ответ изменить нельзя.' },
  yesStart:       { l: 'Ha, boshlash', c: 'Ҳа, бошлаш', r: 'Да, начать' },
  no:             { l: 'Yo‘q', c: 'Йўқ', r: 'Нет' },
  quitTitle:      { l: 'Imtihonni tark etasizmi?', c: 'Имтиҳонни тарк этасизми?', r: 'Выйти из экзамена?' },
  quitWarn:       { l: 'Natija saqlanmaydi, imtihon boshidan boshlanadi.',
                    c: 'Натижа сақланмайди, имтиҳон бошидан бошланади.',
                    r: 'Результат не сохранится, экзамен начнётся заново.' },
  yesQuit:        { l: 'Ha, chiqish', c: 'Ҳа, чиқиш', r: 'Да, выйти' },

  /* ---------- natija ---------- */
  passed:         { l: 'O‘TDINGIZ', c: 'ЎТДИНГИЗ', r: 'СДАНО' },
  failed:         { l: 'YIQILDINGIZ', c: 'ЙИҚИЛДИНГИЗ', r: 'НЕ СДАНО' },
  whyTime:        { l: 'Vaqt tugadi', c: 'Вақт тугади', r: 'Время вышло' },
  whyErr:         { l: 'Ruxsat etilgan xatolar chegarasi oshib ketdi',
                    c: 'Рухсат этилган хатолар чегараси ошиб кетди',
                    r: 'Превышен лимит допустимых ошибок' },
  whyPass:        { l: 'Imtihondan muvaffaqiyatli o‘tdingiz', c: 'Имтиҳондан муваффақиятли ўтдингиз', r: 'Вы успешно сдали экзамен' },
  whyFail:        { l: 'Imtihondan o‘ta olmadingiz', c: 'Имтиҳондан ўта олмадингиз', r: 'Экзамен не сдан' },
  rCorrect:       { l: 'to‘g‘ri', c: 'тўғри', r: 'верно' },
  rWrong:         { l: 'xato', c: 'хато', r: 'ошибки' },
  rBlank:         { l: 'javobsiz', c: 'жавобсиз', r: 'без ответа' },
  rTime:          { l: 'vaqt', c: 'вақт', r: 'время' },
  retry:          { l: 'Qayta topshirish', c: 'Қайта топшириш', r: 'Пройти заново' },
  homeBtn:        { l: 'Bosh sahifa', c: 'Бош саҳифа', r: 'На главную' },
  analysis:       { l: 'Savollar tahlili', c: 'Саволлар таҳлили', r: 'Разбор вопросов' },
  tagRight:       { l: 'TO‘G‘RI', c: 'ТЎҒРИ', r: 'ВЕРНО' },
  tagYou:         { l: 'SIZ', c: 'СИЗ', r: 'ВЫ' },
  noAnswer:       { l: 'javob berilmadi', c: 'жавоб берилмади', r: 'нет ответа' },
  rvMeta:         { l: '{i}-SAVOL · {t}-BILET', c: '{i}-САВОЛ · {t}-БИЛЕТ', r: 'ВОПРОС {i} · БИЛЕТ {t}' },

  /* ---------- mavzu ---------- */
  tpTitle:        { l: '{name} — {a}/{b} o‘zlashtirilgan', c: '{name} — {a}/{b} ўзлаштирилган', r: '{name} — освоено {a}/{b}' },

  /* ---------- mavzu / boshqa ---------- */
  themeLight:     { l: 'Yorug‘', c: 'Ёруғ', r: 'Светлая' },
  themeDark:      { l: 'Qorong‘i', c: 'Қоронғи', r: 'Тёмная' },
  noData:         { l: 'Savollar bazasi yuklanmadi.', c: 'Саволлар базаси юкланмади.', r: 'База вопросов не загружена.' },
  noDataP:        { l: 'data/questions.js fayli joyidami?', c: 'data/questions.js файли жойидами?', r: 'Файл data/questions.js на месте?' },

  /* ---------- oflayn kartochkasi ---------- */
  pwaTitle:       { l: 'Oflayn rejim', c: 'Офлайн режим', r: 'Офлайн-режим' },
  pwaNeedHttps:   { l: 'Ishlashi uchun sayt HTTPS orqali ochilishi kerak',
                    c: 'Ишлаши учун сайт HTTPS орқали очилиши керак',
                    r: 'Для работы сайт должен открываться по HTTPS' },
  pwaFull:        { l: 'Barcha rasmlar yuklangan — internetsiz to‘liq ishlaydi',
                    c: 'Барча расмлар юкланган — интернетсиз тўлиқ ишлайди',
                    r: 'Все изображения загружены — работает полностью без интернета' },
  pwaReady:       { l: 'Rasmlarni oldindan yuklab qo‘ysangiz internetsiz ishlaydi',
                    c: 'Расмларни олдиндан юклаб қўйсангиз интернетсиз ишлайди',
                    r: 'Загрузите изображения заранее — и всё заработает без интернета' },
  pwaOffline:     { l: 'Internet yo‘q — yuklangan qismi ishlayapti',
                    c: 'Интернет йўқ — юкланган қисми ишлаяпти',
                    r: 'Нет интернета — работает загруженная часть' },
  pwaImages:      { l: '{a} / {b} rasm · {p}%', c: '{a} / {b} расм · {p}%', r: '{a} / {b} изображений · {p}%' },
  pwaLoading:     { l: 'yuklanmoqda…', c: 'юкланмоқда…', r: 'загрузка…' },
  pwaInstall:     { l: 'Ilova sifatida o‘rnatish', c: 'Илова сифатида ўрнатиш', r: 'Установить как приложение' },
  pwaDownload:    { l: 'Rasmlarni yuklab olish (~63 MB)', c: 'Расмларни юклаб олиш (~63 MB)', r: 'Загрузить изображения (~63 МБ)' },
  pwaDownloading: { l: 'Yuklanmoqda…', c: 'Юкланмоқда…', r: 'Загрузка…' },
  pwaClear:       { l: 'Keshni tozalash', c: 'Кэшни тозалаш', r: 'Очистить кэш' }
};

/* joriy til app.js dagi holatdan olinadi */
var lang = 'l';

window.I18N = {
  set: function (l) { lang = (l === 'c' || l === 'r') ? l : 'l'; },
  get: function () { return lang; },
  t: function (key, p) {
    var row = STR[key];
    if (!row) return key;                       // kalit topilmasa o'zini qaytaramiz
    var s = row[lang] || row.l || '';
    if (p) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) {
        return p[k] != null ? p[k] : m;
      });
    }
    return s;
  }
};

})();
