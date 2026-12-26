const books = [
    {
        id: "alisa",
        title: "Alisa mo‘jizalar olamida",
        author: "Lyuis Kerroll asari asosida erkin qayta hikoya",
        category: "Sarguzasht",
        price: 0,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
        description: "Alisaning sehrli va sirli mamlakatdagi 12 boblik sarguzashti.",
        views: 0,

        parts: [
            {
                id: 1,
                title: "1-bob. Oq quyon ortidan",
                price: 0,
                content: `
Yozning iliq kunlaridan biri edi. Alisa opasi bilan daryo bo‘yida o‘tirardi. Opasi kitob o‘qiyotgan, Alisa esa zerikib, atrofdagi gullar va daraxtlarni tomosha qilardi.

— Kitobda rasmlar ham bo‘lmasa, uning nima qizig‘i bor? — deb o‘yladi Alisa.

Shu payt uning yonidan oq rangli quyon yugurib o‘tdi. Alisa avval bunga e'tibor bermadi. Ammo quyonning kiyimi borligini va cho‘ntagidan soat chiqarib qarayotganini ko‘rgach, hayratda qoldi.

— Voy, kech qolyapman! Juda kech qolyapman! — dedi quyon.

Alisa ko‘zlariga ishonmadi. Gapiradigan quyonni ilgari hech qachon uchratmagan edi.

Quyon butalar orasiga kirib, katta daraxt tagidagi chuqurga tushib ketdi. Alisa hech ikkilanmay uning ortidan bordi.

U pastga qulay boshladi. Qulash juda uzoq davom etayotgandek tuyulardi. Devorlar bo‘ylab javonlar, xaritalar va eski buyumlar joylashgan edi.

Nihoyat, Alisa yumshoq joyga tushdi. Uning oldida uzun yo‘lak va ko‘plab eshiklar bor edi.

U eshiklarning hammasini ochishga urindi, ammo hech biri ochilmadi. Bir kichkina stol ustida oltin kalit yotardi.

Kalitni olib, kichkina eshikni ochdi. Eshik ortida ajoyib bog‘ ko‘rinardi. Rang-barang gullar, yashil daraxtlar va chiroyli favvoralar ko‘zga tashlanardi.

Alisa bog‘ga kirishni juda xohladi. Ammo eshik juda kichkina edi.

— Bu joyga qanday kiraman? — deb o‘yladi u.

Shu payt u stol yonida kichkina shishani ko‘rdi.
`
            },
            {
                id: 2,
                title: "2-bob. Ko‘z yoshlar ko‘li",
                price: 0,
                content: `
Alisa stol ustidagi shishani qo‘liga oldi. Uning ustida “Meni ich” degan yozuv bor edi.

U avval shishani diqqat bilan tekshirdi. So‘ng ozgina ichdi.

Birdan atrofdagi narsalar kattalashayotgandek ko‘rindi. Aslida esa Alisaning o‘zi kichrayayotgan edi. Bir necha daqiqadan keyin u juda mitti bo‘lib qoldi.

— Endi bog‘ga bemalol kira olaman! — dedi u quvonib.

Ammo oltin kalit stol ustida qolgan edi. Alisa unga yetolmasdi.

U xafa bo‘lib o‘tirganida pol yonida kichkina shirinlikni ko‘rdi. Uning ustida “Meni ye” deb yozilgan edi.

Alisa undan bir bo‘lak yedi. Bu safar uning bo‘yi tez o‘sa boshladi. U tobora balandlashib, boshini shiftga tekkizdi.

Alisa juda hayron bo‘ldi. U qo‘llarini atrofga cho‘zib, nima qilishni bilmay qoldi.

— Nega men doim o‘zgaraveraman? — dedi u.

Uning ko‘zlaridan yosh chiqdi. Yoshlar polga oqib, katta ko‘lmak hosil qildi.

Bir ozdan keyin Alisa yana kichraydi. Endi u o‘zining ko‘z yoshlari hosil qilgan ko‘lmak ichida qolgan edi.

U suzib chiqishga urinib, qirg‘oqqa tomon harakatlandi.

Ko‘lmak chetida turli hayvonlar ham paydo bo‘ldi. Ular ham suvga tushib qolgan, qirg‘oqqa chiqishga urinayotgan edi.

Alisa endi yolg‘iz emasligini tushundi.
`
            },
            {
                id: 3,
                title: "3-bob. G‘alati musobaqa",
                price: 0,
                content: `
Ko‘lmakdan chiqqan hayvonlar bir joyga to‘planishdi. Ularning orasida sichqon, qushlar va boshqa jonivorlar bor edi.

Hamma ho‘l bo‘lib ketgan edi. Ular qanday qurish mumkinligini muhokama qilishardi.

— Yugurishimiz kerak! — dedi bir qush.

— Qayerga yuguramiz? — deb so‘radi Alisa.

— Shunchaki yuguramiz. Boshlanishi ham, tugashi ham muhim emas! — dedi qush.

Hayvonlar turli tomonga yugurib ketishdi. Birozdan keyin yana bir joyga yig‘ilishdi.

— Kim g‘olib bo‘ldi? — deb so‘radi Alisa.

— Hammamiz! — deb javob berdi qush.

Alisa kulib yubordi. Bu mamlakatda hatto musobaqalar ham odatdagidek emas edi.

Shundan so‘ng u sichqon bilan suhbatlashmoqchi bo‘ldi. Ammo sichqon ayrim so‘zlardan xafa bo‘lib, undan uzoqlashdi.

Alisa unga tushuntirishga urindi, lekin sichqon gaplashishni istamadi.

Hayvonlar asta-sekin tarqalib ketishdi. Alisa esa yana oq quyonni qidirishga qaror qildi.

U uzoqdan quyonning ovozini eshitgandek bo‘ldi va daraxtlar orasiga yo‘l oldi.
`
            },
            {
                id: 4,
                title: "4-bob. Oq quyonning uyi",
                price: 0,
                content: `
Alisa daraxtlar orasida ketayotganida oq quyonni yana uchratdi.

Quyon juda shoshilayotgan edi.

— Maryam! Qayerdasan? Qo‘lqoplarimni topib ber! — deb baqirdi u.

Alisa quyonning uni boshqa odam deb o‘ylayotganini tushundi. Lekin unga yordam berishga qaror qildi.

U quyonning uyiga bordi. Ichkarida chiroyli mebellar, rasmlar va turli buyumlar bor edi.

Stol ustida yana bir kichkina shisha turardi. Alisa uning ichidagini ichdi.

Birdan u yana kattalasha boshladi. Bu safar shunchalik kattalashdiki, qo‘llari derazadan, oyoqlari esa eshikdan tashqariga chiqib ketdi.

Quyon uyiga qaytib, bu holatni ko‘rib qo‘rqib ketdi.

— Uyimda ulkan maxluq bor! — deb baqirdi u.

Quyon yordamchilarini chaqirdi. Ular Alisani chiqarishga urinib ko‘rishdi.

Alisa esa nima qilishni bilmay qoldi. U qo‘lini tashqariga chiqarib, yordamchilarni hayratga soldi.

Nihoyat, u qo‘ziqorinning bir bo‘lagini yeb, yana kichrayishga muvaffaq bo‘ldi.

U uydan chiqib, o‘rmon tomon yo‘l oldi.

Endi Alisa o‘zining bo‘yini boshqarishni o‘rganishi kerak edi.
`
            },
            {
                id: 5,
                title: "5-bob. Sirli qurt",
                price: 0,
                content: `
Alisa o‘rmon ichida uzoq yurdi. U yo‘lda juda katta qo‘ziqorin ustida o‘tirgan g‘alati qurtni ko‘rdi.

Qurt xotirjam holda atrofga qarab o‘tirardi.

— Sen kimsan? — deb so‘radi qurt.

Alisa biroz o‘ylanib qoldi.

— Men o‘zim ham bilmayman. Bugun juda ko‘p o‘zgardim, — dedi u.

Qurt bu javobdan hayron bo‘lmadi.

— O‘zingni yaxshiroq tushunishga harakat qil, — dedi u.

Alisa boshidan o‘tgan voqealarni aytib berdi. Qurt esa uni diqqat bilan tingladi.

Keyin u qo‘ziqorinning ikki tomonini ko‘rsatdi.

— Bir tomoni seni kichraytiradi, ikkinchisi esa kattalashtiradi, — dedi qurt.

Alisa qo‘ziqorinning ikkala tomonidan ham kichkina bo‘lak olib qo‘ydi.

Endi u o‘zining bo‘yini o‘zgartirish imkoniga ega bo‘lishi mumkin edi.

Qurt yana o‘z joyiga o‘tirdi. Alisa esa minnatdorchilik bildirib, yo‘lida davom etdi.

U endi o‘zini ancha ishonchli his qilardi.
`
            },
            {
                id: 6,
                title: "6-bob. G‘alati uy va mushuk",
                price: 0,
                content: `
Alisa uzoq yurib, o‘rmon ichidagi kichkina uyga yetib keldi.

Uy oldida ikki xizmatkor turardi. Biri baliqqa, ikkinchisi qurbaqaga o‘xshardi.

Ular bir-biriga xat va taklifnomalar haqida gapirishardi.

Alisa ularning suhbatini tingladi. Ammo gaplarining ko‘pi unga tushunarsiz edi.

Uy ichidan shovqin eshitildi. Alisa eshikdan qaraganida oshxonada bir ayol ovqat tayyorlayotganini ko‘rdi.

Oshxonada hamma yoq tartibsiz edi. Havoda ziravorlarning hidi taralgan, qozonlar esa shovqin bilan qaynardi.

Eng qizig‘i, xonada katta tabassumli mushuk bor edi.

— Bu mushuk nega bunchalik kuladi? — deb o‘yladi Alisa.

U mushukdan yo‘l haqida so‘radi.

— Qayerga borishni xohlaysan? — dedi mushuk.

— Hali bilmayman, — deb javob berdi Alisa.

— Unda qaysi yo‘ldan borishingning farqi yo‘q, — dedi mushuk.

Alisa bu javob haqida o‘ylab qoldi.

Mushuk unga yaqin atrofda choy bazmi bo‘layotganini aytdi.

Alisa yangi sarguzashtga qiziqib, o‘sha tomonga yo‘l oldi.
`
            },
            {
                id: 7,
                title: "7-bob. G‘alati choy bazmi",
                price: 0,
                content: `
Alisa daraxtlar orasidan yurib, katta dasturxon yozilgan joyga yetib keldi.

Dasturxon atrofida Shlyapachi, Mart quyoni va kichkina Sichqon o‘tirardi.

— Bu yerda bo‘sh joy bor! — dedi Mart quyoni.

Alisa stolga yaqinlashdi.

Shlyapachi unga jumboq ayta boshladi. Alisa javob topishga urinardi, lekin jumboqlarning o‘zi ham juda g‘alati edi.

— Nega qarg‘a yozuv stoliga o‘xshaydi? — deb so‘radi Shlyapachi.

Alisa uzoq o‘yladi, ammo javob topolmadi.

Shlyapachi esa o‘zi ham aniq javob bilmasligini aytdi.

Keyin u vaqt bilan bo‘lgan kelishmovchiligi haqida gapirdi. Uning aytishicha, vaqt undan xafa bo‘lgan va endi soatlari doim bir xil vaqtni ko‘rsatardi.

Mart quyoni esa Alisaga yana choy taklif qildi.

Ular joylarini almashtirishar, piyolalarni bir-biriga uzatishar va tinimsiz gaplashishardi.

Alisa bu suhbatdan charchadi.

— Sizlar bilan gaplashish juda qiziq, ammo men yo‘limda davom etishim kerak, — dedi u.

U dasturxondan turib, daraxtlar orasiga kirib ketdi.
`
            },
            {
                id: 8,
                title: "8-bob. Qirolicha bog‘i",
                price: 0,
                content: `
Alisa yurib-yurib chiroyli bog‘ga yetib keldi.

Bog‘da oq atirgullar o‘sardi. Bir nechta bog‘bon ularni qizil rangga bo‘yash bilan band edi.

— Nega oq atirgullarni bo‘yayapsizlar? — deb so‘radi Alisa.

— Biz adashib oq atirgullar ekib qo‘yganmiz. Qirolicha qizil atirgullarni yaxshi ko‘radi, — deb javob berdi bog‘bonlardan biri.

Shu payt Qirolicha va uning hamrohlari bog‘ga kirib kelishdi.

Qirolicha juda buyruqboz edi. U hamma narsaning o‘z xohishiga ko‘ra bo‘lishini istardi.

— Bu qiz kim? — deb so‘radi u.

Alisa o‘zini tanishtirdi.

Qirolicha uni kroket o‘yiniga taklif qildi. Ammo o‘yin odatdagidek emas edi. Maydon notekis, jihozlar esa juda g‘alati edi.

Hamma bir-biriga buyruq berardi. Alisa qoidalarga tushunishga harakat qildi.

U bu mamlakatda tartib va qoidalar ham juda boshqacha ekanini angladi.

Qirolicha esa uni boshqa bir qiziqarli joyga olib borishni buyurdi.
`
            },
            {
                id: 9,
                title: "9-bob. Soxta toshbaqa",
                price: 0,
                content: `
Alisa dengiz bo‘yidagi g‘alati joyga yetib keldi.

Bu yerda Soxta Toshbaqa ismli jonzot yashardi. Uning yonida esa Grifon bor edi.

Soxta Toshbaqa juda g‘amgin ko‘rinardi.

— Nega bunchalik xafasan? — deb so‘radi Alisa.

— Men avvalgi kunlarimni eslayapman, — dedi Toshbaqa.

U maktabdagi hayoti haqida gapira boshladi. U yerda juda g‘alati fanlar o‘qitilardi.

Alisa hayrat bilan tingladi.

— Sizlar haqiqatan ham shunday fanlarni o‘qiganmisizlar? — deb so‘radi u.

Grifon suhbatga aralashdi.

— Bu yerda hamma narsa boshqacha. Sen hali ko‘p narsalarni ko‘rasan, — dedi u.

Soxta Toshbaqa o‘zining eski do‘stlari va maktabdagi kunlarini eslab, yana g‘amgin bo‘lib qoldi.

Alisa uning hikoyalarini tinglab, har bir uchrashuvdan yangi narsa o‘rganayotganini tushundi.
`
            },
            {
                id: 10,
                title: "10-bob. Lobster raqsi",
                price: 0,
                content: `
Grifon va Soxta Toshbaqa Alisaga dengizdagi g‘alati raqs haqida gapirib berishdi.

— Bu raqs juda qiziqarli. Uni ko‘rishni xohlaysanmi? — deb so‘radi Grifon.

Alisa bosh irg‘adi.

Ular raqsni tushuntira boshlashdi. Soxta Toshbaqa harakatlarni ko‘rsatdi, Grifon esa ularni izohlab turdi.

Raqs davomida ular bir-birining atrofida aylanib, turli harakatlar qilishardi.

Alisa ularni tomosha qilib, kulib yubordi.

Keyin ular yana dengiz hayoti haqida hikoyalar aytishdi.

Alisa vaqt qanday o‘tganini sezmay qoldi.

Nihoyat, Grifon uzoqdan kelayotgan ovozni eshitdi.

— Biz endi ketishimiz kerak. Sud boshlanmoqda, — dedi u.

Alisa sud haqida eshitib, qiziqib qoldi.

Ular birgalikda katta zal tomon yo‘l olishdi.
`
            },
            {
                id: 11,
                title: "11-bob. Sirli sud",
                price: 0,
                content: `
Alisa katta sud zaliga kirdi.

Zalda ko‘plab hayvonlar va g‘alati qahramonlar yig‘ilgan edi. Qirol sudya bo‘lib o‘tirgan, Qirolicha esa uning yonida joylashgan edi.

Sudda pishiriqlar yo‘qolgani haqida ish ko‘rilayotgan edi.

Bir nechta guvoh chaqirildi. Ularning har biri turlicha gapirardi.

Alisa hammasini diqqat bilan kuzatdi.

Suddagi tartib juda chalkash edi. Qirol ba'zan savollarni tushunmas, guvohlar esa nima deyishni bilmay qolishardi.

Alisa bu ishning kulgili ekanini sezdi.

Shu payt uning bo‘yi asta-sekin o‘zgara boshladi. U avvalgidan ancha baland bo‘lib qoldi.

— Men bu yerda hech qanday adolat ko‘rmayapman, — dedi Alisa.

Qirolicha uning gapidan jahli chiqdi.

— Jim bo‘l! — deb baqirdi u.

Ammo Alisa endi qo‘rqmasdi. U suddagi voqealarni kuzatishda davom etdi.
`
            },
            {
                id: 12,
                title: "12-bob. Mo‘jizaviy tushning yakuni",
                price: 0,
                content: `
Sud zalidagi shovqin tobora kuchayib borardi.

Qirolicha hammani o‘ziga bo‘ysundirishga urinardi. Qirol esa sud jarayonini davom ettirishga harakat qilardi.

Alisa endi o‘zini ancha dadil his qilardi.

— Sizlarning gaplaringiz bir-biriga mos kelmayapti. Bu sud juda adolatsiz! — dedi u.

Qirolicha jahli chiqib:

— Uni ushlang! — deb baqirdi.

Shu zahoti atrofdagi kartalar havoga ko‘tarilib, Alisa tomon uchib kela boshladi.

Alisa ko‘zlarini yumdi va qo‘llari bilan yuzini berkitdi.

Bir zumdan keyin u opasining yonida, daryo bo‘yida yotganini sezdi.

Uning yuziga quyosh nuri tushib turardi. Atrofda qushlar sayrar, daryo esa sokin oqardi.

Alisa tushida ko‘rgan barcha voqealarni esladi.

— Men qanday ajoyib joyga borib kelibman! — dedi u.

U opasiga oq quyon, gapiradigan mushuk, g‘alati choy bazmi va Qirolicha haqida birma-bir aytib berdi.

Opasi uning hikoyasini tabassum bilan tingladi.

Alisa esa bu sarguzashtni hech qachon unutmaslikka qaror qildi.

U o‘sha sirli mamlakatni, undagi g‘alati qahramonlarni va barcha uchrashuvlarini uzoq vaqt eslab yurdi.

Shu tariqa Alisaning mo‘jizaviy sayohati yakunlandi.
`
            }
        ]
    }
];


books.push(...[
  {
    "id": "robinson",
    "title": "Robinson Kruzo",
    "author": "Daniel Defo",
    "category": "Sarguzasht",
    "price": 0,
    "image": "images/robinson.svg",
    "description": "Kema halokatidan keyin kimsasiz orolda qolgan yigitning hayoti. Birinchi nashr: 1719. Qahramonlar: Robinson, Juma.",
    "views": 0,
    "parts": [
      {
        "id": 1,
        "title": "1-qism. Uydan ketish",
        "price": 0,
        "content": "York shahrida o‘sgan Robinson Kruzo dengizni orzu qiladi. Otasi unga tinch hayot kechirishni maslahat beradi, ammo yigit quloq solmay safarga chiqadi. Birinchi bo‘ronda qattiq qo‘rqadi, lekin havo ochilishi bilan va’dalarini unutadi. Keyinroq qaroqchilarga asir tushadi, qochib qutuladi va Braziliyada yer olib, dehqonchilik qiladi."
      },
      {
        "id": 2,
        "title": "2-qism. Halokat",
        "price": 0,
        "content": "Yana dengizga chiqqanida kuchli to‘fon kemani qumloqqa uradi. Qayiq ag‘darilib, faqat Robinson qirg‘oqqa chiqadi. Ertasiga u singan kemaga bir necha marta suzib borib, non, guruch, asboblar, porox va miltiq olib keladi. Bu narsalar keyin uning hayotini saqlab qoladi."
      },
      {
        "id": 3,
        "title": "3-qism. Uy qurish",
        "price": 0,
        "content": "Robinson qoya yonida chodir tikib, atrofini mustahkam to‘siq bilan o‘raydi. Stol va stul yasaydi, kunlarni ustunga belgi qo‘yib sanaydi va kundalik yozadi. Kasal bo‘lganida o‘z hayoti haqida chuqur o‘ylaydi."
      },
      {
        "id": 4,
        "title": "4-qism. Mehnat yillari",
        "price": 0,
        "content": "U arpa va guruch ekadi, sopol idish pishiradi, non yopishni o‘rganadi. Echkilarni qo‘lga o‘rgatadi, to‘tiqushiga gapirishni o‘rgatadi. Har bir oddiy ish oylab vaqt oladi, lekin u taslim bo‘lmaydi."
      },
      {
        "id": 5,
        "title": "5-qism. Qumdagi iz",
        "price": 0,
        "content": "Ko‘p yillardan keyin Robinson qirg‘oqda odamning yalang oyoq izini ko‘radi va juda qo‘rqadi. Keyinroq orolga kelgan dushman qabiladan qochayotgan yigitni qutqaradi. Unga Juma deb ism qo‘yadi, til o‘rgatadi va ular sodiq do‘st bo‘lib qoladi."
      },
      {
        "id": 6,
        "title": "6-qism. Vatanga qaytish",
        "price": 0,
        "content": "Orolga isyonchi dengizchilar kemasi keladi. Robinson va Juma kapitanga kemasini qaytarib olishda yordam beradi. Orolda yigirma sakkiz yildan ortiq yashagan Robinson nihoyat Angliyaga qaytadi."
      }
    ]
  },
  {
    "id": "xazina",
    "title": "Xazina oroli",
    "author": "Robert Lyuis Stivenson",
    "category": "Sarguzasht",
    "price": 0,
    "image": "images/xazina.svg",
    "description": "Qaroqchilar xaritasi va yashirin xazina ortidan safar. Birinchi nashr: 1883. Qahramonlar: Jim Xokins, Jon Silver, doktor Livsi.",
    "views": 0,
    "parts": [
      {
        "id": 1,
        "title": "1-qism. Mehmon kapitan",
        "price": 0,
        "content": "Jim Xokinsning ota-onasi dengiz bo‘yida mehmonxona yuritadi. U yerga Billi Bons degan keksa dengizchi joylashadi. U doim sandig‘ini qo‘riqlaydi va bir oyoqli odamdan qo‘rqadi. Unga qaroqchilarning qora belgisi yuborilgach, u vafot etadi."
      },
      {
        "id": 2,
        "title": "2-qism. Xarita",
        "price": 0,
        "content": "Jim va onasi sandiqni ochadi, shu payt qaroqchilar bostirib keladi. Jim sandiqdagi qog‘ozlarni olib qochadi. Doktor Livsi va skvayr Treloni ularning ichidan xazina orolining xaritasini topadi."
      },
      {
        "id": 3,
        "title": "3-qism. Safar boshlanadi",
        "price": 0,
        "content": "Treloni Ispanola kemasini jihozlaydi va kapitan Smolletni yollaydi. Oshpazlikka olingan Jon Silver xushmuomala, yelkasida to‘tiqushi bor bir oyoqli odam. Jim unga tez bog‘lanib qoladi."
      },
      {
        "id": 4,
        "title": "4-qism. Olma bochkasi",
        "price": 0,
        "content": "Olma olish uchun bochkaga tushgan Jim Silverning gaplarini eshitib qoladi. Silver xazina topilgach, kemani egallamoqchi. Jim buni darhol doktor va kapitanga aytadi."
      },
      {
        "id": 5,
        "title": "5-qism. Orolda jang",
        "price": 0,
        "content": "Doktor va uning odamlari eski yog‘och qal’aga o‘rnashadi. Jim orolda yolg‘iz yashab qolgan Ben Gannni uchratadi. Keyin u yashirincha kemaga borib, uni qaroqchilardan tortib oladi."
      },
      {
        "id": 6,
        "title": "6-qism. Xazina",
        "price": 0,
        "content": "Qaroqchilar xarita ko‘rsatgan joydan bo‘sh chuqur topadi, chunki Ben Gann oltinni g‘origa ko‘chirib qo‘ygan. Do‘stlar xazina bilan uyga qaytadi. Silver esa bir qop tanga olib qochib ketadi."
      }
    ]
  },
  {
    "id": "tom",
    "title": "Tom Soyerning boshidan kechirganlari",
    "author": "Mark Tven",
    "category": "Roman",
    "price": 0,
    "image": "images/tom.svg",
    "description": "Sho‘x bolaning do‘stlik va jasorat haqidagi sarguzashtlari. Birinchi nashr: 1876. Qahramonlar: Tom, Gek Finn, Bekki, Polli xola.",
    "views": 0,
    "parts": [
      {
        "id": 1,
        "title": "1-qism. Sho‘x Tom",
        "price": 0,
        "content": "Tom Soyer Polli xolaning uyida yashaydi. U darsdan qochadi, urishadi va doim yangi nayrang o‘ylab topadi. Xolasi uni koyisa ham, juda yaxshi ko‘radi."
      },
      {
        "id": 2,
        "title": "2-qism. Devor oqlash",
        "price": 0,
        "content": "Jazo sifatida Tom uzun devorni oqlashi kerak. U bu ishni juda qiziqarli va faqat ustalarga xos ish qilib ko‘rsatadi. Bolalar navbat so‘rab, unga olma va o‘yinchoqlarini beradi. Devor esa uch qavat bo‘yaladi."
      },
      {
        "id": 3,
        "title": "3-qism. Qabriston",
        "price": 0,
        "content": "Tom va uysiz Gek Finn tunda qabristonga boradi. Ular Injun Jo odam o‘ldirib, aybni mast Maff Potterga to‘nkaganini ko‘radi. Bolalar qo‘rqib, sir saqlashga qasam ichadi."
      },
      {
        "id": 4,
        "title": "4-qism. Orolga qochish",
        "price": 0,
        "content": "Tom, Gek va Jo Harper qaroqchi bo‘lish uchun orolga ketadi. Shaharliklar ularni cho‘kib ketgan deb o‘ylaydi. Bolalar o‘zlariga bag‘ishlangan aza marosimi paytida cherkovga kirib keladi."
      },
      {
        "id": 5,
        "title": "5-qism. Sud",
        "price": 0,
        "content": "Maff Potter sudlanayotganda Tomning vijdoni qiynaladi. U qo‘rquvini yengib, ko‘rganlarini aytib beradi. Potter oqlanadi, Injun Jo esa derazadan qochadi."
      },
      {
        "id": 6,
        "title": "6-qism. G‘or va xazina",
        "price": 0,
        "content": "Tom va Bekki sayr paytida g‘orda adashib qoladi. Shamlari tugasa ham, Tom yo‘l izlashni to‘xtatmaydi va chiqish joyini topadi. Keyinroq u Gek bilan g‘orga qaytib, yashirilgan oltinlarni qo‘lga kiritadi."
      }
    ]
  },
  {
    "id": "oz",
    "title": "Sehrgar Oz",
    "author": "L. Frenk Baum",
    "category": "Fantaziya",
    "price": 0,
    "image": "images/oz.svg",
    "description": "Doroti va do‘stlarining Zumrad shaharga sayohati. Birinchi nashr: 1900. Qahramonlar: Doroti, Toto, Qo‘riqchi, Tunuka odam, Sher.",
    "views": 0,
    "parts": [
      {
        "id": 1,
        "title": "1-qism. Quyun",
        "price": 0,
        "content": "Doroti Kanzas dashtida Genri amaki, Em xola va iti Toto bilan yashaydi. Quyun uyni ko‘tarib, sehrli yurtga olib ketadi. Uy yovuz jodugar ustiga tushadi va Dorotiga uning kumush kavushlari beriladi."
      },
      {
        "id": 2,
        "title": "2-qism. Sariq yo‘l",
        "price": 0,
        "content": "Uyga qaytish uchun Doroti Zumrad shahardagi sehrgar Ozni izlaydi. Yo‘lda aql istagan Qo‘riqchi, yurak istagan Tunuka odam va jasorat istagan Qo‘rqoq sher unga qo‘shiladi."
      },
      {
        "id": 3,
        "title": "3-qism. Xavfli safar",
        "price": 0,
        "content": "Do‘stlar jarlik va daryodan o‘tadi. Ko‘knorizorda Doroti va sher uxlab qoladi. Ularni qutqarishda dala sichqonlari yordam beradi."
      },
      {
        "id": 4,
        "title": "4-qism. Zumrad shahar",
        "price": 0,
        "content": "Shaharda hammaga yashil ko‘zoynak taqtirishadi. Oz har biriga boshqa qiyofada ko‘rinadi va yordam evaziga G‘arbning yovuz jodugarini yengishni talab qiladi."
      },
      {
        "id": 5,
        "title": "5-qism. Jodugar",
        "price": 0,
        "content": "Jodugar uchar maymunlar yordamida do‘stlarni tutadi. Jahli chiqqan Doroti unga bir chelak suv sepadi va jodugar erib ketadi. Do‘stlar ozod bo‘ladi."
      },
      {
        "id": 6,
        "title": "6-qism. Uyga",
        "price": 0,
        "content": "Toto pardani tortib, Oz oddiy odam ekanini ochadi. Do‘stlar izlagan fazilatlar o‘zlarida borligini tushunadi. Mehribon jodugar Glinda kumush kavushlar Dorotini uyiga olib borishini aytadi."
      }
    ]
  }
]);

