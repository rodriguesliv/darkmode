
const toggle = document.getElementById("modo-toggle");
const body = document.body;


if (localStorage.getItem("modo") === "dark") {
  body.classList.add("dark");
  toggle.checked = true;
}


toggle.addEventListener("change", () => {
  body.classList.toggle("dark");
  localStorage.setItem("modo", body.classList.contains("dark") ? "dark" : "light");
});


const modal = document.getElementById("modal");
const fechar = document.querySelector(".close");
const titulo = document.getElementById("tituloModal");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    titulo.textContent = `Informações do ${card.textContent}`;
    modal.style.display = "flex";
  });
});

fechar.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
