// Datos ingresados a mano mientras no estén en la planilla de indicadores.
// Se usan solo si la celda correspondiente del Excel está vacía; cuando la planilla
// tenga el valor, ese valor manda y la línea de aquí puede borrarse.
//   indicador: 'web' (campo fcv u oficios), 'menciones' (campo valor),
//              'encuesta' (clave: 'se informa' | 'clara y util' | 'participaron' | 'satisfaccion';
//               valor en % de quienes respondieron; respuestas y universo para la tasa de respuesta)
//   mes: nombre del mes como en la planilla
// Ejemplo: { indicador: 'web', mes: 'Octubre', fcv: 3211, fuente: 'Wix, 3 oct–1 nov 2026' },
window.AJUSTES_FCV = [
  // Encuesta Comunicaciones FCV 2026: 97 respuestas entre el 13 oct y el 6 nov 2026, de ~450 trabajadores.
  { indicador: 'encuesta', clave: 'se informa', mes: 'Noviembre', valor: 99.0, respuestas: 97, universo: 450,
    fuente: 'Encuesta Comunicaciones FCV 2026 (96 de 97 se informa por al menos un canal interno)' },
  { indicador: 'encuesta', clave: 'clara y util', mes: 'Noviembre', valor: 78.4, respuestas: 97, universo: 450,
    fuente: 'Encuesta Comunicaciones FCV 2026 (76 de 97 de acuerdo o muy de acuerdo)' },
];
