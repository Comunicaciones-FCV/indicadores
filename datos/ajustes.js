// Datos ingresados a mano mientras no estén en la planilla de indicadores.
// Se usan solo si la celda correspondiente del Excel está vacía; cuando la planilla
// tenga el valor, ese valor manda y la línea de aquí puede borrarse.
//   indicador: 'web' (campo fcv u oficios), 'menciones' (campo valor)
//   mes: nombre del mes como en la planilla
// Ejemplo: { indicador: 'web', mes: 'Octubre', fcv: 3211, fuente: 'Wix, 3 oct–1 nov 2026' },
window.AJUSTES_FCV = [];
