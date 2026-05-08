import { useState, useRef } from 'react';

// Data Kosakata
const kamusData = [
    { term: "Pebulle Ada’", def: "Menunjuk pada keseluruhan majelis." },
    { term: "Pebaba Ada’", def: "Menunjuk pada satu orang majelis." },
    { term: "To Titanam Indo", def: "Ibu." },
    { term: "To Titanam ambe", def: "Bapak." },
    { term: "Ænæ’ gassim", def: "Generasi muda. Identik kuat fisik, cepat bekerja, atau cekatan. Mereka yang paling terdepan." },
    { term: "Una’ penaba", def: "Dari lubuk hati yang paling dalam." },
    { term: "Paondo", def: "Tradisi lisan yang diturun temurunkan." },
    { term: "Manosso", def: "Menyesal." },
    { term: "Mala’bi’", def: "Mulia." },
    { term: "Maseho", def: "Kudus." },
    { term: "Nasolonni", def: "Ditebus." },
    { term: "Labba", def: "Cakrawala." },
    { term: "Ulolo’", def: "Alat musik terbuat dari batang padi dan daun rumbia (mirip sangkakala)." },
    { term: "Tandilom", def: "Alat musik terbuat dari tempurung kelapa dan kayu." },
    { term: "Sajoam", def: "Tarian." },
    { term: "Padalim", def: "Mirip Gong." },
    { term: "Tappaam pudu’", def: "Tutur kata." },
    { term: "Kitekka kalo’, kilambam mata uwai", def: "Melampaui batas." }
];

