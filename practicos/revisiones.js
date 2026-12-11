/* Pautas de la primera y la segunda revisión práctica (RP1 y RP2), año 2026 */
(function () {
const R = String.raw;
const P = window.LAB_PRACT = window.LAB_PRACT || {};
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const sec = (n, t, h) => `<section class="lps"><h2><span>${n}</span>${t}</h2>${h}</section>`;
const sub = (n, t, h) => `<h3><span>${n}</span>${t}</h3>${h}`;
const tb = (head, rows, cls) => `<div class="lpt"><table class="${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const tr = c => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const WARN = t => `<p class="lpwarn">${t}</p>`;
const OBJ = 'Evaluar la capacidad del estudiante para diagramar y llevar a cabo en el laboratorio la resolución de un problema analítico, el tratamiento de datos experimentales según los criterios estadísticos establecidos, expresar los resultados analíticos y elaborar un informe de la actividad realizada.';
const CONOC = ul(['Fundamento teórico de las técnicas a utilizar.', 'Destrezas prácticas adquiridas hasta la fecha en el curso práctico.', 'Tratamiento estadístico de datos y expresión de resultados.', 'Gestión de desechos.', 'Buenas Prácticas de Laboratorio.']);
const SORTEO = WARN('Cada estudiante tendrá un problema analítico asignado al azar (por sorteo) al comenzar la clase. <b>NO SE CAMBIARÁ LA PRÁCTICA ASIGNADA EN NINGÚN CASO.</b>');
const MASAS = '<p>Esta parte de la prueba se realiza <u>sin material</u>, con excepción de <b>una tabla con las masas molares de los compuestos involucrados en todas las prácticas</b>, que cada estudiante podrá traer si así lo desea (recomendable).</p><p>El/la docente indicará, a partir de la propuesta preliminar entregada, si existe alguna modificación a introducir en el ejercicio práctico a resolver. Esta parte de la prueba <u>no es eliminatoria</u>, pero de no ser posible su realización, <u>no llevará puntos</u>.</p>';
const EXPER = '<p>En esta parte, el/la estudiante llevará a cabo la determinación analítica del problema asignado, para la cual realizó la diagramación. <b>NO SE CONTESTARÁN DUDAS PROCEDIMENTALES DURANTE LA REALIZACIÓN DEL TRABAJO EXPERIMENTAL.</b> Para esta parte, el/la estudiante puede utilizar sus materiales, pero <u>no podrá intercambiar materiales con sus compañeros/as</u>.</p><p>El/la estudiante realizará tantas determinaciones (tanto en la estandarización del patrón como en la determinación del analito en la muestra) como para obtener <u>como mínimo tres valores concordantes</u> según los criterios que se detallan';
const EVAL = ul(['Diagramación: máx. 5 puntos', 'Trabajo experimental: máx. 5 puntos', 'Informe final: máx. 2 puntos']) + '<p><b><i>TOTAL: 12 puntos</i></b></p>';
const sR = '<i>σ</i><sub>R</sub> = ';
const DG = 'Ausencia de anómalos según test de Dixon o Grubbs';

/* ---------- Primera revisión ---------- */
const crit = [
  ['Determinación del % m-m de una muestra de ácido tartárico', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de ZnSO₄·7H₂O', null, DG + ', CV &lt; 2 %'],
  ['Determinación de la dureza total de una muestra de agua', null, DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de NaHCO₃', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 1 %'],
  ['Valoración de una disolución problema de NH₃', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de Na₂C₂O₄', sR + '0,000051 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Valoración de una disolución problema de H₃PO₄', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 1 %'],
  ['Determinación del % m-m de una muestra de ácido benzoico', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de sal de Mohr (Fe(NH₄)₂(SO₄)₂·6H₂O)', sR + '0,000051 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de NaH₂PO₄·H₂O', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de Na₂HPO₄·12H₂O', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de ácido succínico', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de ácido malónico', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %'],
  ['Determinación del % m-m de una muestra de ácido maleico', sR + '0,0003 mol L<sup>−1</sup>', DG + ', CV &lt; 2 %']
].map(r => r[1] === null ? `<tr><td>${r[0]}</td><td colspan="2" style="text-align:center">${r[2]}</td></tr>` : tr(r));

P.rev1 = {
  kicker: 'Revisión práctica 1 · Año 2026',
  titulo: '1.ª Revisión Práctica',
  html:
    '<p class="lpsrc">Química Analítica I – Tecnólogo Químico – Sede ISPET – LATU – UTU. UdelaR. UTEC.</p>' +
    sec('1', 'Objetivo', `<p>${OBJ}</p>`) +
    sec('2', 'Conocimientos requeridos', CONOC) +
    sec('3', 'Reactivos y sustancias disponibles',
      '<ul><li><b>Reactivos valorantes:</b>' + ul(['HCl aprox. 0,25 mol L<sup>−1</sup>', 'NaOH aprox. 0,10 mol L<sup>−1</sup>', 'KMnO₄ aprox. 0,02 mol L<sup>−1</sup>', 'EDTA aprox. 0,02 mol L<sup>−1</sup>']) + '</li>' +
      '<li><b>Patrones primarios:</b>' + ul(['H₂C₂O₄·2H₂O', 'Na₂CO₃ (anhidro)', 'MgSO₄·7H₂O']) + '</li>' +
      '<li><b>Reactivos indicadores:</b>' + ul(['Heliantina', 'Rojo de metilo', 'Fenolftaleína', 'Timolftaleína', 'Verde de bromocresol', 'Azul de bromotimol', 'NET']) + '</li>' +
      '<li><b>Reactivos auxiliares:</b>' + ul(['Buffer pH = 10', 'H₂SO₄ 1:4', 'Etanol absoluto']) + '</li></ul>') +
    sec('4', 'Actividades problema', tb(['N.º', 'Problema analítico', 'Contenido aprox. de analito'], [
      ['1', 'Determinación del % m-m de una muestra de NaHCO₃', '&gt; 95 %'],
      ['2', 'Valoración de una disolución problema de NH₃', '1,0 mol L<sup>−1</sup>'],
      ['3', 'Valoración de una disolución problema de H₃PO₄', '0,5 mol L<sup>−1</sup>'],
      ['4', 'Determinación del % m-m de una muestra de NaH₂PO₄·H₂O', 'Aprox. 100 %'],
      ['5', 'Determinación del % m-m de una muestra de Na₂HPO₄·12H₂O', 'Aprox. 100 %'],
      ['6', 'Determinación del % m-m de una muestra de ZnSO₄·7H₂O', 'Aprox. 100 %'],
      ['7', 'Determinación de la dureza total de una muestra de agua', '1060 mg CaCO₃ / L'],
      ['8', 'Determinación del % m-m de una muestra de Na₂C₂O₄', '&gt; 95 %'],
      ['9', 'Determinación del % m-m de una muestra de sal de Mohr (Fe(NH₄)₂(SO₄)₂·6H₂O)', '&gt; 95 %'],
      ['10', 'Determinación del % m-m de una muestra de ácido tartárico', '&gt; 95 %'],
      ['11', 'Determinación del % m-m de una muestra de ácido benzoico', '&gt; 98 %'],
      ['12', 'Determinación del % m-m de una muestra de ácido maleico', '&gt; 98 %'],
      ['13', 'Determinación del % m-m de una muestra de ácido malónico', '&gt; 98 %'],
      ['14', 'Determinación del % m-m de una muestra de ácido succínico', '&gt; 98 %']
    ].map(tr))) +
    sec('5', 'Etapas de la prueba',
      sub('5.1', 'Sorteo', SORTEO) +
      sub('5.2', 'Diagramación', '<p>Previo a la actividad de laboratorio, el/la estudiante deberá demostrar que es capaz de realizar la diagramación de la práctica asignada, realizando en los <b>primeros 20 minutos</b> de la clase una propuesta de resolución del problema que contenga:</p>' + ul(['La diagramación de la estandarización del patrón secundario.', 'La diagramación de la determinación del analito en la muestra.']) + '<p><i>Cada diagramación deberá contar con:</i></p>' + ul(['Reacción de valoración (ya sea del patrón secundario o del analito).', 'Cálculos previos (toma de patrón primario y muestra).', 'Detección del punto final elegido (justificando el indicador seleccionado para tal fin).', 'Cómo gestionar los desechos generados.']) + '<p>La diagramación se realizará con los <u>mismos criterios vistos en el práctico hasta la fecha</u>.</p>' + MASAS) +
      sub('5.3', 'Trabajo experimental', EXPER + ' en la tabla dada a continuación:</p>' + tb(['Práctica', 'Criterio estadístico para la concordancia de valores de la concentración de agente valorante', 'Criterio estadístico para la concordancia de valores de la concentración de analito problema'], crit, 'lpcrit')) +
      sub('5.4', 'Informe', '<p>El/la estudiante entregará un informe que recoja sus resultados experimentales. Dicho informe será una planilla de datos, con todos los datos experimentales relevantes de la práctica, los parámetros estadísticos y el resultado final correctamente expresado.</p>')) +
    sec('6', 'Evaluación global', EVAL)
};

/* ---------- Segunda revisión ---------- */
P.rev2 = {
  kicker: 'Revisión práctica 2 · Año 2026',
  titulo: '2.ª Revisión Práctica',
  html:
    '<p class="lpsrc">Química Analítica I – Tecnólogo Químico – UTU. UdelaR. UTEC.</p>' +
    sec('1', 'Objetivo', `<p>${OBJ.replace(' de la actividad realizada.', ' de la actividad.')}</p>`) +
    sec('2', 'Conocimientos requeridos', CONOC) +
    sec('3', 'Actividades problema', tb(['N.º', 'Problema analítico', 'Contenido aprox. de analito'], [
      ['1', 'Determinación yodimétrica del % (m/m) de ácido ascórbico por retrovaloración', '&gt; 95 %'],
      ['2', 'Cuantificación yodométrica de la concentración de Cl₂ en una muestra de NaClO comercial', '40 g Cl₂ / L'],
      ['3', 'Determinación argentométrica del % (m/m) de una muestra de MgCl₂·6H₂O (método de Fajans)', '&gt; 98 %'],
      ['4', 'Determinación argentométrica de la concentración de una disolución de KSCN (método de Volhard, modalidad directa)', '0,125 M'],
      ['5', 'Valoración potenciométrica de una disolución de ácido cítrico', '0,1 M'],
      ['6', 'Cuantificación espectrofotométrica de paracetamol en una disolución problema', '1 g / 250 mL'],
      ['7', 'Cuantificación de Fe²⁺ por desarrollo de color en una disolución problema', '125 mg de FeSO₄·7H₂O / mL']
    ].map(tr))) +
    sec('4', 'Reactivos y sustancias disponibles', ul([
      'KIO₃ (s) (patrón primario), Na₂S₂O₃·5H₂O (s), KI (s), I₂ 0,1 ó 0,05 M, solución de almidón (1 %), H₂SO₄ 1:4.',
      'NaCl (s) (patrón primario), AgNO₃ (ac) 0,1 M, Fe(NO₃)₃ 0,5 M, KSCN (ac) 0,125 M, diclorofluoresceína (1 %), HNO₃ 1:2.',
      'NaOH 0,01 M, H₂C₂O₄·2H₂O (s, patrón primario).',
      'Paracetamol patrón, HCl 0,1 M.',
      'Sal de Mohr, calidad patrón primario. Soluciones de 1,10-fenantrolina al 0,1 %, buffer acetato 1,2 M pH = 4, solución de hidroxilamina·HCl, 100 g/L.'])) +
    sec('5', 'Etapas de la prueba',
      sub('5.1', 'Sorteo', SORTEO) +
      sub('5.2', 'Diagramación', '<p>Previo a la actividad de laboratorio, el/la estudiante deberá demostrar que es capaz de realizar la diagramación de la práctica asignada, realizando en los <b>primeros 25 minutos</b> de la clase una propuesta de resolución del problema que contenga:</p>' + ul(['Todos los cálculos previos, incluyendo, si corresponde, el planteo correcto de curva de calibración adecuada.', 'Los patrones primarios para realizar las valoraciones o las curvas de calibración.', 'Las ecuaciones químicas involucradas en la determinación.', 'Otros reactivos y disoluciones necesarios para realizar la determinación.', 'Todas las condiciones de medida instrumental cuando sea necesario.', 'El tratamiento de los residuos generados.']) + '<p>La diagramación se realizará con los <u>mismos criterios vistos en el práctico hasta la fecha</u>.</p>' + MASAS) +
      sub('5.3', 'Trabajo experimental', EXPER + ' en la tabla dada a continuación.</p>') +
      sub('5.4', 'Tratamiento estadístico de datos', ul([
        'Para la estandarización de los patrones secundarios, se realizarán 3 valoraciones y se promediarán aquellos resultados cuyo CV sea menor a (ideal: 0,5 %; aceptable: 1 %).',
        'Para los analitos problema, se realizará un número de valoraciones no menor a 3, y se promediarán aquellos valores que no superen un CV de (ideal: 1 %, aceptable: 2 %), y/o que no presenten valores anómalos.',
        'Para las curvas de calibración se trabajará con 1 sola solución de patrón por nivel de concentración.',
        'El criterio de promediabilidad para las concentraciones determinadas por espectrofotometría es de CV menor a 10 %.',
        'Para las muestras en medidas espectrofotométricas, se llevará a cabo un triplicado genuino.',
        'Para la valoración potenciométrica, se realizará la curva, y se determinará el gasto del punto equivalente por los métodos vistos en el práctico. Se calculará la incertidumbre de la concentración por propagación de incertidumbre, tal como se realizó en el práctico.'])) +
      sub('5.5', 'Informe', '<p>El/la estudiante entregará un informe que recoja sus resultados experimentales. Se pondrá a disposición de los estudiantes un modelo de informe a entregar. El plazo de entrega del informe será establecido por el/la docente del práctico.</p>')) +
    sec('6', 'Evaluación global', EVAL) +
    sec('7', 'Sugerencias de diagramación',
      '<h3>Práctica 1: Cuantificación de ácido ascórbico por retroyodimetría</h3>' + ul([
        'Plantearla en la modalidad BLANCO – RETRO, y realizar los balances de moles adecuados.',
        'Proponer una toma de disolución de I₂ 0,1 M de 10,00 mL (o de I₂ 0,05 M de 20,00 mL, según la concentración disponible).',
        'Calcular qué concentración de Na₂S₂O₃ es necesaria para obtener un G = 8,00 mL en la valoración blanco. Plantear la preparación de un volumen adecuado de dicha disolución para realizar 3 blancos y 3 retro (mínimo).',
        'Calcular la toma de ácido ascórbico para obtener un G = 2,00 mL en la retro.',
        'Considerar que se deberá estandarizar la solución de Na₂S₂O₃ tal como se hizo en clase. Considerar también que se utilizará KI en un 50 % de exceso.']) +
      '<h3>Práctica 2: Cuantificación de NaClO en disolución comercial por yodometría</h3>' + ul([
        'Considerar que la cantidad declarada por el fabricante es 40 g de CLORO (Cl₂) / L.',
        'Considerar, para proponer una relación estequiométrica entre CLORO e HIPOCLORITO, que en cualquier disolución de Cl₂ se establece el siguiente equilibrio: ' + R`\(\mathrm{Cl_2+H_2O\rightleftharpoons ClO^-+Cl^-+2H^+}\)` + '.',
        'Plantear el balance de moles de la valoración yodométrica (fue visto en el teórico correspondiente).',
        'Proponer una toma de disolución problema de 1,00 mL y a partir de allí calcular una concentración de Na₂S₂O₃ adecuada para un G = 8,00 mL. Plantear la preparación de un volumen adecuado. Considerar que se deberá estandarizar la solución de Na₂S₂O₃ tal como se hizo en clase. Considerar también que se utilizará KI en un 50 % de exceso.',
        'Calcular qué masa de KI (1,5 veces en exceso) y qué volumen de H₂SO₄ 1:4 (3,6 M) se requieren para la valoración de la disolución problema.']) +
      '<h3>Práctica 4: Determinación de la concentración de una disolución de KSCN por argentometría (Volhard directa)</h3>' + ul([
        'Se estandarizará el AgNO₃ 0,1 M con NaCl (patrón primario) utilizando el método de Fajans.',
        'Se valorará la solución de KSCN 0,125 M con AgNO₃ 0,1 M, utilizando el método de Volhard, directo.',
        'Considerar la posibilidad de utilizar dos buretas distintas de 10,00 mL para cada etapa.']))
};
})();
