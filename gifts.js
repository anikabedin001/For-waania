const BG_PHOTOS = [
  "./assets/photo_01.jpg",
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
   "Happy birthday, Niharika. Today is yours, and I hope it wraps around you in quiet warmth, soft light, and real peace.\nThe moment you walk into a room, the air shifts as if your presence alone carries enough glow for everyone in it.\nEven from miles away, just thinking of you makes the day feel steadier.\nDon't forget yourself while taking care of everyone else today—just breathe, be soft with yourself, and let it be yours.\nYou remain my favorite person."],

  ["02 • 30 December 2025",
   "December 30, 2025 still feels frozen in my memory, Niharika.\nThe moment I first saw you, the noise around me went quiet and you had my full attention.\nThere was nothing dramatic about it, just one look and I was completely undone.\nEvery day since then has felt like a before-and-after story.\nHearing your voice still pulls me right back to that evening."],

  ["03 • 1st January • 11:00 PM",
   "1st January raat 11 tay tumi Dhakay ashbe — ei kotha-ta bhabtei amar bhitore ekta mishti chot-foti cholche.\nAto din screen-er opare dekhar por, ekhon tomar hashi-ta samne theke dekhar wait ar soi na.\nJourney ja-i hok, amar ghori ekhon sudhu 11 tar dikei takiye ache.\nTomar samne darale prothom ki bolbo janina, tobe ekta boro, warm hug je fixed."],

  ["04 • Dhanmondi Lake Boat Ride",
   "Ekdin amra Dhanmondi lake-e boat ride korbo, dujon sharadin.\nChoto bela theke dekhe ashso, ami sure tumi eta pochondo korbei.\nKono tara chara, shantir moto jol-er majhe boshe thakbo.\nTomar hashi-tai hobe amar oi diner shobcheye boro gift."],

  ["05 • Heart Of Gold",
   "Tomar bhitore je care ar giving nature-ta ache, Niharika, eta ami sotti admire kori.\nTumi manusher jonno onek koro, choto choto jinish-o nijer mathay rekhe dao.\nMajhe majhe mone hoy tumi nijer theke beshi amader din-ta niye bhabo.\nEmon warm heart khub kom manusher thake."],

  ["06 • Tomar Behchaniya",
   "When you miss me, you don't even have to say it out loud, Niharika.\nTomar behchaniya, oi choto osthir bhab-ta dekhei bujhe feli koto ta miss korcho.\nHonestly, eta amar onek bhalo lage — it feels real, not performative.\nEkta call ba choto text-e bujhi tumi amar kache koto ta kache.\nDistance thakleo oi feeling-ta kokhono fake lage na."],

  ["07 • Talkative & Romantic",
   "তুমি কথা বলতে শুরু করলে সময় কোথায় যায় টেরই পাওয়া যায় না, নিহারিকা।\nএকটা গল্প থেকে আরেকটা গল্প, মাঝখানে তোমার রোমান্টিক সব কথা।\nআমি চুপচাপ শুনেই অনেকটা কাটিয়ে দিই, কারণ তোমার কণ্ঠটাই সেরা।\nকখনো সিরিয়াস, কখনো মিষ্টি — কোনো মুহূর্তেই একঘেয়ে লাগে না।\nএই নন-স্টপ তুমিটাকে আমার ভীষণ ভালো লাগে।"],

  ["08 • Master Planner",
   "Tumi je porer din-er date gula agey thekei plan kore rakho, eta ekta alada art.\nTime, spot, vibe — sob kichu tomar hisebe guchano thake.\nAr tumi jokhon plan korte chao, ami khushi monei kori, karon tomar excitement-ta dekhar moto.\nMajhe majhe mone hoy ami sudhu tomar co-pilot.\nBest planner in my book."],

  ["09 • Midnight Bike Kiss",
   "Majh raate, ekdom nirjone, cholonto bike-er oi chumu-tar kotha bhabte gele ekhono hashi chole ashe.\nKono traffic chilo na, kono bhir na — sudhu raater hawa ar amader dui-jon.\nEkdom filmy na, kintu sotti kore romantic ekta memory.\nOi koyekta second-er soft flash-back ekhono amar kache taaja.\nOidin-er bhalobasha-ta ekhono temon-i ache."],

  ["10 • Dhanmondi, DU & TBC",
   "Oidin shuru hoyechilo Dhanmondi-te chaa khawa diye; tarpor DU-te ghura, shokal theke dupur porjonto.\nOkhanei choto fuchka khawa, erpor TBC-te lunch, ar tarpor tomar bondhu-der sathe dekha.\nPurono dalan, chaya, hashi, ar amader kotha — ekdin-er bhitorei eto kichu, tai ei memory-ta alada kore roye geche."],

  ["11 • Khalar Bashay Drop",
   "Tomar khalar bashay drop korar moment-ta ekdom calm chilo.\nBidai nebar agey oi choto hesitation, ar abar dekha korar kotha.\nGhori dekhe chole jawar por-o mon-ta okhanei pore chilo.\nSafe-e pouchate parai shanti peyechilam."],

  ["12 • Obhiman & Red Cheeks",
   "Tomar obhiman-ta je amar kache ki, Niharika.\nTumi onek chesta koro amar upor raag dekhabar, kintu sotti kore raag korte paro na.\nEktu porei mukh-ta lal hoye jay, ar amar tokhon shob bhul-bhal kotha bhule jete mon chay.\nSotti bolte, tomar oi lal mukh-ta dekhar jonnoi majhe majhe ami ektu adorer khunti kori."],

  ["13 • Six-Seven Days Chapter",
   "৩০ ডিসেম্বর থেকে ৫ জানুয়ারি — এই ছয়-সাত দিন আমার জীবনের সেরা অধ্যায়গুলোর একটা।\nস্বল্প সময়েই এতটা স্মৃতি, এতটা হাসি, এতটা আপন হয়ে যাওয়া।\nপ্রতিটা দিনের শেষে মনে হতো আরও একটু সময় থাকলে ভালো হতো।\nদূরত্বের মাঝেও এই দিনগুলো আমাকে সাহস দেয়।\nসবকিছুর শুরুটা এভাবেই থাকুক।"],

  ["14 • Lavender & Baby Pink",
   "Lavender ar baby pink dekhei tomar kotha mone pore jay.\nAto soft, ato graceful — tomar energy-r sathe ekdom match kore.\nKono dress ba room-e ei color dekhle ami nijer moto smile dei.\nSimple, warm, ar unforgettable.\nTomar shades gulai amar favorite."],

  ["15 • Tehari & Cravings",
   "Tehari, lavender matcha, ar caramel latte with oat milk.\nTomar choice gulor moddheo ekta alada personality ache.\nKhabar niye tomar excitement dekhte amar bhalo lage.\nDhakay asle ekta porer por ekta list tick korbo.\nSob treat amar dike."],

  ["16 • Sweet Corner",
   "White Canary-r blueberry pancake, cheesecake, fruity cake, ar Emerald-er mango sticky rice.\nSathe Ferrero Rocher — tomar sweet corner-ta ekdom royal.\nAmi to khabar-er cheye tomar khushi-ta beshi dekhi.\nEkdin shob gula abar try korbo.\nSweetest girl, sweetest cravings."],

  ["17 • Songs That Stay",
   "Tumi by Level Five, Imaam by Anuv Jain, ar Jodi Abar by Angel Noor.\nEi gaan gulo bajle ami nijer ojan-tei tomar kotha bhabi.\nTaylor Swift ar Anuv Jain-er line guloteo tomake khuje pai.\nDistance-e thakle music-i sobcheye kacher bridge.\nAmader playlist ekhono baki."],

  ["18 • Screen & Vibe",
   "Yeh Jawaani Hai Deewani, Emily in Paris, ar Vicky-r screen presence.\nTomar pochonder cinema-series gulo niye kotha bolte bhalo lage.\nEkta cozy raate blanket-er niche boshe sob dekhar plan ache.\nTumake hashte dekhlei amar half kaaj sesh.\nBest company always."],

  ["19 • Lilies & Scents",
   "White ar pink lilies, Miss Dior, ar pink Gucci Flora.\nGhorer bhitoreo tomar presence-ta emon-i soft.\nEkta ghrana-o purono din-ke abar samne niye ashe.\nTomar jonno sobcheye sundor phul-tai rakhbo.\nAlways my favorite."],

  ["20 • Sharee & Grace",
   "Sharee-te tomake agey kokhono dekhi nai, Niharika — ebar-i prothom dekhbo.\nOi kotha bhabtei amar bhitore ekta alada excitement kaj korche.\nTraditional look-e tomar grace ar warmth kemne jole, dekhar wait.\nSimple thakleo tumi sobar cheye alada.\nKeep shining, Niharika."],

  ["21 • Finance, Cars & Dad",
   "Finance knowledge, car talks, childhood Doremon, nails done, ar weekends with Dad.\nEi choto choto details guloi tomake complete kore.\nTumi jokhon nijer duniya-r kotha bolo, ami mon diye shuni.\nFamily-r protir tomar tan-ta ami khub respect kori.\nThako emon-i rooted."],

  ["22 • Places We Love",
   "Dhakar moddhe Oro Dhaka, lake boat, ar The Courtyard — ebar sob ghure dekhbo.\nAr Bryant Park ar New York-er rooftop-e InshaAllah khub taratari jabo.\nJaiga gulo alada, kintu sobar keno-te tumi acho.\nNotun plan gulo amader jonno opekkha korche.\nEkshathe ghurbo aro."],

  ["23 • Late-Night Talks",
   "Raater shantite tomar sathe kotha bola-ta amar ekta alada addiction.\nKono agenda thake na, just random thoughts, hashi, ar future-er choto choto swapno.\nEi call-gulo amader distance-ta ke onek choto kore dey."],

  ["24 • Worth Every Mile",
   "Whatever comes next, InshaAllah, it is going to be extraordinary.\nCarrying the weight of long distance at this stage of life isn't easy, and I truly believe every ounce of that patience is building toward something rare and lasting.\nWhen marriage finally finds us, InshaAllah, may it be peaceful, gentle, and free of all the noise—just us, finally home."],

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
  cardBody.textContent = body;
  cardBody.classList.toggle("blurred", !opened.has(idx));
  openBtn.textContent = opened.has(idx) ? "Opened" : "Open Story";
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === CARDS.length - 1;
}

