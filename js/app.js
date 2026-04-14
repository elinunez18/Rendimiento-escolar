/* ============================================
   DATOS DE ALUMNOS - JSON
   ============================================ */

const alumnos = [
    { nombre: "Juan García", nota: 7.5 },
    { nombre: "Ana Martínez", nota: 9.2 },
    { nombre: "Carlos López", nota: 6.8 },
    { nombre: "María Rodríguez", nota: 8.9 },
    { nombre: "Pedro Sánchez", nota: 7.1 },
    { nombre: "Laura Fernández", nota: 9.5 },
    { nombre: "Juan Pérez", nota: 6.3 },
    { nombre: "Sofia González", nota: 8.7 },
    { nombre: "Miguel Jiménez", nota: 7.9 },
    { nombre: "Elena Díaz", nota: 9.0 }
];

/* ============================================
   FUNCIONES DE PROCESAMIENTO DE DATOS
   ============================================ */

/**
 * Calcula el promedio de notas usando reduce
 * @param {Array} estudiantes - Array de objetos alumno
 * @returns {Number} El promedio de notas
 */
function calcularPromedio(estudiantes) {
    if (estudiantes.length === 0) return 0;
    
    const sumaNotas = estudiantes.reduce((acumulador, alumno) => {
        return acumulador + alumno.nota;
    }, 0);
    
    return (sumaNotas / estudiantes.length).toFixed(2);
}

/**
 * Encuentra el alumno con mejor rendimiento
 * @param {Array} estudiantes - Array de objetos alumno
 * @returns {Object} El alumno con la nota más alta
 */
function encontrarMejorAlumno(estudiantes) {
    if (estudiantes.length === 0) return null;
    
    return estudiantes.reduce((mejor, alumno) => {
        return alumno.nota > mejor.nota ? alumno : mejor;
    });
}

/**
 * Encuentra el alumno con peor rendimiento
 * @param {Array} estudiantes - Array de objetos alumno
 * @returns {Object} El alumno con la nota más baja
 */
function encontrarPeorAlumno(estudiantes) {
    if (estudiantes.length === 0) return null;
    
    return estudiantes.reduce((peor, alumno) => {
        return alumno.nota < peor.nota ? alumno : peor;
    });
}

/**
 * Obtiene el nivel de desempeño basado en la nota
 * @param {Number} nota - La calificación del alumno
 * @returns {String} El nivel de desempeño
 */
function obtenerDesempen(nota) {
    if (nota >= 9) return "Excelente";
    if (nota >= 8) return "Muy Bueno";
    if (nota >= 7) return "Bueno";
    if (nota >= 6) return "Aceptable";
    return "Necesita Mejora";
}

/**
 * Obtiene la clase CSS para el desempeño
 * @param {Number} nota - La calificación del alumno
 * @returns {String} La clase CSS correspondiente
 */
function obtenerClaseDesempen(nota) {
    if (nota >= 9) return "desempen-excellent";
    if (nota >= 8) return "desempen-good";
    if (nota >= 7) return "desempen-average";
    return "desempen-poor";
}

/* ============================================
   FUNCIONES DE RENDERIZADO DEL DOM
   ============================================ */

/**
 * Actualiza las tarjetas de estadísticas en el DOM
 */
function actualizarEstadisticas() {
    const promedio = calcularPromedio(alumnos);
    const mejorAlumno = encontrarMejorAlumno(alumnos);
    const peorAlumno = encontrarPeorAlumno(alumnos);
    
    // Actualizar promedio
    document.getElementById("promedio").textContent = promedio;
    
    // Actualizar mejor alumno
    document.getElementById("mejorAlumno").textContent = mejorAlumno.nombre;
    document.getElementById("mejorNota").textContent = mejorAlumno.nota.toFixed(1);
    
    // Actualizar peor alumno
    document.getElementById("peorAlumno").textContent = peorAlumno.nombre;
    document.getElementById("peorNota").textContent = peorAlumno.nota.toFixed(1);
    
    // Actualizar total de alumnos
    document.getElementById("totalAlumnos").textContent = alumnos.length;
}

