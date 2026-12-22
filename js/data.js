
const books = [
    {
        id: "alisa",
        title: "Alisa mo‘jizalar mamlakatida",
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
