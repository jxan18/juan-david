/**
 * MODAVIBE - Carrito de Compras
 * Organización: Modular / Basada en Eventos
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. REFERENCIAS AL DOM ---
    const d = document;
    const ui = {
        contenedor: d.getElementById('contenedor-carrito'),
        lista: d.querySelector('#lista-carrito tbody'),
        contador: d.querySelector('.carrito-count'),
        total: d.getElementById('total-carrito'),
        navCarrito: d.querySelector('.carrito')
    };

    // --- 2. ESTADO (STATE) ---
    // Usamos LocalStorage para que no se borre al recargar
    let carrito = JSON.parse(localStorage.getItem('cart')) || [];

    // --- 3. INICIALIZACIÓN ---
    actualizarInterfaz();
    
    // --- 4. LISTENERS DE EVENTOS ---
    
    // Delegación de eventos para botones de "Añadir"
    d.addEventListener('click', e => {
        if (e.target.classList.contains('btn-add')) {
            const card = e.target.closest('.Producto');
            leerDatos(card);
            animarBoton(e.target);
        }
    });

    // Delegación para eliminar productos
    ui.lista.addEventListener('click', e => {
        if (e.target.classList.contains('eliminar')) {
            e.preventDefault();
            const id = e.target.getAttribute('data-id');
            eliminarProducto(id);
        }
    });

    // Visibilidad del carrito
    ui.navCarrito.addEventListener('mouseenter', () => {
        if (carrito.length > 0) ui.contenedor.style.display = 'block';
    });

    ui.navCarrito.addEventListener('mouseleave', () => {
        ui.contenedor.style.display = 'none';
    });


    // --- 5. FUNCIONES DE LÓGICA ---

    function leerDatos(producto) {
        const info = {
            id: producto.querySelector('.btn-add').dataset.id,
            img: producto.querySelector('img').src,
            titulo: producto.querySelector('h5').textContent,
            precio: parseFloat(producto.querySelector('.product-price').textContent.replace('$', '')),
            cantidad: 1
        };

        // Verificar si existe
        const existe = carrito.some(p => p.id === info.id);

        if (existe) {
            carrito = carrito.map(p => {
                if (p.id === info.id) p.cantidad++;
                return p;
            });
        } else {
            carrito.push(info);
        }

        sincronizarStorage();
        actualizarInterfaz();
    }

    function eliminarProducto(id) {
        // Reducimos cantidad o eliminamos si es 1
        carrito = carrito.map(p => {
            if (p.id === id) p.cantidad--;
            return p;
        }).filter(p => p.cantidad > 0);

        sincronizarStorage();
        actualizarInterfaz();
    }

    function sincronizarStorage() {
        localStorage.setItem('cart', JSON.stringify(carrito));
    }


    // --- 6. FUNCIONES DE INTERFAZ (UI) ---

    function actualizarInterfaz() {
        // Limpiar HTML previo
        ui.lista.innerHTML = "";

        let totalCompra = 0;
        let totalItems = 0;

        carrito.forEach(p => {
            const subtotal = p.precio * p.cantidad;
            totalCompra += subtotal;
            totalItems += p.cantidad;

            const row = d.createElement('tr');
            row.className = "border-b border-gray-100 hover:bg-gray-50 transition";
            row.innerHTML = `
                <td class="py-3"><img src="${p.img}" width="45" class="rounded shadow-sm"></td>
                <td class="py-3 font-medium text-xs">${p.titulo}</td>
                <td class="py-3 text-indigo-600 font-bold">$${subtotal.toFixed(2)}</td>
                <td class="py-3 text-center">${p.cantidad}</td>
                <td class="py-3"><a href="#" class="eliminar text-red-400 hover:text-red-600 font-bold" data-id="${p.id}">✕</a></td>
            `;
            ui.lista.appendChild(row);
        });

        // Actualizar valores numéricos
        ui.total.textContent = `$${totalCompra.toFixed(2)}`;
        ui.contador.textContent = totalItems;

        // Auto-ocultar si está vacío
        if (carrito.length === 0) ui.contenedor.style.display = 'none';
    }

    function animarBoton(btn) {
        const originalText = btn.textContent;
        btn.textContent = "✓ AÑADIDO";
        btn.style.backgroundColor = "#c5a059"; // Color acento dorado
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = "";
        }, 800);
    }
});