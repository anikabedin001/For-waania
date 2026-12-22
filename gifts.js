const BG_PHOTOS = [
  "./assets/photo_01.jpg",
  "./assets/photo_02.jpg",
  "./assets/photo_03.jpg",
  "./assets/photo_04.jpg",
  "./assets/photo_05.jpg",
  "./assets/photo_06.jpg",
  "./assets/photo_07.jpg",
  "./assets/photo_08.jpg",
  "./assets/photo_09.jpg",
  "./assets/photo_10.jpg"
];

const CARDS = [
  ["01 • Happy Birthday, Niharika",
   "Happy bday, Niharika. Sotti bolte, 25 December asar agey thekei amar moner bhitore ekta alada anondo jome ache.\nTumi dhukar por mone holo pura room-ta ekdom jol jol kore uthlo, jeno tomar alo-tei sob kichu alokito hoye gelo.\nAto dure thakleo tomar kotha bhabte bhabtei amar din-ta kete jay.\nTumi je bhabe sobar jonno koro, nijer kotha bhule giye care nao, eta amar onek bhalo lage.\nAajker din-ta tomar nijer moto kore, ekdom shantir sathe katao.\nAmar shobcheye priyo manushta tumi."],

  ["02 • 30 December 2025",
   "December 30, 2025 still feels frozen in my memory, Niharika.\nThe moment I first saw you, the noise around me went quiet and you had my full attention.\nThere was nothing dramatic about it, just one look and I was completely undone.\nEvery day since then has felt like a before-and-after story.\nHearing your voice still pulls me right back to that evening."],

  ["03 • 1st January • 11:00 PM",
   "1st January raat 11 tay tumi Dhakay ashbe — ei kotha-ta bhabtei amar bhitore ekta mishti chot-foti cholche.\nAto din screen-er opare dekhar por, ekhon tomar hashi-ta samne theke dekhar wait ar soi na.\nJourney ja-i hok, amar ghori ekhon sudhu 11 tar dikei takiye ache.\nTomar samne darale prothom ki bolbo janina, tobe ekta boro, warm hug je fixed."],

  ["04 • Dhanmondi Lake Boat Ride",
   "৪ নম্বর কার্ডটা তোমার জন্য একদম আলাদা করে রেখেছি, নিহারিকা।\nধানমন্ডি লেকে নৌকায় চড়া — কিংবা তোমার যা করতে মন চায়, সেটাই করব।\nইনশাআল্লাহ এটা আমি ভালো মতো করব, কোনো তাড়াহুড়ো বা অজুহাত ছাড়া।\nতুমি প্ল্যান করতে চাইলে করো, আমি সাথে আছি, আর চাইলে আমিই গুছিয়ে রাখব।\nতোমার খুশিটাই সবার আগে।"],

  ["05 • Provider Mentality",
   "Tomar bhitore je provider mentality-ta ache, Niharika, eta ami sotti admire kori.\nTumi manusher jonno onek koro, choto choto jinish-o nijer mathay rekhe dao.\nAmader 30 Dec theke 5 Jan-er din guloteo bujhechi tumi koto ta invest koro.\nMajhe majhe mone hoy tumi nijer theke beshi amader din-ta niye bhabo.\nEmon warm heart khub kom manusher thake."],

  ["06 • Tomar Bechaini",
   "When you miss me, you don't even have to say it out loud, Niharika.\nTomar bechaini, oi choto osthir bhab-ta dekhei bujhe feli koto ta miss korcho.\nHonestly, eta amar onek bhalo lage — it feels real, not performative.\nEkta call ba choto text-e bujhi tumi amar kache koto ta kache.\nDistance thakleo oi feeling-ta kokhono fake lage na."],

  ["07 • Talkative & Romantic",
   "তুমি কথা বলতে শুরু করলে সময় কোথায় যায় টেরই পাওয়া যায় না, নিহারিকা।\nএকটা গল্প থেকে আরেকটা গল্প, মাঝখানে তোমার রোমান্টিক সব কথা।\nআমি চুপচাপ শুনেই অনেকটা কাটিয়ে দিই, কারণ তোমার কণ্ঠটাই সেরা।\nকখনো সিরিয়াস, কখনো মিষ্টি — কোনো মুহূর্তেই একঘেয়ে লাগে না।\nএই নন-স্টপ তুমিটাকে আমার ভীষণ ভালো লাগে।"],

  ["08 • Master Planner",
   "Tumi je porer din-er date gula agey thekei plan kore rakho, eta ekta alada art.\nTime, spot, vibe — sob kichu tomar hisebe guchano thake.\nAr tumi jokhon plan korte chao, ami khushi monei kori, karon tomar excitement-ta dekhar moto.\nMajhe majhe mone hoy ami sudhu tomar co-pilot.\nBest planner in my book."],

  ["09 • Bike-er Chumu",
   "Bike-er moddhe oi chumu-tar kotha bhabte gele ekhono hashi chole ashe.\nTraffic, noise, sob kichu ek side-e pore gesilo oi koyekta second-e.\nEkdom filmy na, kintu sotti kore romantic ekta memory.\n30 Dec to 5 Jan-er sobcheye soft flash-back gulor ekta.\nOidin-er bhalobasha-ta ekhono taaja."],

  ["10 • TBC Lunch",
   "TBC-te amader lunch-ta ekhono mone porle pet bhore jay, kintu mon bhore na.\nKhabarer cheye beshi mone ache table-er opasher kotha gula.\nTumi jokhon nijer plan-gula bolchile, ami just takiye chilam.\nChoto choto moment guloi boro memory hoye jay.\nOidin-er lunch-ta amar favorite."],

  ["11 • DU Ghure Dekha",
   "ঢাকা বিশ্ববিদ্যালয় পুরোটা ঘুরে দেখার দিনটাও দারুণ ছিল, নিহারিকা।\nপুরোনো দালান, ছায়া, আর হাঁটতে হাঁটতে আমাদের শেষ না হওয়া কথা।\nকোনো তাড়া ছিল না, শুধু দুজনের সময়টাকে উপভোগ করা।\nক্যাম্পাসের ওই বিকেলটা আমাদের ৬-৭ দিনের গল্পে আলাদা জায়গা নিয়ে আছে।\nআবার হাঁটব ওখানে একদিন।"],

  ["12 • Khalar Bashay Drop",
   "Tomar khalar bashay drop korar moment-ta ekdom calm chilo.\nBidai nebar agey oi choto hesitation, ar abar dekha korar kotha.\n30 Dec to 5 Jan-er bhitore eita chilo onek real ekta transition.\nGhori dekhe chole jawar por-o mon-ta okhanei pore chilo.\nSafe-e pouchate parai shanti peyechilam."],

  ["13 • Choto Fuchka",
   "Choto fuchka khawar oi choto stop-ta amar khub priyo.\nTok-jhal-er majhe tomar expression-ta chilo sobcheye cute.\nStreet-side choto khushi guloi to amader real bond banay.\nEk plate-e sesh na howar obhiman-ta ekhono mone ache.\nNext time abar double order hobe."],

  ["14 • Obhiman & Red Cheeks",
   "Tomar obhiman-ta je amar kache ki, Niharika.\nTumi onek chesta koro amar upor raag dekhabar, kintu sotti kore raag korte paro na.\nEktu porei mukh-ta lal hoye jay, ar amar tokhon shob bhul-bhal kotha bhule jete mon chay.\nSotti bolte, tomar oi lal mukh-ta dekhar jonnoi majhe majhe ami ektu adorer khunti kori."],

  ["15 • 30 Dec to 5 Jan",
   "৩০ ডিসেম্বর থেকে ৫ জানুয়ারি — এই ছয়-সাত দিন আমার জীবনের সেরা অধ্যায়গুলোর একটা।\nস্বল্প সময়েই এতটা স্মৃতি, এতটা হাসি, এতটা আপন হয়ে যাওয়া।\nপ্রতিটা দিনের শেষে মনে হতো আরও একটু সময় থাকলে ভালো হতো।\nদূরত্বের মাঝেও এই দিনগুলো আমাকে সাহস দেয়।\nসবকিছুর শুরুটা এভাবেই থাকুক।"],

  ["16 • Lavender & Baby Pink",
   "Lavender ar baby pink dekhei tomar kotha mone pore jay.\nAto soft, ato graceful — tomar energy-r sathe ekdom match kore.\nKono dress ba room-e ei color dekhle ami nijer moto smile dei.\nSimple, warm, ar unforgettable.\nTomar shades gulai amar favorite."],

  ["17 • Tehari & Cravings",
   "Tehari, lime margarita, lavender matcha, ar caramel latte with oat milk.\nTomar choice gulor moddheo ekta alada personality ache.\nKhabar niye tomar excitement dekhte amar bhalo lage.\nDhakay asle ekta porer por ekta list tick korbo.\nSob treat amar dike."],

  ["18 • Sweet Corner",
   "White Canary-r blueberry pancake, cheesecake, fruity cake, ar Emerald-er mango sticky rice.\nSathe Ferrero Rocher — tomar sweet corner-ta ekdom royal.\nAmi to khabar-er cheye tomar khushi-ta beshi dekhi.\nEkdin shob gula abar try korbo.\nSweetest girl, sweetest cravings."],

  ["19 • Songs That Stay",
   "Tumi by Level Five, Imaam by Anuv Jain, ar Jodi Abar by Angel Noor.\nEi gaan gulo bajle ami nijer ojan-tei tomar kotha bhাবি.\nTaylor Swift ar Anuv Jain-er line guloteo tomake khuje pai.\nDistance-e thakle music-i sobcheye kacher bridge.\nAmader playlist ekhono baki."],

  ["20 • Screen & Vibe",
   "Yeh Jawaani Hai Deewani, Emily in Paris, ar Vicky-r screen presence.\nTomar pochonder cinema-series gulo niye kotha bolte bhalo lage.\nEkta cozy raate blanket-er niche boshe sob dekhar plan ache.\nTumake hashte dekhlei amar half kaaj sesh.\nBest company always."],

  ["21 • Lilies & Scents",
   "White ar pink lilies, Miss Dior, ar pink Gucci Flora.\nGhorer bhitoreo tomar presence-ta emon-i soft.\nEkta ghrana-o purono din-ke abar samne niye ashe.\nTomar jonno sobcheye sundor phul-tai rakhbo.\nAlways my favorite."],

  ["22 • Sharee & Grace",
   "Sharee-te tomake dekhar por kotha guli atke jay.\nTraditional look-e tomar confidence ar warmth ekshathe jole.\n30 Dec to 5 Jan-er chobi guloteo oi glow-ta roye geche.\nSimple thakleo tumi sobar cheye alada.\nKeep shining, Niharika."],

  ["23 • Finance, Cars & Dad",
   "Finance knowledge, car talks, childhood Doremon, nails done, ar weekends with Dad.\nEi choto choto details guloi tomake complete kore.\nTumi jokhon nijer duniya-r kotha bolo, ami mon diye shuni.\nFamily-r protir tomar tan-ta ami khub respect kori.\nThako emon-i rooted."],

  ["24 • Places We Love",
   "Oro Dhaka, lake boat, Bryant Park, Rooftop NY, ar The Courtyard.\nJaiga gulo alada, kintu sobar keno-te tumi acho.\nDhaka-r rastay hok ba durer kono city-te, pashe tumi thaklei hobe.\nNotun plan gulo amader jonno opekkha korche.\nEkshathe ghurbo aro."],

  ["25 • Always Yours",
   "২৫ নম্বর কার্ডে এসে শুধু একটাই কথা বলার আছে, নিহারিকা।\nতুমি যেমন আছো, ঠিক তেমনভাবেই তোমাকে ভালোবাসি — তোমার অভিমান, পরিকল্পনা, আর যত্নসহ।\n২৫ ডিসেম্বরের জন্মদিনের অনেক শুভেচ্ছা।\n১ জানুয়ারি রাত ১১টায় দেখা হচ্ছে, ইনশাআল্লাহ।\nসবসময় তোমার পাশেই আছি।"]
];