// --- MESIN DATA BARU ---
const initialLiturgy = [
    { id: 1, type: 'title', text: "HETTENNA PEHUMALAKAM" },
    { id: 2, type: 'subtitle', text: "LÆNGÆM DEBATA" },
    { id: 3, type: 'note', text: "Penaniam Dipake: PKJ & NKB Battu Haka Penaniam KJ BB" },
    
    { id: 4, type: 'section', text: "1. Pa'patokaam: Pa’pasediaam" },
    { id: 5, type: 'row', role: "", instruction: "Yolona la ma'sambajam Pebaba Ada', menani yolo mesa penaniam susinna: Melayani Lebih Sungguh; battu haka Pehingngii Sambajangku; battu haka senga'na", text: "Sambajam illalam tambim Pebulle Ada'" },
    { id: 6, type: 'row', role: "P. Ada'", instruction: "", text: "Kada Salama’na Pebulle Ada'\nKisohom Salama’ sola ponno kakassiam lako mentu'na to titanam ambe', to titanam indo', ænæ' gassim, anna ingganna kasahapuam illalam sanganna puang Yesus, lakbi-lakbinna ke deenni maneanna mangngalataba illalam inde hettem pehumalakam allo temo." },
    { id: 7, type: 'paragraph', text: "Kristus too’na kapagannangam, untambaikia’, napasakutu anna napasakalebu, mendadi to sahapu illalam sanganNa Yesus Kristus illalam Gereja Toraja Mamasa. Umba susi battakadanNa naua: \"Masakke anna malino napasakutu Penaba Maseho, sakalebu sihhapam mesa bætæ puntinna hupatau, mesa Penaba Maseho, mesa Debata, mesa kamatappakam, mesa pantedokam, anna mesa Puang Allataala Ambena ingganna to matappa. Sulekia' menomba memala’ lako Debata sola unæ’ penabanta, umpolalam kamaloloanNa Puang Allataala, tapuji anna tapomatande sanganNa situhu' ondona anna ujæ’na to puha napasalama' Yesus Kristus." },
    { id: 8, type: 'row', role: "", instruction: "", text: "Sola pa'elo'Na Debata, umpatoka pesuana………..la ma'tahia diada' ilalam pehumalakanta allo temo." },
    
    { id: 9, type: 'section', text: "2. Pahandukna Pehumalakam" },
    { id: 10, type: 'row', role: "P. Ada'", instruction: "Ke’dek Tau", text: "Mapia ke'de'kia' pada-pada, anna umpujikia’ umpa’kasallei sanganNa Debata, Muolai sajoanna tosumajo" },
    { id: 11, type: 'row', role: "Menani", instruction: "mahassam sumajo mentamam Pebulle ada’ sola Toma'tahia diada'. Toma’tahia diada' mutahima suhak maseho diomai Penatua, lamendadi tanda dibeem takka anna dudungam lama'tahia diada'", text: "PKJ/NKB/Penaniam BMB:" },
    
    { id: 12, type: 'section', text: "3. Tokoanna Pehumalakam" },
    { id: 13, type: 'row', role: "P. Ada'", instruction: "", text: "Inde Pehumalakam dadi ilalam sanganna, Puang Alataala: Ambe Tometampa, Yesus pesulanta, Sola Pepatettena penaba maseho. Amin!" },
    { id: 14, type: 'row', role: "Menani", instruction: "Do =E, Palu 2", text: "1 . | 1 . | 2 3 2 1 | 1 0 ||\nA min a min", isNotation: true },
    { id: 15, type: 'row', role: "P. Ada'", instruction: "Kada Salama’na Debata napalambik Pebulle Ada’", text: "Salama’ Mana’ pakkamasena anna kamasannangam Yabomai Debata Ambe, Yesus Kristus, Penaba maseho lamuunduk kasahapuam pada-pada." },
    { id: 16, type: 'row', role: "Jumaa’", instruction: "", text: "Lanaundukko Dukak." },
    { id: 161, type: 'row', role: "", instruction: "Muokko’ tau sule", text: "" },
    
    { id: 17, type: 'section', text: "4. Pampujiam (Mazmur 150)" },
    { id: 18, type: 'row', role: "P. Ada'", instruction: "Kada Debata la Mepatetta illalam Pehumalakam", text: "Issinna Jumaa’ to nakamasei Debata. Maingkoa’ tapada-pada sola ponno kakassiam, tapakkasallei, tapomatande sanganNa Debata, sakalebu penaba, anna pikkihanta, susi Kada Debata tisuhak illalam Pampujiam 150 naua: Haleluya! Pakasallei Puang yabo ongeam masehoNa!" },
    { id: 19, type: 'row', role: "Jumaa’", instruction: "", text: "Pakkasallei Puang Yabo Labba Matotokna!" },
    { id: 20, type: 'row', role: "P. Ada’", instruction: "", text: "Pakasallei Puang, anu’ Ta’deem Mutondonni!" },
    { id: 21, type: 'row', role: "Jumaa’", instruction: "", text: "Pakksallei Puang, situhhu’ Kakasalleanna" },
    { id: 22, type: 'row', role: "P. Ada’", instruction: "", text: "Pakkasallei Puang, umponi ulolo’" },
    { id: 23, type: 'row', role: "Jumaa’", instruction: "", text: "Pa’kasallei puang, umponi tandilom anna katapi" },
    { id: 24, type: 'row', role: "Pebaba Ada’", instruction: "", text: "Pa’Kasallei puang, umponi gæ’nda-gæ’da anna sajoam" },
    { id: 25, type: 'row', role: "Jumaa’", instruction: "", text: "Pa’ kasallei puang, umponi Katapi anna sulim." },
    { id: 26, type: 'row', role: "Pebaba Ada’", instruction: "", text: "Pa’ kasallei Puang, umponi Padalim memassim" },
    { id: 27, type: 'row', role: "Jumaa’", instruction: "", text: "Sihatam, ingganna to menaba umpa’kasallei DEBATA!" },
    { id: 28, type: 'row', role: "Jumaa’", instruction: "", text: "Haleluya!" },
    { id: 29, type: 'row', role: "Menani", instruction: "", text: "Penaniam KJ BMB:" },
    
    { id: 30, type: 'section', text: "5. Umbata Pahenta Debata" },
    { id: 31, type: 'row', role: "P. Ada’", instruction: "Ke’de’ tau", text: "Take'de pada-pada, tapehingngii pahenta pakkamase, lamendadi pahenta katuboam, alla’ta Debata anna alla’ta padanta ma’ hupatau, susi tisuhuk ilalam Matius 22:37-40 naua:\nNatimba' Puang Yesus naua: 'Kamaseiko Debatammu sola unæ’ penabammu, anna tanangam penabammu, anna mentuk pikkihammu. Ianto tookna ætokam maneanna. Ætokam kependuanganna, susisiam, naua kamaseiko padammu hupatua susi umkamaseiko kalemu. Iantoo inde 2 ætokam mendadi tookna Pepaondonganna Musa anna suha'na ingganna nabi'. Amin!\nKasahapuangku padam too pahenta Debata, lamupomasannam." },
    { id: 32, type: 'row', role: "Menani", instruction: "Do= A, C, Palu 3.", text: "3   5   6      6   1 7   5      3   3   5   3   2   1      2   3     5   5  '\nLa  ma  san    nam lako  tau    to  um  poha  e   ka  da     de  ba    ta\n\n3   5   6   1   2  3  3 . 1   6   5     1   6  5   6     3   2   1   1\nAnna na-pa-il-la-lam penabai    su  si  masia    anna  bengi", isNotation: true },
    { id: 321, type: 'row', role: "", instruction: "Muokko' tau sule", text: "" },
    
    { id: 33, type: 'section', text: "6. Muakui Dosa" },
    { id: 34, type: 'row', role: "P. Ada’", instruction: "", text: "Tæ’ deem moi mesa hupatau la lappa' dio mai dosa. Pa'de angga'ta dio olo kamatandeanNa Puang Allataala. Iam (n) too anna la mengkalao illalam unæ’ penabanta, mengkadiæ dio oloNa Debata, annatapelaui panampungam ilalam sambajam. Tapa'sambajanna':\n\nDebata Tometampaki, Debata ilalam sanganna Yesus Kristus, Debata penaba maseho. Tomuampuam pa’mana’ anna pakkamase. Kiakui anna manossokam dio olo mala’bi’mu anna kamasehoamMu, kiua: Kami to ponno dosa lempam kasalaam. Kitekka kalo’ kilambam mata uwai kamasehoamMu anna kamaloloamMu. Anna tæ’deem kamatohoangki mulappak i kaleki. Puang Kamaseikam!" },
    { id: 35, type: 'row', role: "Menani", instruction: "Do D, E, Palu 4 (maelak-elak ajanganna)", text: "5   3   3   3   5   6   5   3   2   3 . . 0\nPu....ang kamase.... ... i   kam", isNotation: true },
    { id: 36, type: 'row', role: "P. Ada’", instruction: "", text: "Ta deem pada makambamna dosaki dio oloMu, anna buda kasalaam kipogau' lako padangki ma’hupatau. Susi tanangam penabangki, teem tappaam pudu'ki, sule lako pa’pogaukangki. Susi diitanna, teem tænadiita. Puang kamaseikam!" },
    { id: 37, type: 'row', role: "Menani", instruction: "", text: "5   3   3   3   5   6   5   3   2   3 . . 0\nPu....ang kamase.... ... i   kam", isNotation: true },
    { id: 38, type: 'row', role: "P. Ada’", instruction: "", text: "Mannassa anna tæ’ deem kituhu'i pa'elo’-Mu, anna tæ’kam umpake mana’ pa'kamase lako kaleMu sola sakalebu penabangki, anna mentu pikkihangki, Anna tæ’kam ungkamasei padangki hupatau susi ungkamasei kaleki. Kristus ampunniangkam mentu' dosaki!" },
    { id: 39, type: 'row', role: "Menani", instruction: "", text: "5   5   5   5   1   1 . 1  2   3   1   2  1 . . 0\nKris-tus am-pun-niang-kam, men-tu’ do- sa ki", isNotation: true },
    { id: 40, type: 'row', role: "P. Ada’", instruction: "", text: "Sola sanganna Yesus Kristus, panampungkam, kamaseikam, bakahuikam, undukkam, anna mala masannamkam muola lalam pak elo’Mu, lambik lako kamatendeam-Mu." },
    { id: 41, type: 'row', role: "Jumaa’", instruction: "", text: "A  min. (1.......1)" },
    
    { id: 42, type: 'section', text: "7. Kaheba Panampungamna Debata" },
    { id: 43, type: 'row', role: "TMD", instruction: "", text: "Jumaa’ to nakamasei Puang. Puang Allataala to handam kuasa anna mamase, tandaam ilalam kaleNa Yesus Kristus, muolai kamateam anna katuboanna sule dio mai alla’na tomate. Balikiak nasolonni dio mai kakuasaanna dosa anna kamateam... Nasuhum to mendadi pebaba Ada’ ditambai anna dipamatotok muolai kakuasanna Yesus Kristus, kupalambik lako inggænnæ umma’Na, kaheba panampungam dosa ilalam sanganna Puang Alataala ambeta, ænæ’, sola penaba maseho. Amin." },
    { id: 44, type: 'row', role: "P. Ada’", instruction: "", text: "Umma’ kasahapuam ilalam Puang Allataala, Maingkoa' sola masannam taækæ’ kakassiam længæm Debata aka mana’ pakkamasena lako kita’." },
    { id: 45, type: 'row', role: "Menani", instruction: "", text: "KJ BB (PS, VG, Solo:)" },
    
    { id: 46, type: 'section', text: "8. Ipa’tahiaam Batta Kada Debata" },
    { id: 47, type: 'row', role: "TMD", instruction: "Sambajam la Umbata Suha’Maseho", text: "Yolona mubatakia’ suha’ maseho anna lamupehingngii batta kada Debata, mapia tapatokai penabanta, umpelao pepakatoto’ anna pemasiæ’ penaba ilalam sambajam. Tapaksambajamna’." },
    { id: 48, type: 'row', role: "TMD", instruction: "Umbata Suha’ Maseho", text: "Susim too KadanNa Debata puha tahingngi. Kehongkok anna Katambakam to mupaillalam penaba batta kada Debata Masiæ anna bengi. Haleluya battu haka Hosiana battu haka Maranatha." },
    { id: 49, type: 'row', role: "Menani", instruction: "Do = E, F, Palu 6 (2x3). Dipasiohoi Allo Kasallena to Sahani.", text: "1  3  4  5 . 3 | 4  5  6  5 . 3 | 4  5  6  5 . 3 | 4  3  2  1 . .\nHaleluya,        haleluya,        ha le-lu-ya      A- min\nHosiana,         hosiana,         hosi-ana         A- min\nMaranatha,       maranatha,       ma-ra-na-tha     A- min", isNotation: true },
    { id: 50, type: 'row', role: "TMD", instruction: "Khotbah", text: "Umpemandalam anna umpemasia' Kada Debata..." },
    { id: 51, type: 'row', role: "", instruction: "Saat Teduh", text: "Dipasalui penaba Battakada Debata puha dihingngi" },
    { id: 52, type: 'row', role: "Menani", instruction: "", text: "Mutahima Kada Debata to puha dihingngi illalam mesa penaniam: Hettem senga' kedeenni" },
    
    { id: 53, type: 'section', text: "9. Muakui Kapeimangam" },
    { id: 54, type: 'row', role: "P. Ada'", instruction: "Situhuk Pangngakuam 'Nicea Konstantinopel'", text: "Take'de'a' pada-pada, anna muakui Kapeimanganta, situhu Pangngakuam to disahandanni dio kota Nicea Konstantinopel.\n\nSola kakalebuanna ingganna to matappa' illalam mentu wattu anna ongeam, la pada-padakia' muakui kepeimanganta lako Debata, taua:" },
    { id: 541, type: 'row', role: "Semua", instruction: "", text: "Kukatappa'i anggam mesa Puang Allataala, Ambe To Handam Kuasa, to umpadadi langi anna lino, sola inggænna aka-aka susi diitanna teem ta’ na diita.\n\nAnna anggam mesa Debata, Debatanta Yesus Kristus, Æna' mesanNa Debata to Metampa, to didadiam buttu di Puang Allataala, to innæ deemmi pempom dio mai wattunna tæ’pi dipadadi inde lino,\n\nPuang Allataala to buttu di Puang Allataala, Kamasiækam to buttu di Kamasiækam, Puang Allataala tungka ianna to buttu di Puang Allataala tungka ianna, didadiam, taia pakpapia lima, susi siam sipa’Na Ambe to Handam Kuasa, anna la umpadadi ingganna-ingganna sia; to puha umpatohho kamatandeanNa yabo suhuga,\n\nTuhum Yabomai suhuga aka kita’ makhupatau anna kasalamakanta,\n\nmendadi hupatau muolai pengkæhænganNa Penaba Maseho, nadadiam ænæ’ daha Maria, lambi' mentolino;\n\nditokek yabo kaju sitambem nasolomki’ diomai kasalaanta, wattunna Pontius Pilatus ma'pahenta, musikdim kamapikdikam lambi' mate, dipatama ku'bu', tibangum sule illalam allo katallunna, umba susi dipayolo lambam illalam Suha' Maseho; tiækæ' længæm suhuga, muokko' dio tandai kananNa Ambe to Handam Kuasa;\n\nanna la ma'pasule sule yabo mai naponnoi kamatandeanNa\nla umpahessa ingganna to tubo anna to mate, kapahentaanNa sule lako saloko-lakona.\n\nKukatappa'i Penaba Maseho,\nto disa'bu' Debata to mebeem katuboam, to buttu illalam mai kaleNa Ambe To Handam Kuasa anna Ænæ’ mesanNa Puang Allataala to dipenombai anna dipomatande, to puha ma'battakada napalombum ingganna nabi. Kukatappa'i deem mesa kakalebuam masehona to matappa', anna kamesaanna to sahani, anna deem pesuaNa Debata to bali dipakumba’i palak.\n\nKuakui kuua deem mesa pantedokam la umpa patandaam diua deem kapanampungam dosa. Kuampai la deem katibangonganna sule to mate, anna katuboam dio lino bakahu. Amin!" },
    { id: 55, type: 'row', role: "", instruction: "Muokko' tau sule", text: "To Menani kedeempi" },
    { id: 551, type: 'row', role: "TMD", instruction: "Sambajamna TMD. dibubum sambajam “Ambeki Yabo Suhuga”", text: "Ambeki yabo suhuga, dipala’bi sangammu, pasulei katomahajaamu, dadi pa’elokmu illalam inde lino umba susi yabo suhuga. Beengkanni kinande la sundum kiande allo temo. Anna ampuanniangkam kasalaangki, susi muampunnikam dukak to kasalaam lako kaleki. Anna daa ullappa'kam tama pa'sændækam, ampo la ullappakkam dio mai kakuasaanna kakadakeam. [Aka Iko to umpuængam kapahentaam, anna kakuasaam, anna kamatandeam sule lako salako-lakona. Amin.]" },
    
    { id: 56, type: 'section', text: "10. Pemala' Kakassiam" },
    { id: 57, type: 'row', role: "P. Ada’", instruction: "Kada Debata Lilli'na Pemala kakassiam", text: "Inggann solasubungku to nakamasei Puang Allataala. Maikoa' tapada-pada pa'kuhhu’ sumanga’ dio oloNa Debata umbaba bua-bua kapeimanganta, tapasiundum tapasalui penaba Battakada Debata, umba susi titulik ilalam Maleakhi 3:10 naua: \"Babai bua pemala' bahe sapulona pallolongammu lako banua masehoku, anna mala deem liu toka kinande illalam. Anna umpangngitaiæ’, Kao Debata puæna langi' sola lino ma'battakada. Ta’ mala tala kutungka'iangko ingganna ba'ba langi'Ku, anna kupatitollo-tolloangko pa’tamba’-Ku.\" (Battu haka senga'na susinna: Roma 12:1; 2 Kor.9:6-7; 2 Kor.9:7-8; 2 Kor 8:11-14.)" },
    { id: 58, type: 'row', role: "", instruction: "Dipa pelelangam", text: "Bua Kakassiam ma'hupa baham ke deenni." },
    { id: 581, type: 'row', role: "", instruction: "", text: "Bua kakassiam dipopenani kedeenni" },
    { id: 582, type: 'row', role: "", instruction: "Dipalao tanggu", text: "Bua Kakassaim mendoi’na." },
    { id: 583, type: 'row', role: "P. Ada’", instruction: "", text: "Dipasindum umbaba bua kakassiamta, la menanikik umpuji sanganNa Debata illalam mai mesa penaniam." },
    { id: 59, type: 'row', role: "Menani", instruction: "Maka buda balajanna penaniam, iya mala dipopakkahupa-hupa ato'na to menani", text: "Penaniam dipake ... (Sambil mengumpulkan persembahan)" },
    { id: 60, type: 'row', role: "P. Ada'", instruction: "Ke'de' tau. Sambajam bua kakassiam", text: "Mapia ke'de'kia' pada-pada anna maksambajamkiak:\nO Debata, Iko puæna langi anna lino sola mentu issinna. Tinandakam matim olo kamatandeamMu kipasiundum umbaba bua kakassiangki. Tahimai Debata, anna ummasehoi, kipake illalam pengkæhægam diada'Mu. Aka inde bua kakassiamna umma'Mu, nababa sola unæ’ penabanna. Tamba’ kam pada-pada, anna mala inde bua kakassiamna umma’Mu mala dipa’ongeam situhuk ongeanna ungkæhæ bela'  ada'Mu illalam inde lino. Susim too inde sambajangki kibaba illalam sanganNa Yesus Kristus, Debata to mepasalama’. Amin! (Battu haka sambajam diala ikale).\n\n(Muokko’ tau sule)" },
    
    { id: 61, type: 'section', text: "11. Tula' Dipalambik lako Jumaa & Berkat" },
    { id: 62, type: 'row', role: "P. Ada'", instruction: "Ke'de' tau", text: "Tappana puha tahingngi Kada MasehoNa Kristus, iya kela mala ia ma'takka' ma'ulalam illaam penabanta..." },
    { id: 63, type: 'row', role: "TMD", instruction: "Pelauam Tamba'", text: "Inggannako kasahapuam to nakamasei Debata. Pa pasulengko sola kamalinoam, kamasannangam buttu di Puang Allataala... Patokai penabammu, anna untahimai tamba’ Debata!\n\n'Mana pa'kamaseNa Yesus Kristus, anna pa'kamaseNa Puang Allataala, anna pepamoloNa Puang Penaba Maseho la naundu'koa' pada-pada, mengkalao temo sule lako salako-lakona. Amin!'" },
    { id: 64, type: 'row', role: "Jumaa'", instruction: "Do E, F, Palu 3", text: "6 7 1 | 5 . 1 | 3 . 1 2 | 1.0 ||\nA- min, ya, a- min.", isNotation: true },
    { id: 65, type: 'row', role: "P. Ada'", instruction: "", text: "Issinna jumaa' to nakamasei Debata, la pada- padakia’ menani umbubum hettem pehumalangkam lako Debata umpenani mesa penaniam." },
    { id: 66, type: 'row', role: "", instruction: "Saat Teduh", text: "Tungga’ umbeho kalena Jumaa' lako Debata." },
    { id: 67, type: 'row', role: "", instruction: "", text: "Sisalama' Jumaa' anna To Ma'tahia diada' dio olona ba'ba." },
    { id: 68, type: 'row', role: "", instruction: "", text: "Sambajam illaam tambim Pebulle ada'" },
    { id: 69, type: 'row', role: "Menani", instruction: "", text: "PTM. 62:1 \"Kubeho lako Puang Yesus Katuboangku\", battu haka PTM 69:1 \"Pasolaiæ o Puang Yesus\", battu haka penaniam senga'." },
    { id: 70, type: 'row', role: "", instruction: "", text: "MA'SAMBAJAM PEBABA ADA'" },
    { id: 71, type: 'row', role: "", instruction: "", text: "SISALAMA-LAMA' PEBULLE ADA' MANE DIÆLÆI STOLA." }
];

