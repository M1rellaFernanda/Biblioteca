// MENU DROPDOWN (link Todos)
const botaoTodos = document.getElementById("btn-todos");
const dropdown = document.getElementById("dropdown");

botaoTodos.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    dropdown.classList.toggle("ativo");
});

// MENU HAMBURGUER
const btn = document.getElementById("btn-menu");
const menu = document.getElementById("menu");
const conteudo = document.getElementById("conteudo-principal"); // ← adiciona

btn.addEventListener("click", () => {
    menu.classList.toggle("aberto");
    btn.classList.toggle("aberto");
    conteudo.classList.toggle("desfocado"); // ← adiciona
});

// Fecha tudo ao clicar fora
document.addEventListener("mousedown", function (e) {
    // Fecha dropdown
    if (!dropdown.contains(e.target) && !botaoTodos.contains(e.target)) {
        dropdown.classList.remove("ativo");
    }

    // Fecha hamburguer
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove("aberto");
        btn.classList.remove("aberto");
        conteudo.classList.remove("desfocado"); // ← adiciona
    }
});

const infoCircle = document.getElementById("info-circle");
const dropdownInfo = document.getElementById("dropdown-info");

infoCircle.addEventListener("click", function () {
    dropdownInfo.classList.toggle("ativo");
});

document.addEventListener("mousedown", function (e) {

    // Fecha dropdown de informações
    if (!dropdownInfo.contains(e.target) && !infoCircle.contains(e.target)) {
        dropdownInfo.classList.remove("ativo");
    }

});