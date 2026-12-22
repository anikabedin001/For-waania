const GIFTS = [
  { num: 1, cat: "Birthday Wish", title: "Happy Birthday, Niharika", prompt: "A warm little wish for your 25th December.", msg: "Happy birthday to my Waania Rahma — Niharika. When you came into my life, the whole room sparkled as if your light illuminated the entire world.", photo: "assets/photo_02.jpg" },
  { num: 2, cat: "First Memory", title: "30 December 2025", prompt: "The day everything shifted into color.", msg: "I still replay our first meeting on 30 December 2025. Before that, days were just days; after that, they had your name on them.", photo: "assets/photo_01.jpg" },
  { num: 3, cat: "Countdown", title: "1st January • 11:00 PM", prompt: "Counting down every minute to Dhaka.", msg: "You arrive in Dhaka on 1st January at 11:00 PM, and honestly my heart has already packed its bags to meet you.", photo: "assets/photo_10.jpg" },
  { num: 4, cat: "Promise #04", title: "Dhanmondi Lake Boat Ride", prompt: "Corrected, kept, and promised properly.", msg: "A Dhanmondi Lake boat ride — or whatever your heart picks. Inshallah, I will plan and do this properly for you, Niharika, no shortcuts.", photo: "assets/photo_07.jpg" },
  { num: 5, cat: "Soundtrack", title: "Tumi — Level Five", prompt: "Press play on the Audiomack bar above.", msg: "Whenever 'Tumi' by Level Five plays, it feels like a background score written for long-distance hearts waiting to collide.", photo: "assets/photo_03.jpg" },
  { num: 6, cat: "Signature Detail", title: "That Smile of Yours", prompt: "My favorite notification.", msg: "Your smile is genuinely one of the nicest things I've ever seen. One look and every tired thought disappears.", photo: "assets/photo_05.jpg" },
  { num: 7, cat: "Signature Detail", title: "Your Obhiman & Red Cheeks", prompt: "Undefeated champion of fake anger.", msg: "Your obhiman is unbeatable. You can never actually stay mad at me — you just turn red, and I lose every argument instantly.", photo: "assets/photo_08.jpg" },
  { num: 8, cat: "Palette", title: "Lavender & Baby Pink", prompt: "Your colors, my moodboard.", msg: "Lavender and baby pink belong to you. Soft, calm, unforgettable — just like the way you exist.", photo: "assets/photo_09.jpg" },
  { num: 9, cat: "Food Date", title: "A Proper Tehari Feast", prompt: "No sharing unless you allow it.", msg: "Hot, aromatic Tehari waiting for us in Dhaka — consider this a standing coupon for whenever you crave it." },
  { num: 10, cat: "Sip & Chill", title: "Drink Trio Pass", prompt: "Pick your cup.", msg: "One Lime Margarita, one Lavender Matcha, or one Caramel Latte with oat milk — your choice, always on me." },
  { num: 11, cat: "Sweet Tooth", title: "Dessert Crawl", prompt: "Four stops, zero guilt.", msg: "Blueberry pancake from White Canary, cheesecake, fruity cake, and mango sticky rice from Emerald — all in your rotation." },
  { num: 12, cat: "Chocolate", title: "Golden Ferrero Rocher", prompt: "For late-night cravings.", msg: "A box of Ferrero Rocher saved for movie nights and 'I miss you' texts." },
  { num: 13, cat: "Cinema Night", title: "Yeh Jawaani Hai Deewani", prompt: "Bunny & Naina energy.", msg: "A cozy rewatch of Yeh Jawaani Hai Deewani with blankets, snacks, and zero rush." },
  { num: 14, cat: "Binge Queue", title: "Emily in Paris", prompt: "Style, chaos, and coffee.", msg: "Whenever you want a Parisian escape, I'm right here to hear every outfit review from Emily in Paris." },
  { num: 15, cat: "Bouquet", title: "White & Pink Lilies", prompt: "Fresh petals for my girl.", msg: "A bouquet of white and pink lilies — because you deserve flowers that match your grace." },
  { num: 16, cat: "Playlist", title: "Imaam & Jodi Abar", prompt: "Songs that stay.", msg: "Imaam by Anuv Jain and Jodi Abar by Angel Noor — adding both to our forever playlist." },
  { num: 17, cat: "Artists & Screen", title: "Anuv, Taylor & Vicky", prompt: "Approved lineup.", msg: "Anuv Jain, Taylor Swift, and Vicky Kaushal on screen — your taste never misses, Niharika." },
  { num: 18, cat: "Map of Us", title: "From Dhaka to NY", prompt: "Places we love.", msg: "Oro Dhaka, lake boats, Bryant Park, Rooftop NY, and The Courtyard — every pin feels sweeter with you." },
  { num: 19, cat: "Festivals", title: "Rojar Eid Together", prompt: "Chand raat wishes.", msg: "Counting down to the next Rojar Eid where we get to celebrate in person without a screen between us." },
  { num: 20, cat: "Seasons", title: "Fall & Dhaka Winter", prompt: "Sweater weather.", msg: "Fall breezes and Dhaka's winter — my favorite excuse to keep you warm." },
  { num: 21, cat: "Wardrobe", title: "You in a Sharee", prompt: "Showstopper.", msg: "Every time you wear a sharee, Dhaka's poetry textbook should add a new chapter." },
  { num: 22, cat: "Scent Memory", title: "Miss Dior & Gucci Flora", prompt: "Pink bottle magic.", msg: "Miss Dior and the pink Gucci Flora — scents that make distance feel slightly less unfair." },
  { num: 23, cat: "Curiosity", title: "Finance & Car Talks", prompt: "Teach me anything.", msg: "I love hearing your finance thoughts and car knowledge — keep nerding out, I'm always listening." },
  { num: 24, cat: "Weekend Ritual", title: "Doremon & Time with Dad", prompt: "Softest corners.", msg: "Childhood Doremon nostalgia, fresh nails, and peaceful weekends with your Dad — protect your peace always." },
  { num: 25, cat: "Final Card", title: "My Forever Coupon", prompt: "Redeemable anytime.", msg: "One unlimited 'I'm here for you' pass for Waania Rahma (Niharika). Happy birthday, my love — see you on 1st January at 11 PM.", photo: "assets/photo_04.jpg" }
];