function App() {
    const [activeTab, setActiveTab] = useState('liturgi');
    const [isEditMode, setIsEditMode] = useState(false);
    
    // State untuk mengatur isi secara dinamis
    const [liturgy, setLiturgy] = useState(initialLiturgy);
    const [headerTitle, setHeaderTitle] = useState("GTM Klasis Buntumalangka' I");
    const [headerSubtitle, setHeaderSubtitle] = useState("Minggu Katallunna • Ranteberang 2025");
    
    // Referensi untuk input file upload tersembunyi
    const fileInputRef = useRef(null);

    // Fungsi Mesin Pemindah Baris
    const moveUp = (index) => {
        if(index === 0) return;
        const newData = [...liturgy];
        const temp = newData[index-1];
        newData[index-1] = newData[index];
        newData[index] = temp;
        setLiturgy(newData);
    };

    const moveDown = (index) => {
        if(index === liturgy.length - 1) return;
        const newData = [...liturgy];
        const temp = newData[index+1];
        newData[index+1] = newData[index];
        newData[index] = temp;
        setLiturgy(newData);
    };

    const deleteItem = (index) => {
        const newData = liturgy.filter((_, i) => i !== index);
        setLiturgy(newData);
    };

    const addItemBelow = (index) => {
        const newData = [...liturgy];
        newData.splice(index + 1, 0, { 
            id: Date.now(), 
            type: 'row', 
            role: 'P. Ada\'', 
            instruction: 'Instruksi baru', 
            text: 'Teks liturgi baru...' 
        });
        setLiturgy(newData);
    };

    // Menyimpan editan teks ke dalam State (sehingga tidak hilang saat ditata)
    const updateItem = (index, field, value) => {
        const newData = [...liturgy];
        newData[index][field] = value;
        setLiturgy(newData);
    };
    
    // --- FITUR DOWNLOAD DATA (EKSPOR JSON) ---
    const handleDownloadData = () => {
        // Menggabungkan data liturgy dan pengaturan header menjadi satu objek
        const dataToSave = {
            title: headerTitle,
            subtitle: headerSubtitle,
            content: liturgy
        };
        
        // Mengubah objek menjadi string JSON
        const jsonString = JSON.stringify(dataToSave, null, 2);
        
        // Membuat "file virtual" (blob) di browser
        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        
        // Membuat tautan tersembunyi untuk memicu proses download
        const link = document.createElement('a');
        link.href = url;
        link.download = `Liturgi_GTM_${new Date().getTime()}.json`;
        document.body.appendChild(link);
        link.click();
        
        // Membersihkan tautan setelah download selesai
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };
    
    // --- FITUR UPLOAD DATA (IMPOR JSON) ---
    const handleUploadClick = () => {
        // Membuka jendela dialog pilih file
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                // Membaca dan menerjemahkan isi file JSON
                const uploadedData = JSON.parse(e.target.result);
                
                // Memastikan file yang diupload formatnya benar
                if (uploadedData.content && Array.isArray(uploadedData.content)) {
                    setLiturgy(uploadedData.content);
                    if (uploadedData.title) setHeaderTitle(uploadedData.title);
                    if (uploadedData.subtitle) setHeaderSubtitle(uploadedData.subtitle);
                    alert("Berhasil! Data liturgi telah diperbarui dari file.");
                } else {
                    alert("Error: Format file tidak dikenali. Pastikan ini adalah file JSON Liturgi GTM yang valid.");
                }
            } catch (error) {
                alert("Error saat membaca file. File mungkin rusak atau bukan format JSON yang benar.");
                console.error(error);
            }
        };
        // Mereset nilai input file agar bisa upload file yang sama berkali-kali jika perlu
        event.target.value = null; 
        reader.readAsText(file);
    };

    // Warna untuk Peran
    const getRoleColor = (role) => {
        if (role === "P. Ada'" || role === "P.Ada’" || role === "Pebaba Ada’") return "text-blue-700 font-bold";
        if (role === "Jumaa'" || role === "Jumaa’") return "text-green-700 font-bold";
        if (role === "Semua") return "text-indigo-700 font-bold uppercase";
        if (role === "Menani") return "text-purple-700 font-bold italic";
        if (role === "TMD") return "text-red-700 font-bold";
        return "text-gray-800 font-semibold";
    };

    // Tampilan Tombol Kontrol (Hanya muncul saat mode edit)
    const ControlButtons = ({ index }) => {
        if (!isEditMode) return null;
        return (
            <div className="flex justify-end gap-2 mb-1 bg-gray-100 p-1 rounded border border-gray-300 print:hidden shadow-sm">
                <button onClick={() => moveUp(index)} className="bg-white px-2 rounded border border-gray-400 hover:bg-gray-200 text-xs font-bold" title="Pindah ke Atas">↑</button>
                <button onClick={() => moveDown(index)} className="bg-white px-2 rounded border border-gray-400 hover:bg-gray-200 text-xs font-bold" title="Pindah ke Bawah">↓</button>
                <button onClick={() => addItemBelow(index)} className="bg-blue-100 px-2 rounded border border-blue-400 hover:bg-blue-200 text-blue-800 text-xs font-bold" title="Tambah Baris di Bawahnya">Tambah</button>
                <button onClick={() => deleteItem(index)} className="bg-red-100 px-2 rounded border border-red-400 hover:bg-red-200 text-red-800 text-xs font-bold" title="Hapus Baris Ini">Hapus</button>
            </div>
        );
    };

    return (
        // Wrapper luar dengan tambahan text-left untuk menimpa aturan rata tengah bawaan Vite/Create React App
        <div className="bg-gray-100 font-sans min-h-screen w-full text-left">
            {/* Input file tersembunyi untuk fitur Upload */}
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept=".json" 
                className="hidden" 
            />
            
            {/* Wrapper utama pengganti .app-container */}
            <div className="max-w-[480px] mx-auto bg-white min-h-screen shadow-2xl relative pb-[60px] flex flex-col text-left">
                
                {/* App Bar / Header */}
                <div className="bg-blue-800 text-white p-4 sticky top-0 z-10 shadow-md flex justify-between items-center print:hidden">
                    <div className="flex-1 mr-2 text-left">
                        <h1 
                            className={`text-xl font-bold w-full ${isEditMode ? 'border border-dashed border-white bg-blue-700 px-1 rounded outline-none' : ''}`}
                            contentEditable={isEditMode}
                            suppressContentEditableWarning
                            onBlur={(e) => setHeaderTitle(e.target.innerText)}
                        >
                            {headerTitle}
                        </h1>
                        <p 
                            className={`text-xs text-blue-200 mt-1 w-full ${isEditMode ? 'border border-dashed border-white bg-blue-700 px-1 rounded outline-none' : ''}`}
                            contentEditable={isEditMode}
                            suppressContentEditableWarning
                            onBlur={(e) => setHeaderSubtitle(e.target.innerText)}
                        >
                            {headerSubtitle}
                        </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                        {/* Tombol Upload (Impor) */}
                        <button onClick={handleUploadClick} className="bg-orange-600 hover:bg-orange-500 p-2 rounded-full shadow" title="Buka / Impor File Liturgi">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                        </button>
                        {/* Tombol Download (Ekspor) */}
                        <button onClick={handleDownloadData} className="bg-teal-600 hover:bg-teal-500 p-2 rounded-full shadow" title="Simpan / Download Liturgi">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        </button>
                        <button onClick={() => window.print()} className="bg-blue-600 hover:bg-blue-500 p-2 rounded-full shadow" title="Cetak / Simpan PDF">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                        </button>
                        <button onClick={() => setIsEditMode(!isEditMode)} className={`${isEditMode ? 'bg-red-500 hover:bg-red-400' : 'bg-green-500 hover:bg-green-400'} p-2 rounded-full shadow text-white`} title={isEditMode ? "Matikan Mode Edit" : "Nyalakan Mode Edit"}>
                            {isEditMode ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path></svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="p-4 flex-1 overflow-y-auto">
                    {isEditMode && (
                        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-3 mb-4 text-sm rounded print:hidden shadow-sm text-left">
                            <strong>🛠 Mode Layout Pro Aktif!</strong> <br/>Kini kamu bisa mengedit teks mana saja, serta menggunakan tombol di setiap baris untuk <b>memindah, menambah, atau menghapus</b> tata letak!
                        </div>
                    )}
                    
                    {/* TAB 1: LITURGI */}
                    <div style={{ display: activeTab === 'liturgi' ? 'block' : 'none' }}>
                        {liturgy.map((item, index) => {
                            const editClass = isEditMode ? "border border-dashed border-blue-400 bg-blue-50 px-1 rounded outline-none" : "";
                            
                            return (
                                <div key={item.id} className={`${isEditMode ? 'mb-6 p-2 border-2 border-transparent hover:border-gray-200 rounded text-left' : 'mb-1 text-left'}`}>
                                    <ControlButtons index={index} />
                                    
                                    {/* Tipe: Title Utama */}
                                    {item.type === 'title' && (
                                        <h2 className={`text-lg font-bold text-gray-800 text-center ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'text', e.target.innerText)}>{item.text}</h2>
                                    )}
                                    
                                    {/* Tipe: Subtitle */}
                                    {item.type === 'subtitle' && (
                                        <h3 className={`text-md font-semibold text-gray-700 text-center ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'text', e.target.innerText)}>{item.text}</h3>
                                    )}
                                    
                                    {/* Tipe: Note / Penjelasan */}
                                    {item.type === 'note' && (
                                        <p className={`text-sm text-gray-500 mt-2 text-center mb-6 ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'text', e.target.innerText)}>{item.text}</p>
                                    )}

                                    {/* Tipe: Judul Section */}
                                    {item.type === 'section' && (
                                        <div className="bg-blue-50 border-l-4 border-blue-500 p-3 my-4 rounded-r text-left">
                                            <h2 className={`text-lg font-bold text-blue-900 ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'text', e.target.innerText)}>{item.text}</h2>
                                        </div>
                                    )}

                                    {/* Tipe: Paragraf Biasa */}
                                    {item.type === 'paragraph' && (
                                        <p className={`text-gray-800 mb-4 text-justify ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'text', e.target.innerText)}>{item.text}</p>
                                    )}

                                    {/* Tipe: Baris Liturgi Utama */}
                                    {item.type === 'row' && (
                                        <div className="mb-4 border-b border-gray-100 pb-2 text-left">
                                            {/* Instruksi */}
                                            {(item.instruction || isEditMode) && (
                                                <p className={`text-sm text-gray-500 italic mb-1 text-left ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'instruction', e.target.innerText)}>
                                                    {item.instruction ? `(${item.instruction})` : (isEditMode ? "(Ketik instruksi di sini jika ada...)" : "")}
                                                </p>
                                            )}
                                            
                                            <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-left">
                                                {/* Peran / Tokoh */}
                                                {(item.role || isEditMode) && (
                                                    <span className={`w-24 shrink-0 text-left ${getRoleColor(item.role)} ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'role', e.target.innerText)}>
                                                        {item.role || (isEditMode ? "Peran..." : "")}
                                                    </span>
                                                )}
                                                
                                                {/* Teks Dialog (Sekarang menggunakan text-justify untuk rata kiri-kanan) */}
                                                <span className={`flex-1 whitespace-pre-wrap ${item.isNotation ? 'font-mono text-sm leading-relaxed text-gray-700 bg-gray-50 p-2 rounded border border-gray-200 text-left' : 'leading-[1.6] text-gray-800 text-justify'} ${editClass}`} contentEditable={isEditMode} suppressContentEditableWarning onBlur={(e) => updateItem(index, 'text', e.target.innerText)}>
                                                    {item.text}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        
                        {/* KREDIT PEMBUAT (Footer Resmi) */}
                        <div className="text-center text-xs text-gray-400 mt-12 mb-4 border-t pt-6">
                            Dipersiapkan oleh:<br/>
                            <strong className="text-gray-500 font-semibold mt-1 inline-block">Tim Penerjemah Bahasa Bambam Versi Klasis Buntumalangka' I</strong>
                        </div>

                    </div>

                    {/* TAB 2: KOSAKATA */}
                    <div style={{ display: activeTab === 'kosakata' ? 'block' : 'none' }}>
                        <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">Kamus Kata Sulit</h2>
                        <p className="text-sm text-gray-500 mb-6 text-center">Bantuan terjemahan bahasa Bambam ke bahasa Indonesia.</p>
                        
                        <div className="space-y-3">
                            {kamusData.map((item, index) => (
                                <div key={index} className="bg-white p-3 rounded shadow-sm border border-gray-200 text-left">
                                    <h3 className="font-bold text-blue-800 text-left">{item.term}</h3>
                                    <p className="text-gray-700 mt-1 text-left">{item.def}</p>
                                </div>
                            ))}
                        </div>
                        <br/><br/>
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-around p-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] print:hidden">
                    <button 
                        onClick={() => setActiveTab('liturgi')}
                        className={`flex flex-col items-center p-2 rounded w-1/2 ${activeTab === 'liturgi' ? 'text-blue-700 bg-blue-50' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                        <span className="text-xs font-semibold">Liturgi</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('kosakata')}
                        className={`flex flex-col items-center p-2 rounded w-1/2 ${activeTab === 'kosakata' ? 'text-blue-700 bg-blue-50' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>
                        <span className="text-xs font-semibold">Kosakata</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default App;