books.push(...[
 {
  "id": "lenta",
  "title": "Olachipor lenta",
  "author": "Artur Konan Doyl",
  "category": "Detektiv",
  "price": 0,
  "image": "images/lenta.svg",
  "description": "Artur Konan Doylning mashhur detektiv asari, qisqacha qayta hikoya.",
  "views": 0,
  "parts": [
   {
    "id": 1,
    "title": "1-bob",
    "price": 0,
    "content": "Bir tongda qo‘rqib ketgan Elen Stoner Sherlok Holms huzuriga keladi. U o‘gay otasi, doktor Roylott bilan eski uyda yashaydi. Ikki yil oldin opasi Juliya to‘y arafasida sirli ravishda vafot etgan. O‘limi oldidan u “olachipor lenta” degan so‘zlarni aytgan. Endi Elen ham turmushga chiqmoqchi va tunda o‘sha g‘alati hushtakni eshita boshlagan."
   },
   {
    "id": 2,
    "title": "2-bob",
    "price": 0,
    "content": "Elen ketishi bilan Holmsning uyiga doktor Roylott bostirib kiradi. U baland bo‘yli va juda jahldor odam. Roylott Holmsni ishga aralashmaslikka ogohlantiradi va temir kosovni egib tashlaydi. Holms esa xotirjam qoladi. Keyin u hujjatlarni tekshirib, qizlar turmushga chiqsa, Roylott daromadining katta qismidan ayrilishini aniqlaydi."
   },
   {
    "id": 3,
    "title": "3-bob",
    "price": 0,
    "content": "Holms va Vatson uyni ko‘zdan kechiradi. Elenning xonasida g‘alati narsalar bor. Karavot polga mahkamlangan, uning tepasida qo‘ng‘iroq arqoni osilgan, lekin u ishlamaydi. Devordagi shamollatish teshigi tashqariga emas, doktorning xonasiga ochiladi. Holms bu mayda tafsilotlar tasodif emasligini sezadi."
   },
   {
    "id": 4,
    "title": "4-bob",
    "price": 0,
    "content": "Kechasi Holms va Vatson Elenning o‘rniga xonada yashirincha qoladi. Ular chiroq yoqmay, soatlab jim o‘tiradi. Tun yarmidan o‘tganda qo‘shni xonadan yorug‘lik ko‘rinadi va past ovoz eshitiladi. Holms birdan gugurt chaqib, arqonni tayoq bilan qattiq ura boshlaydi."
   },
   {
    "id": 5,
    "title": "5-bob",
    "price": 0,
    "content": "Arqondan zaharli ilon tushayotgan edi. Tayoqdan qochgan ilon teshik orqali qaytib, o‘z egasini chaqadi. Juliya aytgan “olachipor lenta” aslida shu ilon bo‘lgan. Doktor merosni saqlab qolish uchun jinoyat rejalagan edi. Elen xavfdan qutuladi, Holms esa kuzatuvchanlik kuchini yana bir bor ko‘rsatadi."
   }
  ]
 },
 {
  "id": "baskerville",
  "title": "Baskervillar iti",
  "author": "Artur Konan Doyl",
  "category": "Detektiv",
  "price": 0,
  "image": "images/baskerville.svg",
  "description": "Artur Konan Doylning mashhur detektiv asari, qisqacha qayta hikoya.",
  "views": 0,
  "parts": [
   {
    "id": 1,
    "title": "1-bob",
    "price": 0,
    "content": "Doktor Mortimer Holmsga Baskervillar oilasining eski afsonasini aytib beradi. Unga ko‘ra, bahaybat it bu avlodni ta’qib qiladi. Yaqinda ser Charlz o‘z bog‘ida vafot etgan. Uning yuzida qattiq qo‘rquv qotib qolgan, yaqinida esa ulkan it izlari topilgan. Endi merosxo‘r ser Genri Angliyaga kelmoqda."
   },
   {
    "id": 2,
    "title": "2-bob",
    "price": 0,
    "content": "Londonda ser Genriga sirli xat keladi: unda botqoqlikdan uzoq yurish aytilgan. Mehmonxonadan uning etigi yo‘qoladi, ko‘chada esa soqolli notanish uni kuzatadi. Holms xavf haqiqiy ekanini tushunadi. U ser Genri bilan Vatsonni yuboradi, o‘zi esa Londonda qolishini aytadi."
   },
   {
    "id": 3,
    "title": "3-bob",
    "price": 0,
    "content": "Vatson Baskervil qasrida yashab, ko‘rganlarini Holmsga yozib turadi. Xizmatkor Barrimor tunda derazadan kimgadir ishora beradi. Botqoqda qochoq mahbus yashiringan. Qo‘shni Stepltonlar oilasi ham g‘alati tuyuladi. Uzoqdan esa ba’zan dahshatli uvillash eshitiladi."
   },
   {
    "id": 4,
    "title": "4-bob",
    "price": 0,
    "content": "Vatson botqoqdagi tosh kulbada yashayotgan sirli odamni poylaydi. U Holmsning o‘zi bo‘lib chiqadi. Detektiv yashirincha tergov olib borgan. U Stepltonning ham Baskervillar avlodidan ekanini va merosga da’vogarligini aniqlaydi. Ammo uni fosh qilish uchun ishonchli dalil kerak."
   },
   {
    "id": 5,
    "title": "5-bob",
    "price": 0,
    "content": "Kechasi ser Genri Stepltonlarnikidan piyoda qaytadi. Tuman ichidan yonayotgandek ko‘ringan ulkan it otilib chiqadi. Holms uni otib o‘ldiradi. It oddiy hayvon bo‘lib, og‘ziga yaltiroq modda surtilgan edi. Qochgan Steplton botqoqda yo‘qoladi. Afsona ortida inson ochko‘zligi turgani ma’lum bo‘ladi."
   }
  ]
 },
 {
  "id": "morg",
  "title": "Morg ko‘chasidagi qotillik",
  "author": "Edgar Allan Po",
  "category": "Detektiv",
  "price": 0,
  "image": "images/morg.svg",
  "description": "Edgar Allan Poning mashhur detektiv asari, qisqacha qayta hikoya.",
  "views": 0,
  "parts": [
   {
    "id": 1,
    "title": "1-bob",
    "price": 0,
    "content": "Hikoyachi Parijda Ogyust Dyupen ismli yigit bilan tanishadi. Dyupen juda kuzatuvchan: u suhbatdoshining harakatlaridan nima haqida o‘ylayotganini topa oladi. Ikki do‘st eski uyda birga yashaydi, kitob o‘qiydi va tunda shahar kezadi. Bir kuni gazetada dahshatli voqea haqida xabar chiqadi."
   },
   {
    "id": 2,
    "title": "2-bob",
    "price": 0,
    "content": "Morg ko‘chasidagi uyning to‘rtinchi qavatida ona va qiz halok bo‘lgan. Xona ag‘dar-to‘ntar qilingan, lekin oltinlar joyida qolgan. Eshik ichkaridan qulflangan. Guvohlar ikki ovoz eshitgan: biri fransuzcha gapirgan, ikkinchisining tilini esa hech kim aniqlay olmagan."
   },
   {
    "id": 3,
    "title": "3-bob",
    "price": 0,
    "content": "Politsiya pul olib kelgan bank xodimini qamaydi. Dyupen bunga ishonmaydi va voqea joyini o‘zi ko‘zdan kechiradi. U derazadagi mix singanini va tashqarida yashin qaytargich borligini payqaydi. Demak, juda chaqqon va kuchli jonzot shu yo‘ldan kirgan bo‘lishi mumkin."
   },
   {
    "id": 4,
    "title": "4-bob",
    "price": 0,
    "content": "Dyupen topilgan junlar va barmoq izlarini o‘rganadi. Ular odamnikiga o‘xshamaydi. U aybdor orangutan degan xulosaga keladi. So‘ng gazetaga maymun topilgani haqida e’lon beradi. Maqsadi egasini o‘z oldiga chaqirish edi."
   },
   {
    "id": 5,
    "title": "5-bob",
    "price": 0,
    "content": "E’lon bo‘yicha bir dengizchi keladi. U orangutan qafasdan qochganini, ortidan quvganini va hammasini derazadan ko‘rganini tan oladi. Qamalgan bank xodimi ozod qilinadi. Bu asar ko‘pincha birinchi zamonaviy detektiv hikoya deb hisoblanadi."
   }
  ]
 },
 {
  "id": "xat",
  "title": "O‘g‘irlangan xat",
  "author": "Edgar Allan Po",
  "category": "Detektiv",
  "price": 0,
  "image": "images/xat.svg",
  "description": "Edgar Allan Poning mashhur detektiv asari, qisqacha qayta hikoya.",
  "views": 0,
  "parts": [
   {
    "id": 1,
    "title": "1-bob",
    "price": 0,
    "content": "Parij politsiyasi boshlig‘i Dyupendan maslahat so‘rab keladi. Qirol saroyidagi mo‘tabar ayolning muhim xati o‘g‘irlangan. O‘g‘ri kimligi ma’lum: vazir D. xatni ayolning ko‘z o‘ngida almashtirib olgan. Endi u shu xat yordamida bosim o‘tkazmoqda."
   },
   {
    "id": 2,
    "title": "2-bob",
    "price": 0,
    "content": "Politsiya vazirning uyini oylab tintuv qiladi. Ular pol, mebel va kitoblarning har birini tekshiradi. Hatto stul oyoqlarining ichi ham qaraladi. Ammo xat topilmaydi. Boshliq uni topgan odamga katta mukofot va’da qilinganini aytadi."
   },
   {
    "id": 3,
    "title": "3-bob",
    "price": 0,
    "content": "Bir oy o‘tib, boshliq yana keladi. Dyupen mukofot uchun chek yozishni so‘raydi va xatni tortmadan olib beradi. Hayratda qolgan boshliq chekni yozib, shoshib chiqib ketadi. Hikoyachi do‘stidan bunga qanday erishganini so‘raydi."
   },
   {
    "id": 4,
    "title": "4-bob",
    "price": 0,
    "content": "Dyupen raqibning qanday o‘ylashini tushunish kerakligini aytadi. Vazir aqlli, demak u politsiya yashirin joylarni qidirishini biladi. Shuning uchun xatni eng ko‘rinarli joyga qo‘ygan. Dyupen uni kamin yonidagi oddiy xaltachada ko‘radi."
   },
   {
    "id": 5,
    "title": "5-bob",
    "price": 0,
    "content": "Dyupen keyingi tashrifida ko‘chada shovqin uyushtiradi. Vazir derazaga qaraganda, u xatni o‘xshash qog‘ozga almashtiradi. Vazir hali buni bilmaydi. Hikoya ba’zan eng oson javob ko‘z oldimizda turishini ko‘rsatadi."
   }
  ]
 },
 {
  "id": "oytoshi",
  "title": "Oy toshi",
  "author": "Uilki Kollinz",
  "category": "Detektiv",
  "price": 0,
  "image": "images/oytoshi.svg",
  "description": "Uilki Kollinzning mashhur detektiv asari, qisqacha qayta hikoya.",
  "views": 0,
  "parts": [
   {
    "id": 1,
    "title": "1-bob",
    "price": 0,
    "content": "Oy toshi Hindistondagi ibodatxonadan olib ketilgan ulkan sariq olmos. Ingliz zobiti uni urush paytida noqonuniy egallaydi. Yillar o‘tib, tosh uning jiyani Reychel Verinderga o‘n sakkiz yoshida sovg‘a qilinadi. Uni esa uch hind sirli ravishda kuzatib yuradi."
   },
   {
    "id": 2,
    "title": "2-bob",
    "price": 0,
    "content": "Ziyofatdan keyingi tongda olmos yo‘qoladi. Uydagi hamma shubha ostida qoladi. Reychel politsiyaga yordam berishdan bosh tortadi va yaqin do‘sti Franklindan qattiq xafa bo‘ladi. Uning bu xatti-harakati sirni yanada chigallashtiradi."
   },
   {
    "id": 3,
    "title": "3-bob",
    "price": 0,
    "content": "Mashhur izquvar Kaff ishga kirishadi. U yangi bo‘yalgan eshikdagi surtilgan izga e’tibor beradi. Kimning kiyimida bo‘yoq qolgan bo‘lsa, o‘sha odam tunda eshik oldidan o‘tgan. Ammo Kaffning dastlabki taxmini xato chiqadi."
   },
   {
    "id": 4,
    "title": "4-bob",
    "price": 0,
    "content": "Franklin bo‘yoq tekkan ko‘ylakni topadi va unda o‘z ismini ko‘radi. U hech narsani eslamaydi. Tekshiruv shuni ko‘rsatadiki, unga bildirmay dori berilgan. U olmosdan xavotirlanib, uyqu holatida uni boshqa joyga olib o‘tmoqchi bo‘lgan."
   },
   {
    "id": 5,
    "title": "5-bob",
    "price": 0,
    "content": "Olmosni Franklindan olgan odam Godfri Eblvayt ekani ma’lum bo‘ladi. U qarzlarini to‘lash uchun toshni yashirgan edi. Godfri halok topiladi, olmosni esa hindlar olib ketadi. Oxirida Oy toshi yana o‘z ibodatxonasiga qaytadi."
   }
  ]
 }
]);

