const input = document.querySelector("#query");
const directory = document.querySelector("#directory");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");

function visibleProfiles(value) {
  const q = value.trim().toLowerCase();
  if (!q && !window.settings.showWithoutQuery) return [];
  return window.profiles.filter((p) => {
    const tags = window.pairs[p.pair].tags.join(" ");
    const text = [p.name, p.role, p.stack, tags].join(" ");
    return text.toLowerCase().includes(q);
  });
}

function line(tag, text, className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function render() {
  const profiles = visibleProfiles(input.value);
  directory.replaceChildren();
  for (const p of profiles) {
    const card = document.createElement("article");
    card.dataset.id = p.id;
    card.append(
      line("h2", p.name || "Perfil pendiente"),
      line("p", p.role || "Rol pendiente"),
      line("p", p.stack || "Tecnología pendiente"),
      line("p", window.pairs[p.pair].tags.join(" · "), "tags")
    );
    directory.append(card);
  }
  count.textContent = `${profiles.length} perfiles`;
  empty.hidden = profiles.length !== 0;
}
input.addEventListener("input", render);
render();
