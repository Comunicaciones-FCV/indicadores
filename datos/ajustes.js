// Datos ingresados a mano mientras no estén en la planilla de indicadores.
// Se usan solo si la celda correspondiente del Excel está vacía; cuando la planilla
// tenga el valor, ese valor manda y la línea de aquí puede borrarse.
//   indicador: 'web' (campo fcv u oficios), 'menciones' (campo valor),
//              'encuesta' (clave: 'se informa' | 'clara y util' | 'participaron' | 'satisfaccion';
//               valor en % de quienes respondieron; respuestas y universo para la tasa de respuesta;
//               para 'participaron', asistentes y convocados: el tablero lo muestra en personas)
//   mes: nombre del mes como en la planilla
// Ejemplo: { indicador: 'web', mes: 'Octubre', fcv: 3211, fuente: 'Wix, 3 oct–1 nov 2026' },
window.AJUSTES_FCV = [
  // Encuesta Comunicaciones FCV 2026: 97 respuestas entre el 13 oct y el 6 nov 2026, de ~450 trabajadores.
  { indicador: 'encuesta', encuesta: 'Encuesta de Comunicaciones', clave: 'se informa', mes: 'Noviembre', valor: 99.0, respuestas: 97, universo: 450,
    fuente: 'Encuesta Comunicaciones FCV 2026 (96 de 97 se informa por al menos un canal interno)' },
  { indicador: 'encuesta', encuesta: 'Encuesta de Comunicaciones', clave: 'clara y util', mes: 'Noviembre', valor: 78.4, respuestas: 97, universo: 450,
    fuente: 'Encuesta Comunicaciones FCV 2026 (76 de 97 de acuerdo o muy de acuerdo)' },
  // Evaluación Encuentro de Compañeros/as 2026: 78 respuestas entre el 13 y el 24 nov 2026, de ~450 trabajadores.
  // Satisfacción = organización del encuentro evaluada "Excelente" o "Buena" (11 + 34 de 78).
  { indicador: 'encuesta', encuesta: 'Evaluación Encuentro de Compañeros/as', clave: 'satisfaccion', mes: 'Noviembre', valor: 57.7, respuestas: 78, universo: 450,
    fuente: 'Evaluación Encuentro de Compañeros/as 2026 (45 de 78 califican la organización como excelente o buena)' },
  // Participación en el Encuentro de Compañeros/as 2026: asistieron 366 de 450 convocados.
  { indicador: 'encuesta', encuesta: 'Encuentro de Compañeros/as (asistencia)', clave: 'participaron', mes: 'Noviembre', valor: 81.3, asistentes: 366, convocados: 450,
    fuente: 'Encuentro de Compañeros/as 2026 (asistieron 366 de 450 convocados)' },
  // Apariciones en prensa según reporte XAS (chat Prensa FCV).
  { indicador: 'menciones', mes: 'Septiembre', valor: 3, fuente: 'reporte XAS' },
  { indicador: 'menciones', mes: 'Octubre', valor: 11, fuente: 'reporte XAS' },
  { indicador: 'menciones', mes: 'Noviembre', valor: 9, fuente: 'reporte XAS' },
];
