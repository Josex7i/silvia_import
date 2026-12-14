// Catálogo completo Silvia Imports con nombres de marca completos
const productos = [
    // POLOS ADULTO
    { id: 1, nombre: "Polo Verde Camisero", marca: "TOMMY HILFIGER", talla: "L", precio: 90, categoria: "polos", nota: "", foto: "img/polo_verde_camisero.png" },
    { id: 2, nombre: "Polo Rosado Camisero", marca: "TOMMY HILFIGER", talla: "L", precio: 90, categoria: "polos", nota: "", foto: "img/polo_rosado_camisero.png" },
    { id: 3, nombre: "Polo Azul Camisero", marca: "TOMMY HILFIGER", talla: "M", precio: 90, categoria: "polos", nota: "", foto: "img/polo_azul_camisero.png" },
    { id: 4, nombre: "Polo Blanco Camisero con Raya Azul", marca: "TOMMY HILFIGER", talla: "M", precio: 90, categoria: "polos", nota: "", foto: "img/polo_blanco_camisero_raya_azul.png" },
    { id: 5, nombre: "Polo Negro con Verde Camuflado", marca: "GUESS", talla: "S", precio: 75, categoria: "polos", nota: "", foto: "img/polo_negro_camuflado.jpeg" },
    { id: 6, nombre: "Polo Azul Cuello Redondo Rayas", marca: "ARMANI", talla: "M", precio: 130, categoria: "polos", nota: "", foto: "img/polo_azul_cuelloredondo.png" },
    { id: 7, nombre: "Polo Plomo con Banderita", marca: "TOMMY HILFIGER", talla: "XL", precio: 100, categoria: "polos", nota: "", foto: "img/polo_plomo_banderita.png" },
    { id: 8, nombre: "Polo Azul con Franja Blanco", marca: "TOMMY HILFIGER", talla: "XL", precio: 100, categoria: "polos", nota: "", foto: "img/polo_azul_franjablanco.png" },
    { id: 9, nombre: "Polo Blanco con Franja Azul", marca: "TOMMY HILFIGER", talla: "S", precio: 100, categoria: "polos", nota: "", foto: "img/polo_blanco_franja_azul.png" },
    { id: 10, nombre: "Polo Camisero Azul", marca: "ARMANI", talla: "M", precio: 135, categoria: "polos", nota: "", foto: "img/polo_camisero_azul_chispeado.jpeg" },
    { id: 11, nombre: "Polo Rojo con Letras Blanca", marca: "TOMMY HILFIGER", talla: "M", precio: 60, categoria: "polos", nota: "", foto: "img/polo_rojo_letrablanca.jpeg" },
    { id: 12, nombre: "Polo Beige con Letras Negras", marca: "GUESS", talla: "M", precio: 75, categoria: "polos", nota: "", foto: "img/polo_beige_letranegra.jpeg" },
    { id: 13, nombre: "Polo Verde 3D", marca: "GUESS", talla: "XS", precio: 78, categoria: "polos", nota: "", foto: "img/polo_verde3D.jpeg" },
    { id: 14, nombre: "Polo Negro Monogramiado", marca: "GUESS", talla: "XL", precio: 75, categoria: "polos", nota: "", foto: "img/polo_monogramiado.jpeg" },
    { id: 25, nombre: "Polo Negro", marca: "CALVIN KLEIN", talla: "XL", precio: 97, categoria: "polos", nota: "", foto: "img/poloNegroCalvinKlein.jpeg" },
    { id: 33, nombre: "Polo Rosado Pastel", marca: "GUESS", talla: "XL", precio: 75, categoria: "polos", nota: "Talla chica", foto: "img/poloRosadoPastel.jpeg" },
    { id: 34, nombre: "Polo Blanco Denim", marca: "GUESS", talla: "XL", precio: 75, categoria: "polos", nota: "Talla chica", foto: "img/poloBlancoDenin.jpeg" },
    { id: 35, nombre: "Polo Azul Mujer", marca: "ARMANI", talla: "M", precio: 102, categoria: "polos", nota: "", foto: "img/poloAzulMujer.jpeg" },
    { id: 36, nombre: "Polo Verde Mujer", marca: "ARMANI", talla: "M", precio: 96, categoria: "polos", nota: "", foto: "img/poloVerdeMujer.jpeg" },

    // CARTERAS
    { id: 26, nombre: "Cartera Marrón", marca: "TOMMY HILFIGER", talla: "Única", precio: 155, categoria: "carteras", nota: "", foto: "img/carteraMarron.jpeg" },
    { id: 27, nombre: "Cartera Monogram Marrón", marca: "JC", talla: "Única", precio: 155, categoria: "carteras", nota: "", foto: "img/carteraMonogramMarron.jpeg" },
    { id: 28, nombre: "Carterita Negro", marca: "US POLO", talla: "Única", precio: 90, categoria: "carteras", nota: "", foto: "img/carteritaNegro.jpeg" },
    { id: 29, nombre: "Cartera Cuadradito", marca: "US POLO", talla: "Única", precio: 95, categoria: "carteras", nota: "", foto: "img/carteraCuadradito.jpeg" },
    { id: 30, nombre: "Cartera Monogram", marca: "GUESS", talla: "Única", precio: 225, categoria: "carteras", nota: "", foto: "img/carteraMonogramGuess.jpeg" },
    { id: 31, nombre: "Cartera Negro Monogram", marca: "TOMMY HILFIGER", talla: "Única", precio: 140, categoria: "carteras", nota: "", foto: "img/carteraNegroMonogram.jpeg" },
    { id: 37, nombre: "Cartera Doble Cierre", marca: "TOMMY HILFIGER", talla: "Única", precio: 155, categoria: "carteras", nota: "", foto: "img/carteraDobleCierre.jpeg" },

    // RELOJES Y GORROS
    { id: 15, nombre: "Reloj Negro c/Dorado con 2 Correas", marca: "GUESS", talla: "Estándar", precio: 260, categoria: "relojes", nota: "", foto: "img/relojNegroDorado.jpeg" },
    { id: 16, nombre: "Reloj Dorado Mujer", marca: "US POLO", talla: "Estándar", precio: 140, categoria: "relojes", nota: "", foto: "img/relojDoradoMujer.jpeg" },
    { id: 17, nombre: "Reloj Negro / Verde Hombre", marca: "US POLO", talla: "Estándar", precio: 140, categoria: "relojes", nota: "", foto: "img/relojVerdeHombre.jpeg" },
    { id: 18, nombre: "Gorro Azul", marca: "US POLO", talla: "Estándar", precio: 85, categoria: "relojes", nota: "", foto: "img/gorroAzul.jpeg" },
    { id: 19, nombre: "Gorro Marrón con Plaquita", marca: "US POLO", talla: "Estándar", precio: 85, categoria: "relojes", nota: "", foto: "img/gorraMarronPlaca.jpeg" },

    // NIÑOS Y CONJUNTOS / BUZOS
    { id: 20, nombre: "Polo Plomo con Azul Niño", marca: "TOMMY HILFIGER", talla: "12 - 18 MESES", precio: 55, categoria: "ninos", nota: "", foto: "img/poloPlomoNiño.jpeg" },
    { id: 21, nombre: "Polo Blanco con Brillo Rosado", marca: "TOMMY HILFIGER", talla: "7 AÑOS (L)", precio: 52, categoria: "ninos", nota: "", foto: "img/poloBlancoBrilloRosado.jpeg" },
    { id: 39, nombre: "Polo Blanco", marca: "TOMMY HILFIGER", talla: "7 AÑOS (L)", precio: 52, categoria: "ninos", nota: "", foto: "img/poloBlancoSimpleNiña.jpeg" },
    { id: 22, nombre: "Polo Rosado con Brillo Niña", marca: "TOMMY HILFIGER", talla: "7 AÑOS (L)", precio: 52, categoria: "ninos", nota: "", foto: "img/poloRosadoBrilloNiña.jpeg" },
    { id: 23, nombre: "Polo Vino con Letra Amarillo Niño", marca: "TOMMY HILFIGER", talla: "12 - 18 MESES", precio: 51, categoria: "ninos", nota: "", foto: "img/poloVinoLetraAmarillo.jpeg" },
    { id: 24, nombre: "Polo Vino con Letra Amarillo Niño", marca: "TOMMY HILFIGER", talla: "3 - 4 AÑOS", precio: 51, categoria: "ninos", nota: "", foto: "img/poloVinoLetraAmarillo.jpeg" },
    { id: 32, nombre: "Conjunto Buzo + Casaca", marca: "GAP", talla: "M", precio: 295, categoria: "ninos", nota: "Adulto", foto: "img/conjuntoGAP.jpeg" },
    { id: 38, nombre: "Buzo Azul Niño", marca: "TOMMY HILFIGER", talla: "8 - 10 AÑOS", precio: 75, categoria: "ninos", nota: "", foto: "img/buzoAzulNiño.jpeg" }
];
const TELEFONO_SILVIA = "51920430889";

