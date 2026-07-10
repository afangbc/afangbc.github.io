const pieces = window.musicData || [];
const musicList = document.querySelector("[data-music-list]");
const timeElement = document.getElementById("central-time");

function renderMusic() {
  if (!musicList) return;

  musicList.innerHTML = "";

  pieces.forEach((piece) => {
    const card = document.createElement("article");
    card.className = "music-card reveal";
    card.innerHTML = `
      <h3>${piece.title}</h3>
      <p class="muted">${piece.composer}</p>
      <p class="card-copy">${piece.note}</p>
      <div class="tags">
        ${piece.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
    `;
    musicList.appendChild(card);
  });

  document.querySelectorAll(".reveal").forEach((element, index) => {
    setTimeout(() => element.classList.add("visible"), index * 80);
  });
}

function updateCentralTime() {
  if (!timeElement) return;
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
  timeElement.textContent = formatter.format(now);
}

updateCentralTime();
setInterval(updateCentralTime, 60000);

function addRipple(event) {
  const target = event.target.closest("a, button, .card, .project-card, .research-card, .music-card");
  if (!target) return;

  const ripple = document.createElement("span");
  ripple.className = "ripple";
  const rect = target.getBoundingClientRect();
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  target.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);
}

document.addEventListener("click", addRipple);

renderMusic();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
