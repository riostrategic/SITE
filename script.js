const modal = document.getElementById("modalQuemSomos");
const btnOpen = document.getElementById("btnQuemSomos");
const btnCloseX = document.getElementById("closeModal");
const btnCloseBtn = document.getElementById("btnFecharModal");

// Abrir
btnOpen.addEventListener("click", () => {
    modal.style.display = "flex";
});

// Fechar (nos 3 jeitos possíveis)
const fechar = () => modal.style.display = "none";

btnCloseX.addEventListener("click", fechar);
btnCloseBtn.addEventListener("click", fechar);
window.addEventListener("click", (e) => {
    if (e.target === modal) fechar();
});