function renderizarProductos(lista) {
    const grids = {
        polos: document.getElementById("grid-polos"),
        carteras: document.getElementById("grid-carteras"),
        relojes: document.getElementById("grid-relojes"),
        ninos: document.getElementById("grid-ninos")
    };

    Object.values(grids).forEach(grid => grid.innerHTML = "");

    lista.forEach(prod => {
        const mensajeWA = encodeURIComponent(
            `Hola Silvia, me interesa el producto #${prod.id}: *${prod.nombre}* (Marca: ${prod.marca}, Talla: ${prod.talla}) a S/ ${prod.precio}. ¿Está disponible?`
        );
        const linkWA = `https://wa.me/${TELEFONO_SILVIA}?text=${mensajeWA}`;

        const contenidoFoto = prod.foto !== "" 
            ? `<img src="${prod.foto}" alt="${prod.nombre}" class="product-img">`
            : `<div class="placeholder-photo">
                    <i class="fas fa-camera"></i>
                    <span>Espacio para foto</span>
                    <small>Producto #${prod.id}</small>
               </div>`;

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <div class="card-header">
                    <span class="brand-badge">${prod.marca}</span>
                    <span class="item-number">#${prod.id}</span>
                </div>
                <div class="product-image-container">
                    ${contenidoFoto}
                </div>
                <h3 class="product-title">${prod.nombre}</h3>
                <div class="product-details">
                    <span class="tag-info">Talla: <strong>${prod.talla}</strong></span>
                    ${prod.nota ? `<span class="tag-info tag-note">${prod.nota}</span>` : ""}
                </div>
            </div>
            <div class="card-footer">
                <span class="price">S/ ${prod.precio}</span>
                <a href="${linkWA}" target="_blank" class="btn-order">
                    <i class="fab fa-whatsapp"></i> Pedir
                </a>
            </div>
        `;

        if (grids[prod.categoria]) {
            grids[prod.categoria].appendChild(card);
        }
    });

    document.querySelectorAll(".catalog-section").forEach(sec => {
        const grid = sec.querySelector(".products-grid");
        sec.style.display = grid.children.length === 0 ? "none" : "block";
    });

    const noResults = document.getElementById("noResults");
    noResults.style.display = lista.length === 0 ? "block" : "none";
}

// Buscador en tiempo real
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", (e) => {
    const texto = e.target.value.toLowerCase().trim();
    const filtrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(texto) ||
        p.marca.toLowerCase().includes(texto) ||
        p.talla.toLowerCase().includes(texto) ||
        p.nota.toLowerCase().includes(texto)
    );
    renderizarProductos(filtrados);
});

// Navegación rápida por categorías
const navBtns = document.querySelectorAll(".nav-btn");
navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        navBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (searchInput.value !== "") {
            searchInput.value = "";
            renderizarProductos(productos);
        }
    });
});

renderizarProductos(productos);