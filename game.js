const imagenes = [
  { id: 1, src: "https://www.clarin.com/2015/03/24/H1JtXsaQx_1200x0.jpg" },
  { id: 2, src: "https://i.pinimg.com/1200x/c0/98/57/c09857f096cc80a948a4cc6fb5faaefc.jpg" }
];

let tablero = document.getElementById("tablero");
let cartas = [];
let primera = null;
let bloqueo = false;

/* Crear cartas */
function iniciar() {
  tablero.innerHTML = "";
  cartas = [...imagenes, ...imagenes]
    .sort(() => Math.random() - 0.5);

  cartas.forEach(img => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.id = img.id;

    carta.innerHTML = `
      <div class="carta-inner">
        <div class="cara atras">?</div>
        <div class="cara frente">
          <img src="${img.src}">
        </div>
      </div>
    `;

    carta.addEventListener("click", () => voltear(carta));
    tablero.appendChild(carta);
  });
}

/* Voltear cartas */
function voltear(carta) {
  if (bloqueo || carta.classList.contains("volteada")) return;

  carta.classList.add("volteada");

  if (!primera) {
    primera = carta;
    return;
  }

  bloqueo = true;

  if (primera.dataset.id === carta.dataset.id) {
    // Son iguales
    primera = null;
    bloqueo = false;
  } else {
    // No son iguales
    setTimeout(() => {
      carta.classList.remove("volteada");
      primera.classList.remove("volteada");
      primera = null;
      bloqueo = false;
    }, 1000);
  }
}

iniciar();