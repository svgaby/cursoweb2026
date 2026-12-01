console.log("PING catalogo--.js")
const STORAGE_KEY = 'faro_holistico_seleccion';
let toastTimeout;

const ITEMS_CATALOGO = [
    {
        id: 'terapias-holisticas',
        titulo: 'Terapias Holísticas y Acompañamiento',
        categoria: 'Servicios',
        subtitulo: 'Sesiones individuales de armonización y calma',
        descripcion: 'Espacios de escucha y regulación energética orientados al equilibrio emocional, mental y corporal en un entorno cuidado.',
        modalidad: 'Presencial y Online'
    },
    {
        id: 'aromaterapia-esencial',
        titulo: 'Aromaterapia y Sinergias Botánicas',
        categoria: 'Servicios',
        subtitulo: 'Aceites esenciales, brumas y bienestar emocional',
        descripcion: 'Acompañamiento aromático diseñado para favorecer el descanso, la serenidad y la conexión consciente con los ritmos diarios.',
        modalidad: 'Asesoría personalizada'
    },
    {
        id: 'biocosmetica-natural',
        titulo: 'Biocosmética Natural Artesanal',
        categoria: 'Biocosmética',
        subtitulo: 'Fórmulas nobles para el cuidado respetuoso de la piel',
        descripcion: 'Preparaciones elaboradas con ingredientes botánicos seleccionados para nutrir, proteger y acompañar el cuidado diario sin agresiones.',
        modalidad: 'Elaboración artesanal'
    },
    {
        id: 'cursos-talleres',
        titulo: 'Cursos y Talleres de Formación',
        categoria: 'Servicios',
        subtitulo: 'Aprendizaje práctico y conciencia holística',
        descripcion: 'Encuentros formativos para incorporar herramientas prácticas de bienestar, aromaterapia y cuidado natural paso a paso.',
        modalidad: 'Talleres guiados'
    }
];

function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 2600);
}

function obtenerSeleccion() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function guardarSeleccion(lista) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (e) {
        // Ignorar si el almacenamiento no está disponible
    }
}

function renderSeleccion() {
    const contenedorSel = document.getElementById('lista-seleccionados');
    if (!contenedorSel) return;

    const seleccionados = obtenerSeleccion();
    if (!seleccionados.length) {
        contenedorSel.innerHTML = '<p class="text-earthLight italic text-center">No hay elementos seleccionados.</p>';
        return;
    }

    contenedorSel.innerHTML = `
                <ul class="divide-y divide-stoneWarm/70">
                    ${seleccionados.map(item => `
                        <li class="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                            <div>
                                <span class="font-medium text-earth">${item.titulo}</span>
                                <span class="ml-2 text-[11px] uppercase tracking-wider text-earthLight">(${item.categoria})</span>
                            </div>
                            <button type="button" onclick="toggleSeleccion('${item.id}')"
                                    class="text-xs text-earthLight hover:text-earthDark underline underline-offset-4 cursor-pointer shrink-0">
                                Quitar
                            </button>
                        </li>
                    `).join('')}
                </ul>
            `;
}

function renderTarjetas(items) {
    const contenedor = document.getElementById('contenedor-tarjetas');
    const msgError = document.getElementById('mensaje-error-busqueda');
    if (!contenedor) return;

    const seleccionadosIds = obtenerSeleccion().map(s => s.id);

    if (!items.length) {
        contenedor.innerHTML = '';
        if (msgError) msgError.classList.remove('mensaje-oculto');
        return;
    }

    if (msgError) msgError.classList.add('mensaje-oculto');

    contenedor.innerHTML = items.map(item => {
        const estaSeleccionado = seleccionadosIds.includes(item.id);
        return `
                    <article class="tarjeta-catalogo glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div class="space-y-2.5 flex-1">
                            <div class="flex flex-wrap items-center gap-2.5">
                                <span class="text-[11px] uppercase tracking-[0.22em] font-semibold px-3 py-1 rounded-full bg-sand text-earth border border-goldSoft/35">
                                    ${item.categoria}
                                </span>
                                <span class="text-xs text-earthLight font-medium">${item.modalidad}</span>
                            </div>

                            <h3 class="font-cinzel text-xl sm:text-2xl text-earth font-medium">
                                ${item.titulo}
                            </h3>

                            <p class="font-serifElegant text-lg text-earthLight italic">
                                ${item.subtitulo}
                            </p>

                            <p class="font-lora text-sm sm:text-base text-earth/90 leading-relaxed pt-1">
                                ${item.descripcion}
                            </p>
                        </div>

                        <div class="flex md:flex-col items-stretch sm:items-center md:items-end justify-between gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-stoneWarm/70">
                            <button type="button" onclick="toggleSeleccion('${item.id}')"
                                    class="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all cursor-pointer ${estaSeleccionado
                ? 'bg-earthDark text-goldGlow border border-goldSoft/60'
                : 'bg-earth hover:bg-earthDark text-cream shadow-sm'
            }">
                                ${estaSeleccionado ? '✓ Seleccionado' : 'Agregar a interés'}
                            </button>

                            <a href="https://wa.me/5491166790489?text=${encodeURIComponent('Hola Faro Holístico, quisiera consultar sobre: ' + item.titulo)}"
                               target="_blank" rel="noopener noreferrer"
                               class="px-4 py-2 rounded-full text-xs font-medium bg-sand/80 hover:bg-sand text-earth border border-stoneWarm text-center transition-colors">
                                Consultar
                            </a>
                        </div>
                    </article>
                `;
    }).join('');
}

function filtrarCatalogo() {
    const inputBuscar = document.getElementById('input-buscar');
    const selectCategoria = document.getElementById('select-categoria');

    const texto = (inputBuscar ? inputBuscar.value : '').trim().toLowerCase();
    const categoria = selectCategoria ? selectCategoria.value : 'todos';

    const filtrados = ITEMS_CATALOGO.filter(item => {
        const coincideCategoria = categoria === 'todos' || item.categoria === categoria;
        const coincideTexto = !texto ||
            item.titulo.toLowerCase().includes(texto) ||
            item.subtitulo.toLowerCase().includes(texto) ||
            item.descripcion.toLowerCase().includes(texto) ||
            item.categoria.toLowerCase().includes(texto);

        return coincideCategoria && coincideTexto;
    });

    renderTarjetas(filtrados);
}

function toggleSeleccion(id) {
    const item = ITEMS_CATALOGO.find(i => i.id === id);
    if (!item) return;

    let actuales = obtenerSeleccion();
    const existe = actuales.some(i => i.id === id);

    if (existe) {
        actuales = actuales.filter(i => i.id !== id);
        showToast(`Quitado de tu selección: ${item.titulo}`);
    } else {
        actuales.push({ id: item.id, titulo: item.titulo, categoria: item.categoria });
        showToast(`Agregado a tu selección: ${item.titulo}`);
    }

    guardarSeleccion(actuales);
    renderSeleccion();
    filtrarCatalogo();
}

document.addEventListener('DOMContentLoaded', () => {
    const inputBuscar = document.getElementById('input-buscar');
    const selectCategoria = document.getElementById('select-categoria');

    if (inputBuscar) inputBuscar.addEventListener('input', filtrarCatalogo);
    if (selectCategoria) selectCategoria.addEventListener('change', filtrarCatalogo);

    renderTarjetas(ITEMS_CATALOGO);
    renderSeleccion();
});
