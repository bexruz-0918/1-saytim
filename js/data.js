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