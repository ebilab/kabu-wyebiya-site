const menu = document.querySelector(".menu"),
  nav = document.querySelector("nav");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
const scenes = [
  ["hall", "三重県伊勢市　ゑびや大食堂"],
  ["tour", "ゑびや大食堂　厨房"],
  ["lecture", "ゑびやでの講演風景"],
];
let index = 0;
document.querySelectorAll(".controls button").forEach((button, i) => {
  button.onclick = () => {
    index = (index + (i ? 1 : 2)) % 3;
    const [file, caption] = scenes[index],
      image = document.querySelector(".scene");
    image.src = "images/" + file + ".webp";
    image.alt = caption;
    document.querySelector(".location span").textContent = caption;
    document.querySelector(".num").textContent = "0" + (index + 1);
    document.querySelector(".controls").style.setProperty("--progress", ((index + 1) * 100) / 3 + "%");
  };
});
const articles = document.querySelectorAll(".practice-card"),
  dialog = document.querySelector("dialog");
if (dialog) {
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  articles.forEach((card) => {
    card.querySelector("button").onclick = () => {
      const image = new Image();
      image.src = card.firstElementChild.style.backgroundImage.split('"')[1];
      image.alt = card.querySelector("h3").textContent;
      dialog
        .querySelector("div")
        .replaceChildren(image, card.querySelector("time").cloneNode(true), card.querySelector("template").content.cloneNode(true));
      dialog.querySelector("h2").id = "note-title";
      dialog.setAttribute("aria-labelledby", "note-title");
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  });
}
const period = document.querySelector("#period");
if (period) {
  const filters = document.querySelectorAll("[data-filter]");
  const empty = document.querySelector("#no-notes");
  const dates = new Set(Array.from(articles, card => card.querySelector("time").dateTime));
  for (const date of [...dates].sort().reverse()) {
    const [year, month] = date.split("-");
    period.add(new Option(year + "年" + Number(month) + "月", date));
  }
  function filterNotes() {
    const tag = document.querySelector("[data-filter].is-active").dataset.filter;
    let count = 0;
    for (const card of articles) {
      const matchesMonth = !period.value || card.querySelector("time").dateTime === period.value;
      const matchesTag = tag === "all" || card.dataset.categories.split(" ").includes(tag);
      card.hidden = !(matchesMonth && matchesTag);
      if (!card.hidden) count++;
    }
    document.querySelector("#note-count").textContent = count + "件 / 全" + articles.length + "件";
    empty.hidden = count !== 0;
  }
  for (const button of filters) {
    button.onclick = () => {
      for (const other of filters) {
        other.setAttribute("aria-pressed", other === button);
        other.classList.toggle("is-active", other === button);
      }
      filterNotes();
    };
  }
  period.onchange = filterNotes;
  empty.querySelector("button").onclick = () => {
    period.value = "";
    filters[0].click();
    period.focus();
  };
  filterNotes();
}