const STORAGE_KEY_OPENED = "waania_opened_gifts_v1";
const STORAGE_KEY_NOTES = "waania_gift_notes_v1";

let currentIndex = 0;
let opened = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_OPENED) || "[]"));
let notes = JSON.parse(localStorage.getItem(STORAGE_KEY_NOTES) || "{}");

const dotsEl = document.getElementById("stepDots");
const progressText = document.getElementById("progressText");
const unlockedCount = document.getElementById("unlockedCount");
const progressFill = document.getElementById("progressFill");
const cardBadge = document.getElementById("cardBadge");
const cardCategory = document.getElementById("cardCategory");
const cardTitle = document.getElementById("cardTitle");
const cardPrompt = document.getElementById("cardPrompt");
const cardMessage = document.getElementById("cardMessage");
const revealBox = document.getElementById("revealBox");
const revealBtn = document.getElementById("revealBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const photoSlot = document.getElementById("photoSlot");
const stagePhoto = document.getElementById("stagePhoto");
const herReply = document.getElementById("herReply");
const saveReplyBtn = document.getElementById("saveReplyBtn");
const saveStatus = document.getElementById("saveStatus");

function buildDots() {
  dotsEl.innerHTML = "";
  GIFTS.forEach((g, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "step-dot";
    b.textContent = g.num;
    if (opened.has(g.num)) b.classList.add("opened");
    if (idx === currentIndex) b.classList.add("active");
    b.addEventListener("click", () => { currentIndex = idx; render(); });
    dotsEl.appendChild(b);
  });
}

function render() {
  const g = GIFTS[currentIndex];
  const isOpened = opened.has(g.num);

  progressText.textContent = `Card ${g.num} of ${GIFTS.length}`;
  unlockedCount.textContent = `${opened.size} / ${GIFTS.length} Opened`;
  progressFill.style.width = `${(g.num / GIFTS.length) * 100}%`;

  cardBadge.textContent = `Gift #${String(g.num).padStart(2, "0")}`;
  cardCategory.textContent = g.cat;
  cardTitle.textContent = g.title;
  cardPrompt.textContent = g.prompt;
  cardMessage.textContent = g.msg;

  if (g.photo) {
    stagePhoto.src = g.photo;
    stagePhoto.alt = `${g.title} memory`;
    photoSlot.classList.remove("hidden");
  } else {
    photoSlot.classList.add("hidden");
  }

  revealBox.classList.toggle("locked", !isOpened);
  revealBtn.textContent = isOpened ? "Opened ✓ (Tap to Re-read)" : "Unlock & Reveal Gift";

  herReply.value = notes[g.num] || "";
  saveStatus.textContent = "";

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === GIFTS.length - 1;
  buildDots();
}

revealBtn.addEventListener("click", () => {
  const g = GIFTS[currentIndex];
  opened.add(g.num);
  localStorage.setItem(STORAGE_KEY_OPENED, JSON.stringify([...opened]));
  render();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) { currentIndex--; render(); }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < GIFTS.length - 1) { currentIndex++; render(); }
});

saveReplyBtn.addEventListener("click", () => {
  const g = GIFTS[currentIndex];
  notes[g.num] = herReply.value.trim();
  localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes));
  saveStatus.textContent = "Saved!";
});

render();