/**
 * Renderiza el gráfico de barras usando divs
 */
function renderizarGrafico() {
    const chartBars = document.getElementById("chartBars");
    chartBars.innerHTML = ""; // Limpiar contenido anterior
    
    // Ordenar alumnos por nota (descendente) para mejor visualización
    const alumnosOrdenados = [...alumnos].sort((a, b) => b.nota - a.nota);
    
    // Encontrar la nota máxima para calcular proporciones
    const notaMaxima = Math.max(...alumnos.map(a => a.nota));
    
    alumnosOrdenados.forEach(alumno => {
        // Crear contenedor de barra
        const barraContainer = document.createElement("div");
        barraContainer.className = "barra-container";
        
        // Calcular altura proporcional (porcentaje de la nota máxima)
        const altura = (alumno.nota / notaMaxima) * 100;
        
        // Crear elemento de barra
        const barra = document.createElement("div");
        barra.className = "barra";
        barra.style.height = (alumno.nota * 25) + "px"; // Escalar altura para mejor visualización
        
        // Crear elemento para mostrar la nota
        const barraValor = document.createElement("div");
        barraValor.className = "barra-valor";
        barraValor.textContent = alumno.nota.toFixed(1);
        barra.appendChild(barraValor);
        
        // Crear etiqueta del nombre
        const barraNombre = document.createElement("div");
        barraNombre.className = "barra-nombre";
        barraNombre.textContent = alumno.nombre.split(" ")[0]; // Solo el primer nombre
        
        // Agregar barra y nombre al contenedor
        barraContainer.appendChild(barra);
        barraContainer.appendChild(barraNombre);
        
        // Agregar contenedor al gráfico
        chartBars.appendChild(barraContainer);
    });
}

/**
 * Renderiza la tabla de alumnos en el DOM
 */
function renderizarTablaAlumnos() {
    const studentsBody = document.getElementById("studentsBody");
    studentsBody.innerHTML = ""; // Limpiar contenido anterior
    
    // Ordenar alumnos por nota (descendente)
    const alumnosOrdenados = [...alumnos].sort((a, b) => b.nota - a.nota);
    
    alumnosOrdenados.forEach((alumno, indice) => {
        const fila = document.createElement("tr");
        
        const desempen = obtenerDesempen(alumno.nota);
        const claseDesempen = obtenerClaseDesempen(alumno.nota);
        
        fila.innerHTML = `
            <td>${indice + 1}</td>
            <td>${alumno.nombre}</td>
            <td><strong>${alumno.nota.toFixed(1)}</strong>/10</td>
            <td><span class="${claseDesempen}">${desempen}</span></td>
        `;
        
        studentsBody.appendChild(fila);
    });
}

/**
 * Actualiza la fecha actual en el footer
 */
function actualizarFecha() {
    const fechaElement = document.getElementById("fecha");
    const opciones = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const fechaActual = new Date().toLocaleDateString('es-ES', opciones);
    fechaElement.textContent = fechaActual;
}

/**
 * Función para generar e imprimir el dashboard como PDF
 */
function imprimirDashboard() {
    window.print();
}

/* ============================================
   INICIALIZACIÓN DEL DASHBOARD
   ============================================ */

/**
 * Función que se ejecuta cuando el DOM está completamente cargado
 */
document.addEventListener("DOMContentLoaded", () => {
    console.log("🎓 Inicializando Dashboard de Rendimiento Escolar...");
    
    // Actualizar todas las secciones del dashboard
    actualizarEstadisticas();
    renderizarGrafico();
    renderizarTablaAlumnos();
    actualizarFecha();
    
    console.log("✅ Dashboard cargado exitosamente");
    console.log("📊 Total de alumnos: " + alumnos.length);
    console.log("📈 Promedio general: " + calcularPromedio(alumnos));
});

// Opcional: Escuchar cambios en tamaño de ventana para responsive
window.addEventListener("resize", () => {
    // El CSS responsivo maneja la mayoría de los cambios,
    // pero aquí se puede agregar lógica adicional si es necesaria
});
