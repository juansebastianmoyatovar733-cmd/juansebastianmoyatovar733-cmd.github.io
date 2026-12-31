// ===== EDITA AQUÍ TUS DATOS =====
const datos = {
  nombre: "Juan Sebastián Moya Tovar",
  correo: "juansebastianmoyatovar733@gmail.com",
  github: "https://github.com/juansebastianmoyatovar733-cmd",
};

// "repo": repo: "https://github.com/juansebastianmoyatovar733-cmd/NOMBRE-DEL-REPO",
const proyectos = [
  { titulo: "NexaStock", sigla: "N", color: "#3b3fb6", tec: ["Laravel", "PHP"], repo: "https://github.com/juansebastianmoyatovar733-cmd/nexastock-public",
    texto: "Sistema de inventarios con buscador de productos, resumen de ventas y reportes." },
  { titulo: "Tienda en línea", sigla: "TV", color: "#0b6e69", tec: ["PHP", "MySQL"], repo: "https://github.com/juansebastianmoyatovar733-cmd/tienda-publica",
    texto: "Catálogo con carrito de compras y panel para agregar, modificar y eliminar productos." },
  { titulo: "Belleza Valiente", sigla: "BV", color: "#a3285f", tec: ["Flutter", "Laravel", "MySQL"], repo: "",
    texto: "Proyecto en equipo: aplicación de servicios de belleza con perfiles, reservas y notificaciones." },
];
// ================================

document.querySelectorAll("[data-nombre]").forEach(e => e.textContent = datos.nombre);
document.querySelector("#correo").href = "mailto:" + datos.correo;
document.querySelector("#github").href = datos.github;
document.querySelector("#anio").textContent = new Date().getFullYear();

const lista = document.querySelector("#lista");
lista.innerHTML = proyectos.map(p => `
  <article class="proyecto" data-tec="${p.tec.join(",")}">
    <div class="portada" style="--color:${p.color}" aria-hidden="true">${p.sigla}</div>
    <div class="info">
      <h3>${p.titulo}</h3>
      <p>${p.texto}</p>
      <ul class="habilidades">${p.tec.map(t => `<li><strong>${t}</strong></li>`).join("")}</ul>
      ${p.repo ? `<a class="boton" href="${p.repo}" target="_blank" rel="noopener">Ver código</a>` : ""}
    </div>
  </article>`).join("");

const filtros = document.querySelectorAll("[data-filtro]");
filtros.forEach(b => b.addEventListener("click", () => {
  filtros.forEach(x => x.setAttribute("aria-pressed", x === b));
  lista.querySelectorAll(".proyecto").forEach(p => {
    p.hidden = b.dataset.filtro !== "todos" && !p.dataset.tec.split(",").includes(b.dataset.filtro);
  });
}));

const raiz = document.documentElement;
const poner = t => raiz.dataset.tema = t;
let guardado;
try { guardado = localStorage.getItem("tema"); } catch {}
poner(guardado || (matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro"));
document.querySelector("#tema").addEventListener("click", () => {
  poner(raiz.dataset.tema === "oscuro" ? "claro" : "oscuro");
  try { localStorage.setItem("tema", raiz.dataset.tema); } catch {}
});
