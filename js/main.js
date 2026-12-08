// Simulador de stock para materiales pre-entrega-7

class Material {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}

let materialesEnStock = [
    new Material(1, "Cemento", 8500, 25),
    new Material(2, "Cal", 4200, 18),
    new Material(3, "Arena", 3500, 0),
    new Material(4, "Ladrillos", 220, 150),
    new Material(5, "Hierro", 12000, 12)
];

const formularioMaterial = document.querySelector("#form-material");
const inputNombre = document.querySelector("#input-nombre");
const inputPrecio = document.querySelector("#input-precio");
const inputStock = document.querySelector("#input-stock");
const inputBuscar = document.querySelector("#input-buscar");
const contenedorMateriales = document.querySelector("#contenedor-materiales");
const mensajeFeedback = document.querySelector("#mensaje-feedback");

function mostrarFeedback(texto) {
    mensajeFeedback.textContent = texto;
}

function renderizarMateriales(lista) {
    contenedorMateriales.innerHTML = "";

    if (lista.length === 0) {
        contenedorMateriales.innerHTML = "<p>No hay materiales para mostrar.</p>";
        return;
    }

    lista.forEach((material) => {
        contenedorMateriales.innerHTML += `
            <div class="item-material">
                <div>
                    <h3>${material.nombre}</h3>
                    <p>Precio: $${material.precio} | Stock: ${material.stock}</p>
                </div>
                <button type="button" class="btn-eliminar" data-id="${material.id}">Eliminar</button>
            </div>
        `;
    });
}

renderizarMateriales(materialesEnStock);

formularioMaterial.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = inputNombre.value;
    const precio = Number(inputPrecio.value);
    const stock = Number(inputStock.value);

    if (nombre === "" || inputPrecio.value === "" || inputStock.value === "") {
        mostrarFeedback("Completa nombre, precio y stock para agregar un material.");
        return;
    }

    if (isNaN(precio) || isNaN(stock) || precio < 0 || stock < 0) {
        mostrarFeedback("Ingresa valores numericos validos (mayores o iguales a 0).");
        return;
    }

    let maxId = 0;
    materialesEnStock.forEach((material) => {
        if (material.id > maxId) {
            maxId = material.id;
        }
    });

    const nuevoMaterial = new Material(maxId + 1, nombre, precio, stock);
    materialesEnStock.push(nuevoMaterial);

    renderizarMateriales(materialesEnStock);
    mostrarFeedback("Se agrego el material \"" + nombre + "\" a la lista.");

    inputNombre.value = "";
    inputPrecio.value = "";
    inputStock.value = "";
});

inputBuscar.addEventListener("input", () => {
    const textoBuscado = inputBuscar.value.toLowerCase();
    const filtrados = materialesEnStock.filter((material) =>
        material.nombre.toLowerCase().includes(textoBuscado)
    );
    renderizarMateriales(filtrados);
});

contenedorMateriales.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-eliminar")) {
        const idEliminar = Number(event.target.dataset.id);
        materialesEnStock = materialesEnStock.filter((material) => material.id !== idEliminar);

        renderizarMateriales(materialesEnStock);
        mostrarFeedback("Material eliminado de la lista.");
    }
});