const CARDS = [
  ["Happy Birthday, Niharika", "For your 25th December — may this year be gentle, warm, and full of reasons to smile."],
  ["30 December 2025", "The day we first met, and everything quietly changed."],
  ["1st January • 11 PM", "Counting down until you land in Dhaka."],
  ["Dhanmondi Lake Boat Ride", "A Dhanmondi Lake boat ride — or whatever you pick. Inshallah I will do this properly for you."],
  ["Tumi — Level Five", "A song that stays on repeat while waiting for you."],
  ["Your Smile", "Still one of the nicest things I know."],
  ["Your Obhiman", "You can never stay mad at me — you just turn red."],
  ["Lavender & Baby Pink", "Your shades."],
  ["Tehari", "A proper Tehari date in Dhaka."],
  ["Drinks", "Lime margarita, lavender matcha, or caramel latte with oat milk."],
  ["Desserts", "Blueberry pancake from White Canary, cheesecake, fruity cake, or mango sticky rice from Emerald."],
  ["Ferrero Rocher", "Saved for late nights."],
  ["Yeh Jawaani Hai Deewani", "A rewatch whenever you want."],
  ["Emily in Paris", "Coffee and episodes together."],
  ["Lilies", "White and pink lilies."],
  ["Imaam & Jodi Abar", "Songs that belong in our rotation."],
  ["Anuv, Taylor & Vicky", "Always in your favorites."],
  ["Places", "Oro Dhaka, lake boats, Bryant Park, Rooftop NY, The Courtyard."],
  ["Rojar Eid", "Next Eid side by side."],
  ["Fall & Dhaka Winter", "Cold air, warm company."],
  ["Sharee", "My favorite look on you."],
  ["Scents", "Miss Dior and Gucci Flora (pink)."],
  ["Finance & Cars", "Keep telling me everything you learn."],
  ["Doremon & Dad", "Peace, nails done, and weekends with your Dad."],
  ["Always", "Happy birthday, Waania. I'm right here."]
];

let idx = 0;
const opened = new Set();

const counter = document.getElementById("counter");
const cardNum = document.getElementById("cardNum");
const cardTitle = document.getElementById("cardTitle");
const cardBody = document.getElementById("cardBody");
const prevBtn = document.getElementById("prevBtn");
const openBtn = document.getElementById("openBtn");
const nextBtn = document.getElementById("nextBtn");

function render() {
  const [title, body] = CARDS[idx];
  counter.textContent = `${idx + 1} / ${CARDS.length}`;
  cardNum.textContent = String(idx + 1).padStart(2, "0");
  cardTitle.textContent = title;
  cardBody.textContent = body;
  cardBody.classList.toggle("blurred", !opened.has(idx));
  openBtn.textContent = opened.has(idx) ? "Opened" : "Open Card";
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === CARDS.length - 1;
}

openBtn.addEventListener("click", () => { opened.add(idx); render(); });
prevBtn.addEventListener("click", () => { if (idx > 0) { idx--; render(); } });
nextBtn.addEventListener("click", () => { if (idx < CARDS.length - 1) { idx++; render(); } });

render();
