/* Protocolos de las prácticas 11, 12, 14 y 15 (segundo semestre).
   Basados en la «Cuadernilla de ejercicios de laboratorio, año 2026, v.1» de Química Analítica I (Tecnólogo Químico).
   Rutas: #lab-11, #lab-12, #lab-14, #lab-15. Las ecuaciones van en LaTeX (MathJax). */
(function () {
const R = String.raw;
const IMG = n => 'practicos/img/' + n;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ol = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const abc = a => `<ol class="abc">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const eq = t => `<div class="lpeq">\\[${t}\\]</div>`;
const fig = (n, alt, cap, st) => `<figure class="lpf"><img src="${IMG(n)}" alt="${alt}" loading="lazy"${st ? ` style="${st}"` : ''}><figcaption>${cap}</figcaption></figure>`;
const sec = (n, t, h) => t === 'Preguntas de autocontrol' ? `<section class="lps"><details class="lpd"><summary><h2><span>${n}</span>${t}</h2></summary>${h}</details></section>` : `<section class="lps"><h2><span>${n}</span>${t}</h2>${h}</section>`;
const sub = (n, t, h) => `<h3><span>${n}</span>${t}</h3>${h}`;
const mr = (mat, rea) => `<div class="lpcols"><div><h4>Materiales</h4>${ul(mat)}</div><div><h4>Reactivos</h4>${ul(rea)}</div></div>`;
const tbl = (head, rows) => `<div class="lpt"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const P = window.LAB_PRACT = window.LAB_PRACT || {};

/* ================= PRÁCTICA 11 · Humedad en yerba mate ================= */
P[11] = {
  titulo: 'Determinación del porcentaje de humedad de una muestra comercial de yerba mate',
  html:
    sec('1', 'Objetivos del práctico', ul(['Determinar el porcentaje de humedad de una muestra comercial de yerba mate por gravimetría de volatilización indirecta (pérdida por secado a 105 °C).', 'Comparar el resultado con la especificación del Reglamento Bromatológico Nacional (RBN, 5.ª ed.).'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teórico 13 (Determinaciones gravimétricas) y bibliografía asociada.', 'Generalidades sobre métodos gravimétricos. Gravimetría de volatilización y pérdida por secado.', 'Humedad en muestras analíticas. Resultados expresados en base seca (BS) y en base húmeda (BH).'])) +
    sec('3', 'Materiales y reactivos', mr(['Balanza analítica (d = 0,0001 g).', '3 cápsulas de porcelana.', 'Estufa a 105 °C (± 1 °C).', 'Desecador.'], ['Muestra comercial de yerba mate.'])) +
    sec('4', 'Diagramación', '<p>Según el RBN (5.ª ed., Cap. 22, sección 3, «yerba mate»), el máximo admisible de humedad es <b>11 % m-m</b>.</p><p>Calcular la masa de yerba mate necesaria para que la variación de masa por pérdida de agua sea, como mínimo, de 0,1 g.</p>') +
    sec('5', 'Procedimiento', ol([
      'Pesar una cápsula vacía, limpia y seca, que haya permanecido en estufa a 105 °C durante al menos 3 h y se haya estabilizado en el desecador.',
      R`Registrar la masa de la cápsula vacía (\(m_{CV}\)).`,
      'Sin retirar la cápsula de la balanza, pesar como mínimo la masa de muestra calculada, bien distribuida en el fondo de la cápsula.',
      R`Registrar la masa de cápsula con sustancia húmeda (\(m_{CSH}\)) y calcular la masa de sustancia húmeda (\(m_{SH}\)) por diferencia.`,
      'Llevar a estufa a 105 °C durante 1 h.',
      'Retirar de la estufa y enfriar en desecador.',
      'Pesar.',
      R`Registrar la masa de cápsula con sustancia seca (\(m_{CSS1}\)).`,
      R`Calcular la masa de sustancia seca (\(m_{SS1}\)) por diferencia con la masa de la cápsula vacía.`,
      R`Repetir <i>n</i> veces los pasos 6 a 10 hasta obtener masa de sustancia seca (\(m_{SS}\)) constante.`,
      'Al finalizar, desechar la muestra, lavar las cápsulas y llevarlas nuevamente a estufa a 105 °C.'])) +
    sec('6', 'Registro de datos', '<p>Ejemplo de planilla de registro (valores ilustrativos):</p>' + tbl(['Tiempo (h)', 'Instancia', 'Masa total (g)', 'Masa de sustancia (g)'], [
      ['0', R`Cápsula vacía (CV), \(m_{CV}\)`, '35,2432', '—'],
      ['0', R`Cápsula + sustancia húmeda (SH), \(m_{CSH}\)`, '38,5421', R`3,2989 (\(m_{SH}\))`],
      ['1,0', 'Cápsula + sustancia seca 1 (SS1)', '38,2433', '3,0001'],
      ['1,5', 'Cápsula + sustancia seca 2 (SS2)', '38,2143', '2,9711'],
      ['2,0', 'Cápsula + sustancia seca 3 (SS3)', '38,0122', '2,7690'],
      ['3,0', 'Cápsula + sustancia seca 4 (SS4)', '38,0122', '2,7690']]) +
      '<p>La masa es constante entre SS3 y SS4: se toma ese valor como masa de sustancia seca.</p>') +
    sec('7', 'Cálculos', eq(R`\%\,\text{Humedad}=\frac{m_{humedad}}{m_{SH}}\cdot 100=\frac{m_{SH}-m_{SS_n}}{m_{SH}}\cdot 100`) +
      R`<p>Para el ejemplo: \(\dfrac{3{,}2989\ \mathrm g-2{,}7690\ \mathrm g}{3{,}2989\ \mathrm g}\cdot 100 = 16{,}1\ \%\) de humedad en la muestra.</p>`) +
    sec('8', 'Tratamiento estadístico de datos', R`<p>La determinación se realiza por triplicado. Las réplicas se consideran promediables si el coeficiente de variación es menor a 5 %. Se expresará el % de humedad como intervalo de confianza al 95 %, con \(\mathrm{CAI}=t_{n-1}\cdot s/\sqrt{n}\).</p>`) +
    sec('9', 'Preguntas de autocontrol', abc([
      '¿Qué tipo de técnicas gravimétricas conoce?',
      '¿En qué se diferencia una gravimetría de volatilización directa de una indirecta?',
      '¿Qué se entiende por humedad? ¿Es lo mismo que agua?',
      '¿Cómo afecta la humedad de un material al % m-m de otros componentes?',
      '¿Qué se entiende por % en base seca (BS) y en base húmeda (BH)?',
      '¿Por qué considera que es importante secar las cápsulas antes de la determinación?',
      '¿Por qué deja enfriar las muestras que saca de la estufa en un desecador?'])) +
    sec('10', 'Ejercicios para resolver durante el secado', abc([
      'Se desea saber si una muestra de avena laminada cumple con la especificación de un máximo de 13 % de humedad. Una muestra de 3,2214 g, luego de permanecer en estufa, pesa 2,5621 g. ¿Cumple con la especificación?',
      'La urea comercial tiene 46 % de N en base seca, pero absorbe humedad hasta llegar a 5 %. ¿Cuál es el % de N en base húmeda?',
      'Un principio activo X debe contener como mínimo 95 % de X en base seca. Se analizan 0,4233 g de muestra y se encuentran 0,3992 g de X. Al someter 0,1043 g de la muestra a estufa a 105 °C durante 3 h, la pérdida de masa es de 2,31 mg. ¿Cumple el proveedor con la especificación?',
      'Si el CuSO<sub>4</sub>·5H<sub>2</sub>O pasa totalmente a su forma anhidra por secado, ¿cuál es la variación de masa (en %)?'])) +
    sec('11', 'Modelo de informe', '<p>Formato pdf. Nombre del archivo: «Grupo.Nombre de los integrantes.pdf» (por ejemplo, A1.Lopez.Gonzales.pdf). Contenido:</p>' + ul(['<b>Título.</b>', '<b>Objetivo.</b>', '<b>Materiales:</b> muestra (con lote y fecha de vencimiento) e instrumentos (marca y modelo, si aplica).', '<b>Condiciones de trabajo:</b> secado a ___ °C durante ___ h.', '<b>Datos experimentales:</b> tabla de masas y tiempos.', '<b>Resultado</b> (con su incertidumbre).', '<b>Conclusión:</b> si cumple o no con la especificación del RBN.']))
};

/* ================= PRÁCTICA 12 · Potenciometría H3PO4 en cola ================= */
P[12] = {
  titulo: 'Valoración potenciométrica de H₃PO₄ en bebida cola',
  html:
    sec('1', 'Objetivos del práctico', ul(['Cuantificar, por valoración potenciométrica con NaOH, el contenido de H<sub>3</sub>PO<sub>4</sub> en una gaseosa tipo cola.', 'Comparar el resultado con el máximo admisible del RBN.']) +
      '<p>La muestra la aportan los estudiantes: puede ser cualquier bebida de extracto de cola que contenga ácido fosfórico (verificar en la etiqueta: «Acidulante INS 338»).</p>') +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teórico de Valoraciones potenciométricas y bibliografía asociada.'])) +
    sec('3', 'Diagramación',
      R`<p>A partir de NaOH 0,1 M se preparará NaOH 0,01 M, que se valorará contra H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O (MM = 126,07 g/mol) patrón. Calcular la toma de ácido oxálico para un gasto de 20,00 mL (bureta de 25,00 mL).</p>` +
      R`<p>El RBN establece como máximo admisible 600 mg/kg (600 ppm) de H<sub>3</sub>PO<sub>4</sub> en bebidas sin alcohol con extracto de cola. Calcular la toma en masa de bebida cola (MM H<sub>3</sub>PO<sub>4</sub> = 97,99 g/mol) para obtener un gasto de 13,00 mL de NaOH 0,01 M en el primer punto equivalente.</p>`) +
    sec('4', 'Procedimiento',
      sub('4.1', 'Calibración del pH-metro', '<p>Calibrar con soluciones buffer de pH 4,00 y 7,00 (eventualmente también 10,00). Registrar la función de calibración.</p>') +
      sub('4.2', 'Valoración del NaOH 0,01 M', ol([
        'Diluir NaOH ≈ 0,1 M hasta 1000 mL para obtener NaOH ≈ 0,01 M.',
        'Utilizar una bureta de 25,00 mL.',
        R`Valorar con H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O patrón primario hasta el viraje de la fenolftaleína (2 gotas, 0,1 %). Obtener tres valores concordantes, con CV ≤ 1 %.`,
        R`Calcular el error estándar de la concentración promedio: \(s/\sqrt{n}\).`])) +
      sub('4.3', 'Valoración potenciométrica de la bebida', ol([
        'Degasificar un volumen adecuado de bebida en un vaso de bohemia de 250 mL (limpio y seco), con agitación magnética y leve calentamiento, o bien por ultrasonido. No sobrecalentar.',
        R`Masar un vaso de bohemia de 100 mL, limpio y seco (\(m_0\)).`,
        R`Transferir la porción calculada y masar (\(m_1\)).`,
        'Calcular la masa de muestra por diferencia.',
        'Sumergir la sonda del pH-metro calibrado (sujeta con pinza) y registrar el pH inicial una vez estabilizado.',
        'Agregar el valorante registrando el pH luego de cada agregado, según el esquema de la tabla siguiente.',
        'En ningún momento debe quedar una gota pendiente en la punta de la bureta; si ocurre, arrastrarla con la mínima cantidad de agua destilada.',
        'Valorar hasta vaciar la bureta (25 mL).',
        'En Excel, graficar V (NaOH, mL) vs pH.',
        'Obtener la curva de valoración y sus derivadas primera y segunda, y hallar el gasto del primer punto equivalente (ver tabla de cálculo).',
        'Como alternativa, aplicar el método gráfico visto en el teórico.',
        'Expresar la concentración de H<sub>3</sub>PO<sub>4</sub> en la bebida (ver cálculos).'])) +
      '<h4>Esquema de agregados de NaOH</h4>' + tbl(['Tramo (mL de NaOH)', 'Incremento (mL)'], [['de 1 a 5', '1,0'], ['de 5 a 21', '0,5'], ['de 21 a 25', '1,0']])) +
    sec('5', 'Cálculos',
      '<p>Para hallar el primer punto equivalente por derivadas, armar una planilla con las columnas:</p>' +
      tbl(['G bureta (mL)', 'pH', R`\(\bar G\)`, R`\(\Delta\mathrm{pH}/\Delta G\)`, R`\(\bar{\bar G}\)`, R`\(D\)`], [
        [R`\(G_i\)`, R`\(\mathrm{pH}_i\)`, R`\(\bar G=\dfrac{G_i+G_{i-1}}{2}\)`, R`\(d_i=\dfrac{\mathrm{pH}_i-\mathrm{pH}_{i-1}}{G_i-G_{i-1}}\)`, R`\(\bar{\bar G}=\dfrac{\bar G_{i+1}+\bar G_i}{2}\)`, R`\(D_i=\dfrac{d_{i+1}-d_i}{\bar G_{i+1}-\bar G_i}\)`]]) +
      '<p>El gasto del primer punto equivalente corresponde al máximo de la derivada primera (cruce por cero de la derivada segunda). Concentración de ácido fosfórico en la bebida:</p>' +
      eq(R`c_{\mathrm{H_3PO_4}}\ (\mathrm{mg/kg})=\frac{c_{\mathrm{NaOH}}\ (\mathrm{mol/L})\cdot G_b\ (\mathrm L)\cdot MM_{\mathrm{H_3PO_4}}\ (\mathrm{g/mol})}{m_{muestra}\ (\mathrm g)}\cdot 10^{6}\ (\mathrm{mg/kg})`)) +
    sec('6', 'Tratamiento estadístico de datos',
      '<p>Propagación de la incertidumbre:</p>' + eq(R`u_C=c_{\mathrm{H_3PO_4}}\sqrt{\left(\frac{u_{c_{\mathrm{NaOH}}}}{c_{\mathrm{NaOH}}}\right)^2+\left(\frac{u_{G_b}}{G_b}\right)^2+\left(\frac{u_{MM}}{MM}\right)^2+\left(\frac{u_{m}}{m}\right)^2}`) +
      tbl(['Variable', 'Descripción', 'Incertidumbre estándar (u)'], [
        [R`\(c_{\mathrm{NaOH}}\)`, 'Concentración de NaOH', R`\(s_{c_{\mathrm{NaOH}}}/\sqrt{n}\)`],
        [R`\(G_b\)`, 'Gasto de bureta', '± 0,1 mL'],
        [R`\(MM_{\mathrm{H_3PO_4}}\)`, 'Masa molar (97,9956 g/mol)', '± 0,00042 g/mol'],
        [R`\(m_{muestra}\)`, 'Masa de muestra (por diferencia)', '± 0,0002 g']]) +
      R`<p>Resultado final: \((c_{\mathrm{H_3PO_4}}\pm 2\,u)\ \mathrm{mg/kg}\).</p>`) +
    sec('7', 'Preguntas de autocontrol', abc([
      'Ventajas y desventajas de las técnicas electroanalíticas.',
      'Diagrame una celda potenciométrica indicando sus partes.',
      'Características generales de un electrodo de referencia. ¿Cuáles son los más comunes?',
      'Características de un electrodo indicador. Tipos.',
      'Electrodo de membrana de vidrio: ¿qué parte es sensible al pH?',
      'Composición y funcionamiento de una membrana de vidrio que separa dos soluciones de diferente [H<sup>+</sup>].',
      R`Explique la expresión \(E_{ind}=E_b+E_{Ag/AgCl}+E_{asim}\).`,
      R`Explique la expresión \(E_{medido}=E_{ind}-E_{ref}+E_j\).`,
      'Explique la notación de la celda: Ag(s) | AgCl(s) | Cl<sup>−</sup>(ac, sat) ‖ H<sup>+</sup>(ac, exterior) ⋮ H<sup>+</sup>(ac, interior, 0,1 M), Cl<sup>−</sup>(ac, sat) | AgCl(s) | Ag(s).',
      R`Ecuación general que vincula \(E_{medido}\) con el pH.`,
      'Errores en las medidas potenciométricas de pH y su origen.',
      'Ventajas y desventajas de las valoraciones potenciométricas.',
      '¿Cómo se hallan los puntos equivalentes en valoraciones potenciométricas?'])) +
    sec('8', 'Modelo de informe', ol([
      '<b>Carátula.</b>',
      '<b>Objetivos</b>, incluyendo las especificaciones de concentración del analito en el RBN.',
      '<b>Materiales y sustancias:</b> equipos, muestra y soluciones patrón.',
      '<b>Resultados:</b>' + ul(['Calibración del pH-metro: gráfica, tabla y ecuación experimental.', 'Valoración del NaOH: tablas de gastos, cálculos y concentración con su incertidumbre.', 'Valoración de la muestra: masa, curva, gastos en el primer punto equivalente por derivada primera y por método gráfico; cálculos con ambos gastos e incertidumbre.']),
      '<b>Resultado final y conclusiones.</b>',
      '<b>Bibliografía:</b> Reglamento Bromatológico Nacional, citado correctamente e indicando la sección.']))
};

/* ================= PRÁCTICA 14 · Paracetamol ================= */
P[14] = {
  titulo: 'Dosificación espectrofotométrica de paracetamol en jarabe',
  html:
    sec('1', 'Objetivos del práctico', ul(['Construir una curva de calibración de paracetamol en el rango 0–10 mg L<sup>−1</sup> y determinar el modelo de mejor ajuste.', 'Determinar el contenido de paracetamol en un jarabe pediátrico por espectrometría UV.', 'Verificar el cumplimiento de las especificaciones farmacopeicas.'])) +
    sec('2', 'Introducción',
      '<p>La muestra es un analgésico de venta libre cuyo principio activo es el acetaminofeno (paracetamol), en presentación de jarabe pediátrico. Según la USP, el contenido debe estar entre 90 % y 110 % de lo declarado.</p>' +
      '<div class="lpcols lpc2">' + fig('p14-paracetamol.jpg', 'Estructura del paracetamol', 'Estructura del paracetamol.', 'max-width:min(100%,260px)') + fig('p14-espectro.jpg', 'Espectro UV del paracetamol', 'Espectro de absorción UV del paracetamol.', 'max-width:min(100%,460px)') + '</div>' +
      '<h4>Fundamento teórico</h4>' +
      R`<p>Al atravesar una cubeta con la muestra, la radiación incidente de potencia \(P_0\) emerge con potencia \(P\). La transmitancia es \(T=P/P_0\) y la absorbancia \(A=\log(P_0/P)\). La potencia se mide siempre en comparación con el haz que atraviesa la cubeta con el disolvente.</p>` +
      '<p>La ley de Bouguer-Lambert-Beer establece:</p>' + eq(R`A=a\cdot b\cdot C`) +
      R`<p>donde \(a\) es la absortividad, \(b\) el camino óptico y \(C\) la concentración. Si \(C\) se expresa en mol/L y \(b\) en cm, la absortividad pasa a ser la absortividad molar \(\varepsilon\) (L cm<sup>−1</sup> mol<sup>−1</sup>). El modelo esperado es, por tanto, lineal y sin ordenada en el origen.</p>` +
      '<p>El instrumento consta de una fuente de radiación, un monocromador, recipientes transparentes para la muestra, un detector y un sistema de lectura de la señal.</p>' +
      '<h4>Curva de calibración</h4>' +
      '<p>Una curva de calibración relaciona las respuestas instrumentales con las concentraciones de analito. Se consideran cuatro modelos: lineal sin ordenada, lineal con ordenada, cuadrático sin ordenada y cuadrático con ordenada. Para elegir entre ellos se puede recurrir a: a) inspección visual, b) estudio de los residuos, c) varianza de regresión, d) R², e) pruebas de hipótesis. <b>En esta práctica se emplearán la inspección visual y el estudio de los residuos.</b></p>') +
    sec('3', 'Parte experimental',
      mr(['Pipetas aforadas de 1,00, 2,00, 3,00 y 5,00 mL.', 'Bureta de 10,00 mL.', 'Matraces aforados de 25,00, 50,00 y 100,00 mL.', 'Cubetas de cuarzo de 10 mm.'], ['Agua bidestilada.', 'Paracetamol p.a. (≥ 98 %).', 'Etanol absoluto p.a.']) +
      '<p><b>Muestra:</b> jarabe con 240 mg de paracetamol por 5 mL; densidad 1,15 g/mL.</p><p><b>Instrumentos:</b> espectrómetros UV/Vis de simple haz, con lámpara de arco de xenón y monocromador de red de difracción.</p>' +
      sub('3.1', 'Curva de calibración', ol([
        'Pesar aproximadamente 100 mg del patrón, agregar 1,5 mL de etanol y disolver en un matraz de 100,00 mL con agua bidestilada (solución stock 1).',
        'Preparar una solución stock intermedia de 100 mg/L y, a partir de ella, los patrones para una curva de 0–10 mg/L con 6 niveles, incluyendo el blanco (agua bidestilada).'])) +
      sub('3.2', 'Preparación de la muestra', ol([
        'Pesar por triplicado genuino una toma adecuada de jarabe en tres matraces de 100,00 mL.',
        'Diluir para obtener una concentración cercana al punto medio de la curva.'])) +
      sub('3.3', 'Medidas', abc([
        'Llenar la cubeta hasta 1 cm por debajo del borde.',
        'Ajustar el cero de absorbancia con aire.',
        'Medir el blanco con agua bidestilada y discutir con el docente la longitud de onda de trabajo.',
        'Medir los patrones de menor a mayor concentración y luego las muestras.',
        'Repetir los pasos c y d hasta obtener 2 absorbancias por nivel.',
        'Discutir con el docente si las lecturas son promediables.']))) +
    sec('4', 'Tratamiento de datos',
      sub('4.1', 'Curva de calibración', abc([
        'Calcular las concentraciones de cada patrón considerando las diluciones, la masa pesada y el assay del patrón.',
        'Promediar las absorbancias.',
        'Corregir por el blanco.',
        'Graficar A vs mg/L para los cuatro modelos, considerando el punto (0,0) como un punto más.',
        'Realizar la inspección visual.',
        R`Calcular el \(R^2\) de los cuatro modelos (debe ser mayor a 0,995).`,
        'Estudiar los residuos.',
        'Discutir la selección del modelo y su coincidencia con la ley de Bouguer-Lambert-Beer.'])) +
      sub('4.2', 'Muestra', abc([
        'Calcular las concentraciones de las 3 réplicas con la curva de mejor ajuste (restando el blanco).',
        'Considerar las diluciones para expresar el resultado en mg/5 mL.',
        'Si el CV es menor a 10 %, las réplicas son promediables: informar el promedio en mg de paracetamol/5 mL (con densidad 1,15 g/mL) junto con la incertidumbre aleatoria.']))) +
    sec('5', 'Informe', ol(['Carátula.', 'Objetivo.', 'Información sobre materiales y reactivos.', 'Diagramación.', 'Datos experimentales.', 'Cálculos y resultado.', 'Discusión según las especificaciones del organismo regulador.'])) +
    sec('6', 'Preguntas de autocontrol', abc([
      '¿Qué es una curva de calibración y por qué debe realizar una en una determinación espectrométrica?',
      '¿Con qué criterios selecciona la ecuación de mejor ajuste?',
      '¿Cómo calcula una concentración de analito a partir de la curva?',
      '¿Cómo está compuesto un instrumento para medidas de absorción molecular?',
      '¿En qué se basa una medida espectrométrica de absorción molecular?',
      '¿En qué rango de longitudes de onda o frecuencias se realiza la espectrometría UV-Visible?',
      '¿Qué es un espectro de absorción? ¿Qué se grafica? ¿Qué información brinda?',
      '¿Con qué criterio se selecciona la longitud de onda más adecuada?'])) +
    sec('7', 'Referencias', '<p class="lpsrc">La diagramación de esta práctica fue tomada, con modificaciones, de: Pistón, M.; Bühl, V.; Tissot, F.; Belluzzi, M.; Falchi, L.; Iaquinta, F.; González, P.; Machado, I.; Martínez, M.; Medina, M.; Mollo, A.; Santander, J.; Sixto, A. <i>Curso de Química Analítica II – 2021 – Material didáctico</i>. Edición 2021. Área Química Analítica, DEC, Facultad de Química, Universidad de la República. ISBN 978-9974-0-0971-4.</p>' + ul(['Skoog, West, Holler, Crouch. <i>Fundamentos de Química Analítica</i>, 8.ª ed., McGraw-Hill, España, 2005. Cap. 24 (págs. 719-738) y Cap. 25 (págs. 780-785).', 'Miller, J. N.; Miller, J. C. <i>Estadística y Quimiometría para Química Analítica</i>, 4.ª ed., Prentice Hall.']))
};

/* ================= PRÁCTICA 15 · Fe(II) ================= */
P[15] = {
  titulo: 'Dosificación espectrofotométrica de Fe(II) por desarrollo de color',
  html:
    sec('1', 'Objetivo', ul(['Cuantificar Fe<sup>2+</sup> en un producto farmacéutico líquido (antianémico) de ≈ 125 mg/mL (como FeSO<sub>4</sub>·7H<sub>2</sub>O) por espectrofotometría visible, con 1,10-fenantrolina.'])) +
    sec('2', 'Introducción y fundamento',
      R`<p>Los complejos de transferencia de carga presentan absortividades molares elevadas (\(\varepsilon>10000\ \mathrm{L\,mol^{-1}\,cm^{-1}}\)). La 1,10-fenantrolina (fen) forma con el Fe(II) el complejo rojo-naranja Fe(fen)<sub>3</sub><sup>2+</sup>, cuya intensidad es independiente del pH entre 2 y 9 y es estable. Cumple la ley de Beer en 1,5–2 órdenes de magnitud de concentración.</p>` +
      eq(R`A=\varepsilon\cdot b\cdot c`) +
      R`<p>con \(c_{\mathrm{Fe(fen)_3^{2+}}}=c_{\mathrm{Fe(II)}}\), dado que la estequiometría es 1:1 y la reacción es prácticamente cuantitativa.</p>` +
      fig('p15-reaccion.jpg', 'Reacción de Fe(II) con 1,10-fenantrolina', 'a) Reacción entre Fe(II) y 1,10-fenantrolina.', 'max-width:min(100%,640px)') +
      fig('p15-espectro.jpg', 'Espectro de Fe(fen)3 2+', R`b) Espectro del complejo: \(\lambda_{máx}=510\) nm, \(\varepsilon = 11\,100\ \mathrm{L\,mol^{-1}\,cm^{-1}}\).`, 'max-width:min(100%,420px)') +
      '<p>El Fe(III) no forma un complejo con absorción intensa, por lo que el hierro total debe estar como Fe(II). Para ello se utiliza clorhidrato de hidroxilamina a pH 6–9:</p>' +
      eq(R`2\,\mathrm{Fe^{3+}}+2\,\mathrm{NH_2OH}+2\,\mathrm{OH^-}\rightarrow 2\,\mathrm{Fe^{2+}}+\mathrm{N_2}+4\,\mathrm{H_2O}`)) +
    sec('3', 'Parte experimental',
      mr(['Pipetas aforadas de 1, 2, 3 y 5 mL.', 'Buretas de 10,00 mL.', 'Matraces aforados de 25, 50 y 100 mL.', 'Cubetas de plástico de 10 mm.'], ['Agua destilada (ISO grado 2).', 'Sal de Mohr, patrón primario.', '1,10-fenantrolina monohidrato.', 'Ácido acético glacial.', 'NaOH p.a.', 'H<sub>2</sub>SO<sub>4</sub> concentrado.', 'Clorhidrato de hidroxilamina (> 99 %).']) +
      '<p><b>Muestra:</b> «Ferrosterol», 125 mg/mL de FeSO<sub>4</sub>·7H<sub>2</sub>O.</p><p><b>Instrumentos:</b> espectrómetros UV/Vis de simple haz, con lámparas de deuterio y tungsteno.</p>' +
      sub('3.1', 'Soluciones auxiliares', ul([
        R`<b>Buffer acetato pH 4, 1,2 M:</b> a partir de ácido acético glacial (60 g/mol; d = 1,05 g/mL) y NaOH (40 g/mol), con volumen final de 500 mL, ajustado a pH 4,0 con NaOH 4,0 M o H<sub>2</sub>SO<sub>4</sub> concentrado. <i>Son sustancias altamente corrosivas: maximizar las medidas de seguridad.</i>`,
        '<b>Clorhidrato de hidroxilamina 100 g/L:</b> 1 g en 10 mL de agua bidestilada.',
        '<b>1,10-fenantrolina 1 g/L:</b> 0,100 g del monohidrato en 100 mL de agua bidestilada.'])) +
      sub('3.2', 'Curva de calibración',
        R`<p>Considerar \(\varepsilon\) teórico = 11 100 L mol<sup>−1</sup> cm<sup>−1</sup>, válida la ley de Beer y un rango de absorbancias de 0,020 a 0,700. Calcular la concentración máxima y mínima de Fe (mol/L y ppm) y proponer un esquema de diluciones a partir de un stock de sal de Mohr.</p>` +
        '<p>Preparar 5 soluciones y un blanco en matraces de 50,00 mL. A cada uno agregar, en este orden:</p>' + abc(['0,5 mL de hidroxilamina.', '15 mL de buffer acetato pH 4.', '5 mL de fenantrolina.']) +
        '<p>Enrasar, dejar reposar 10 min y homogeneizar. Medir por duplicado a 510 nm. Promediar y corregir por el blanco. Obtener la curva de mejor ajuste, la función A = f(c(Fe)) en ppm de Fe y en mol Fe/L, y comparar el valor de ε molar experimental con el teórico.</p>') +
      sub('3.3', 'Muestra', '<p>Realizar una dilución para que la concentración quede cerca de la mitad del rango de la curva, con la misma composición de reactivos auxiliares que los patrones. Trabajar por triplicado.</p><p>Calcular las concentraciones de Fe en la muestra (ppm y mol/L). Si el CV es menor a 10 %, las réplicas son promediables: informar la concentración promedio, la desviación estándar y la incertidumbre aleatoria. Expresar el resultado en mg de FeSO<sub>4</sub>·7H<sub>2</sub>O/mL y compararlo con lo declarado.</p><p>Según la USP, la solución oral de sulfato ferroso heptahidratado debe contener no menos de 94,0 % ni más de 106,0 % de lo declarado.</p>')) +
    sec('4', 'Informe', ol(['Objetivo.', 'Materiales y reactivos.', 'Diagramación.', 'Datos experimentales.', 'Cálculos y resultado.', 'Discusión según las especificaciones del organismo regulador.'])) +
    sec('5', 'Preguntas de autocontrol', abc([
      '¿En qué consiste un desarrollo de color y en qué casos se aplica?',
      '¿Qué tipo de compuesto forma el Fe<sup>2+</sup> con la 1,10-fenantrolina?',
      'Explique el rol del clorhidrato de hidroxilamina en esta práctica.',
      '¿Cuál es el patrón primario con el cual construye la curva de calibración?'])) +
    sec('6', 'Métodos de referencia', ol([
      'Método 3500-Fe (3-79), en <i>Standard Methods for the Examination of Water and Wastewater</i>, 1999. APHA, AWWA, WEF. <a href="https://beta-static.fishersci.com/content/dam/fishersci/en_US/documents/programs/scientific/technical-documents/white-papers/apha-water-testing-standard-methods-introduction-white-paper.pdf" target="_blank" rel="noopener">Enlace</a>.',
      '«Experiment 5: Molecular Absorption Spectroscopy: Determination of Iron with 1,10-Phenanthroline». Department of Chemistry, University of Kentucky. <a href="https://www.tau.ac.il/~chemlaba/Files/Fe%20Phenanthroline1.pdf" target="_blank" rel="noopener">Enlace</a>.']))
};
})();