// Muqovalar kod ichida chiziladi, rasm fayli kerak emas
books.forEach((book, n) => {
  if (book.id === "alisa") return;
  const colors = ["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"];
  const words = book.title.split(" ")
    .map((w, i) => `<text x="150" y="${120 + i * 40}">${w}</text>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${colors[n % colors.length]}"/><rect x="18" y="18" width="264" height="364" fill="none" stroke="#e2c275" stroke-width="3"/><g fill="#fff" font-family="Georgia" font-size="28" text-anchor="middle">${words}</g></svg>`;
  book.image = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
});

// Jahon klassikasi
[
  ["kixot","Don Kixot","Migel de Servantes","Ispaniya","1605","Roman",["Ritsarlik kitoblariga berilgan keksa zodagon o‘zini ritsar deb e’lon qiladi va Sancho Pansa bilan yo‘lga chiqadi.","U shamol tegirmonlarini devlar deb o‘ylab hujum qiladi. Orzu va haqiqat doim to‘qnashadi.","Oxirida uyiga qaytib, xayollaridan voz kechadi."]],
  ["urush","Urush va tinchlik","Lev Tolstoy","Rossiya","1869","Tarixiy",["Napoleon urushlari davrida bir necha zodagon oilaning hayoti tasvirlanadi.","Andrey, Pyer va Natasha sevgi, yo‘qotish va izlanishlardan o‘tadi.","1812-yil urushi qahramonlarni o‘zgartiradi va ular hayot ma’nosini qayta anglaydi."]],
  ["xorlanganlar","Xo‘rlanganlar","Viktor Gyugo","Fransiya","1862","Roman",["Non o‘g‘irlagani uchun uzoq yil jazo o‘tagan Jan Valjan ozodlikka chiqadi.","Bir ruhoniyning mehri uni o‘zgartiradi. U yetim Kozettani tarbiyasiga oladi.","Izquvar Javer uni ta’qib qiladi. Asar rahm va adolat haqida."]],
  ["gurur","G‘urur va andisha","Jeyn Ostin","Angliya","1813","Roman",["Bennetlar oilasida besh qiz bor, onasi ularni turmushga berishni o‘ylaydi.","Elizabet mag‘rur ko‘ringan janob Darsi haqida noto‘g‘ri fikrga boradi.","Ikkalasi xatolarini tushunib, bir-birini qadrlaydi."]],
  ["faust","Faust","Iogann Gyote","Germaniya","1808","Fantaziya",["Bilimdan qoniqmagan olim Faust Mefistofel bilan shartnoma tuzadi.","Yoshlik qaytgach, Gretxenni sevadi, bu sevgi fojia bilan tugaydi.","Ikkinchi qismda izlanish davom etib, uning ruhi najot topadi."]],
  ["garb","G‘arbga sayohat","U Cheng’en","Xitoy","XVI asr","Fantaziya",["Sehrli Maymunlar shohi osmonda to‘polon qiladi va tog‘ ostiga qamaladi.","U rohibni muqaddas kitoblar uchun safarda qo‘riqlashga rozi bo‘ladi.","Ko‘plab sinovlardan so‘ng ular maqsadga yetadi."]],
  ["pinokkio","Pinokkio","Karlo Kollodi","Italiya","1883","Sarguzasht",["Duradgor Jepetto yog‘ochdan qo‘g‘irchoq yasaydi va u jonlanadi.","Pinokkio aldaganida burni o‘sadi va ko‘p balolarga uchraydi.","Otasini qutqarib, mehribonligi tufayli haqiqiy bolaga aylanadi."]],
  ["mobi","Mobi Dik","Herman Melvill","AQSH","1851","Sarguzasht",["Ismoil kit ovlovchi Pekod kemasiga yollanadi.","Kapitan Axab oyog‘ini uzib ketgan oq kitdan o‘ch olishga berilgan.","Uch kunlik kurashda kema cho‘kadi, faqat Ismoil omon qoladi."]],
  ["shoh","Shohnoma","Abulqosim Firdavsiy","Eron","1010","Tarixiy",["Doston Eronning afsonaviy va tarixiy shohlari haqida.","Pahlavon Rustam ko‘plab janglarda yurtini himoya qiladi.","Rustam bilmasdan o‘z o‘g‘li Suhrobni halok etishi eng fojiali voqeadir."]],
  ["bobur","Boburnoma","Zahiriddin Muhammad Bobur","O‘zbekiston","XVI asr","Tarixiy",["Bobur yoshligida Farg‘ona taxtiga o‘tirganidan hikoya boshlaydi.","Janglar, Kobul va Hindistondagi hayot samimiy bayon qilinadi.","Asarda tabiat, xalqlar va muallifning o‘z xatolari ham yozilgan."]]
].forEach(([id, title, author, davlat, yil, category, qism], n) => {
  const colors = ["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d"];
  const words = title.split(" ").map((w, i) => `<text x="150" y="${150 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${colors[n % 4]}"/><g fill="#fff" font-size="28" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `Davlat: ${davlat}. Yozilgan yoki nashr etilgan: ${yil}. Muallif: ${author}.`,
    parts: qism.map((content, i) => ({ id: i + 1, title: ["Boshlanishi", "Voqealar", "Yakuni"][i], price: 0, content }))
  });
});

books.push({
  id: "yulduzli", title: "Yulduzli tunlar", author: "Pirimqul Qodirov", category: "Tarixiy", price: 0, views: 0,
  image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="#1f2a44"/><text x="150" y="200" fill="#fff" font-size="30" text-anchor="middle">Yulduzli tunlar</text></svg>'),
  description: "Bobur hayoti haqidagi tarixiy roman. Bu qisqacha mazmun, to‘liq matn emas; kitobni kutubxonadan oling.",
  parts: [
    { id: 1, title: "Kitob haqida", price: 0, content: "Roman Boburning shoh va shoir sifatidagi hayotiga bag‘ishlangan." },
    { id: 2, title: "Qisqacha", price: 0, content: "Yosh Bobur Farg‘ona taxtiga o‘tiradi, Samarqand uchun kurashadi, keyin Kobul va Hindistonga yo‘l oladi. Vatan sog‘inchi asar davomida sezilib turadi." }
  ]
});

// 2-to‘plam: batafsil qayta hikoya
[
["guliver","Guliverning sayohatlari","Jonatan Svift","Sarguzasht",[
"Lemuel Guliver kema shifokori bo‘lib, uzoq safarlarni yaxshi ko‘radi. Safarlarning birida kuchli bo‘ron kemasini qoyaga uradi. U bor kuchi bilan suzib, notanish qirg‘oqqa chiqadi va charchoqdan uxlab qoladi. Uyg‘onganida qo‘l-oyog‘i, hatto sochlari ham ingichka arqonlar bilan yerga bog‘langanini ko‘radi. Atrofida bo‘yi barmoqdek keladigan mitti odamlar yurar, unga kichkina o‘qlar otishga tayyor turar edi.",
"Bu yurt Liliputiya deb ataladi. Guliver tinch turgani uchun unga ovqat berishadi va poytaxtga olib borishadi. U asta-sekin mahalliy tilni o‘rganadi. Saroyda amaldorlar lavozim olish uchun arqon ustida o‘ynashini ko‘radi. Qo‘shni davlat bilan urush esa tuxumni qaysi tomonidan sindirish kerakligi haqidagi bahsdan kelib chiqqan. Muallif shu orqali siyosatchilarning arzimas janjallari ustidan kuladi.",
"Guliver dushman flotini arqonlar bilan sudrab kelib, Liliputiyani qutqaradi. Ammo imperator qo‘shni xalqni butunlay bo‘ysundirishni talab qilganda, u rad etadi. Saroyda unga qarshi fitna boshlanadi. Xavfni sezgan Guliver qo‘shni orolga o‘tadi, u yerda oddiy kattalikdagi qayiq topib, uyiga qaytadi.",
"Keyingi safarida u devlar yurti Brobdingnegga tushib qoladi. Endi o‘zi mitti bo‘lib qoladi. Dehqonning kichik qizi unga g‘amxo‘rlik qiladi. Keyin Guliver saroyga olinadi. U qirolga o‘z mamlakati, urushlari va qonunlarini maqtab gapiradi. Qirol esa eshitganlaridan dahshatga tushadi va odamlarning ochko‘zligini tanqid qiladi. Oxirida ulkan qush Guliver yashagan qutini dengizga olib ketadi.",
"Boshqa safarlarda u uchuvchi orol Laputani va aqlli otlar yurtini ko‘radi. Laputadagi olimlar foydasiz tajribalar bilan band. Otlar esa halol va mulohazali yashaydi, yovvoyi odamsimon yexularni yomon ko‘radi. Guliver uyga qaytgach, odamlar orasida yashashga qiynaladi. Asar bizni o‘z kamchiliklarimizga tashqaridan qarashga chaqiradi."]],
["monte","Graf Monte-Kristo","Aleksandr Dyuma","Sarguzasht",[
"Yosh dengizchi Edmon Dantes Marselga qaytganida hayoti juda baxtli ko‘rinadi. U kapitan bo‘lish arafasida va sevgilisi Mersedesga uylanmoqchi. Ammo uning yutug‘ini ko‘rolmaydigan odamlar bor. Danglar va Fernan unga qarshi soxta xat yozadi. To‘y kuni Edmon hibsga olinadi. Prokuror Vilfor o‘z manfaatini o‘ylab, aybsiz yigitni If qal’asidagi qamoqqa jo‘natadi.",
"Edmon yillar davomida qorong‘i kamerada yotadi va umidini yo‘qota boshlaydi. Bir kuni devor ortidan qazish ovozi eshitiladi. Bu keksa mahbus, abbat Faria edi. U Edmonga tillar, tarix va fanlarni o‘rgatadi, unga qarshi fitnani tushunib olishga yordam beradi. Faria o‘limi oldidan Monte-Kristo orolidagi ulkan xazina sirini aytadi.",
"Edmon Farianing jasadi solingan qopga o‘zi kirib oladi. Soqchilar qopni dengizga uloqtiradi. U qopni yirtib, suzib qutuladi. Kontrabandachilar yordamida orolga boradi va xazinani topadi. Qaytgach, otasi ochlikdan vafot etganini, Mersedes esa Fernanga turmushga chiqqanini biladi. Unga yaxshilik qilgan kema egasi Morrelni esa yashirincha xonavayronlikdan qutqaradi.",
"Oradan yillar o‘tib, Parijda boy va sirli Graf Monte-Kristo paydo bo‘ladi. Dushmanlari allaqachon mansab va boylikka erishgan. Graf ularning eski jinoyatlarini birma-bir ochadi. Fernanning xiyonati fosh bo‘ladi, Danglar boyligidan ayriladi, Vilforning oilasi parchalanadi. Har biri o‘z qilmishining oqibatiga duch keladi.",
"Ammo qasos davomida aybsiz odamlar ham jabr ko‘radi. Edmon o‘zini adolat quroli deb bilganidan shubhalana boshlaydi. U Morrelning o‘g‘li Maksimilianga baxtini topishda yordam beradi. Oxirida Gayde bilan uzoqqa suzib ketadi. Qoldirgan maktubida insonni kutish va umid qilishga chorlaydi."]],
["sakson","Sakson kun ichida dunyo bo‘ylab","Jyul Vern","Sarguzasht",[
"Londonlik Fileas Fogg juda tartibli yashaydi. Uning har bir kuni soat kabi aniq. Bir oqshom klubdagi do‘stlari bilan dunyoni sakson kunda aylanib chiqish mumkinligi haqida bahslashadi. Fogg boyligining yarmini o‘rtaga tikadi. O‘sha kechasiyoq yangi xizmatkori, fransuz yigiti Paspartu bilan yo‘lga chiqadi. Paspartu esa endi tinch hayot boshlandi deb o‘ylagan edi.",
"Londonda bank o‘g‘irligi sodir bo‘lgan. Izquvar Fiks Foggni o‘g‘ri deb gumon qiladi. U Suvaysh, keyin Hindiston bo‘ylab uni kuzatib boradi. Fiksga hibsga olish orderi kerak, shuning uchun turli yo‘llar bilan safarni kechiktirishga urinadi. Fogg esa bundan bexabar, jadvalini xotirjam hisoblab boradi.",
"Hindistonda temiryo‘l hali bitmagani ma’lum bo‘ladi. Fogg fil sotib olib, o‘rmon orqali yuradi. Yo‘lda ular majburan o‘limga olib borilayotgan Auda ismli ayolni uchratadi. Paspartuning jasorati tufayli uni qutqarishadi. Vaqt yo‘qotilsa ham, Fogg insonni yordamsiz qoldirmaydi.",
"Gonkongda Fiks Paspartuni aldab, xo‘jayinidan ajratib qo‘yadi. Keyin ular Yaponiyada yana uchrashadi. Amerikada poyezdga hujum qilinadi va Paspartu asir tushadi. Fogg garovni unutib, uni qutqarishga boradi. Atlantika okeanida yoqilg‘i tugaganda, u kemani sotib olib, yog‘och qismlarini yoqtiradi.",
"Angliyaga yetganda Fiks Foggni qamaydi. Haqiqiy o‘g‘ri allaqachon tutilgani keyin ma’lum bo‘ladi. Fogg besh daqiqaga kechikdim, deb o‘ylaydi. Ammo sharqqa qarab yurgani uchun bir kun yutganini unutgan edi. U klubga so‘nggi soniyalarda kirib keladi. Eng katta mukofoti esa Audaning muhabbati bo‘ladi."]],
["oliver","Oliver Tvist","Charlz Dikkens","Roman",[
"Oliver yetimlar uyida tug‘iladi. Onasi uni dunyoga keltirib vafot etadi va bolaning kimligi noma’lum qoladi. U ochlik va qo‘pollik ichida o‘sadi. Bir kuni och bolalar nomidan yana bir oz bo‘tqa so‘raydi. Bu oddiy iltimos rahbarlarni g‘azablantiradi. Uni qamab qo‘yishadi, so‘ng tobutsozga xizmatga berishadi. U yerda ham haqorat ko‘radi.",
"Onasi haqorat qilinganda Oliver chidamay, urishib ketadi. Keyin piyoda Londonga qochadi. Ko‘chada Dojer laqabli chaqqon bola uni keksa Feyginning uyiga olib boradi. Oliver avvaliga mehribon odamlarga duch keldim deb o‘ylaydi. Aslida Feygin bolalarga cho‘ntak o‘g‘riligini o‘rgatar va ularning o‘ljasidan foydalanar edi.",
"Birinchi marta ko‘chaga chiqqanida sheriklari janob Braunlouning ro‘molchasini o‘g‘irlaydi, ayb esa Oliverga qoladi. Guvoh uni oqlaydi. Braunlou kasal bolani uyiga olib borib parvarishlaydi. Oliver ilk bor mehr ko‘radi. Biroq to‘da sirlar ochilishidan qo‘rqib, uni yana tutib ketadi.",
"Zolim o‘g‘ri Sayks Oliverni bir uyni talashda ishlatadi. Bola o‘q yeb yaralanadi. Uy egalari Meyli xonim va Roza unga rahm qilib, davolaydi. To‘dadagi Nensi esa Oliverni qutqarmoqchi bo‘ladi va uning sirini yashirincha aytadi. Sayks buni bilib qolib, Nensini shafqatsizlarcha halok qiladi.",
"Oliverning Monks ismli akasi merosni egallash uchun uni jinoyatchiga aylantirmoqchi bo‘lgani ochiladi. Sayks qochayotib halok bo‘ladi, Feygin jazoga tortiladi. Braunlou Oliverni farzandlikka oladi. Asar kambag‘al bolalarga befarqlikni tanqid qiladi va yaxshilik inson hayotini o‘zgartirishini ko‘rsatadi."]],
["jinoyat","Jinoyat va jazo","Fyodor Dostoyevskiy","Roman",[
"Rodion Raskolnikov Peterburgda qashshoq yashaydigan sobiq talaba. U tor xonasida kun bo‘yi xavfli fikr haqida o‘ylaydi: ayrim favqulodda odamlar katta maqsad uchun qonunni buzishi mumkinmi? Onasi va singlisi Dunyaning qiyinchiliklari uning ahvolini yanada og‘irlashtiradi. Yigit ochko‘z sudxo‘r kampirni jamiyatga zararli odam deb hisoblay boshlaydi.",
"U kampirni o‘ldiradi. Kutilmaganda qaytib kelgan begunoh singlisi Lizaveta ham qurbon bo‘ladi. Shu bilan uning nazariyasi darhol parchalana boshlaydi. Olingan buyumlardan foydalanmaydi, ularni tosh ostiga yashiradi. Isitma, qo‘rquv va yolg‘izlik uni qiynaydi. Hatto yaqinlarining mehridan ham qochadi.",
"Tergovchi Porfiriy Petrovich Raskolnikovning maqolasini o‘qigan. U dalildan ko‘ra suhbat va ruhiy holatni diqqat bilan kuzatadi. Har bir uchrashuv aql bellashuviga aylanadi. Bu orada Dunyani Lujin va Svidrigaylov o‘z manfaatiga bo‘ysundirmoqchi bo‘ladi. Do‘sti Razumixin oilaga sodiqlik bilan yordam beradi.",
"Raskolnikov Sonya Marmeladova bilan yaqinlashadi. Sonya oilasini ochlikdan saqlash uchun og‘ir hayotga majbur bo‘lgan, ammo imon va rahm-shafqatini yo‘qotmagan. Yigit unga qilmishini aytadi. Sonya uni tashlab ketmaydi, lekin aybini tan olib, javobgarlikni qabul qilishga chaqiradi.",
"Uzoq ikkilanishdan so‘ng Raskolnikov politsiyaga borib iqror bo‘ladi va Sibirga surgun qilinadi. Sonya ham uning ortidan boradi. Dastlab u pushaymonlikni to‘liq anglamaydi. Keyinroq muhabbat va ichki izlanish uni yangilay boshlaydi. Roman hech qanday nazariya inson hayotini oldi-sotdi hisobiga aylantira olmasligini ko‘rsatadi."]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${110 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});

[
["guliver","Guliverning sayohatlari 1726-yilda nashr etilgan satirik asar. Jonatan Svift unda sarguzasht niqobi ostida o‘z davrining siyosati, saroy odatlari va olimlarining manmanligini tanqid qiladi. Bosh qahramon goh ulkan, goh mitti bo‘lib qoladi. Bu o‘zgarish o‘quvchiga bir haqiqatni eslatadi: biz muhim deb bilgan narsalar boshqa nigohda mayda yoki kulgili ko‘rinishi mumkin. O‘ylab ko‘ring: qaysi yurt bugungi hayotga ko‘proq o‘xshaydi va nima uchun?"],
["monte","Graf Monte-Kristo XIX asr o‘rtalarida avval gazetada bo‘lib-bo‘lib chop etilgan. Romanning asosiy mavzulari xiyonat, sabr, qasos, adolat va kechirim. Edmonning o‘zgarishi eng qiziq jihatlardan biri: sodda va ishonuvchan yigit bilimli, ehtiyotkor, ammo sovuqqon odamga aylanadi. Asar shunday savol qo‘yadi: inson o‘ziga qilingan yomonlik uchun jazoni o‘zi belgilashga haqlimi? Qasos yo‘qotilgan yillarni qaytara oladimi? Siz Edmon o‘rnida nima qilgan bo‘lardingiz?"],
["sakson","Sakson kun ichida dunyo bo‘ylab 1872-yilda nashr etilgan. Jyul Vern o‘sha davrdagi temiryo‘llar, paroxodlar va Suvaysh kanali dunyoni qanchalik yaqinlashtirganini ko‘rsatadi. Romanda safar bilan birga qahramonning o‘zgarishi ham muhim. Avval faqat jadval va hisobni o‘ylagan Fogg do‘stlik, sadoqat va muhabbat qadrini anglaydi. Paspartuning quvnoqligi voqealarga jonlilik beradi. O‘ylab ko‘ring: siz dunyo bo‘ylab yo‘lga chiqsangiz, qaysi mamlakatni ko‘rishni istardingiz?"],
["oliver","Oliver Tvist 1830-yillarda qismlarga bo‘lib nashr etilgan. Charlz Dikkens unda Angliyadagi kambag‘allar uyi, bolalar mehnati va jinoyat olamini tasvirlaydi. Muallif qashshoqlikni insonning aybi deb emas, jamiyat e’tibor berishi kerak bo‘lgan muammo sifatida ko‘rsatadi. Nensi obrazi ayniqsa murakkab: u jinoyatchilar orasida yashasa ham, begunoh bolani himoya qilishga jur’at topadi. O‘ylab ko‘ring: odamning taqdirida muhit muhimroqmi yoki o‘z tanlovimi?"],
["jinoyat","Jinoyat va jazo 1866-yilda nashr etilgan psixologik va falsafiy roman. Dostoyevskiy jinoyatni kim qilganini yashirmaydi. Uni boshqa savol qiziqtiradi: odam nega bunga boradi va vijdon bilan qanday yashaydi? Qashshoqlik, g‘urur, yolg‘izlik va xavfli g‘oyalar Raskolnikovning ichki kurashida to‘qnashadi. Sonya esa mehr va javobgarlik yo‘lini ko‘rsatadi. O‘ylab ko‘ring: yaxshi maqsad yomon vositani oqlay oladimi? Javobingizni qahramon taqdiri bilan solishtiring."]
].forEach(([id, content]) => books.find(b => b.id === id).parts.push({ id: 6, title: "Asar haqida", price: 0, content }));

// 3-to‘plam
[
["franken","Frankenshteyn","Meri Shelli","Fantastika",[
"Shimoliy qutbga suzayotgan kapitan Uolton muzlar orasida holdan toygan bir odamni qutqaradi. Uning ismi Viktor Frankenshteyn. Kapitanning xavfli orzusini eshitgan Viktor uni ogohlantirmoqchi bo‘ladi va o‘z hayotini boshidan hikoya qiladi. U Jenevada mehribon oilada, ilmga qiziquvchan bola bo‘lib o‘sganini eslaydi.",
"Universitetda Viktor hayot sirini o‘rganishga butunlay berilib ketadi. Oylab uxlamay, yaqinlariga xat yozmay ishlaydi va jonsiz tanaga hayot baxsh etadi. Ammo mavjudot ko‘zini ochganda, uning ko‘rinishidan dahshatga tushib qochadi. O‘zi yaratgan jonzotni yolg‘iz va yordamsiz qoldiradi.",
"Mavjudot odamlardan yashirinib, bir oilani kuzatadi va ularning suhbatidan til o‘rganadi. U mehrli va foydali bo‘lishni xohlaydi. Biroq oldiga chiqqanida odamlar qo‘rqib, uni haydaydi. Har safar rad etilgan jonzotning qalbida alam kuchayadi va u yaratuvchisini ayblay boshlaydi.",
"Viktorning kichik ukasi halok bo‘ladi, ayb esa begunoh xizmatchi qiz Justinaga qo‘yiladi. Viktor haqiqatni sezsa ham, gapirishga jur’at qilmaydi. Keyin tog‘da mavjudot bilan uchrashadi. U o‘ziga hamroh yaratib berishni so‘raydi va shunda odamlardan uzoqqa ketishga va’da beradi.",
"Viktor avval rozi bo‘ladi, so‘ng oqibatidan qo‘rqib, yarim tayyor hamrohni yo‘q qiladi. G‘azablangan mavjudot qasos ola boshlaydi. Viktor do‘sti Klerval va rafiqasi Elizabetdan ayriladi. Endi uning butun hayoti o‘zi yaratgan jonzotni quvishdan iborat bo‘lib qoladi.",
"Ta’qib Viktorni qutb muzlarigacha olib keladi va u kemada vafot etadi. Mavjudot yaratuvchisi ustida qayg‘uradi, so‘ng zulmat ichida yo‘qoladi. 1818-yilda nashr etilgan bu asar bizdan so‘raydi: kashfiyotchi o‘z ishining oqibati uchun qanchalik javobgar? Mehr ko‘rmagan jonzot yaxshi bo‘la oladimi?"]],
["jeyn","Jeyn Eyr","Sharlotta Bronte","Roman",[
"Yetim qolgan Jeyn Rid xonimning uyida yashaydi. Unga begonadek munosabatda bo‘lishadi, amakivachchasi Jon esa doim xo‘rlaydi. Bir kuni Jeyn o‘zini himoya qilgani uchun qizil xonaga qamaladi. Qattiq qo‘rquvdan hushidan ketadi. Shundan so‘ng uni xayriya maktabiga yuborishga qaror qilishadi.",
"Lovud maktabida ovqat kam, xonalar sovuq, qoidalar shafqatsiz. Jeyn u yerda sabrli Elen Berns va mehribon muallima Templ xonimni uchratadi. Kasallik tarqalib, Elen vafot etadi. Keyin maktabda sharoit yaxshilanadi. Jeyn yaxshi o‘qib, o‘zi ham muallima bo‘lib yetishadi.",
"Mustaqil hayot istagan Jeyn Tornfild uyiga murabbiyalikka boradi. U kichik Adelga dars beradi. Uy egasi janob Rochester dag‘al va sirli ko‘rinadi, ammo Jeyn bilan teng suhbatlasha boshlaydi. Ular orasida muhabbat paydo bo‘ladi. Kechalari esa yuqori qavatdan g‘alati kulgi eshitiladi.",
"To‘y kuni Rochesterning allaqachon turmush qurgani ma’lum bo‘ladi. Uning ruhiy xasta rafiqasi Berta uyda yashirin saqlanayotgan edi. Rochester Jeyndan baribir birga ketishni iltimos qiladi. Jeyn uni sevsa ham, o‘z vijdoni va qadr-qimmatidan voz kechmaydi va tunda uydan chiqib ketadi.",
"Och va boshpanasiz qolgan qizni Sent-Jon Rivers va uning opa-singillari qutqaradi. Keyin ular Jeynning qarindoshlari ekani ochiladi. U merosga ega bo‘lib, uni ular bilan bo‘lishadi. Sent-Jon Jeynni muhabbatsiz nikoh va Hindistondagi xizmatga chorlaydi, lekin u rad etadi.",
"Jeyn Tornfildga qaytganida yonib ketgan vayronani ko‘radi. Rochester rafiqasini qutqarishga urinib, ko‘zi va qo‘lidan ayrilgan, Berta esa halok bo‘lgan. Endi Jeyn uning yoniga teng va mustaqil inson sifatida qaytadi. 1847-yilgi roman sevgi bilan o‘z qadrini birga saqlash haqida."]],
["dorian","Dorian Greyning portreti","Oskar Uayld","Psixologiya",[
"Rassom Bazil Xolluord go‘zal yigit Dorian Greyning portretini chizadi. Unga bu yigit yangi ilhom bergan. Bazilning do‘sti lord Genri Dorianga yoshlik va go‘zallik hayotdagi eng qimmat narsa ekanini uqtiradi. Bu gaplar tajribasiz yigitning xayolini butunlay egallab oladi.",
"Tayyor portretni ko‘rgan Dorian bir kun qarib qolishini o‘ylab qayg‘uga tushadi. U o‘zi yosh qolib, rasm qarishini tilaydi. Keyinroq yosh aktrisa Sibil Veynni sevib qoladi. Uni sahnadagi san’ati uchun sevayotganini o‘zi hali anglamaydi.",
"Sibil haqiqiy muhabbatni his qilgach, sahnada avvalgidek o‘ynay olmaydi. Dorian uni shafqatsiz so‘zlar bilan tashlab ketadi. Uyga qaytib, portret og‘zida zolimlik belgisi paydo bo‘lganini ko‘radi. Uzr so‘ramoqchi bo‘lganida esa Sibil vafot etgani xabari keladi.",
"Dorian portretni yuqoridagi xonaga yashiradi. Yillar o‘tsa ham yuzi o‘zgarmaydi. U lazzat ortidan quvib, ko‘plab odamlarning obro‘siga putur yetkazadi. Rasm esa har bir yomon ishdan keyin xunuklashib boradi. Yashirin xona uning vijdoni yashiringan joyga aylanadi.",
"Bazil do‘sti haqidagi mish-mishlardan xavotirlanib keladi. Dorian unga o‘zgargan portretni ko‘rsatadi. Rassom tavba qilishga undaganda, Dorian g‘azab bilan uni o‘ldiradi. Keyin eski tanishini jinoyat izlarini yo‘qotishga majburlaydi. Qo‘rquv uni hech qayerda tinch qo‘ymaydi.",
"Oxirida Dorian o‘tmishidan qutulmoqchi bo‘lib, portretga pichoq uradi. Xizmatkorlar qichqiriqni eshitib kiradi. Devorda yosh va go‘zal yigit rasmi, yerda esa tanib bo‘lmas keksa odam yotadi. 1890-yilda chiqqan roman tashqi go‘zallik vijdon o‘rnini bosa olmasligini ko‘rsatadi."]],
["markaz","Yer markaziga sayohat","Jyul Vern","Fantastika",[
"Gamburglik professor Lidenbrok eski kitob ichidan sirli yozuv topadi. Jiyani Aksel bilan uni yechishga urinadi. Yozuvda Islandiyadagi so‘ngan vulqon orqali Yer markaziga yo‘l borligi aytilgan. Qiziqqon professor darhol safarga hozirlanadi. Ehtiyotkor Aksel esa bunga ishonmaydi va qo‘rqadi.",
"Ular Islandiyaga borib, sokin va ishonchli yo‘lboshchi Xansni yollaydi. Uchovlon Sneffels vulqoniga ko‘tariladi. Quyosh soyasi to‘g‘ri og‘izni ko‘rsatishini kutishadi. Nihoyat kerakli tuynuk aniqlanadi. Arqonlar yordamida ular qorong‘i chuqurlikka tusha boshlaydi.",
"Yer ostida suv tugaydi va Aksel holdan toyadi. Professor ortga qaytishni istamaydi. Xans devor ortidan oqayotgan suv ovozini eshitib, toshni teshadi. Yangi buloq hammani qutqaradi. Keyinroq Aksel adashib, qorong‘ida yolg‘iz qoladi, ammo aks sado yordamida yaqinlarini topadi.",
"Sayohatchilar yer ostida ulkan dengizga duch keladi. Qirg‘oqda bahaybat qo‘ziqorinlar va qadimiy o‘simliklar o‘sadi. Ular sol yasab suzishadi. Suv ostidan tarixdan oldingi ulkan hayvonlar chiqib, bir-biri bilan olishadi. Professor hatto shu paytda ham kuzatuv yozishni to‘xtatmaydi.",
"Dengizda kuchli bo‘ron ko‘tarilib, solni boshqa qirg‘oqqa uloqtiradi. Do‘stlar avval ketgan olimning belgisini topadi. Yo‘lni ulkan tosh to‘sgan. Uni portlatishganda, suv ularni yangi yoriqqa tortib ketadi. Sol qizigan vulqon ichida yuqoriga ko‘tarila boshlaydi.",
"Sayohatchilar Italiyadagi Stromboli vulqonidan omon chiqadi. Yer markaziga yetmagan bo‘lsalar ham, professor mashhur bo‘ladi. Aksel esa jasoratli insonga aylanadi. 1864-yilgi bu romandagi ko‘p voqealar ilmiy xayolot: haqiqiy Yer ichida bunday sayohat qilib bo‘lmaydi."]],
["otalar","Otalar va bolalar","Ivan Turgenev","Roman",[
"Arkadiy o‘qishni tugatib, do‘sti Bazarov bilan otasining qishlog‘iga keladi. Otasi Nikolay Petrovich o‘g‘lini sog‘ingan. Bazarov bo‘lajak shifokor, u faqat tajriba va foydaga ishonadi. Arkadiy unga ergashib, o‘zini ham eski qarashlarni inkor etuvchi inson deb ko‘rsatadi.",
"Arkadiyning amakisi Pavel Petrovich odob, an’ana va san’atni qadrlaydi. Bazarovning keskin gaplari uni g‘azablantiradi. Stol atrofidagi suhbatlar ikki avlod bahsiga aylanadi. Nikolay esa yoshlarni tushunmoqchi bo‘ladi, ammo ulardan uzoqlashib qolganini sezib, qayg‘uradi.",
"Do‘stlar shaharda mustaqil va aqlli ayol Odintsova bilan tanishadi. Muhabbatni bo‘sh gap deb yurgan Bazarov uni sevib qoladi. Odintsova bu tuyg‘uga javob berishdan tortinadi. Yigit o‘z nazariyasi inson qalbini to‘liq tushuntira olmasligidan qattiq azob chekadi.",
"Bazarov ota-onasinikiga boradi. Ular yolg‘iz o‘g‘lini cheksiz yaxshi ko‘radi, lekin uni zeriktirib qo‘yishdan qo‘rqadi. U esa tez ketib qoladi. Arkadiy bilan orasida ham farq ko‘rinadi: do‘sti oddiy oilaviy baxtni va Odintsovaning singlisi Katyani qadrlay boshlaydi.",
"Qishloqqa qaytgach, Pavel Petrovich Bazarovni duelga chaqiradi. Amaki yengil yaralanadi va Bazarov unga shifokor sifatida yordam beradi. Ikkalasi ham avvalgi g‘ururidan bir oz tushadi. Arkadiy Katyaga sevgisini aytadi. Nikolay ham Fenechka bilan nikohini rasmiylashtiradi.",
"Bazarov kasallikdan o‘lgan odamni tekshirayotib yuqumli kasallikka chalinadi. O‘limidan oldin Odintsovani ko‘rishni so‘raydi. Keksa ota-onasi qabrini ziyorat qilib yuradi. 1862-yilda nashr etilgan roman avlodlar bahsida ham mehr va bir-birini eshitish muhimligini ko‘rsatadi."]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${130 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});

[
["franken","Meri Shelli bu asarni juda yoshligida yozgan. Kitob ko‘pincha ilmiy fantastikaning ilk namunalaridan biri deb ataladi. Ko‘p odamlar Frankenshteyn deganda mahluqni tasavvur qiladi, aslida bu uni yaratgan olimning familiyasi. Roman bir necha hikoyachi orqali bayon etilgani uchun voqealarni turli nigohdan ko‘rish mumkin. Asosiy mavzulari javobgarlik, yolg‘izlik, ilm chegarasi va mehrga bo‘lgan ehtiyojdir. Siz Viktor o‘rnida mavjudotga qanday munosabatda bo‘lardingiz?"],
["jeyn","Roman Jeynning o‘z tilidan hikoya qilinadi, shuning uchun o‘quvchi uning qo‘rquvi, shubhasi va qarorlarini yaqindan his qiladi. Sharlotta Bronte asarni dastlab Karrer Bell taxallusi bilan e’lon qilgan. Kitobda ayolning mustaqilligi, ta’lim, imon, ijtimoiy tengsizlik va muhabbat mavzulari birlashadi. Jeyn boy ham, mashhur ham emas, ammo o‘z fikrini ayta oladi. O‘ylab ko‘ring: uning Tornfilddan ketishi to‘g‘ri qarormidi va nima uchun?"],
["dorian","Bu Oskar Uayldning yagona romani. Unda uch qahramon hayotga uch xil qaraydi: Bazil san’at va ezgulikni qadrlaydi, lord Genri chiroyli, ammo xavfli gaplar aytadi, Dorian esa ularni hayotiga tatbiq qiladi. Portret shunchaki sehrli buyum emas, inson yashirmoqchi bo‘lgan qilmishlar ramzidir. O‘ylab ko‘ring: Dorianning tanlovlari uchun lord Genri qanchalik javobgar? Inson boshqalarning ta’siridan qanday qilib o‘z fikrini saqlay oladi?"],
["markaz","Jyul Vern o‘z davridagi geologiya va qadimiy hayvonlar haqidagi qiziqishni sarguzasht bilan birlashtirgan. Aksel voqealarni o‘zi hikoya qilgani uchun safardagi qo‘rquv va hayrat jonli seziladi. Professor shoshqaloq va qat’iyatli, Xans vazmin, Aksel esa ehtiyotkor. Turli fe’l-atvorli uch kishi bir-birini to‘ldiradi. O‘ylab ko‘ring: xavfli safarda qaysi fazilat eng muhim? Siz uch qahramondan qaysi biriga ko‘proq o‘xshaysiz va nega?"],
["otalar","Turgenevning romani tufayli nigilist so‘zi keng tarqalgan. Nigilist deganda bu yerda tayyor an’ana va obro‘larni tan olmay, hamma narsani shubha ostiga oladigan inson tushuniladi. Muallif biror avlodni butunlay haq yoki nohaq qilib ko‘rsatmaydi. Har bir qahramonning kuchli va zaif tomoni bor. O‘ylab ko‘ring: bugungi ota-onalar va farzandlar ko‘proq nima haqida bahslashadi? Ular bir-birini tushunishi uchun nima kerak?"]
].forEach(([id, content]) => books.find(b => b.id === id).parts.push({ id: 7, title: "Asar haqida", price: 0, content }));
;[
["frank","Frankenshteyn","Meri Shelli","Fantaziya",[
"Kapitan Uolton Shimoliy qutbga safar qilayotib, muz ustida holdan toygan odamni qutqaradi. Bu olim Viktor Frankenshteyn edi. U kapitanning ham xavfli orzuga berilganini sezadi va ogohlantirish sifatida o‘z hayotini boshidan aytib beradi. Viktor Jenevada mehribon oilada o‘sgan, bolaligidan tabiat sirlariga qiziqqan.",
"Universitetda Viktor kimyo va fiziologiyani berilib o‘rganadi. U jonsiz tanaga hayot berish sirini topganiga ishonadi. Oylab uyqusiz ishlaydi, oilasini ham unutadi. Nihoyat yaratgan mavjudoti ko‘zini ochganda, Viktor uning qiyofasidan dahshatga tushadi va uni tashlab qochadi. Shu qochish keyingi fojialarning boshlanishi bo‘ladi.",
"Yolg‘iz qolgan mavjudot odamlardan mehr izlaydi. U bir oilani yashirincha kuzatib, gapirish va o‘qishni o‘rganadi. Ularga yordam ham beradi. Ammo o‘zini ko‘rsatganda, uni urib haydashadi. Qayta-qayta rad etilgach, qalbida g‘azab paydo bo‘ladi va yaratuvchisini qidirib yo‘lga chiqadi.",
"Viktorning ukasi Uilyam halok bo‘ladi, begunoh xizmatkor qiz Justina esa ayblanadi. Viktor haqiqiy aybdorni biladi, lekin ishonishmasligidan qo‘rqib jim qoladi. Tog‘da mavjudot u bilan uchrashadi. U o‘ziga hamroh yaratib berishni so‘raydi va shunda odamlardan uzoqqa ketishga va’da beradi.",
"Viktor avval rozi bo‘ladi, keyin oqibatidan qo‘rqib, ikkinchi mavjudotni yo‘q qiladi. G‘azablangan mavjudot uning do‘sti Klervalni, so‘ng to‘y kechasi rafiqasi Elizabetni halok qiladi. Viktor hamma yaqinlaridan ayrilgach, qasd olish uchun uni shimol muzliklarigacha quvib boradi.",
"Kemada Viktor vafot etadi. Mavjudot uning yonida qayg‘urib, o‘z qilmishlaridan azoblanayotganini aytadi va qorong‘ilikka g‘oyib bo‘ladi. 1818-yilda chop etilgan bu asar ilm, mas’uliyat va yolg‘izlik haqida. O‘ylab ko‘ring: haqiqiy aybdor kim, yaratuvchimi yoki yaratilganmi?"]],
["eyr","Jeyn Eyr","Sharlotta Bronte","Roman",[
"Yetim Jeyn kelinoyisi Rid xonimnikida yashaydi. Uni oilaning bir a’zosi deb bilishmaydi, amakivachchasi esa tez-tez xo‘rlaydi. Bir kuni Jeyn o‘zini himoya qilgani uchun qo‘rqinchli qizil xonaga qamaladi. Shundan keyin u adolatsizlikka jim chidamaslikka qaror qiladi va maktabga yuboriladi.",
"Lovud maktabida sovuq, ochlik va qattiq tartib hukm suradi. Jeyn Elen Berns bilan do‘stlashadi. Elen unga sabr va kechirimni o‘rgatadi, ammo kasallikdan vafot etadi. O‘qituvchi Templ xonim ham qizga tayanch bo‘ladi. Jeyn yaxshi o‘qib, keyinchalik shu maktabda dars beradi.",
"Mustaqil hayot istagan Jeyn Tornfild uyiga tarbiyachi bo‘lib keladi. U yerda kichik Adelga saboq beradi. Uy egasi janob Rochester qo‘pol va sirli ko‘rinadi, lekin Jeyn bilan teng suhbatlashadi. Tunlari g‘alati kulgi eshitiladi, bir marta xonada yong‘in chiqadi.",
"Jeyn va Rochester bir-birini sevib qoladi. To‘y kuni cherkovda dahshatli sir ochiladi: Rochesterning xotini tirik va ruhiy xasta holda uyning yuqori qavatida saqlanadi. Jeyn sevgisi kuchli bo‘lsa ham, o‘z qadri va e’tiqodidan voz kechmaydi. U pulsiz holda uydan ketadi.",
"Och va holdan toygan Jeynni Sent-Jon va uning singillari qutqaradi. Keyin ular uning qarindoshlari ekani ma’lum bo‘ladi. Jeyn meros olib, uni ular bilan bo‘lishadi. Sent-Jon unga sevgisiz nikoh va Hindistonga ketishni taklif qiladi. Jeyn yurak ovozini eshitib, rad etadi.",
"Jeyn Tornfildga qaytsa, uy yonib ketgan. Rochester xotinini qutqarmoqchi bo‘lib, ko‘zi va qo‘lidan ayrilgan. Jeyn endi mustaqil inson sifatida unga turmushga chiqadi. 1847-yilgi bu roman muhabbat bilan birga qadr-qimmat va erkinlik haqida hikoya qiladi."]],
["nautilus","Suv ostida yigirma ming lye","Jyul Vern","Sarguzasht",[
"Okeanlarda ulkan sirli jonzot paydo bo‘lgani haqida xabarlar tarqaladi. U kemalarga zarar yetkazadi. Fransuz olimi Aronnaks, xizmatkori Konsel va kit ovchisi Ned Lend uni izlashga chiqadi. To‘qnashuv paytida uchalasi dengizga tushib ketadi va jonzotning temirdan ekanini bilib qoladi.",
"Bu Nautilus nomli suv osti kemasi edi. Uning kapitani Nemo yer yuzidagi jamiyatdan uzilib yashaydi. U mehmonlarni yaxshi kutib oladi, ammo sirini saqlash uchun hech qachon qo‘yib yubormasligini aytadi. Kemada katta kutubxona, san’at asarlari va kuchli mashinalar bor.",
"Aronnaks deraza ortidagi baliqlar, marjonlar va chuqurlik manzaralaridan hayratga tushadi. Ular suv osti o‘rmonida sayr qiladi, cho‘kkan kemalarni ko‘radi. Olim uchun bu safar bebaho imkoniyat. Ned Lend esa asirlikka chidamaydi va har kuni qochish rejasini o‘ylaydi.",
"Sayohat davomida Nautilus qizil dengizdan O‘rta dengizga yashirin yo‘l bilan o‘tadi. Janubiy qutb yaqinida muz orasida qolib, havo tugashiga oz qoladi. Butun ekipaj navbat bilan muz kesadi. Aronnaks bu sinovda Nemo va uning odamlarining jasoratini ko‘radi.",
"Ulkan kalmarlar bilan jangda ekipaj a’zosi halok bo‘ladi va Nemo chuqur qayg‘uradi. Keyin u bir harbiy kemaga hujum qilib, uni cho‘ktiradi. Aronnaks kapitanning o‘tmishida katta dard va qasos borligini tushunadi. Endi mehmonlar qochishga qat’iy qaror qiladi.",
"Norvegiya yaqinidagi girdob paytida ular qayiqda qutulib qoladi. Nautilus taqdiri noma’lum qoladi. 1870-yil atrofida chop etilgan asar ilm-fan mo‘jizalari, tabiat boyligi va erkinlik haqida. O‘ylab ko‘ring: Nemo qahramonmi yoki o‘z g‘azabining asirimi?"]],
["dorian","Dorian Greyning portreti","Oskar Uayld","Roman",[
"Londonlik rassom Bazil Hollvord yosh va chiroyli Dorian Greyning portretini chizadi. U yigitni o‘z ijodiga ilhom manbai deb biladi. Ustaxonada Lord Genri ham bor. U Dorianga yoshlik va go‘zallik hayotdagi eng qimmat narsa, ular tez o‘tib ketadi, deb uqtiradi.",
"Tayyor portretga qaragan Dorian o‘zi qarishi, surat esa doim yosh qolishidan o‘kinadi. U aksincha bo‘lishini, ya’ni rasm qarib, o‘zi o‘zgarmasligini orzu qiladi. Lord Genrining so‘zlari asta-sekin uning qarashlarini egallaydi. Yigit lazzatni hamma narsadan ustun qo‘ya boshlaydi.",
"Dorian aktrisa Sibil Veynni sevib qoladi. Bir kuni qiz sahnada yomon o‘ynaydi, chunki haqiqiy sevgini his qilgach, soxta tuyg‘ular unga bema’ni ko‘rinadi. Dorian uni shafqatsizlarcha rad etadi. Uyga qaytib, portretda zolimlik izi paydo bo‘lganini ko‘radi.",
"Sibilning o‘limidan so‘ng Dorian vijdonini bosishga urinadi. Portretni yopiq xonaga yashiradi. Yillar o‘tadi, yuzi yosh qoladi, ammo u haqida yomon gaplar ko‘payadi. U ko‘p odamlarning hayotiga zarar yetkazadi. Suratdagi qiyofa esa tobora xunuklashib boradi.",
"Bazil do‘sti bilan ochiq gaplashmoqchi bo‘ladi. Dorian unga o‘zgargan portretni ko‘rsatadi. Rassom tavba qilishga chaqiradi, Dorian esa g‘azabda uni o‘ldiradi. Keyin izlarni yashirsa ham, qo‘rquvdan qutula olmaydi. Sibilning ukasi Jeyms ham qasos izlab keladi.",
"Oxirida Dorian o‘tmishidan qutulish uchun portretni pichoqlaydi. Xizmatkorlar yerda keksa, tanib bo‘lmas odamni, devorda esa yosh Dorian tasvirini ko‘radi. 1890-yilda chop etilgan roman tashqi go‘zallik va ichki poklik orasidagi farqni o‘ylashga undaydi."]],
["mushketyor","Uch mushketyor","Aleksandr Dyuma","Tarixiy",[
"Yosh D’Artanyan mushketyor bo‘lish orzusida Parijga keladi. Yo‘lda notanish zodagon bilan janjallashib, tavsiya xatidan ayriladi. Poytaxtda esa bir kunning o‘zida Atos, Portos va Aramis bilan duelga kelishib oladi. U har biri bilan turli soatda uchrashishi kerak edi.",
"Duel boshlanmay turib, kardinal soqchilari ularni hibsga olmoqchi bo‘ladi. D’Artanyan mushketyorlar tomonida turib jang qiladi. Shundan keyin to‘rtovlon ajralmas do‘stga aylanadi. Ular bir-biriga yordam berishni sharaf ishi deb biladi, hatto pullarini ham bo‘lishadi.",
"D’Artanyan qirolicha xizmatidagi Konstansiyani sevib qoladi. Qirolicha Anna qirol sovg‘a qilgan olmos bezaklarni gersog Bukingemga bergan. Kardinal Rishelye buni fosh qilish uchun bayram uyushtiradi. Qirolicha o‘sha bezaklarni taqib chiqishi shart bo‘lib qoladi.",
"Do‘stlar Angliyaga yo‘l oladi. Yo‘ldagi tuzoqlar sababli ulardan uchtasi ortda qoladi, D’Artanyan esa Londonga yetib boradi. U bezaklarni o‘z vaqtida olib qaytadi. Qirolicha sharmandalikdan qutuladi. Bu yutuq yigitga shuhrat ham, xavfli dushman ham keltiradi.",
"Sirli Miledi kardinal uchun ishlaydi. U Atosning o‘tmishi bilan ham bog‘liq ekani ma’lum bo‘ladi. La-Roshel qamali davrida do‘stlar uning rejalarini bilib qoladi. Miledi qamalsa ham, qo‘riqchisini aldab qochadi va Konstansiyani zaharlaydi.",
"Mushketyorlar Milediyani tutib, o‘zlaricha hukm qiladi. D’Artanyan kardinal huzurida ham jasur turib, leytenant unvonini oladi. 1844-yilda chop etilgan roman do‘stlik va sadoqatni tarannum etadi, lekin qahramonlarning hamma ishi ham adolatlimi, degan savol qoldiradi."]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${110 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});
;[
["vaqt","Vaqt mashinasi","Gerbert Uells","Fantastika",[
"Bir oqshom ixtirochi olim do‘stlariga vaqt ham uzunlik va kenglik kabi o‘lchov ekanini tushuntiradi. U stol ustiga kichik model qo‘yadi, model ko‘z oldida g‘oyib bo‘ladi. Mehmonlar bunga ishonishni ham, ishonmaslikni ham bilmaydi. Bir haftadan keyin ular yana yig‘ilganda, olim chang va yaraga botgan holda kirib keladi va boshidan o‘tganlarni hikoya qiladi.",
"U mashinasiga o‘tirib, kelajakka yo‘l oladi. Kun va tun tez-tez almashib, binolar paydo bo‘lib yo‘qoladi. Nihoyat sakkiz yuz ming yildan ham uzoq kelajakda to‘xtaydi. Bu yerda bog‘lar, xaroba saroylar va kichik, nafis odamlar bor. Ular eloy deb ataladi, beg‘am yashaydi va deyarli hech narsaga qiziqmaydi.",
"Olim mashinasi yo‘qolganini ko‘rib, vahimaga tushadi. Kimdir uni ulkan haykal poydevori ichiga olib kirgan. Shu kunlarda u suvga cho‘kayotgan Vina ismli eloy qizini qutqaradi. Vina unga bog‘lanib qoladi va gul sovg‘a qiladi. Begona dunyoda bu do‘stlik olim uchun katta tayanch bo‘ladi.",
"Tez orada u yer osti quduqlarida yashaydigan morloklarni topadi. Ular yorug‘likdan qo‘rqadi, mashinalarni ishlatadi va tunda eloylarni ovlaydi. Olim insoniyat ikki turga ajralib ketgan, degan xulosaga keladi. Uningcha, bir guruhning beg‘amligi va boshqasining og‘ir mehnati shu holga olib kelgan.",
"Qurol izlab, olim tashlandiq muzeydan gugurt va temir tayoq topadi. Qaytishda o‘rmonda morloklar hujum qiladi. U yoqqan olov kattalashib, yong‘inga aylanadi va shu to‘s-to‘polonda Vina yo‘qoladi. Keyin haykal eshigi ochiq turganini ko‘radi, mashinaga o‘tirib, zo‘rg‘a qutulib qoladi.",
"U yanada uzoq kelajakda so‘nayotgan quyoshni ko‘radi va ortga qaytadi. Cho‘ntagidagi Vina bergan gullar hikoyasining guvohi bo‘ladi. Ertasiga olim yana safarga ketadi va qaytmaydi. 1895-yilgi bu asar jamiyatdagi tengsizlik va taraqqiyot bahosi haqida o‘ylashga chorlaydi."]],
["oqsoyloq","Oq So‘yloq","Jek London","Sarguzasht",[
"Shimolning qahraton o‘rmonida ikki yo‘lovchi chanada ketmoqda. Ularni och bo‘rilar galasi ta’qib qiladi. Itlar birin-ketin yo‘qoladi, odamlardan biri ham halok bo‘ladi. Ikkinchisi olov yonida so‘nggi kuchi bilan himoyalanib, yordam yetib kelgach omon qoladi. Gala ichida Kichi ismli yarim it, yarim bo‘ri urg‘ochi ham bor edi.",
"Keyinroq Kichi g‘orda bolalaydi. Ochlikdan faqat bitta kulrang bo‘richa tirik qoladi. U dunyoni asta-sekin o‘rganadi: yorug‘lik, qor, ov va xavf bilan tanishadi. Tabiatning qattiq qonuni unga kuchli va ehtiyotkor bo‘lishni o‘rgatadi. Bir kuni ona-bola odamlar qarorgohiga duch keladi.",
"Hindu Kulrang Qunduz Kichini tanib, bo‘richaga Oq So‘yloq deb nom beradi. Boshqa itlar uni yoqtirmaydi, ayniqsa Lip-lip doim hujum qiladi. Oq So‘yloq yolg‘iz va tajovuzkor bo‘lib o‘sadi. U egasiga bo‘ysunadi, chunki odam ovqat va himoya beradi, lekin mehr nimaligini bilmaydi.",
"Keyin u Smit ismli shafqatsiz odam qo‘liga o‘tadi. Yangi egasi uni qafasda saqlab, it urishtirishda ishlatadi va pul topadi. Oq So‘yloq g‘azabga to‘ladi. Bir jangda buldog uning bo‘g‘zidan mahkam tishlaydi. U halok bo‘lishiga oz qolganda, Uidon Skott aralashib, uni qutqaradi.",
"Skott yovvoyi hayvonni sabr bilan o‘ziga o‘rgatadi. Dastlab Oq So‘yloq uning qo‘lini tishlaydi, ammo odam urmaydi. Muloyim ovoz va silashlar asta-sekin ishonch uyg‘otadi. Skott Kaliforniyaga qaytayotganda, it kemaga qochib chiqadi. Egasi uni o‘zi bilan olib ketishga qaror qiladi.",
"Yangi uyda Oq So‘yloq boshqa tartiblarni o‘rganadi. Bir tunda u uyga bostirib kirgan jinoyatchini to‘xtatib, Skottning otasini qutqaradi va og‘ir yaralanadi. Sog‘aygach, butun oila uni qadrlaydi. 1906-yilgi roman muhit va mehr tirik jonni qanday o‘zgartirishini ko‘rsatadi."]],
["anna","Anna Karenina","Lev Tolstoy","Roman",[
"Oblonskiylar uyida janjal: er xotiniga xiyonat qilgan. Uning singlisi Anna Karenina oilani yarashtirish uchun Moskvaga keladi. Vokzalda u yosh zobit Vronskiyni uchratadi. Shu kuni bir ishchi poyezd ostida halok bo‘ladi va Anna buni yomonlik belgisi deb his qiladi.",
"Oblonskiyning do‘sti Levin Kitti ismli qizga turmush taklif qiladi. Kitti Vronskiydan umid qilgani uchun rad etadi. Ammo balda Vronskiy butun e’tiborini Annaga qaratadi. Levin xafa bo‘lib qishlog‘iga qaytadi va yer, mehnat hamda hayot ma’nosi haqida o‘ylashga beriladi.",
"Anna eri Karenin va o‘g‘li Seryoja yashaydigan Peterburgga qaytadi, Vronskiy ham ortidan boradi. Ularning munosabati hammaga ma’lum bo‘la boshlaydi. Karenin obro‘sini o‘ylab, tashqi tartibni saqlashni talab qiladi. Anna esa yolg‘on ichida yashashga chidamaydi.",
"Anna qiz tug‘ib, og‘ir kasal bo‘ladi. Karenin uni va Vronskiyni kechiradi. Keyin Anna Vronskiy bilan ketadi, lekin o‘g‘lidan ajraladi. Kiborlar jamiyati uni rad etadi, Vronskiy esa avvalgidek hamma joyga bora oladi. Bu tengsizlik ayolni tobora qiynaydi.",
"Levin bilan Kitti qayta uchrashib, turmush quradi. Ularning hayotida ham kelishmovchiliklar bor, ammo sabr va mehnat ularni yaqinlashtiradi. Akasining o‘limi va farzand tug‘ilishi Levinni chuqur o‘ylantiradi. Uning yo‘li Annaning taqdiriga qarama-qarshi tasvirlanadi.",
"Anna yolg‘izlik va rashkdan azoblanadi, Vronskiy sevmay qo‘ydi deb o‘ylaydi. Ruhiy iztirob uni vokzaldagi fojiali o‘limga olib keladi. Levin esa ezgulik uchun yashashda ma’no topadi. 1870-yillarda yozilgan roman oila, jamiyat va vijdon haqida."]],
["romeo","Romeo va Juletta","Uilyam Shekspir","Roman",[
"Verona shahrida Montekki va Kapuletti oilalari uzoq vaqtdan beri adovatda. Ko‘chada ularning xizmatkorlari yana urishadi. Hukmdor tinchlikni buzganlarga o‘lim jazosi bilan tahdid qiladi. Montekkilarning o‘g‘li Romeo esa janjaldan uzoqda, javobsiz muhabbat tufayli ma’yus yuradi. Do‘stlari uni chalg‘itmoqchi bo‘ladi.",
"Romeo niqob taqib, Kapulettilar bazmiga kiradi va Julettani ko‘radi. Ikki yosh bir qarashda sevib qoladi. Keyingina ular dushman oilalardan ekanini bilishadi. Tunda Romeo bog‘ga kirib, ayvondagi qiz bilan suhbatlashadi. Ular yashirincha turmush qurishga ahd qiladi.",
"Rohib Lorenso bu nikoh ikki oilani yarashtirar deb umid qiladi va ularni qovushtiradi. Shu kuni Julettaning amakivachchasi Tibalt Romeoni jangga chorlaydi. Romeo rad etadi, do‘sti Merkutsio esa kurashib halok bo‘ladi. G‘azablangan Romeo Tibaltni o‘ldiradi.",
"Hukmdor Romeoni shahardan surgun qiladi. Ota-onasi esa hech narsadan bexabar Julettani Parisga bermoqchi bo‘ladi. Qiz rohibdan yordam so‘raydi. Lorenso unga bir muddat o‘likdek uxlatadigan dori beradi va rejani Romeoga xat orqali yetkazishni va’da qiladi.",
"Juletta dorini ichadi, oilasi uni vafot etdi deb o‘ylab, sag‘anaga qo‘yadi. Xat tarqalgan kasallik sababli Romeoga yetib bormaydi. U faqat sevgilisining o‘limi haqida eshitadi. Zahar sotib olib, Veronaga qaytadi va sag‘anada Julettaning yonida hayotdan ko‘z yumadi.",
"Juletta uyg‘onib, Romeoni o‘lik holda ko‘radi va u ham yashashni davom ettirmaydi. Farzandlaridan ayrilgan ikki oila nihoyat yarashadi. XVI asr oxirida yozilgan bu fojia kattalarning adovati yoshlarga qanday zarar yetkazishini ko‘rsatadi."]],
["ayollar","Kichik ayollar","Luiza Mey Olkott","Roman",[
"Urush davrida Marchlar oilasi kamtar yashaydi. Ota frontda, onasi to‘rt qizini tarbiyalaydi. Meg chiroyli narsalarni orzu qiladi, Jo yozuvchi bo‘lmoqchi, Bet musiqani sevadi, Emi esa rasm chizadi. Qizlar sovg‘asiz bayramdan noliydi, ammo pullarini onasiga atab sarflashga qaror qiladi.",
"Qo‘shni uyda boy janob Lorens va uning nabirasi Lori yashaydi. Jo ziyofatda Lori bilan tanishib, tez do‘stlashadi. Keyin butun oila unga qadrdon bo‘lib qoladi. Tortinchoq Bet keksa Lorens uyidagi pianinoni chalishga boradi va undan qimmatli sovg‘a oladi.",
"Opa-singillar har doim ham kelishmaydi. Jahli chiqqan Emi Joning qo‘lyozmasini yoqib yuboradi. Jo kechirishni istamaydi. Ertasiga Emi muz yorilib, suvga tushadi. Jo singlisini qutqarishga yordam berib, g‘azabi qanchalik xavfli bo‘lishi mumkinligini anglaydi.",
"Otaning kasalligi haqida xabar kelganda, onasi yo‘lga chiqadi. Pul yetkazish uchun Jo sochini sotadi. Bet kambag‘al oilaga qarab yurib, o‘zi ham og‘ir kasallikka chalinadi. Qizlar birgalikda qiyin kunlarni yengadi. Bet tuzaladi, ota ham uyga qaytadi.",
"Yillar o‘tib, Meg sodda va mehnatkash Jonga turmushga chiqadi. Jo hikoyalar yozadi va Lorining taklifini rad etadi. Emi Yevropaga borib san’at o‘rganadi. Sog‘lig‘i zaiflashgan Bet vafot etadi. Uning o‘limi oilani chuqur qayg‘uga soladi.",
"Lori va Emi turmush quradi. Jo professor Baer bilan baxt topib, maktab ochadi. 1868–1869-yillarda chop etilgan bu asar oila, mehnat va o‘z yo‘lini tanlash haqida. O‘ylab ko‘ring: to‘rt opa-singildan qaysi biri sizga ko‘proq o‘xshaydi?"]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${150 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="28" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});;[
["vaqt","Vaqt mashinasi","Gerbert Uells","Fantastika",[
"Bir oqshom ixtirochi olim do‘stlariga vaqt ham uzunlik va kenglik kabi o‘lchov ekanini tushuntiradi. U stol ustiga kichik model qo‘yadi, model ko‘z oldida g‘oyib bo‘ladi. Mehmonlar bunga ishonishni ham, ishonmaslikni ham bilmaydi. Bir haftadan keyin ular yana yig‘ilganda, olim chang va yaraga botgan holda kirib keladi va boshidan o‘tganlarni hikoya qiladi.",
"U mashinasiga o‘tirib, kelajakka yo‘l oladi. Kun va tun tez-tez almashib, binolar paydo bo‘lib yo‘qoladi. Nihoyat sakkiz yuz ming yildan ham uzoq kelajakda to‘xtaydi. Bu yerda bog‘lar, xaroba saroylar va kichik, nafis odamlar bor. Ular eloy deb ataladi, beg‘am yashaydi va deyarli hech narsaga qiziqmaydi.",
"Olim mashinasi yo‘qolganini ko‘rib, vahimaga tushadi. Kimdir uni ulkan haykal poydevori ichiga olib kirgan. Shu kunlarda u suvga cho‘kayotgan Vina ismli eloy qizini qutqaradi. Vina unga bog‘lanib qoladi va gul sovg‘a qiladi. Begona dunyoda bu do‘stlik olim uchun katta tayanch bo‘ladi.",
"Tez orada u yer osti quduqlarida yashaydigan morloklarni topadi. Ular yorug‘likdan qo‘rqadi, mashinalarni ishlatadi va tunda eloylarni ovlaydi. Olim insoniyat ikki turga ajralib ketgan, degan xulosaga keladi. Uningcha, bir guruhning beg‘amligi va boshqasining og‘ir mehnati shu holga olib kelgan.",
"Qurol izlab, olim tashlandiq muzeydan gugurt va temir tayoq topadi. Qaytishda o‘rmonda morloklar hujum qiladi. U yoqqan olov kattalashib, yong‘inga aylanadi va shu to‘s-to‘polonda Vina yo‘qoladi. Keyin haykal eshigi ochiq turganini ko‘radi, mashinaga o‘tirib, zo‘rg‘a qutulib qoladi.",
"U yanada uzoq kelajakda so‘nayotgan quyoshni ko‘radi va ortga qaytadi. Cho‘ntagidagi Vina bergan gullar hikoyasining guvohi bo‘ladi. Ertasiga olim yana safarga ketadi va qaytmaydi. 1895-yilgi bu asar jamiyatdagi tengsizlik va taraqqiyot bahosi haqida o‘ylashga chorlaydi."]],
["oqsoyloq","Oq So‘yloq","Jek London","Sarguzasht",[
"Shimolning qahraton o‘rmonida ikki yo‘lovchi chanada ketmoqda. Ularni och bo‘rilar galasi ta’qib qiladi. Itlar birin-ketin yo‘qoladi, odamlardan biri ham halok bo‘ladi. Ikkinchisi olov yonida so‘nggi kuchi bilan himoyalanib, yordam yetib kelgach omon qoladi. Gala ichida Kichi ismli yarim it, yarim bo‘ri urg‘ochi ham bor edi.",
"Keyinroq Kichi g‘orda bolalaydi. Ochlikdan faqat bitta kulrang bo‘richa tirik qoladi. U dunyoni asta-sekin o‘rganadi: yorug‘lik, qor, ov va xavf bilan tanishadi. Tabiatning qattiq qonuni unga kuchli va ehtiyotkor bo‘lishni o‘rgatadi. Bir kuni ona-bola odamlar qarorgohiga duch keladi.",
"Hindu Kulrang Qunduz Kichini tanib, bo‘richaga Oq So‘yloq deb nom beradi. Boshqa itlar uni yoqtirmaydi, ayniqsa Lip-lip doim hujum qiladi. Oq So‘yloq yolg‘iz va tajovuzkor bo‘lib o‘sadi. U egasiga bo‘ysunadi, chunki odam ovqat va himoya beradi, lekin mehr nimaligini bilmaydi.",
"Keyin u Smit ismli shafqatsiz odam qo‘liga o‘tadi. Yangi egasi uni qafasda saqlab, it urishtirishda ishlatadi va pul topadi. Oq So‘yloq g‘azabga to‘ladi. Bir jangda buldog uning bo‘g‘zidan mahkam tishlaydi. U halok bo‘lishiga oz qolganda, Uidon Skott aralashib, uni qutqaradi.",
"Skott yovvoyi hayvonni sabr bilan o‘ziga o‘rgatadi. Dastlab Oq So‘yloq uning qo‘lini tishlaydi, ammo odam urmaydi. Muloyim ovoz va silashlar asta-sekin ishonch uyg‘otadi. Skott Kaliforniyaga qaytayotganda, it kemaga qochib chiqadi. Egasi uni o‘zi bilan olib ketishga qaror qiladi.",
"Yangi uyda Oq So‘yloq boshqa tartiblarni o‘rganadi. Bir tunda u uyga bostirib kirgan jinoyatchini to‘xtatib, Skottning otasini qutqaradi va og‘ir yaralanadi. Sog‘aygach, butun oila uni qadrlaydi. 1906-yilgi roman muhit va mehr tirik jonni qanday o‘zgartirishini ko‘rsatadi."]],
["anna","Anna Karenina","Lev Tolstoy","Roman",[
"Oblonskiylar uyida janjal: er xotiniga xiyonat qilgan. Uning singlisi Anna Karenina oilani yarashtirish uchun Moskvaga keladi. Vokzalda u yosh zobit Vronskiyni uchratadi. Shu kuni bir ishchi poyezd ostida halok bo‘ladi va Anna buni yomonlik belgisi deb his qiladi.",
"Oblonskiyning do‘sti Levin Kitti ismli qizga turmush taklif qiladi. Kitti Vronskiydan umid qilgani uchun rad etadi. Ammo balda Vronskiy butun e’tiborini Annaga qaratadi. Levin xafa bo‘lib qishlog‘iga qaytadi va yer, mehnat hamda hayot ma’nosi haqida o‘ylashga beriladi.",
"Anna eri Karenin va o‘g‘li Seryoja yashaydigan Peterburgga qaytadi, Vronskiy ham ortidan boradi. Ularning munosabati hammaga ma’lum bo‘la boshlaydi. Karenin obro‘sini o‘ylab, tashqi tartibni saqlashni talab qiladi. Anna esa yolg‘on ichida yashashga chidamaydi.",
"Anna qiz tug‘ib, og‘ir kasal bo‘ladi. Karenin uni va Vronskiyni kechiradi. Keyin Anna Vronskiy bilan ketadi, lekin o‘g‘lidan ajraladi. Kiborlar jamiyati uni rad etadi, Vronskiy esa avvalgidek hamma joyga bora oladi. Bu tengsizlik ayolni tobora qiynaydi.",
"Levin bilan Kitti qayta uchrashib, turmush quradi. Ularning hayotida ham kelishmovchiliklar bor, ammo sabr va mehnat ularni yaqinlashtiradi. Akasining o‘limi va farzand tug‘ilishi Levinni chuqur o‘ylantiradi. Uning yo‘li Annaning taqdiriga qarama-qarshi tasvirlanadi.",
"Anna yolg‘izlik va rashkdan azoblanadi, Vronskiy sevmay qo‘ydi deb o‘ylaydi. Ruhiy iztirob uni vokzaldagi fojiali o‘limga olib keladi. Levin esa ezgulik uchun yashashda ma’no topadi. 1870-yillarda yozilgan roman oila, jamiyat va vijdon haqida."]],
["romeo","Romeo va Juletta","Uilyam Shekspir","Roman",[
"Verona shahrida Montekki va Kapuletti oilalari uzoq vaqtdan beri adovatda. Ko‘chada ularning xizmatkorlari yana urishadi. Hukmdor tinchlikni buzganlarga o‘lim jazosi bilan tahdid qiladi. Montekkilarning o‘g‘li Romeo esa janjaldan uzoqda, javobsiz muhabbat tufayli ma’yus yuradi. Do‘stlari uni chalg‘itmoqchi bo‘ladi.",
"Romeo niqob taqib, Kapulettilar bazmiga kiradi va Julettani ko‘radi. Ikki yosh bir qarashda sevib qoladi. Keyingina ular dushman oilalardan ekanini bilishadi. Tunda Romeo bog‘ga kirib, ayvondagi qiz bilan suhbatlashadi. Ular yashirincha turmush qurishga ahd qiladi.",
"Rohib Lorenso bu nikoh ikki oilani yarashtirar deb umid qiladi va ularni qovushtiradi. Shu kuni Julettaning amakivachchasi Tibalt Romeoni jangga chorlaydi. Romeo rad etadi, do‘sti Merkutsio esa kurashib halok bo‘ladi. G‘azablangan Romeo Tibaltni o‘ldiradi.",
"Hukmdor Romeoni shahardan surgun qiladi. Ota-onasi esa hech narsadan bexabar Julettani Parisga bermoqchi bo‘ladi. Qiz rohibdan yordam so‘raydi. Lorenso unga bir muddat o‘likdek uxlatadigan dori beradi va rejani Romeoga xat orqali yetkazishni va’da qiladi.",
"Juletta dorini ichadi, oilasi uni vafot etdi deb o‘ylab, sag‘anaga qo‘yadi. Xat tarqalgan kasallik sababli Romeoga yetib bormaydi. U faqat sevgilisining o‘limi haqida eshitadi. Zahar sotib olib, Veronaga qaytadi va sag‘anada Julettaning yonida hayotdan ko‘z yumadi.",
"Juletta uyg‘onib, Romeoni o‘lik holda ko‘radi va u ham yashashni davom ettirmaydi. Farzandlaridan ayrilgan ikki oila nihoyat yarashadi. XVI asr oxirida yozilgan bu fojia kattalarning adovati yoshlarga qanday zarar yetkazishini ko‘rsatadi."]],
["ayollar","Kichik ayollar","Luiza Mey Olkott","Roman",[
"Urush davrida Marchlar oilasi kamtar yashaydi. Ota frontda, onasi to‘rt qizini tarbiyalaydi. Meg chiroyli narsalarni orzu qiladi, Jo yozuvchi bo‘lmoqchi, Bet musiqani sevadi, Emi esa rasm chizadi. Qizlar sovg‘asiz bayramdan noliydi, ammo pullarini onasiga atab sarflashga qaror qiladi.",
"Qo‘shni uyda boy janob Lorens va uning nabirasi Lori yashaydi. Jo ziyofatda Lori bilan tanishib, tez do‘stlashadi. Keyin butun oila unga qadrdon bo‘lib qoladi. Tortinchoq Bet keksa Lorens uyidagi pianinoni chalishga boradi va undan qimmatli sovg‘a oladi.",
"Opa-singillar har doim ham kelishmaydi. Jahli chiqqan Emi Joning qo‘lyozmasini yoqib yuboradi. Jo kechirishni istamaydi. Ertasiga Emi muz yorilib, suvga tushadi. Jo singlisini qutqarishga yordam berib, g‘azabi qanchalik xavfli bo‘lishi mumkinligini anglaydi.",
"Otaning kasalligi haqida xabar kelganda, onasi yo‘lga chiqadi. Pul yetkazish uchun Jo sochini sotadi. Bet kambag‘al oilaga qarab yurib, o‘zi ham og‘ir kasallikka chalinadi. Qizlar birgalikda qiyin kunlarni yengadi. Bet tuzaladi, ota ham uyga qaytadi.",
"Yillar o‘tib, Meg sodda va mehnatkash Jonga turmushga chiqadi. Jo hikoyalar yozadi va Lorining taklifini rad etadi. Emi Yevropaga borib san’at o‘rganadi. Sog‘lig‘i zaiflashgan Bet vafot etadi. Uning o‘limi oilani chuqur qayg‘uga soladi.",
"Lori va Emi turmush quradi. Jo professor Baer bilan baxt topib, maktab ochadi. 1868–1869-yillarda chop etilgan bu asar oila, mehnat va o‘z yo‘lini tanlash haqida. O‘ylab ko‘ring: to‘rt opa-singildan qaysi biri sizga ko‘proq o‘xshaydi?"]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${150 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="28" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});v;[
["vaqt","Vaqt mashinasi","Gerbert Uells","Fantastika",[
"Bir oqshom ixtirochi olim do‘stlariga vaqt ham uzunlik va kenglik kabi o‘lchov ekanini tushuntiradi. U stol ustiga kichik model qo‘yadi, model ko‘z oldida g‘oyib bo‘ladi. Mehmonlar bunga ishonishni ham, ishonmaslikni ham bilmaydi. Bir haftadan keyin ular yana yig‘ilganda, olim chang va yaraga botgan holda kirib keladi va boshidan o‘tganlarni hikoya qiladi.",
"U mashinasiga o‘tirib, kelajakka yo‘l oladi. Kun va tun tez-tez almashib, binolar paydo bo‘lib yo‘qoladi. Nihoyat sakkiz yuz ming yildan ham uzoq kelajakda to‘xtaydi. Bu yerda bog‘lar, xaroba saroylar va kichik, nafis odamlar bor. Ular eloy deb ataladi, beg‘am yashaydi va deyarli hech narsaga qiziqmaydi.",
"Olim mashinasi yo‘qolganini ko‘rib, vahimaga tushadi. Kimdir uni ulkan haykal poydevori ichiga olib kirgan. Shu kunlarda u suvga cho‘kayotgan Vina ismli eloy qizini qutqaradi. Vina unga bog‘lanib qoladi va gul sovg‘a qiladi. Begona dunyoda bu do‘stlik olim uchun katta tayanch bo‘ladi.",
"Tez orada u yer osti quduqlarida yashaydigan morloklarni topadi. Ular yorug‘likdan qo‘rqadi, mashinalarni ishlatadi va tunda eloylarni ovlaydi. Olim insoniyat ikki turga ajralib ketgan, degan xulosaga keladi. Uningcha, bir guruhning beg‘amligi va boshqasining og‘ir mehnati shu holga olib kelgan.",
"Qurol izlab, olim tashlandiq muzeydan gugurt va temir tayoq topadi. Qaytishda o‘rmonda morloklar hujum qiladi. U yoqqan olov kattalashib, yong‘inga aylanadi va shu to‘s-to‘polonda Vina yo‘qoladi. Keyin haykal eshigi ochiq turganini ko‘radi, mashinaga o‘tirib, zo‘rg‘a qutulib qoladi.",
"U yanada uzoq kelajakda so‘nayotgan quyoshni ko‘radi va ortga qaytadi. Cho‘ntagidagi Vina bergan gullar hikoyasining guvohi bo‘ladi. Ertasiga olim yana safarga ketadi va qaytmaydi. 1895-yilgi bu asar jamiyatdagi tengsizlik va taraqqiyot bahosi haqida o‘ylashga chorlaydi."]],
["oqsoyloq","Oq So‘yloq","Jek London","Sarguzasht",[
"Shimolning qahraton o‘rmonida ikki yo‘lovchi chanada ketmoqda. Ularni och bo‘rilar galasi ta’qib qiladi. Itlar birin-ketin yo‘qoladi, odamlardan biri ham halok bo‘ladi. Ikkinchisi olov yonida so‘nggi kuchi bilan himoyalanib, yordam yetib kelgach omon qoladi. Gala ichida Kichi ismli yarim it, yarim bo‘ri urg‘ochi ham bor edi.",
"Keyinroq Kichi g‘orda bolalaydi. Ochlikdan faqat bitta kulrang bo‘richa tirik qoladi. U dunyoni asta-sekin o‘rganadi: yorug‘lik, qor, ov va xavf bilan tanishadi. Tabiatning qattiq qonuni unga kuchli va ehtiyotkor bo‘lishni o‘rgatadi. Bir kuni ona-bola odamlar qarorgohiga duch keladi.",
"Hindu Kulrang Qunduz Kichini tanib, bo‘richaga Oq So‘yloq deb nom beradi. Boshqa itlar uni yoqtirmaydi, ayniqsa Lip-lip doim hujum qiladi. Oq So‘yloq yolg‘iz va tajovuzkor bo‘lib o‘sadi. U egasiga bo‘ysunadi, chunki odam ovqat va himoya beradi, lekin mehr nimaligini bilmaydi.",
"Keyin u Smit ismli shafqatsiz odam qo‘liga o‘tadi. Yangi egasi uni qafasda saqlab, it urishtirishda ishlatadi va pul topadi. Oq So‘yloq g‘azabga to‘ladi. Bir jangda buldog uning bo‘g‘zidan mahkam tishlaydi. U halok bo‘lishiga oz qolganda, Uidon Skott aralashib, uni qutqaradi.",
"Skott yovvoyi hayvonni sabr bilan o‘ziga o‘rgatadi. Dastlab Oq So‘yloq uning qo‘lini tishlaydi, ammo odam urmaydi. Muloyim ovoz va silashlar asta-sekin ishonch uyg‘otadi. Skott Kaliforniyaga qaytayotganda, it kemaga qochib chiqadi. Egasi uni o‘zi bilan olib ketishga qaror qiladi.",
"Yangi uyda Oq So‘yloq boshqa tartiblarni o‘rganadi. Bir tunda u uyga bostirib kirgan jinoyatchini to‘xtatib, Skottning otasini qutqaradi va og‘ir yaralanadi. Sog‘aygach, butun oila uni qadrlaydi. 1906-yilgi roman muhit va mehr tirik jonni qanday o‘zgartirishini ko‘rsatadi."]],
["anna","Anna Karenina","Lev Tolstoy","Roman",[
"Oblonskiylar uyida janjal: er xotiniga xiyonat qilgan. Uning singlisi Anna Karenina oilani yarashtirish uchun Moskvaga keladi. Vokzalda u yosh zobit Vronskiyni uchratadi. Shu kuni bir ishchi poyezd ostida halok bo‘ladi va Anna buni yomonlik belgisi deb his qiladi.",
"Oblonskiyning do‘sti Levin Kitti ismli qizga turmush taklif qiladi. Kitti Vronskiydan umid qilgani uchun rad etadi. Ammo balda Vronskiy butun e’tiborini Annaga qaratadi. Levin xafa bo‘lib qishlog‘iga qaytadi va yer, mehnat hamda hayot ma’nosi haqida o‘ylashga beriladi.",
"Anna eri Karenin va o‘g‘li Seryoja yashaydigan Peterburgga qaytadi, Vronskiy ham ortidan boradi. Ularning munosabati hammaga ma’lum bo‘la boshlaydi. Karenin obro‘sini o‘ylab, tashqi tartibni saqlashni talab qiladi. Anna esa yolg‘on ichida yashashga chidamaydi.",
"Anna qiz tug‘ib, og‘ir kasal bo‘ladi. Karenin uni va Vronskiyni kechiradi. Keyin Anna Vronskiy bilan ketadi, lekin o‘g‘lidan ajraladi. Kiborlar jamiyati uni rad etadi, Vronskiy esa avvalgidek hamma joyga bora oladi. Bu tengsizlik ayolni tobora qiynaydi.",
"Levin bilan Kitti qayta uchrashib, turmush quradi. Ularning hayotida ham kelishmovchiliklar bor, ammo sabr va mehnat ularni yaqinlashtiradi. Akasining o‘limi va farzand tug‘ilishi Levinni chuqur o‘ylantiradi. Uning yo‘li Annaning taqdiriga qarama-qarshi tasvirlanadi.",
"Anna yolg‘izlik va rashkdan azoblanadi, Vronskiy sevmay qo‘ydi deb o‘ylaydi. Ruhiy iztirob uni vokzaldagi fojiali o‘limga olib keladi. Levin esa ezgulik uchun yashashda ma’no topadi. 1870-yillarda yozilgan roman oila, jamiyat va vijdon haqida."]],
["romeo","Romeo va Juletta","Uilyam Shekspir","Roman",[
"Verona shahrida Montekki va Kapuletti oilalari uzoq vaqtdan beri adovatda. Ko‘chada ularning xizmatkorlari yana urishadi. Hukmdor tinchlikni buzganlarga o‘lim jazosi bilan tahdid qiladi. Montekkilarning o‘g‘li Romeo esa janjaldan uzoqda, javobsiz muhabbat tufayli ma’yus yuradi. Do‘stlari uni chalg‘itmoqchi bo‘ladi.",
"Romeo niqob taqib, Kapulettilar bazmiga kiradi va Julettani ko‘radi. Ikki yosh bir qarashda sevib qoladi. Keyingina ular dushman oilalardan ekanini bilishadi. Tunda Romeo bog‘ga kirib, ayvondagi qiz bilan suhbatlashadi. Ular yashirincha turmush qurishga ahd qiladi.",
"Rohib Lorenso bu nikoh ikki oilani yarashtirar deb umid qiladi va ularni qovushtiradi. Shu kuni Julettaning amakivachchasi Tibalt Romeoni jangga chorlaydi. Romeo rad etadi, do‘sti Merkutsio esa kurashib halok bo‘ladi. G‘azablangan Romeo Tibaltni o‘ldiradi.",
"Hukmdor Romeoni shahardan surgun qiladi. Ota-onasi esa hech narsadan bexabar Julettani Parisga bermoqchi bo‘ladi. Qiz rohibdan yordam so‘raydi. Lorenso unga bir muddat o‘likdek uxlatadigan dori beradi va rejani Romeoga xat orqali yetkazishni va’da qiladi.",
"Juletta dorini ichadi, oilasi uni vafot etdi deb o‘ylab, sag‘anaga qo‘yadi. Xat tarqalgan kasallik sababli Romeoga yetib bormaydi. U faqat sevgilisining o‘limi haqida eshitadi. Zahar sotib olib, Veronaga qaytadi va sag‘anada Julettaning yonida hayotdan ko‘z yumadi.",
"Juletta uyg‘onib, Romeoni o‘lik holda ko‘radi va u ham yashashni davom ettirmaydi. Farzandlaridan ayrilgan ikki oila nihoyat yarashadi. XVI asr oxirida yozilgan bu fojia kattalarning adovati yoshlarga qanday zarar yetkazishini ko‘rsatadi."]],
["ayollar","Kichik ayollar","Luiza Mey Olkott","Roman",[
"Urush davrida Marchlar oilasi kamtar yashaydi. Ota frontda, onasi to‘rt qizini tarbiyalaydi. Meg chiroyli narsalarni orzu qiladi, Jo yozuvchi bo‘lmoqchi, Bet musiqani sevadi, Emi esa rasm chizadi. Qizlar sovg‘asiz bayramdan noliydi, ammo pullarini onasiga atab sarflashga qaror qiladi.",
"Qo‘shni uyda boy janob Lorens va uning nabirasi Lori yashaydi. Jo ziyofatda Lori bilan tanishib, tez do‘stlashadi. Keyin butun oila unga qadrdon bo‘lib qoladi. Tortinchoq Bet keksa Lorens uyidagi pianinoni chalishga boradi va undan qimmatli sovg‘a oladi.",
"Opa-singillar har doim ham kelishmaydi. Jahli chiqqan Emi Joning qo‘lyozmasini yoqib yuboradi. Jo kechirishni istamaydi. Ertasiga Emi muz yorilib, suvga tushadi. Jo singlisini qutqarishga yordam berib, g‘azabi qanchalik xavfli bo‘lishi mumkinligini anglaydi.",
"Otaning kasalligi haqida xabar kelganda, onasi yo‘lga chiqadi. Pul yetkazish uchun Jo sochini sotadi. Bet kambag‘al oilaga qarab yurib, o‘zi ham og‘ir kasallikka chalinadi. Qizlar birgalikda qiyin kunlarni yengadi. Bet tuzaladi, ota ham uyga qaytadi.",
"Yillar o‘tib, Meg sodda va mehnatkash Jonga turmushga chiqadi. Jo hikoyalar yozadi va Lorining taklifini rad etadi. Emi Yevropaga borib san’at o‘rganadi. Sog‘lig‘i zaiflashgan Bet vafot etadi. Uning o‘limi oilani chuqur qayg‘uga soladi.",
"Lori va Emi turmush quradi. Jo professor Baer bilan baxt topib, maktab ochadi. 1868–1869-yillarda chop etilgan bu asar oila, mehnat va o‘z yo‘lini tanlash haqida. O‘ylab ko‘ring: to‘rt opa-singildan qaysi biri sizga ko‘proq o‘xshaydi?"]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${150 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="28" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});;[
["vaqt","Vaqt mashinasi","Gerbert Uells","Fantastika",[
"Bir oqshom ixtirochi olim do‘stlariga vaqt ham uzunlik va kenglik kabi o‘lchov ekanini tushuntiradi. U stol ustiga kichik model qo‘yadi, model ko‘z oldida g‘oyib bo‘ladi. Mehmonlar bunga ishonishni ham, ishonmaslikni ham bilmaydi. Bir haftadan keyin ular yana yig‘ilganda, olim chang va yaraga botgan holda kirib keladi va boshidan o‘tganlarni hikoya qiladi.",
"U mashinasiga o‘tirib, kelajakka yo‘l oladi. Kun va tun tez-tez almashib, binolar paydo bo‘lib yo‘qoladi. Nihoyat sakkiz yuz ming yildan ham uzoq kelajakda to‘xtaydi. Bu yerda bog‘lar, xaroba saroylar va kichik, nafis odamlar bor. Ular eloy deb ataladi, beg‘am yashaydi va deyarli hech narsaga qiziqmaydi.",
"Olim mashinasi yo‘qolganini ko‘rib, vahimaga tushadi. Kimdir uni ulkan haykal poydevori ichiga olib kirgan. Shu kunlarda u suvga cho‘kayotgan Vina ismli eloy qizini qutqaradi. Vina unga bog‘lanib qoladi va gul sovg‘a qiladi. Begona dunyoda bu do‘stlik olim uchun katta tayanch bo‘ladi.",
"Tez orada u yer osti quduqlarida yashaydigan morloklarni topadi. Ular yorug‘likdan qo‘rqadi, mashinalarni ishlatadi va tunda eloylarni ovlaydi. Olim insoniyat ikki turga ajralib ketgan, degan xulosaga keladi. Uningcha, bir guruhning beg‘amligi va boshqasining og‘ir mehnati shu holga olib kelgan.",
"Qurol izlab, olim tashlandiq muzeydan gugurt va temir tayoq topadi. Qaytishda o‘rmonda morloklar hujum qiladi. U yoqqan olov kattalashib, yong‘inga aylanadi va shu to‘s-to‘polonda Vina yo‘qoladi. Keyin haykal eshigi ochiq turganini ko‘radi, mashinaga o‘tirib, zo‘rg‘a qutulib qoladi.",
"U yanada uzoq kelajakda so‘nayotgan quyoshni ko‘radi va ortga qaytadi. Cho‘ntagidagi Vina bergan gullar hikoyasining guvohi bo‘ladi. Ertasiga olim yana safarga ketadi va qaytmaydi. 1895-yilgi bu asar jamiyatdagi tengsizlik va taraqqiyot bahosi haqida o‘ylashga chorlaydi."]],
["oqsoyloq","Oq So‘yloq","Jek London","Sarguzasht",[
"Shimolning qahraton o‘rmonida ikki yo‘lovchi chanada ketmoqda. Ularni och bo‘rilar galasi ta’qib qiladi. Itlar birin-ketin yo‘qoladi, odamlardan biri ham halok bo‘ladi. Ikkinchisi olov yonida so‘nggi kuchi bilan himoyalanib, yordam yetib kelgach omon qoladi. Gala ichida Kichi ismli yarim it, yarim bo‘ri urg‘ochi ham bor edi.",
"Keyinroq Kichi g‘orda bolalaydi. Ochlikdan faqat bitta kulrang bo‘richa tirik qoladi. U dunyoni asta-sekin o‘rganadi: yorug‘lik, qor, ov va xavf bilan tanishadi. Tabiatning qattiq qonuni unga kuchli va ehtiyotkor bo‘lishni o‘rgatadi. Bir kuni ona-bola odamlar qarorgohiga duch keladi.",
"Hindu Kulrang Qunduz Kichini tanib, bo‘richaga Oq So‘yloq deb nom beradi. Boshqa itlar uni yoqtirmaydi, ayniqsa Lip-lip doim hujum qiladi. Oq So‘yloq yolg‘iz va tajovuzkor bo‘lib o‘sadi. U egasiga bo‘ysunadi, chunki odam ovqat va himoya beradi, lekin mehr nimaligini bilmaydi.",
"Keyin u Smit ismli shafqatsiz odam qo‘liga o‘tadi. Yangi egasi uni qafasda saqlab, it urishtirishda ishlatadi va pul topadi. Oq So‘yloq g‘azabga to‘ladi. Bir jangda buldog uning bo‘g‘zidan mahkam tishlaydi. U halok bo‘lishiga oz qolganda, Uidon Skott aralashib, uni qutqaradi.",
"Skott yovvoyi hayvonni sabr bilan o‘ziga o‘rgatadi. Dastlab Oq So‘yloq uning qo‘lini tishlaydi, ammo odam urmaydi. Muloyim ovoz va silashlar asta-sekin ishonch uyg‘otadi. Skott Kaliforniyaga qaytayotganda, it kemaga qochib chiqadi. Egasi uni o‘zi bilan olib ketishga qaror qiladi.",
"Yangi uyda Oq So‘yloq boshqa tartiblarni o‘rganadi. Bir tunda u uyga bostirib kirgan jinoyatchini to‘xtatib, Skottning otasini qutqaradi va og‘ir yaralanadi. Sog‘aygach, butun oila uni qadrlaydi. 1906-yilgi roman muhit va mehr tirik jonni qanday o‘zgartirishini ko‘rsatadi."]],
["anna","Anna Karenina","Lev Tolstoy","Roman",[
"Oblonskiylar uyida janjal: er xotiniga xiyonat qilgan. Uning singlisi Anna Karenina oilani yarashtirish uchun Moskvaga keladi. Vokzalda u yosh zobit Vronskiyni uchratadi. Shu kuni bir ishchi poyezd ostida halok bo‘ladi va Anna buni yomonlik belgisi deb his qiladi.",
"Oblonskiyning do‘sti Levin Kitti ismli qizga turmush taklif qiladi. Kitti Vronskiydan umid qilgani uchun rad etadi. Ammo balda Vronskiy butun e’tiborini Annaga qaratadi. Levin xafa bo‘lib qishlog‘iga qaytadi va yer, mehnat hamda hayot ma’nosi haqida o‘ylashga beriladi.",
"Anna eri Karenin va o‘g‘li Seryoja yashaydigan Peterburgga qaytadi, Vronskiy ham ortidan boradi. Ularning munosabati hammaga ma’lum bo‘la boshlaydi. Karenin obro‘sini o‘ylab, tashqi tartibni saqlashni talab qiladi. Anna esa yolg‘on ichida yashashga chidamaydi.",
"Anna qiz tug‘ib, og‘ir kasal bo‘ladi. Karenin uni va Vronskiyni kechiradi. Keyin Anna Vronskiy bilan ketadi, lekin o‘g‘lidan ajraladi. Kiborlar jamiyati uni rad etadi, Vronskiy esa avvalgidek hamma joyga bora oladi. Bu tengsizlik ayolni tobora qiynaydi.",
"Levin bilan Kitti qayta uchrashib, turmush quradi. Ularning hayotida ham kelishmovchiliklar bor, ammo sabr va mehnat ularni yaqinlashtiradi. Akasining o‘limi va farzand tug‘ilishi Levinni chuqur o‘ylantiradi. Uning yo‘li Annaning taqdiriga qarama-qarshi tasvirlanadi.",
"Anna yolg‘izlik va rashkdan azoblanadi, Vronskiy sevmay qo‘ydi deb o‘ylaydi. Ruhiy iztirob uni vokzaldagi fojiali o‘limga olib keladi. Levin esa ezgulik uchun yashashda ma’no topadi. 1870-yillarda yozilgan roman oila, jamiyat va vijdon haqida."]],
["romeo","Romeo va Juletta","Uilyam Shekspir","Roman",[
"Verona shahrida Montekki va Kapuletti oilalari uzoq vaqtdan beri adovatda. Ko‘chada ularning xizmatkorlari yana urishadi. Hukmdor tinchlikni buzganlarga o‘lim jazosi bilan tahdid qiladi. Montekkilarning o‘g‘li Romeo esa janjaldan uzoqda, javobsiz muhabbat tufayli ma’yus yuradi. Do‘stlari uni chalg‘itmoqchi bo‘ladi.",
"Romeo niqob taqib, Kapulettilar bazmiga kiradi va Julettani ko‘radi. Ikki yosh bir qarashda sevib qoladi. Keyingina ular dushman oilalardan ekanini bilishadi. Tunda Romeo bog‘ga kirib, ayvondagi qiz bilan suhbatlashadi. Ular yashirincha turmush qurishga ahd qiladi.",
"Rohib Lorenso bu nikoh ikki oilani yarashtirar deb umid qiladi va ularni qovushtiradi. Shu kuni Julettaning amakivachchasi Tibalt Romeoni jangga chorlaydi. Romeo rad etadi, do‘sti Merkutsio esa kurashib halok bo‘ladi. G‘azablangan Romeo Tibaltni o‘ldiradi.",
"Hukmdor Romeoni shahardan surgun qiladi. Ota-onasi esa hech narsadan bexabar Julettani Parisga bermoqchi bo‘ladi. Qiz rohibdan yordam so‘raydi. Lorenso unga bir muddat o‘likdek uxlatadigan dori beradi va rejani Romeoga xat orqali yetkazishni va’da qiladi.",
"Juletta dorini ichadi, oilasi uni vafot etdi deb o‘ylab, sag‘anaga qo‘yadi. Xat tarqalgan kasallik sababli Romeoga yetib bormaydi. U faqat sevgilisining o‘limi haqida eshitadi. Zahar sotib olib, Veronaga qaytadi va sag‘anada Julettaning yonida hayotdan ko‘z yumadi.",
"Juletta uyg‘onib, Romeoni o‘lik holda ko‘radi va u ham yashashni davom ettirmaydi. Farzandlaridan ayrilgan ikki oila nihoyat yarashadi. XVI asr oxirida yozilgan bu fojia kattalarning adovati yoshlarga qanday zarar yetkazishini ko‘rsatadi."]],
["ayollar","Kichik ayollar","Luiza Mey Olkott","Roman",[
"Urush davrida Marchlar oilasi kamtar yashaydi. Ota frontda, onasi to‘rt qizini tarbiyalaydi. Meg chiroyli narsalarni orzu qiladi, Jo yozuvchi bo‘lmoqchi, Bet musiqani sevadi, Emi esa rasm chizadi. Qizlar sovg‘asiz bayramdan noliydi, ammo pullarini onasiga atab sarflashga qaror qiladi.",
"Qo‘shni uyda boy janob Lorens va uning nabirasi Lori yashaydi. Jo ziyofatda Lori bilan tanishib, tez do‘stlashadi. Keyin butun oila unga qadrdon bo‘lib qoladi. Tortinchoq Bet keksa Lorens uyidagi pianinoni chalishga boradi va undan qimmatli sovg‘a oladi.",
"Opa-singillar har doim ham kelishmaydi. Jahli chiqqan Emi Joning qo‘lyozmasini yoqib yuboradi. Jo kechirishni istamaydi. Ertasiga Emi muz yorilib, suvga tushadi. Jo singlisini qutqarishga yordam berib, g‘azabi qanchalik xavfli bo‘lishi mumkinligini anglaydi.",
"Otaning kasalligi haqida xabar kelganda, onasi yo‘lga chiqadi. Pul yetkazish uchun Jo sochini sotadi. Bet kambag‘al oilaga qarab yurib, o‘zi ham og‘ir kasallikka chalinadi. Qizlar birgalikda qiyin kunlarni yengadi. Bet tuzaladi, ota ham uyga qaytadi.",
"Yillar o‘tib, Meg sodda va mehnatkash Jonga turmushga chiqadi. Jo hikoyalar yozadi va Lorining taklifini rad etadi. Emi Yevropaga borib san’at o‘rganadi. Sog‘lig‘i zaiflashgan Bet vafot etadi. Uning o‘limi oilani chuqur qayg‘uga soladi.",
"Lori va Emi turmush quradi. Jo professor Baer bilan baxt topib, maktab ochadi. 1868–1869-yillarda chop etilgan bu asar oila, mehnat va o‘z yo‘lini tanlash haqida. O‘ylab ko‘ring: to‘rt opa-singildan qaysi biri sizga ko‘proq o‘xshaydi?"]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${150 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="28" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});;[
["vaqt","Vaqt mashinasi","Gerbert Uells","Fantastika",[
"Bir oqshom ixtirochi olim do‘stlariga vaqt ham uzunlik va kenglik kabi o‘lchov ekanini tushuntiradi. U stol ustiga kichik model qo‘yadi, model ko‘z oldida g‘oyib bo‘ladi. Mehmonlar bunga ishonishni ham, ishonmaslikni ham bilmaydi. Bir haftadan keyin ular yana yig‘ilganda, olim chang va yaraga botgan holda kirib keladi va boshidan o‘tganlarni hikoya qiladi.",
"U mashinasiga o‘tirib, kelajakka yo‘l oladi. Kun va tun tez-tez almashib, binolar paydo bo‘lib yo‘qoladi. Nihoyat sakkiz yuz ming yildan ham uzoq kelajakda to‘xtaydi. Bu yerda bog‘lar, xaroba saroylar va kichik, nafis odamlar bor. Ular eloy deb ataladi, beg‘am yashaydi va deyarli hech narsaga qiziqmaydi.",
"Olim mashinasi yo‘qolganini ko‘rib, vahimaga tushadi. Kimdir uni ulkan haykal poydevori ichiga olib kirgan. Shu kunlarda u suvga cho‘kayotgan Vina ismli eloy qizini qutqaradi. Vina unga bog‘lanib qoladi va gul sovg‘a qiladi. Begona dunyoda bu do‘stlik olim uchun katta tayanch bo‘ladi.",
"Tez orada u yer osti quduqlarida yashaydigan morloklarni topadi. Ular yorug‘likdan qo‘rqadi, mashinalarni ishlatadi va tunda eloylarni ovlaydi. Olim insoniyat ikki turga ajralib ketgan, degan xulosaga keladi. Uningcha, bir guruhning beg‘amligi va boshqasining og‘ir mehnati shu holga olib kelgan.",
"Qurol izlab, olim tashlandiq muzeydan gugurt va temir tayoq topadi. Qaytishda o‘rmonda morloklar hujum qiladi. U yoqqan olov kattalashib, yong‘inga aylanadi va shu to‘s-to‘polonda Vina yo‘qoladi. Keyin haykal eshigi ochiq turganini ko‘radi, mashinaga o‘tirib, zo‘rg‘a qutulib qoladi.",
"U yanada uzoq kelajakda so‘nayotgan quyoshni ko‘radi va ortga qaytadi. Cho‘ntagidagi Vina bergan gullar hikoyasining guvohi bo‘ladi. Ertasiga olim yana safarga ketadi va qaytmaydi. 1895-yilgi bu asar jamiyatdagi tengsizlik va taraqqiyot bahosi haqida o‘ylashga chorlaydi."]],
["oqsoyloq","Oq So‘yloq","Jek London","Sarguzasht",[
"Shimolning qahraton o‘rmonida ikki yo‘lovchi chanada ketmoqda. Ularni och bo‘rilar galasi ta’qib qiladi. Itlar birin-ketin yo‘qoladi, odamlardan biri ham halok bo‘ladi. Ikkinchisi olov yonida so‘nggi kuchi bilan himoyalanib, yordam yetib kelgach omon qoladi. Gala ichida Kichi ismli yarim it, yarim bo‘ri urg‘ochi ham bor edi.",
"Keyinroq Kichi g‘orda bolalaydi. Ochlikdan faqat bitta kulrang bo‘richa tirik qoladi. U dunyoni asta-sekin o‘rganadi: yorug‘lik, qor, ov va xavf bilan tanishadi. Tabiatning qattiq qonuni unga kuchli va ehtiyotkor bo‘lishni o‘rgatadi. Bir kuni ona-bola odamlar qarorgohiga duch keladi.",
"Hindu Kulrang Qunduz Kichini tanib, bo‘richaga Oq So‘yloq deb nom beradi. Boshqa itlar uni yoqtirmaydi, ayniqsa Lip-lip doim hujum qiladi. Oq So‘yloq yolg‘iz va tajovuzkor bo‘lib o‘sadi. U egasiga bo‘ysunadi, chunki odam ovqat va himoya beradi, lekin mehr nimaligini bilmaydi.",
"Keyin u Smit ismli shafqatsiz odam qo‘liga o‘tadi. Yangi egasi uni qafasda saqlab, it urishtirishda ishlatadi va pul topadi. Oq So‘yloq g‘azabga to‘ladi. Bir jangda buldog uning bo‘g‘zidan mahkam tishlaydi. U halok bo‘lishiga oz qolganda, Uidon Skott aralashib, uni qutqaradi.",
"Skott yovvoyi hayvonni sabr bilan o‘ziga o‘rgatadi. Dastlab Oq So‘yloq uning qo‘lini tishlaydi, ammo odam urmaydi. Muloyim ovoz va silashlar asta-sekin ishonch uyg‘otadi. Skott Kaliforniyaga qaytayotganda, it kemaga qochib chiqadi. Egasi uni o‘zi bilan olib ketishga qaror qiladi.",
"Yangi uyda Oq So‘yloq boshqa tartiblarni o‘rganadi. Bir tunda u uyga bostirib kirgan jinoyatchini to‘xtatib, Skottning otasini qutqaradi va og‘ir yaralanadi. Sog‘aygach, butun oila uni qadrlaydi. 1906-yilgi roman muhit va mehr tirik jonni qanday o‘zgartirishini ko‘rsatadi."]],
["anna","Anna Karenina","Lev Tolstoy","Roman",[
"Oblonskiylar uyida janjal: er xotiniga xiyonat qilgan. Uning singlisi Anna Karenina oilani yarashtirish uchun Moskvaga keladi. Vokzalda u yosh zobit Vronskiyni uchratadi. Shu kuni bir ishchi poyezd ostida halok bo‘ladi va Anna buni yomonlik belgisi deb his qiladi.",
"Oblonskiyning do‘sti Levin Kitti ismli qizga turmush taklif qiladi. Kitti Vronskiydan umid qilgani uchun rad etadi. Ammo balda Vronskiy butun e’tiborini Annaga qaratadi. Levin xafa bo‘lib qishlog‘iga qaytadi va yer, mehnat hamda hayot ma’nosi haqida o‘ylashga beriladi.",
"Anna eri Karenin va o‘g‘li Seryoja yashaydigan Peterburgga qaytadi, Vronskiy ham ortidan boradi. Ularning munosabati hammaga ma’lum bo‘la boshlaydi. Karenin obro‘sini o‘ylab, tashqi tartibni saqlashni talab qiladi. Anna esa yolg‘on ichida yashashga chidamaydi.",
"Anna qiz tug‘ib, og‘ir kasal bo‘ladi. Karenin uni va Vronskiyni kechiradi. Keyin Anna Vronskiy bilan ketadi, lekin o‘g‘lidan ajraladi. Kiborlar jamiyati uni rad etadi, Vronskiy esa avvalgidek hamma joyga bora oladi. Bu tengsizlik ayolni tobora qiynaydi.",
"Levin bilan Kitti qayta uchrashib, turmush quradi. Ularning hayotida ham kelishmovchiliklar bor, ammo sabr va mehnat ularni yaqinlashtiradi. Akasining o‘limi va farzand tug‘ilishi Levinni chuqur o‘ylantiradi. Uning yo‘li Annaning taqdiriga qarama-qarshi tasvirlanadi.",
"Anna yolg‘izlik va rashkdan azoblanadi, Vronskiy sevmay qo‘ydi deb o‘ylaydi. Ruhiy iztirob uni vokzaldagi fojiali o‘limga olib keladi. Levin esa ezgulik uchun yashashda ma’no topadi. 1870-yillarda yozilgan roman oila, jamiyat va vijdon haqida."]],
["romeo","Romeo va Juletta","Uilyam Shekspir","Roman",[
"Verona shahrida Montekki va Kapuletti oilalari uzoq vaqtdan beri adovatda. Ko‘chada ularning xizmatkorlari yana urishadi. Hukmdor tinchlikni buzganlarga o‘lim jazosi bilan tahdid qiladi. Montekkilarning o‘g‘li Romeo esa janjaldan uzoqda, javobsiz muhabbat tufayli ma’yus yuradi. Do‘stlari uni chalg‘itmoqchi bo‘ladi.",
"Romeo niqob taqib, Kapulettilar bazmiga kiradi va Julettani ko‘radi. Ikki yosh bir qarashda sevib qoladi. Keyingina ular dushman oilalardan ekanini bilishadi. Tunda Romeo bog‘ga kirib, ayvondagi qiz bilan suhbatlashadi. Ular yashirincha turmush qurishga ahd qiladi.",
"Rohib Lorenso bu nikoh ikki oilani yarashtirar deb umid qiladi va ularni qovushtiradi. Shu kuni Julettaning amakivachchasi Tibalt Romeoni jangga chorlaydi. Romeo rad etadi, do‘sti Merkutsio esa kurashib halok bo‘ladi. G‘azablangan Romeo Tibaltni o‘ldiradi.",
"Hukmdor Romeoni shahardan surgun qiladi. Ota-onasi esa hech narsadan bexabar Julettani Parisga bermoqchi bo‘ladi. Qiz rohibdan yordam so‘raydi. Lorenso unga bir muddat o‘likdek uxlatadigan dori beradi va rejani Romeoga xat orqali yetkazishni va’da qiladi.",
"Juletta dorini ichadi, oilasi uni vafot etdi deb o‘ylab, sag‘anaga qo‘yadi. Xat tarqalgan kasallik sababli Romeoga yetib bormaydi. U faqat sevgilisining o‘limi haqida eshitadi. Zahar sotib olib, Veronaga qaytadi va sag‘anada Julettaning yonida hayotdan ko‘z yumadi.",
"Juletta uyg‘onib, Romeoni o‘lik holda ko‘radi va u ham yashashni davom ettirmaydi. Farzandlaridan ayrilgan ikki oila nihoyat yarashadi. XVI asr oxirida yozilgan bu fojia kattalarning adovati yoshlarga qanday zarar yetkazishini ko‘rsatadi."]],
["ayollar","Kichik ayollar","Luiza Mey Olkott","Roman",[
"Urush davrida Marchlar oilasi kamtar yashaydi. Ota frontda, onasi to‘rt qizini tarbiyalaydi. Meg chiroyli narsalarni orzu qiladi, Jo yozuvchi bo‘lmoqchi, Bet musiqani sevadi, Emi esa rasm chizadi. Qizlar sovg‘asiz bayramdan noliydi, ammo pullarini onasiga atab sarflashga qaror qiladi.",
"Qo‘shni uyda boy janob Lorens va uning nabirasi Lori yashaydi. Jo ziyofatda Lori bilan tanishib, tez do‘stlashadi. Keyin butun oila unga qadrdon bo‘lib qoladi. Tortinchoq Bet keksa Lorens uyidagi pianinoni chalishga boradi va undan qimmatli sovg‘a oladi.",
"Opa-singillar har doim ham kelishmaydi. Jahli chiqqan Emi Joning qo‘lyozmasini yoqib yuboradi. Jo kechirishni istamaydi. Ertasiga Emi muz yorilib, suvga tushadi. Jo singlisini qutqarishga yordam berib, g‘azabi qanchalik xavfli bo‘lishi mumkinligini anglaydi.",
"Otaning kasalligi haqida xabar kelganda, onasi yo‘lga chiqadi. Pul yetkazish uchun Jo sochini sotadi. Bet kambag‘al oilaga qarab yurib, o‘zi ham og‘ir kasallikka chalinadi. Qizlar birgalikda qiyin kunlarni yengadi. Bet tuzaladi, ota ham uyga qaytadi.",
"Yillar o‘tib, Meg sodda va mehnatkash Jonga turmushga chiqadi. Jo hikoyalar yozadi va Lorining taklifini rad etadi. Emi Yevropaga borib san’at o‘rganadi. Sog‘lig‘i zaiflashgan Bet vafot etadi. Uning o‘limi oilani chuqur qayg‘uga soladi.",
"Lori va Emi turmush quradi. Jo professor Baer bilan baxt topib, maktab ochadi. 1868–1869-yillarda chop etilgan bu asar oila, mehnat va o‘z yo‘lini tanlash haqida. O‘ylab ko‘ring: to‘rt opa-singildan qaysi biri sizga ko‘proq o‘xshaydi?"]]
].forEach(([id, title, author, category, qism], n) => {
  const words = title.split(" ").map((w, i) => `<text x="150" y="${150 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="28" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});
// Takrorlangan kitoblarni olib tashlash
for (let i = books.length - 1; i >= 0; i--) {
  if (books.findIndex(b => b.id === books[i].id) !== i) books.splice(i, 1);
}

;[
["sherlok","Sherlok Holms: Qizil tusli etyud","Artur Konan Doyl","Detektiv",[
"Doktor Vatson urushda yaralanib, Londonga qaytadi. Puli kam bo‘lgani uchun arzonroq uy izlaydi. Tanishi uni ijara haqini bo‘lishadigan sherik qidirayotgan Sherlok Holms bilan tanishtiradi. Holms birinchi ko‘rishdayoq Vatsonning Afg‘onistondan kelganini aytadi. Ikkalasi Beyker ko‘chasidagi uyga joylashadi. Vatson yangi qo‘shnisining g‘alati odatlariga hayron qoladi.",
"Vatson Holmsning maslahatchi izquvar ekanini bilib oladi. Kunlarning birida politsiyadan xat keladi. Bo‘sh uyda amerikalik Drebber o‘lik holda topilgan, tanasida yara yo‘q. Devorga qon bilan nemischa qasos so‘zi yozilgan. Xonadan ayolning nikoh uzugi ham chiqadi. Holms izlar, chang va sigara kulini diqqat bilan o‘rganadi.",
"Politsiyachilar Gregson va Lestreyd turli taxminlarni ilgari suradi. Holms uzuk egasini tuzoqqa tushirish uchun gazetaga e’lon beradi. Uzukni olgani keksa ayol qiyofasidagi odam keladi va kuzatuvdan qochib ketadi. Keyin Drebberning kotibi Stenjerson ham mehmonxonada halok topiladi. Ish yanada chigallashadi.",
"Holms ko‘cha bolalaridan yordam oladi. Ular kerakli kebchini topib, uyga olib keladi. Kutilmaganda Holms uning qo‘liga kishan uradi. Bu Jefferson Houp edi. Hikoya o‘tmishga qaytadi: u Amerikada Lyusi ismli qizni sevgan, ammo Drebber va Stenjerson bu oilaning boshiga og‘ir kulfat solgan.",
"Houp yillar davomida ularni izlab, Londongacha kelgan. U yurak kasalligiga chalingan va sud kunigacha yashamaydi. Holms esa qanday qilib oddiy izlardan xulosa chiqarganini Vatsonga tushuntiradi. Gazetalar maqtovni politsiyaga beradi. Vatson haqiqatni yozib qoldirishga qaror qiladi. 1887-yilda chiqqan asar mashhur juftlikni dunyoga tanitgan."]],
["gek","Geklberri Finnning sarguzashtlari","Mark Tven","Sarguzasht",[
"Tom bilan xazina topgan Gek endi beva Duglas xonimnikida yashaydi. Toza kiyim, maktab va qat’iy tartib unga yoqmaydi. Ichkilikboz otasi puldan xabar topib qaytadi. U o‘g‘lini o‘rmondagi kulbaga olib ketib, qamab qo‘yadi va uradi. Gek o‘zini o‘ldirilgandek ko‘rsatadigan izlar qoldirib, qochib ketadi.",
"Jekson orolida u Jim ismli qochoq qulni uchratadi. Jim sotilib, oilasidan butunlay ajralib qolishdan qo‘rqib qochgan. Ular sol yasab, Missisipi daryosi bo‘ylab suzadi. Kechalari yo‘l yurib, kunduzi yashirinadi. Yulduzlar ostidagi suhbatlar ikki qochoqni asta-sekin yaqin do‘stga aylantiradi.",
"Gek qochoq qulga yordam berish gunoh deb o‘rgatilgan. Shuning uchun uning ichida kurash boshlanadi. Bir marta Jimni topshirmoqchi ham bo‘ladi, ammo uning mehrini eslaydi. Tuman ichida adashganda Jim qattiq qayg‘uradi. Gek esa hazili do‘stini xafa qilganini tushunib, undan kechirim so‘raydi.",
"Safarda ular o‘zini qirol va gersog deb tanishtirgan ikki firibgarga duch keladi. Firibgarlar odamlarni aldab pul yig‘adi, hatto yetim qizlarning merosiga ko‘z olaytiradi. Gek pullarni yashirib, haqiqat ochilishiga yordam beradi. Keyin firibgarlar Jimni pul evaziga tutib berib yuboradi.",
"Gek do‘stini qutqarishga qaror qiladi, buning uchun jazolanishga ham tayyor. Tom Soyer bilan murakkab reja tuzadi. Oxirida Jimning avvalroq ozod qilingani ma’lum bo‘ladi. Gek yana erkinlik sari ketishni o‘ylaydi. 1884-yilgi asar vijdon jamiyatdagi noto‘g‘ri qoidalardan ustun kelishi mumkinligini ko‘rsatadi."]],
["mayli","Gamlet","Uilyam Shekspir","Tarixiy",[
"Daniya shahzodasi Gamlet otasining o‘limidan qattiq qayg‘uda. Onasi Gertruda tezda amakisi Klavdiyga turmushga chiqqan, Klavdiy esa taxtni egallagan. Kechasi qal’a devorida marhum qirolning sharpasi ko‘rinadi. U Gamletga o‘zini ukasi zaharlab o‘ldirganini aytadi va qasos olishni so‘raydi.",
"Gamlet sharpaning so‘ziga darhol ishonmaydi. Haqiqatni bilish uchun o‘zini aqldan ozgandek tutadi. Uning xatti-harakati Ofeliyani qiynaydi. Ofeliyaning otasi Poloniy shahzodani sevgi dardi deb o‘ylaydi. Qirol esa do‘stlari Rozenkrans va Gildensternni uni kuzatishga chaqiradi.",
"Saroyga aktyorlar keladi. Gamlet ularga qirol zaharlanishiga o‘xshash sahna o‘ynatadi. Klavdiy buni ko‘rib, o‘rnidan turib chiqib ketadi. Shahzoda amakisining aybiga amin bo‘ladi. Ammo uni ibodat paytida o‘ldirishni istamaydi va qulay fursatni keyinga qoldiradi.",
"Onasi bilan bahs paytida parda ortida kimdir yashiringanini sezib, Gamlet qilich uradi. U yerda Poloniy edi. Klavdiy shahzodani Angliyaga jo‘natadi va uni yo‘q qilmoqchi bo‘ladi. Ofeliya otasining o‘limidan aqldan ozib, suvga cho‘kadi. Akasi Laert qasos olish uchun qaytadi.",
"Klavdiy Laert bilan zaharli qilich va sharob tayyorlaydi. Jangda Gertruda bilmay sharobni ichadi, Laert ham, Gamlet ham zaharlanadi. Gamlet o‘limi oldidan qirolni jazolaydi va do‘sti Goratsiodan haqiqatni aytib berishni so‘raydi. Fojia ikkilanish, qasos va vijdon haqida o‘ylatadi."]],
["kapitan","Kapitan qizi","Aleksandr Pushkin","Tarixiy",[
"Yosh zodagon Pyotr Grinyovni otasi harbiy xizmatga yuboradi. Yo‘lda kuchli bo‘ron boshlanadi. Notanish kishi ularga yo‘l ko‘rsatib, qutqaradi. Minnatdorlik uchun Pyotr unga quyon terisidan po‘stin sovg‘a qiladi. Keksa xizmatkori Savelich bundan norozi bo‘ladi. Bu kichik yaxshilik keyin katta ahamiyat kasb etadi.",
"Pyotr uzoqdagi Belogorsk qal’asiga keladi. Qal’a boshlig‘ining qizi Masha bilan tanishib, uni sevib qoladi. Ofitser Shvabrin ham qizga qiziqqan va u haqida yomon gap tarqatadi. Ikkalasi duel qiladi, Pyotr yaralanadi. Masha unga g‘amxo‘rlik qiladi, lekin Grinyovning otasi nikohga rozilik bermaydi.",
"Pugachyov boshchiligidagi qo‘zg‘olon qal’ani egallaydi. Mashaning ota-onasi halok bo‘ladi. Shvabrin qo‘zg‘olonchilar tomoniga o‘tadi. Pugachyov Pyotrni tanib qoladi: u bo‘rondagi yo‘lboshlovchi edi. Sovg‘a qilingan po‘stinni eslab, yigitning hayotini saqlaydi.",
"Grinyov Pugachyovga xizmat qilishdan ochiq bosh tortadi, chunki qasamyodiga sodiq. Keyin Shvabrin Mashani majburan o‘ziga turmushga chiqarmoqchi bo‘lganini biladi. Pyotr yordam so‘rab, yana Pugachyov huzuriga boradi. Qo‘zg‘olon boshlig‘i qizni ozod qildiradi va ularga yo‘l beradi.",
"Keyinroq Pyotr dushman bilan aloqada ayblanib hibsga olinadi. U Mashani ishga aralashtirmaslik uchun hammasini aytmaydi. Masha Peterburgga borib, malikadan adolat so‘raydi. Yigit oqlanadi. 1836-yilda chop etilgan asar or-nomus, sadoqat va insoniy yaxshilik haqida hikoya qiladi."]]
].forEach(([id, title, author, category, qism], n) => {
  if (books.some(b => b.id === id)) return;
  const words = title.split(" ").map((w, i) => `<text x="150" y="${110 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});// Takrorlangan kitoblarni olib tashlash
for (let i = books.length - 1; i >= 0; i--) {
  if (books.findIndex(b => b.id === books[i].id) !== i) books.splice(i, 1);
}

;[
["sherlok","Sherlok Holms: Qizil tusli etyud","Artur Konan Doyl","Detektiv",[
"Doktor Vatson urushda yaralanib, Londonga qaytadi. Puli kam bo‘lgani uchun arzonroq uy izlaydi. Tanishi uni ijara haqini bo‘lishadigan sherik qidirayotgan Sherlok Holms bilan tanishtiradi. Holms birinchi ko‘rishdayoq Vatsonning Afg‘onistondan kelganini aytadi. Ikkalasi Beyker ko‘chasidagi uyga joylashadi. Vatson yangi qo‘shnisining g‘alati odatlariga hayron qoladi.",
"Vatson Holmsning maslahatchi izquvar ekanini bilib oladi. Kunlarning birida politsiyadan xat keladi. Bo‘sh uyda amerikalik Drebber o‘lik holda topilgan, tanasida yara yo‘q. Devorga qon bilan nemischa qasos so‘zi yozilgan. Xonadan ayolning nikoh uzugi ham chiqadi. Holms izlar, chang va sigara kulini diqqat bilan o‘rganadi.",
"Politsiyachilar Gregson va Lestreyd turli taxminlarni ilgari suradi. Holms uzuk egasini tuzoqqa tushirish uchun gazetaga e’lon beradi. Uzukni olgani keksa ayol qiyofasidagi odam keladi va kuzatuvdan qochib ketadi. Keyin Drebberning kotibi Stenjerson ham mehmonxonada halok topiladi. Ish yanada chigallashadi.",
"Holms ko‘cha bolalaridan yordam oladi. Ular kerakli kebchini topib, uyga olib keladi. Kutilmaganda Holms uning qo‘liga kishan uradi. Bu Jefferson Houp edi. Hikoya o‘tmishga qaytadi: u Amerikada Lyusi ismli qizni sevgan, ammo Drebber va Stenjerson bu oilaning boshiga og‘ir kulfat solgan.",
"Houp yillar davomida ularni izlab, Londongacha kelgan. U yurak kasalligiga chalingan va sud kunigacha yashamaydi. Holms esa qanday qilib oddiy izlardan xulosa chiqarganini Vatsonga tushuntiradi. Gazetalar maqtovni politsiyaga beradi. Vatson haqiqatni yozib qoldirishga qaror qiladi. 1887-yilda chiqqan asar mashhur juftlikni dunyoga tanitgan."]],
["gek","Geklberri Finnning sarguzashtlari","Mark Tven","Sarguzasht",[
"Tom bilan xazina topgan Gek endi beva Duglas xonimnikida yashaydi. Toza kiyim, maktab va qat’iy tartib unga yoqmaydi. Ichkilikboz otasi puldan xabar topib qaytadi. U o‘g‘lini o‘rmondagi kulbaga olib ketib, qamab qo‘yadi va uradi. Gek o‘zini o‘ldirilgandek ko‘rsatadigan izlar qoldirib, qochib ketadi.",
"Jekson orolida u Jim ismli qochoq qulni uchratadi. Jim sotilib, oilasidan butunlay ajralib qolishdan qo‘rqib qochgan. Ular sol yasab, Missisipi daryosi bo‘ylab suzadi. Kechalari yo‘l yurib, kunduzi yashirinadi. Yulduzlar ostidagi suhbatlar ikki qochoqni asta-sekin yaqin do‘stga aylantiradi.",
"Gek qochoq qulga yordam berish gunoh deb o‘rgatilgan. Shuning uchun uning ichida kurash boshlanadi. Bir marta Jimni topshirmoqchi ham bo‘ladi, ammo uning mehrini eslaydi. Tuman ichida adashganda Jim qattiq qayg‘uradi. Gek esa hazili do‘stini xafa qilganini tushunib, undan kechirim so‘raydi.",
"Safarda ular o‘zini qirol va gersog deb tanishtirgan ikki firibgarga duch keladi. Firibgarlar odamlarni aldab pul yig‘adi, hatto yetim qizlarning merosiga ko‘z olaytiradi. Gek pullarni yashirib, haqiqat ochilishiga yordam beradi. Keyin firibgarlar Jimni pul evaziga tutib berib yuboradi.",
"Gek do‘stini qutqarishga qaror qiladi, buning uchun jazolanishga ham tayyor. Tom Soyer bilan murakkab reja tuzadi. Oxirida Jimning avvalroq ozod qilingani ma’lum bo‘ladi. Gek yana erkinlik sari ketishni o‘ylaydi. 1884-yilgi asar vijdon jamiyatdagi noto‘g‘ri qoidalardan ustun kelishi mumkinligini ko‘rsatadi."]],
["mayli","Gamlet","Uilyam Shekspir","Tarixiy",[
"Daniya shahzodasi Gamlet otasining o‘limidan qattiq qayg‘uda. Onasi Gertruda tezda amakisi Klavdiyga turmushga chiqqan, Klavdiy esa taxtni egallagan. Kechasi qal’a devorida marhum qirolning sharpasi ko‘rinadi. U Gamletga o‘zini ukasi zaharlab o‘ldirganini aytadi va qasos olishni so‘raydi.",
"Gamlet sharpaning so‘ziga darhol ishonmaydi. Haqiqatni bilish uchun o‘zini aqldan ozgandek tutadi. Uning xatti-harakati Ofeliyani qiynaydi. Ofeliyaning otasi Poloniy shahzodani sevgi dardi deb o‘ylaydi. Qirol esa do‘stlari Rozenkrans va Gildensternni uni kuzatishga chaqiradi.",
"Saroyga aktyorlar keladi. Gamlet ularga qirol zaharlanishiga o‘xshash sahna o‘ynatadi. Klavdiy buni ko‘rib, o‘rnidan turib chiqib ketadi. Shahzoda amakisining aybiga amin bo‘ladi. Ammo uni ibodat paytida o‘ldirishni istamaydi va qulay fursatni keyinga qoldiradi.",
"Onasi bilan bahs paytida parda ortida kimdir yashiringanini sezib, Gamlet qilich uradi. U yerda Poloniy edi. Klavdiy shahzodani Angliyaga jo‘natadi va uni yo‘q qilmoqchi bo‘ladi. Ofeliya otasining o‘limidan aqldan ozib, suvga cho‘kadi. Akasi Laert qasos olish uchun qaytadi.",
"Klavdiy Laert bilan zaharli qilich va sharob tayyorlaydi. Jangda Gertruda bilmay sharobni ichadi, Laert ham, Gamlet ham zaharlanadi. Gamlet o‘limi oldidan qirolni jazolaydi va do‘sti Goratsiodan haqiqatni aytib berishni so‘raydi. Fojia ikkilanish, qasos va vijdon haqida o‘ylatadi."]],
["kapitan","Kapitan qizi","Aleksandr Pushkin","Tarixiy",[
"Yosh zodagon Pyotr Grinyovni otasi harbiy xizmatga yuboradi. Yo‘lda kuchli bo‘ron boshlanadi. Notanish kishi ularga yo‘l ko‘rsatib, qutqaradi. Minnatdorlik uchun Pyotr unga quyon terisidan po‘stin sovg‘a qiladi. Keksa xizmatkori Savelich bundan norozi bo‘ladi. Bu kichik yaxshilik keyin katta ahamiyat kasb etadi.",
"Pyotr uzoqdagi Belogorsk qal’asiga keladi. Qal’a boshlig‘ining qizi Masha bilan tanishib, uni sevib qoladi. Ofitser Shvabrin ham qizga qiziqqan va u haqida yomon gap tarqatadi. Ikkalasi duel qiladi, Pyotr yaralanadi. Masha unga g‘amxo‘rlik qiladi, lekin Grinyovning otasi nikohga rozilik bermaydi.",
"Pugachyov boshchiligidagi qo‘zg‘olon qal’ani egallaydi. Mashaning ota-onasi halok bo‘ladi. Shvabrin qo‘zg‘olonchilar tomoniga o‘tadi. Pugachyov Pyotrni tanib qoladi: u bo‘rondagi yo‘lboshlovchi edi. Sovg‘a qilingan po‘stinni eslab, yigitning hayotini saqlaydi.",
"Grinyov Pugachyovga xizmat qilishdan ochiq bosh tortadi, chunki qasamyodiga sodiq. Keyin Shvabrin Mashani majburan o‘ziga turmushga chiqarmoqchi bo‘lganini biladi. Pyotr yordam so‘rab, yana Pugachyov huzuriga boradi. Qo‘zg‘olon boshlig‘i qizni ozod qildiradi va ularga yo‘l beradi.",
"Keyinroq Pyotr dushman bilan aloqada ayblanib hibsga olinadi. U Mashani ishga aralashtirmaslik uchun hammasini aytmaydi. Masha Peterburgga borib, malikadan adolat so‘raydi. Yigit oqlanadi. 1836-yilda chop etilgan asar or-nomus, sadoqat va insoniy yaxshilik haqida hikoya qiladi."]]
].forEach(([id, title, author, category, qism], n) => {
  if (books.some(b => b.id === id)) return;
  const words = title.split(" ").map((w, i) => `<text x="150" y="${110 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});
;[
["emma","Emma","Jeyn Ostin","Roman",[
"Emma Vudxaus aqlli, boy va o‘ziga juda ishongan qiz. U keksa otasi bilan yashaydi. Sobiq murabbiyasi turmushga chiqqach, uy huvillab qoladi. Emma bu nikohni o‘zim tashkil qilganman, deb faxrlanadi va yana sovchilik qilishga kirishadi. Oilaning do‘sti janob Naytli uni boshqalarning hayotiga aralashmaslikka chaqiradi.",
"Emma kamtar Garriet Smit bilan do‘stlashadi. Garrietni dehqon Robert Martin sevadi, lekin Emma uni dugonasiga munosib emas deb hisoblaydi. Uning ta’siri bilan Garriet taklifni rad etadi. Emma qizni ruhoniy Eltonga turmushga bermoqchi bo‘ladi va har bir iltifotni shu rejaga yo‘yadi.",
"Kutilmaganda Elton Emmaning o‘ziga sevgi izhor qiladi. U Garrietni umuman o‘ylamagan ekan. Emma xatosidan uyaladi va dugonasining ko‘ngli og‘riganidan qayg‘uradi. Ko‘p o‘tmay shaharchaga Frenk Cherchill va iste’dodli Jeyn Feyrfaks keladi. Yangi taxminlar va chalkashliklar boshlanadi.",
"Sayr paytida Emma ko‘p gapiradigan, ammo mehribon Beyts xonimni hamma oldida mazax qiladi. Naytli uni ochiq tanqid qiladi. Bu so‘zlar Emmaga qattiq ta’sir etadi. U yig‘laydi, o‘zining qo‘polligini tan oladi va ertasi kuni uzr belgisi sifatida Beytslar uyiga boradi.",
"Frenk va Jeynning yashirin unashtirilgani ma’lum bo‘ladi. Garriet esa Naytlini yoqtirishini aytadi. Shu payt Emma o‘zi uni sevishini anglaydi. Naytli ham muhabbatini izhor qiladi. Garriet oxir-oqibat Robert Martinga turmushga chiqadi.",
"1815-yilda nashr etilgan roman xatolar orqali ulg‘ayish haqida. Emma mukammal emas: u odamlar uchun nima yaxshiligini o‘zim bilaman deb o‘ylaydi. Voqealar unga tinglash va o‘zini tanqid qilishni o‘rgatadi. O‘ylab ko‘ring: maslahat bilan aralashish orasidagi chegara qayerda?"]],
["kim","Ko‘rinmas odam","Gerbert Uells","Fantastika",[
"Qishki bo‘ronda qishloq mehmonxonasiga notanish odam keladi. Uning yuzi bint bilan o‘ralgan, ko‘zida qora ko‘zoynak, qo‘lida qo‘lqop. U xonani ijaraga olib, idishlar va kimyoviy moddalar bilan ishlaydi. Mehmonxona bekasi avvaliga pulidan xursand bo‘ladi, qishloq ahli esa turli taxminlar qiladi.",
"Ruhoniyning uyidan pul o‘g‘irlanadi, lekin o‘g‘ri ko‘rinmaydi. Mehmon to‘lov haqida janjal chiqqanda bintlarini yechadi va hamma dahshatga tushadi: ostida hech narsa yo‘q. Politsiya uni tutmoqchi bo‘ladi. U kiyimlarini tashlab, qochib ketadi. Qishloqda vahima boshlanadi.",
"Ko‘rinmas odam daydi Marvelni o‘ziga yordam berishga majbur qiladi. Marvel uning daftarlarini ko‘tarib yuradi, keyin qochib, politsiyadan himoya so‘raydi. Yaralangan qochoq doktor Kemp uyiga kiradi. Kemp bilan u universitetdan tanish. Uning ismi Griffin ekani ma’lum bo‘ladi.",
"Griffin yorug‘likni o‘rganib, tanani ko‘rinmas qiladigan usul topganini aytadi. Ammo ortga qaytarishni bilmaydi. Ko‘rinmaslik unga erkinlik bermadi: sovuqda kiyimsiz qiynaladi, yomg‘ir va chang uni fosh qiladi. Pul va boshpana uchun u odamlarga zarar yetkaza boshlaydi.",
"Griffin Kempga odamlarni qo‘rqitib hukmronlik qilish rejasini aytadi. Kemp yashirincha politsiyani chaqiradi. Qochoq buni sotqinlik deb biladi va doktordan qasd olishga urinadi. Shahar aholisi yo‘llarni to‘sib, uni izlaydi. Oxirida olomon uni tutadi va urib halok qiladi.",
"O‘limidan keyin Griffinning tanasi asta-sekin ko‘rina boshlaydi. Daftarlari esa Marvelda yashirin qoladi. 1897-yilgi asar ilm axloq va mas’uliyatdan ajralsa, qanday xavf tug‘ilishini ko‘rsatadi. O‘ylab ko‘ring: sizni hech kim ko‘rmasa, o‘zingizni qanday tutardingiz?"]],
["peter","Piter Pen","Jeyms Barri","Sarguzasht",[
"Londonlik Darlinglar oilasida Vendi, Jon va Maykl ismli bolalar bor. Kechalari Vendi ukalariga ertak aytadi. Bu ertaklarni derazadan Piter Pen ham tinglaydi. U ulg‘ayishni istamaydigan bola. Bir kuni soyasini yo‘qotadi va uni olgani xonaga kiradi. Vendi soyani oyog‘iga tikib beradi.",
"Piter bolalarni hech qachon ulg‘aymaydigan orolga taklif qiladi. Pari Tinker Bell sehrli changini sepadi va quvonchli narsalarni o‘ylagan bolalar ucha boshlaydi. Ular tun osmonida London ustidan o‘tib, Netverlendga yo‘l oladi. Safar uzoq va hayajonli bo‘ladi.",
"Orolda adashgan bolalar Vendini o‘zlariga ona bo‘lishga chaqiradi. Ular yer ostidagi uyda yashaydi. Vendi ertak aytadi, kiyim tikadi va tartib o‘rnatadi. Suv parilari, hindular va qaroqchilar bilan bog‘liq sarguzashtlar boshlanadi. Tinker Bell esa Vendidan rashk qiladi.",
"Qaroqchilar sardori kapitan Guk Piterdan qasd olmoqchi. Uning bir qo‘lini timsoh yeb qo‘ygan, o‘rniga ilgak taqilgan. Timsoh soat ham yutgan, shuning uchun chiq-chiq ovozi Gukni qo‘rqitadi. Sardor bolalarning uyini topib, ularni asir oladi.",
"Guk Piter uchun zahar qoldiradi. Tinker Bell do‘stini qutqarish uchun uni o‘zi ichadi. Parilarga ishonadigan bolalar tufayli u tuzaladi. Piter kemaga borib, do‘stlarini ozod qiladi. Jangda Guk dengizga tushadi va uni kutayotgan timsohga duch keladi.",
"Vendi va ukalari uyga qaytadi, adashgan bolalar ham oilaga qo‘shiladi. Piter esa qolishni istamaydi. Yillar o‘tib Vendi katta bo‘ladi, uning qizi Piter bilan uchishga boradi. Asar bolalik xayoli, ona mehri va ulg‘ayishning tabiiyligi haqida."]],
["bilim","Maymunlar sardori Tarzan","Edgar Rays Berrouz","Sarguzasht",[
"Ingliz lordi Greystok va uning rafiqasi dengiz safarida isyon tufayli Afrika qirg‘og‘iga tashlab ketiladi. Ular daraxt yog‘ochidan kulba quradi va o‘g‘il ko‘radi. Tez orada ona kasallikdan, ota esa ulkan maymunlar hujumida halok bo‘ladi. Yolg‘iz chaqaloqni bolasidan ayrilgan Kala ismli maymun bag‘riga oladi.",
"Tarzan maymunlar orasida o‘sadi. U ulardan sekinroq va kuchsizroq, ammo aqli bilan kamchiligini to‘ldiradi. Daraxtlarda yurishni, ov qilishni va arqon tashlashni o‘rganadi. Ota-onasining kulbasini topgach, pichoq va rasmli kitoblarga duch keladi. Belgilarni kuzatib, o‘zi o‘qishni o‘rganadi.",
"Yillar o‘tib u kuchli jangchiga aylanadi. Kalani ovchi o‘ldirganda qattiq qayg‘uradi. Maymunlar sardori bilan kurashda g‘alaba qozonib, galaga boshchilik qiladi. Lekin o‘zining boshqalardan farqini tobora ko‘proq sezadi. Sardorlikni tashlab, kimligini tushunishni xohlaydi.",
"Qirg‘oqqa yangi odamlar keladi. Ular orasida Jeyn Porter ismli qiz va yosh Uilyam Kleyton bor. Kleyton aslida Tarzanning qarindoshi. Tarzan ularni yirtqichlardan yashirincha himoya qiladi. Jeyn o‘g‘irlab ketilganda uni qutqaradi va ikkalasi bir-biriga bog‘lanib qoladi.",
"Fransuz zobiti D’Arno Tarzanga tilni o‘rgatadi va barmoq izlari orqali uning kelib chiqishini tekshiradi. Tarzan Amerikaga borib, Jeynni topadi. Ammo qiz Kleytonga va’da bergan. Haqiqat ma’lum bo‘lsa ham, Tarzan Jeynning baxtini o‘ylab, huquqlarini talab qilmaydi.",
"1912-yilda birinchi bor chop etilgan asar tabiat, tarbiya va o‘zlikni izlash haqida. Unda o‘sha davrning xalqlar haqidagi noto‘g‘ri qarashlari ham uchraydi, shuning uchun tanqidiy o‘qish kerak. O‘ylab ko‘ring: insonni ko‘proq nasli shakllantiradimi yoki muhiti?"]],
["shahzoda","Shahzoda va gado","Mark Tven","Tarixiy",[
"Londonda bir kunda ikki bola tug‘iladi. Biri shahzoda Eduard, ikkinchisi kambag‘al oiladagi Tom Kenti. Eduard hamma kutgan merosxo‘r, Tom esa ochlik va kaltak ko‘rib o‘sadi. Keksa ruhoniydan o‘qishni o‘rgangan Tom saroy hayoti haqida orzu qiladi.",
"Tom saroy darvozasiga boradi. Soqchi uni itarib yuborganda, shahzoda himoya qilib, ichkariga olib kiradi. Ular kiyim almashtirib, bir-biriga juda o‘xshashini ko‘radi. Eduard yirtiq kiyimda tashqariga chiqqanda soqchilar uni tanimaydi va haydab yuboradi.",
"Tom shahzoda emasligini aytadi, saroy ahli esa bola aqldan ozgan deb o‘ylaydi. U qoidalarni bilmaydi, muhr qayerdaligini eslay olmaydi. Vaqt o‘tib, sodda mulohazasi va rahmdilligi bilan odamlarga yordam bera boshlaydi. Ammo onasini eslab qiynaladi.",
"Eduard ko‘chada kambag‘allar hayotini ko‘radi. Maylz Hendon ismli jasur yigit unga himoyachi bo‘ladi. Maylz bolaning qirollik haqidagi gapiga ishonmasa ham, hurmat bilan muomala qiladi. Eduard qattiq qonunlar oddiy odamlarga qanday azob berishini o‘z ko‘zi bilan ko‘radi.",
"Qirol Genrix vafot etgach, Tomga toj kiydirish marosimi boshlanadi. Eduard so‘nggi daqiqada yetib keladi. Yo‘qolgan muhrning joyini aytib, haqiqiy shahzoda ekanini isbotlaydi. Tom taxtni qarshiliksiz qaytaradi. Eduard unga va oilasiga g‘amxo‘rlik qiladi.",
"1881-yilda chop etilgan bu tarixiy uydirma odamga kiyimiga qarab baho berishni tanqid qiladi. Boshqaning hayotini ko‘rish hukmdorni rahmliroq qiladi. O‘ylab ko‘ring: bir kun joy almashsangiz, kimning hayotini tushunishni istardingiz?"]]
].forEach(([id, title, author, category, qism], n) => {
  if (books.some(b => b.id === id)) return;
  const words = title.split(" ").map((w, i) => `<text x="150" y="${120 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});
;[
["odissey","Odisseya","Gomer","Sarguzasht",[
"Troya urushi tugaganiga ko‘p yil bo‘ldi, ammo Itaka shohi Odissey hali uyiga qaytmagan. Uning saroyini Penelopaga uylanmoqchi bo‘lgan da’vogarlar egallab olgan. Ular kun bo‘yi bazm qilib, boylikni sovuradi. O‘g‘li Telemax ma’buda Afina maslahati bilan otasidan darak izlab yo‘lga chiqadi.",
"Odissey Kalipso orolida ushlab turilgan edi. Xudolar uni qo‘yib yuborishni buyuradi. U sol yasab suzadi, lekin Poseydon bo‘ron ko‘taradi. Zo‘rg‘a qirg‘oqqa chiqqan qahramonga malika Navzikaya yordam beradi. Saroy bazmida u boshidan o‘tganlarini hikoya qila boshlaydi.",
"Safar davomida Odissey va hamrohlari bir ko‘zli devning g‘origa tushib qoladi. Odissey o‘zini Hech kim deb tanishtiradi, devning ko‘zini ko‘r qiladi va qo‘ylar ostiga yashirinib qochadi. Ketayotib esa g‘urur bilan ismini aytadi. Devning otasi Poseydon undan g‘azablanadi.",
"Sehrgar Kirka hamrohlarini cho‘chqaga aylantiradi, Odissey ularni qutqaradi. U o‘liklar dunyosiga borib maslahat oladi. Sirenalar qo‘shig‘ini eshitish uchun o‘zini ustunga bog‘latadi. Keyin kemalar xavfli boshli maxluq va girdob orasidan o‘tadi. Hamrohlari birin-ketin halok bo‘ladi.",
"Itakaga yetgan Odissey gado qiyofasiga kiradi. Sodiq cho‘pon va o‘g‘li unga yordam beradi. Keksa iti egasini tanib, jon beradi. Penelopa kimki eski kamonni tortib, nishonga o‘q uzsa, shunga tegishini e’lon qiladi. Da’vogarlarning birortasi kamonni egolmaydi.",
"Gado kamonni oson tortadi va o‘zini tanitadi. Da’vogarlar jazolanadi. Penelopa to‘shak siri bilan erini sinab ko‘radi va uni taniydi. Qadimgi yunon dostoni sadoqat, sabr va uy sog‘inchi haqida. O‘ylab ko‘ring: Odisseyni ko‘proq aqli qutqaradimi yoki sabri?"]],
["ilohiy","Ilohiy komediya","Dante Aligyeri","Fantaziya",[
"Umrining o‘rtasida Dante qorong‘i o‘rmonda adashib qoladi. Tog‘ga chiqmoqchi bo‘lganda uch yirtqich yo‘lini to‘sadi. Shunda qadimgi shoir Vergiliy paydo bo‘ladi. U Dantega boshqa yo‘l borligini aytadi: avval do‘zax, keyin poklanish tog‘i orqali yorug‘likka chiqish kerak.",
"Do‘zax eshigida umidni tark etish haqida dahshatli yozuv bor. U yerda aylanalar pastga qarab torayib boradi. Har bir aylanada gunohiga mos jazo oluvchilar turadi. Dante ayrimlarga achinadi, ayrimlaridan g‘azablanadi. Vergiliy unga yo‘l ko‘rsatib, xavflardan asraydi.",
"Shoir mashhur odamlar va o‘z shahri Florensiyadan bo‘lgan tanishlarini uchratadi. Suhbatlar orqali ochko‘zlik, zo‘ravonlik va aldov qanday oqibatga olib kelishi ko‘rsatiladi. Eng pastda sotqinlar muz ichida qotib qolgan. Ikkala yo‘lovchi yer markazidan o‘tib, yulduzlarni ko‘radi.",
"Poklanish tog‘ida manzara boshqacha. Bu yerda odamlar tavba qilib, kamchiliklaridan xalos bo‘lishga intiladi. Mag‘rurlar og‘ir tosh ko‘taradi, hasadchilar ko‘rish qobiliyatidan vaqtincha mahrum bo‘ladi. Har bir bosqichda Dantening yuki ham yengillashib boradi.",
"Tog‘ cho‘qqisida Vergiliy xayrlashadi. Endi Danteni yoshligida sevgan Beatriche kutib oladi. U shoirni samolar bo‘ylab olib chiqadi. Dante bilim, adolat va ezgulik timsollari bilan suhbatlashadi. Oxirida u ta’riflab bo‘lmas ilohiy nurni ko‘radi.",
"XIV asr boshida yozilgan doston uch qismdan iborat. Unda o‘rta asr e’tiqodi, siyosati va shoirning shaxsiy qarashlari aks etgan. Komediya deyilishiga sabab, safar og‘ir boshlanib, yaxshilik bilan tugaydi. O‘ylab ko‘ring: inson o‘z xatosini anglash uchun nimalardan o‘tishi kerak?"]],
["otalar","Otalar va bolalar","Ivan Turgenev","Roman",[
"Talaba Arkadiy o‘qishni tugatib, otasi Nikolayning qishlog‘iga qaytadi. U bilan do‘sti Bazarov ham keladi. Bazarov shifokorlikka tayyorlanadi va o‘zini nigilist deb biladi. U tajribada tekshirilmagan qoidalarni rad etadi. Ota mehmonlarni quvonib kutadi, ammo tez orada dunyoqarashlar to‘qnashadi.",
"Arkadiyning amakisi Pavel nafis odatlar va eski qadriyatlarni himoya qiladi. Bazarov san’at va an’analarni keskin mensimaydi. Dasturxon atrofidagi bahslar kuchayadi. Nikolay esa o‘g‘lidan uzoqlashib qolishdan xavotirlanadi. U yangi fikrlarni tushunishga urinadi.",
"Do‘stlar shaharga borib, aqlli beva Odinsova bilan tanishadi. U ularni mulkiga mehmonga chaqiradi. Arkadiy singlisi Katya bilan yaqinlashadi. Sevgini bo‘sh tuyg‘u degan Bazarov Odinsovani sevib qoladi. Ayol uning hisini qabul qilmaydi va yigitning ishonchi larzaga keladi.",
"Bazarov ota-onasining uyiga boradi. Keksalar o‘g‘lini juda sog‘ingan, unga mehr bilan qaraydi. U esa uzoq turmay, ketishga shoshiladi. Arkadiy bilan orasida ham kelishmovchilik paydo bo‘ladi. Do‘stlar hayotga turlicha qarashini anglay boshlaydi.",
"Qishloqda Pavel Bazarovni duelga chorlaydi. Pavel yengil yaralanadi, Bazarov unga shifokor sifatida yordam beradi. Arkadiy Katyaga sevgi izhor qilib, oila qurishga tayyorlanadi. Bazarov yana ota-onasiga qaytadi va kasallarni davolashda qatnashadi.",
"Tekshiruv paytida u qo‘lini kesib, kasallik yuqtiradi. O‘limi oldidan Odinsova bilan ko‘rishadi. Ota-onasi qabri yonida qayg‘uradi. 1862-yilgi roman avlodlar tortishuvi ortida ham mehr borligini ko‘rsatadi. O‘ylab ko‘ring: yangilik uchun eskining hammasini rad etish shartmi?"]],
["jekil","Doktor Jekil va janob Xayd","Robert Lyuis Stivenson","Detektiv",[
"Advokat Atterson qarindoshi bilan sayr qilayotib, g‘alati voqeani eshitadi. Xayd ismli odam ko‘chada qizchani shafqatsizlarcha bosib o‘tgan. To‘lov uchun u doktor Jekil imzolagan chekni bergan. Atterson xavotirga tushadi, chunki do‘sti vasiyatida barcha mulkini Xaydga qoldirgan.",
"Advokat Xaydni topib suhbatlashadi. Uning qiyofasi odamda tushuntirib bo‘lmas noxush tuyg‘u uyg‘otadi. Jekil esa bu haqda gapirishni istamaydi va istalgan paytda Xayddan qutula olishini aytadi. Atterson do‘stini kimdir qo‘rqitayotgan bo‘lsa kerak deb o‘ylaydi.",
"Bir yil o‘tib, keksa janob ko‘chada o‘ldiriladi. Guvoh aybdorni Xayd deb taniydi. Politsiya uni izlaydi, ammo u g‘oyib bo‘ladi. Jekil bu odam bilan aloqani uzganini aytadi va yana mehmon qabul qiladi. Biroq tez orada u yana xonasiga qamalib oladi.",
"Jekilning eski do‘sti Lanyon qandaydir dahshatli narsani ko‘rib, kasallanib vafot etadi. Bir kecha xizmatkor Pul Attersondan yordam so‘raydi: laboratoriyadagi ovoz xo‘jayinnikiga o‘xshamaydi. Ular eshikni sindiradi. Ichkarida Jekilning kiyimidagi Xayd o‘lik yotadi.",
"Stolda xatlar qolgan. Lanyon Xayd ko‘z oldida dori ichib Jekilga aylanganini yozgan. Jekil esa odamdagi yaxshi va yomon tomonni ajratmoqchi bo‘lganini tan oladi. Xayd uning yashirin istaklariga erkinlik bergan. Vaqt o‘tib o‘zgarish dorisiz ham boshlangan.",
"Kerakli modda tugagach, Jekil o‘z qiyofasini saqlay olmay qoladi. Xat uning so‘nggi e’tirofi edi. 1886-yilda chop etilgan qissa insonning ichki qarama-qarshiligi va javobgarlikdan qochishi haqida. O‘ylab ko‘ring: yomonlikni Xayd qildimi yoki unga yo‘l ochgan Jekilmi?"]],
["drakula","Drakula","Brem Stoker","Fantaziya",[
"Yosh huquqshunos Jonatan Harker uy sotib olish ishlari uchun Transilvaniyaga boradi. Mahalliy odamlar graf nomini eshitib qo‘rqadi. Qasrda Drakula uni muloyim kutib oladi, ammo kunduzi ko‘rinmaydi va ko‘zguda aksi yo‘q. Jonatan tez orada eshiklar qulflanganini va o‘zi asir ekanini tushunadi.",
"Graf Angliyaga ko‘chishga tayyorlanadi. Jonatan uni tuproq solingan sandiqda yotgan holda topadi. Xavfli yo‘l bilan qasrdan qochishga urinadi. Bu orada uning qaylig‘i Mina dugonasi Lyusi bilan dengiz bo‘yida dam oladi. Portga ekipajsiz qolgan sirli kema kelib uriladi.",
"Lyusi tunda uyqusirab yura boshlaydi va kuchsizlanadi. Bo‘ynida ikki kichik iz paydo bo‘ladi. Doktor Syuard ustozi Van Helsingni chaqiradi. Ular qon quyib, sarimsoq bilan xonani himoya qiladi. Shunga qaramay, Lyusi vafot etadi va keyin vampirga aylanganligi ma’lum bo‘ladi.",
"Van Helsing do‘stlarini haqiqatga ishontiradi. Jonatan sog‘ayib, Minaga turmushga uylanadi. Mina kundalik, xat va gazeta xabarlarini tartibga soladi. Shu yozuvlar grafning yurishini aniqlashga yordam beradi. Guruh uning Londondagi tuproqli sandiqlarini birin-ketin izlab topadi.",
"Drakula Minaga hujum qiladi. Endi vaqt tig‘iz. Graf vataniga qochadi, Mina esa u bilan paydo bo‘lgan ruhiy bog‘lanish orqali yo‘lini aniqlashga yordam beradi. Do‘stlar poyezd, qayiq va otlarda ta’qib qiladi. Qasr yaqinida so‘nggi kurash boshlanadi.",
"Quyosh botishidan oldin graf yo‘q qilinadi va Mina la’natdan xalos bo‘ladi. Kvinsi Morris jangda halok bo‘ladi. 1897-yilgi roman kundalik va xatlar shaklida yozilgan. Unda qo‘rquvga qarshi hamjihatlik ko‘rsatiladi. O‘ylab ko‘ring: qahramonlarga bilim ko‘proq yordam berdimi yoki do‘stlik?"]]
].forEach(([id, title, author, category, qism], n) => {
  if (books.some(b => b.id === id)) return;
  const words = title.split(" ").map((w, i) => `<text x="150" y="${120 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});
;[
["odissey","Odisseya","Gomer","Sarguzasht",[
"Troya urushi tugaganiga ko‘p yil bo‘ldi, ammo Itaka shohi Odissey hali uyiga qaytmagan. Uning saroyini Penelopaga uylanmoqchi bo‘lgan da’vogarlar egallab olgan. Ular kun bo‘yi bazm qilib, boylikni sovuradi. O‘g‘li Telemax ma’buda Afina maslahati bilan otasidan darak izlab yo‘lga chiqadi.",
"Odissey Kalipso orolida ushlab turilgan edi. Xudolar uni qo‘yib yuborishni buyuradi. U sol yasab suzadi, lekin Poseydon bo‘ron ko‘taradi. Zo‘rg‘a qirg‘oqqa chiqqan qahramonga malika Navzikaya yordam beradi. Saroy bazmida u boshidan o‘tganlarini hikoya qila boshlaydi.",
"Safar davomida Odissey va hamrohlari bir ko‘zli devning g‘origa tushib qoladi. Odissey o‘zini Hech kim deb tanishtiradi, devning ko‘zini ko‘r qiladi va qo‘ylar ostiga yashirinib qochadi. Ketayotib esa g‘urur bilan ismini aytadi. Devning otasi Poseydon undan g‘azablanadi.",
"Sehrgar Kirka hamrohlarini cho‘chqaga aylantiradi, Odissey ularni qutqaradi. U o‘liklar dunyosiga borib maslahat oladi. Sirenalar qo‘shig‘ini eshitish uchun o‘zini ustunga bog‘latadi. Keyin kemalar xavfli boshli maxluq va girdob orasidan o‘tadi. Hamrohlari birin-ketin halok bo‘ladi.",
"Itakaga yetgan Odissey gado qiyofasiga kiradi. Sodiq cho‘pon va o‘g‘li unga yordam beradi. Keksa iti egasini tanib, jon beradi. Penelopa kimki eski kamonni tortib, nishonga o‘q uzsa, shunga tegishini e’lon qiladi. Da’vogarlarning birortasi kamonni egolmaydi.",
"Gado kamonni oson tortadi va o‘zini tanitadi. Da’vogarlar jazolanadi. Penelopa to‘shak siri bilan erini sinab ko‘radi va uni taniydi. Qadimgi yunon dostoni sadoqat, sabr va uy sog‘inchi haqida. O‘ylab ko‘ring: Odisseyni ko‘proq aqli qutqaradimi yoki sabri?"]],
["ilohiy","Ilohiy komediya","Dante Aligyeri","Fantaziya",[
"Umrining o‘rtasida Dante qorong‘i o‘rmonda adashib qoladi. Tog‘ga chiqmoqchi bo‘lganda uch yirtqich yo‘lini to‘sadi. Shunda qadimgi shoir Vergiliy paydo bo‘ladi. U Dantega boshqa yo‘l borligini aytadi: avval do‘zax, keyin poklanish tog‘i orqali yorug‘likka chiqish kerak.",
"Do‘zax eshigida umidni tark etish haqida dahshatli yozuv bor. U yerda aylanalar pastga qarab torayib boradi. Har bir aylanada gunohiga mos jazo oluvchilar turadi. Dante ayrimlarga achinadi, ayrimlaridan g‘azablanadi. Vergiliy unga yo‘l ko‘rsatib, xavflardan asraydi.",
"Shoir mashhur odamlar va o‘z shahri Florensiyadan bo‘lgan tanishlarini uchratadi. Suhbatlar orqali ochko‘zlik, zo‘ravonlik va aldov qanday oqibatga olib kelishi ko‘rsatiladi. Eng pastda sotqinlar muz ichida qotib qolgan. Ikkala yo‘lovchi yer markazidan o‘tib, yulduzlarni ko‘radi.",
"Poklanish tog‘ida manzara boshqacha. Bu yerda odamlar tavba qilib, kamchiliklaridan xalos bo‘lishga intiladi. Mag‘rurlar og‘ir tosh ko‘taradi, hasadchilar ko‘rish qobiliyatidan vaqtincha mahrum bo‘ladi. Har bir bosqichda Dantening yuki ham yengillashib boradi.",
"Tog‘ cho‘qqisida Vergiliy xayrlashadi. Endi Danteni yoshligida sevgan Beatriche kutib oladi. U shoirni samolar bo‘ylab olib chiqadi. Dante bilim, adolat va ezgulik timsollari bilan suhbatlashadi. Oxirida u ta’riflab bo‘lmas ilohiy nurni ko‘radi.",
"XIV asr boshida yozilgan doston uch qismdan iborat. Unda o‘rta asr e’tiqodi, siyosati va shoirning shaxsiy qarashlari aks etgan. Komediya deyilishiga sabab, safar og‘ir boshlanib, yaxshilik bilan tugaydi. O‘ylab ko‘ring: inson o‘z xatosini anglash uchun nimalardan o‘tishi kerak?"]],
["otalar","Otalar va bolalar","Ivan Turgenev","Roman",[
"Talaba Arkadiy o‘qishni tugatib, otasi Nikolayning qishlog‘iga qaytadi. U bilan do‘sti Bazarov ham keladi. Bazarov shifokorlikka tayyorlanadi va o‘zini nigilist deb biladi. U tajribada tekshirilmagan qoidalarni rad etadi. Ota mehmonlarni quvonib kutadi, ammo tez orada dunyoqarashlar to‘qnashadi.",
"Arkadiyning amakisi Pavel nafis odatlar va eski qadriyatlarni himoya qiladi. Bazarov san’at va an’analarni keskin mensimaydi. Dasturxon atrofidagi bahslar kuchayadi. Nikolay esa o‘g‘lidan uzoqlashib qolishdan xavotirlanadi. U yangi fikrlarni tushunishga urinadi.",
"Do‘stlar shaharga borib, aqlli beva Odinsova bilan tanishadi. U ularni mulkiga mehmonga chaqiradi. Arkadiy singlisi Katya bilan yaqinlashadi. Sevgini bo‘sh tuyg‘u degan Bazarov Odinsovani sevib qoladi. Ayol uning hisini qabul qilmaydi va yigitning ishonchi larzaga keladi.",
"Bazarov ota-onasining uyiga boradi. Keksalar o‘g‘lini juda sog‘ingan, unga mehr bilan qaraydi. U esa uzoq turmay, ketishga shoshiladi. Arkadiy bilan orasida ham kelishmovchilik paydo bo‘ladi. Do‘stlar hayotga turlicha qarashini anglay boshlaydi.",
"Qishloqda Pavel Bazarovni duelga chorlaydi. Pavel yengil yaralanadi, Bazarov unga shifokor sifatida yordam beradi. Arkadiy Katyaga sevgi izhor qilib, oila qurishga tayyorlanadi. Bazarov yana ota-onasiga qaytadi va kasallarni davolashda qatnashadi.",
"Tekshiruv paytida u qo‘lini kesib, kasallik yuqtiradi. O‘limi oldidan Odinsova bilan ko‘rishadi. Ota-onasi qabri yonida qayg‘uradi. 1862-yilgi roman avlodlar tortishuvi ortida ham mehr borligini ko‘rsatadi. O‘ylab ko‘ring: yangilik uchun eskining hammasini rad etish shartmi?"]],
["jekil","Doktor Jekil va janob Xayd","Robert Lyuis Stivenson","Detektiv",[
"Advokat Atterson qarindoshi bilan sayr qilayotib, g‘alati voqeani eshitadi. Xayd ismli odam ko‘chada qizchani shafqatsizlarcha bosib o‘tgan. To‘lov uchun u doktor Jekil imzolagan chekni bergan. Atterson xavotirga tushadi, chunki do‘sti vasiyatida barcha mulkini Xaydga qoldirgan.",
"Advokat Xaydni topib suhbatlashadi. Uning qiyofasi odamda tushuntirib bo‘lmas noxush tuyg‘u uyg‘otadi. Jekil esa bu haqda gapirishni istamaydi va istalgan paytda Xayddan qutula olishini aytadi. Atterson do‘stini kimdir qo‘rqitayotgan bo‘lsa kerak deb o‘ylaydi.",
"Bir yil o‘tib, keksa janob ko‘chada o‘ldiriladi. Guvoh aybdorni Xayd deb taniydi. Politsiya uni izlaydi, ammo u g‘oyib bo‘ladi. Jekil bu odam bilan aloqani uzganini aytadi va yana mehmon qabul qiladi. Biroq tez orada u yana xonasiga qamalib oladi.",
"Jekilning eski do‘sti Lanyon qandaydir dahshatli narsani ko‘rib, kasallanib vafot etadi. Bir kecha xizmatkor Pul Attersondan yordam so‘raydi: laboratoriyadagi ovoz xo‘jayinnikiga o‘xshamaydi. Ular eshikni sindiradi. Ichkarida Jekilning kiyimidagi Xayd o‘lik yotadi.",
"Stolda xatlar qolgan. Lanyon Xayd ko‘z oldida dori ichib Jekilga aylanganini yozgan. Jekil esa odamdagi yaxshi va yomon tomonni ajratmoqchi bo‘lganini tan oladi. Xayd uning yashirin istaklariga erkinlik bergan. Vaqt o‘tib o‘zgarish dorisiz ham boshlangan.",
"Kerakli modda tugagach, Jekil o‘z qiyofasini saqlay olmay qoladi. Xat uning so‘nggi e’tirofi edi. 1886-yilda chop etilgan qissa insonning ichki qarama-qarshiligi va javobgarlikdan qochishi haqida. O‘ylab ko‘ring: yomonlikni Xayd qildimi yoki unga yo‘l ochgan Jekilmi?"]],
["drakula","Drakula","Brem Stoker","Fantaziya",[
"Yosh huquqshunos Jonatan Harker uy sotib olish ishlari uchun Transilvaniyaga boradi. Mahalliy odamlar graf nomini eshitib qo‘rqadi. Qasrda Drakula uni muloyim kutib oladi, ammo kunduzi ko‘rinmaydi va ko‘zguda aksi yo‘q. Jonatan tez orada eshiklar qulflanganini va o‘zi asir ekanini tushunadi.",
"Graf Angliyaga ko‘chishga tayyorlanadi. Jonatan uni tuproq solingan sandiqda yotgan holda topadi. Xavfli yo‘l bilan qasrdan qochishga urinadi. Bu orada uning qaylig‘i Mina dugonasi Lyusi bilan dengiz bo‘yida dam oladi. Portga ekipajsiz qolgan sirli kema kelib uriladi.",
"Lyusi tunda uyqusirab yura boshlaydi va kuchsizlanadi. Bo‘ynida ikki kichik iz paydo bo‘ladi. Doktor Syuard ustozi Van Helsingni chaqiradi. Ular qon quyib, sarimsoq bilan xonani himoya qiladi. Shunga qaramay, Lyusi vafot etadi va keyin vampirga aylanganligi ma’lum bo‘ladi.",
"Van Helsing do‘stlarini haqiqatga ishontiradi. Jonatan sog‘ayib, Minaga turmushga uylanadi. Mina kundalik, xat va gazeta xabarlarini tartibga soladi. Shu yozuvlar grafning yurishini aniqlashga yordam beradi. Guruh uning Londondagi tuproqli sandiqlarini birin-ketin izlab topadi.",
"Drakula Minaga hujum qiladi. Endi vaqt tig‘iz. Graf vataniga qochadi, Mina esa u bilan paydo bo‘lgan ruhiy bog‘lanish orqali yo‘lini aniqlashga yordam beradi. Do‘stlar poyezd, qayiq va otlarda ta’qib qiladi. Qasr yaqinida so‘nggi kurash boshlanadi.",
"Quyosh botishidan oldin graf yo‘q qilinadi va Mina la’natdan xalos bo‘ladi. Kvinsi Morris jangda halok bo‘ladi. 1897-yilgi roman kundalik va xatlar shaklida yozilgan. Unda qo‘rquvga qarshi hamjihatlik ko‘rsatiladi. O‘ylab ko‘ring: qahramonlarga bilim ko‘proq yordam berdimi yoki do‘stlik?"]]
].forEach(([id, title, author, category, qism], n) => {
  if (books.some(b => b.id === id)) return;
  const words = title.split(" ").map((w, i) => `<text x="150" y="${120 + i * 40}">${w}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="${["#2f5d8a", "#2e7d5b", "#b23a2e", "#6b4a7d", "#1f2a44"][n]}"/><g fill="#fff" font-size="26" text-anchor="middle">${words}</g></svg>`;
  books.push({
    id, title, author, category, price: 0, views: 0,
    image: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
    description: `${author} asarining o‘zbekcha qayta hikoyasi (to‘liq matn emas).`,
    parts: qism.map((content, i) => ({ id: i + 1, title: `${i + 1}-bob`, price: 0, content }))
  });
});