openBtn.addEventListener("click", () => { opened.add(idx); render(); });
prevBtn.addEventListener("click", () => { if (idx > 0) { idx--; render(); } });
nextBtn.addEventListener("click", () => { if (idx < CARDS.length - 1) { idx++; render(); } });

render();

const bgAudio = document.getElementById("bgAudio");
const musicBtn = document.getElementById("musicBtn");
const KEY_PLAY = "waania_music_playing";
const KEY_TIME = "waania_music_time";

function syncMusicLabel() {
  if (!bgAudio || !musicBtn) return;
  musicBtn.textContent = bgAudio.paused ? "Play Tumi (Loop)" : "Pause Tumi";
}

function saveMusicState() {
  if (!bgAudio) return;
  localStorage.setItem(KEY_PLAY, bgAudio.paused ? "0" : "1");
  localStorage.setItem(KEY_TIME, String(bgAudio.currentTime || 0));
}

if (bgAudio && musicBtn) {
  const savedTime = parseFloat(localStorage.getItem(KEY_TIME) || "0");
  if (!Number.isNaN(savedTime) && savedTime > 0) {
    bgAudio.addEventListener("loadedmetadata", () => {
      bgAudio.currentTime = savedTime % (bgAudio.duration || savedTime + 1);
    }, { once: true });
  }

  if (localStorage.getItem(KEY_PLAY) === "1") {
    bgAudio.play().catch(() => {}).finally(syncMusicLabel);
  } else {
    syncMusicLabel();
  }

  musicBtn.addEventListener("click", async () => {
    try {
      if (bgAudio.paused) await bgAudio.play();
      else bgAudio.pause();
    } catch (e) {}
    saveMusicState();
    syncMusicLabel();
  });

  setInterval(saveMusicState, 1000);
  window.addEventListener("beforeunload", saveMusicState);
}