let idx = 0;
const opened = new Set();

const counter = document.getElementById("counter");
const cardNum = document.getElementById("cardNum");
const cardTitle = document.getElementById("cardTitle");
const cardBody = document.getElementById("cardBody");
const cardBgPhoto = document.getElementById("cardBgPhoto");
const prevBtn = document.getElementById("prevBtn");
const openBtn = document.getElementById("openBtn");
const nextBtn = document.getElementById("nextBtn");

function render() {
  const [title, body] = CARDS[idx];
  const bgIndex = Math.floor(idx / 2) % BG_PHOTOS.length;

  cardBgPhoto.style.backgroundImage = `url('${BG_PHOTOS[bgIndex]}')`;
  counter.textContent = `${idx + 1} / ${CARDS.length}`;
  cardNum.textContent = String(idx + 1).padStart(2, "0");
  cardTitle.textContent = title;
  cardBody.innerHTML = body.replace(/\n/g, "<br />");
  cardBody.classList.toggle("blurred", !opened.has(idx));
  openBtn.textContent = opened.has(idx) ? "Opened" : "Open Story";
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === CARDS.length - 1;
}

openBtn.addEventListener("click", () => { opened.add(idx); render(); });
prevBtn.addEventListener("click", () => { if (idx > 0) { idx--; render(); } });
nextBtn.addEventListener("click", () => { if (idx < CARDS.length - 1) { idx++; render(); } });

render();
