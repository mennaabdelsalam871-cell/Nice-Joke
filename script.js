// Popup
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

// Show popup after 2s
setTimeout(() => {
  popup.classList.remove("hidden");
}, 2000);

closePopup.addEventListener("click", () => {
  popup.classList.add("hidden");
});

// Fetch API (Joke)
const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("jokeText");

jokeBtn.addEventListener("click", async () => {
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    if (!res.ok) throw new Error("Failed to fetch joke");
    const data = await res.json();
    jokeText.textContent = `${data.setup} - ${data.punchline}`;
  } catch (error) {
    jokeText.textContent = "Error fetching joke!";
  }
});

// Scroll Animation
const scrollElements = document.querySelectorAll(".animate-on-scroll");

function checkScroll() {
  scrollElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkScroll);
