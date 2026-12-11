/* Protocolos de las prácticas 11, 12, 14, 15 y 16 (segundo semestre).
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
      fig('p15-espectro-fe.jpg', 'Espectro de Fe(fen)3 2+', R`b) Espectro de absorción del complejo Fe(fen)<sub>3</sub><sup>2+</sup>: absortividad molar \(\varepsilon\) (L mol<sup>−1</sup> cm<sup>−1</sup>) en función de la longitud de onda (nm). Para el trabajo se toma \(\lambda_{máx}=510\) nm y \(\varepsilon = 11\,100\ \mathrm{L\,mol^{-1}\,cm^{-1}}\).`, 'max-width:min(100%,520px)') +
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

/* ================= PRÁCTICA 16 · Fósforo en leche ================= */
P[16] = {
  titulo: 'Determinación de fósforo en leche mediante espectrometría de absorción molecular',
  html:
    sec('1', 'Objetivos del práctico', ul(['Preparar una muestra de leche fluida mediante una digestión abierta por vía húmeda, para determinar luego su contenido de fósforo.', 'Determinar el contenido de fósforo total en la muestra de leche proporcionada, por espectrometría de absorción molecular (método del azul de molibdeno).', 'Evaluar el cumplimiento de la ley de Bouguer-Beer en el rango de concentraciones de trabajo.'])) +
    sec('2', 'Introducción',
      sub('2.1', 'Características de la muestra', '<p>La leche está compuesta por aproximadamente un 90 % de agua y contiene además albuminoides, grasas, hidratos de carbono y sales, en disolución, en suspensión coloidal y emulsionadas en agua. Su composición varía con la alimentación del animal, el tiempo de lactancia, su salud, la época del año y las condiciones ambientales. El valor promedio de sus constituyentes mayoritarios es:</p>' +
        tbl(['Composición', '% (m/v)'], [['Sustancia seca <sup>(1)</sup>', '12,2'], ['Ceniza <sup>(2)</sup>', '0,7'], ['Caseína', '3,0'], ['Albúmina y globulina', '0,5'], ['Grasa', '3,2'], ['Lactosa', '4,8'], ['Albuminoides', '3,5']]) +
        '<p class="lpsrc"><sup>(1)</sup> Resulta luego de un calentamiento en estufa a 105 °C hasta masa constante. <sup>(2)</sup> Resulta luego de una calcinación (calentamiento a 550 °C hasta masa constante).</p>' +
        '<p>El color crema es el resultado de la presencia de carotenos en la grasa y de riboflavina en la fase acuosa. La apariencia blanca y opaca se la da la grasa emulsificada, el fosfato y el caseinato de calcio en estado coloidal.</p>' +
        '<p>El contenido aproximado de fósforo total en leche fluida se encuentra en el rango <b>70–120 mg/100 g de leche</b> (d = 1,032 g mL<sup>−1</sup>). Estos valores son teóricos y pueden variar según el tipo de leche y entre lotes, por lo que se proporcionan a los efectos de planificar los cálculos.</p>') +
      sub('2.2', 'Descripción del método',
        '<p>El fósforo de la muestra se determina espectrométricamente como ortofosfato (PO<sub>4</sub><sup>3−</sup>) mediante el método del «azul de molibdeno».</p>' +
        '<p>El molibdato de amonio ((NH<sub>4</sub>)<sub>6</sub>Mo<sub>7</sub>O<sub>24</sub>) y el tartrato de antimonio y potasio (K(SbO)C<sub>4</sub>H<sub>4</sub>O<sub>6</sub>·½H<sub>2</sub>O) reaccionan con el ortofosfato en medio ácido para formar un heteropoliácido, el ácido fosfomolíbdico (H<sub>3</sub>P(Mo<sub>3</sub>O<sub>10</sub>)<sub>4</sub>), que por reducción con ácido ascórbico origina un complejo azul intenso, adecuado para mediciones espectrofotométricas.</p>' +
        '<p>En presencia de antimonio, el complejo presenta un máximo de absorción a una longitud de onda de 882 nm; el complejo formado en ausencia de antimonio presenta el máximo a longitudes de onda algo menores, lo que sugiere que el antimonio sería un componente del complejo. Interfieren las sustancias que absorben a esa longitud de onda. Es un método ampliamente usado en determinaciones industriales, agrícolas, bioquímicas, clínicas, etc.</p>' +
        fig('p16-espectro.jpg', 'Espectro de absorción molecular del complejo azul de molibdeno', 'Figura 1. Espectro de absorción molecular del complejo.', 'max-width:min(100%,620px)')) +
      sub('2.3', 'Tratamiento de la muestra', '<p>Para aplicar el método se realiza previamente una digestión por vía húmeda (ácida) con ácido sulfúrico concentrado y peróxido de hidrógeno 100 vol., donde se combinan el poder deshidratante del H<sub>2</sub>SO<sub>4</sub> con el poder oxidante del H<sub>2</sub>O<sub>2</sub>. Este tratamiento transforma el analito (P) en ortofosfato, la forma química necesaria para el desarrollo de color.</p><p>Se obtiene una disolución límpida e incolora a la cual, una vez realizadas las diluciones correspondientes, se le realiza el análisis espectrométrico. La magnitud medida es la absorbancia. <b>En paralelo al tratamiento de la muestra se realiza un blanco.</b></p>') +
      sub('2.4', 'Fundamento teórico',
        R`<p>La espectrometría de absorción molecular se basa en la disminución de la potencia de un haz de radiación electromagnética al interactuar con el analito. La potencia es la energía del haz que llega por segundo a un área dada. La potencia de un haz colimado y monocromático disminuye de \(P_0\) a \(P\) luego de atravesar una disolución de camino óptico \(b\) y concentración \(C\). La transmitancia es \(T=P/P_0\) y la absorbancia es el logaritmo decimal del inverso de la transmitancia: \(A=\log(P_0/P)\).</p>` +
        R`<p>Experimentalmente se compara la potencia del haz transmitido por la disolución del analito con la del haz que atraviesa la cubeta con solo el disolvente, ya que hay pérdida de radiación por reflexión en las paredes de las cubetas y por dispersión en la interacción con el disolvente. Así, \(A=\log(P_{solvente}/P_{solución})\), y se relaciona con la concentración según:</p>` + eq(R`A=a\cdot b\cdot C`) +
        R`<p>donde \(b\) es el camino óptico, \(C\) la concentración y \(a\) la absortividad, cuyas unidades dependen de las de la concentración y del camino óptico. Esta expresión es la ley de Bouguer-Lambert-Beer, aplicable bajo ciertas condiciones a disoluciones diluidas. Si se cumplen, el modelo de calibración esperado es lineal, sin ordenada en el origen. Es común observar desviaciones de la proporcionalidad directa entre absorbancia y concentración.</p>` +
        '<p>El equipo está compuesto por una fuente estable de energía radiante, recipientes transparentes para contener la muestra, un dispositivo que aísla una región restringida del espectro (aquí, un monocromador), un detector de la radiación y un sistema de tratamiento y lectura de la señal.</p>' +
        fig('p16-esquema.png', 'Esquema general de un espectrómetro', 'Figura 2. Esquema general de un espectrómetro.', 'max-width:100%')) +
      sub('2.5', 'Curva de calibración', '<p>Revisar el capítulo de Tratamiento de datos: parámetros estimados para modelos de regresión, selección del modelo y métodos de calibración directa.</p>')) +
    sec('3', 'Parte experimental',
      sub('3.1', 'Reactivos, materiales y equipos',
        mr(['Pipeta mecánica de volumen variable de 100–1000 µL.', 'Pipetas aforadas de 1, 2, 3, 5 y 10 mL.', 'Pipetas graduadas de 5 y 10 mL.', 'Probeta.', 'Vaso de bohemia de 50 mL.', 'Dispensador de 10 mL.', 'Embudo y varilla de vidrio.', 'Matraz Erlenmeyer de 250 mL.', 'Tubos de digestión tipo Pyrex® y gradilla para tubos.', 'Matraces aforados de 50 y 100 mL.', 'Cubetas de material plástico (o vidrio).', 'Espectrómetro de simple haz (fuente de tungsteno, rango visible).', 'Digestor.', 'Balanza analítica (d = 0,0001 g).'],
          ['Ácido sulfúrico concentrado p.a.', 'Peróxido de hidrógeno 100 vol. p.a.', R`Disolución patrón <i>stock</i> de fósforo (PA = 30,97 g mol<sup>−1</sup>) de aproximadamente 100 mg L<sup>−1</sup>, preparada a partir de KH<sub>2</sub>PO<sub>4</sub> (M = 136,09 g mol<sup>−1</sup>; p.a.; valor de ensayo <i>assay</i> ≥ 98 %). El estudiante registra el valor de ensayo a partir del certificado de análisis del patrón y lo considera para el cálculo de la concentración. En el laboratorio se suministran los datos para el cálculo exacto de la concentración del patrón <i>stock</i>.`, 'Disolución A: molibdato de amonio con tartrato de antimonio y potasio (ya preparada).', 'Disolución B: disolución A más ácido ascórbico p.a. o grado técnico.'])) +
      '<div class="lpwarn"><b>Importante.</b> Conocer la seguridad de los productos químicos utilizados es parte de la evaluación del desempeño en el laboratorio. Consultar las hojas de seguridad de: H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O<sub>2</sub>, KH<sub>2</sub>PO<sub>4</sub>, molibdato de amonio, tartrato de antimonio y potasio, y ácido ascórbico.</div>' +
      '<p><i>Preparación de la disolución A.</i> Agregar lentamente 275,0 mL de ácido sulfúrico concentrado a aproximadamente 400 mL de agua ISO grado 2. Disolver 25 g de molibdato de amonio en aproximadamente 150 mL de agua ISO grado 2, calentando hasta entibiar solamente para ayudar a disolver (disolución 1). Disolver 0,60 g de tartrato de antimonio y potasio en aproximadamente 50 mL de agua ISO grado 2 (disolución 2). Enfriar bajo la canilla las disoluciones de ácido sulfúrico y de molibdato de amonio. Mezclar las disoluciones de molibdato (1) y de tartrato (2); luego agregar la disolución de ácido sulfúrico lentamente y agitando. Llevar a un litro, enfriar bajo la canilla y trasvasar a frasco color ámbar.</p>' +
      '<p class="note"><i>Nota:</i> a partir de los datos proporcionados y de la información del procedimiento, <b>calcular las concentraciones aproximadas de las disoluciones patrón antes de ingresar al laboratorio</b>. Luego solo se corrigen esos cálculos con el valor exacto de la concentración del patrón <i>stock</i>. Traer los cálculos previos forma parte de la calificación del desempeño.</p>' +
      sub('3.2', 'Preparación de la muestra', ol([
        'Colocar en la balanza un recipiente adecuado para sostener un tubo de vidrio tipo Pyrex® seco y realizar la tara.',
        'Agregar con pipeta mecánica de volumen variable 0,25 mL de leche. Pesar en forma exacta el contenido vertido y registrar los valores en la planilla de datos.',
        'Realizar los pasos 1 y 2 por triplicado.',
        'Preparar un blanco de digestión agregando una toma de 0,25 mL de agua ISO grado 2 a un tubo de vidrio tipo Pyrex®.',
        'Agregar lentamente, en cada uno de los cuatro tubos, 1,0 mL de H<sub>2</sub>SO<sub>4</sub> concentrado con dispensador y 0,5 mL de H<sub>2</sub>O<sub>2</sub> 100 vol. Homogeneizar adecuadamente (consultar con el docente). <b>Esta operación se realiza en campana de extracción de gases.</b>',
        'Calentar a 150 °C durante 30 minutos en el bloque digestor. A la mitad del tiempo controlar el avance de la digestión (consultar con el docente). Verificar que las disoluciones sean límpidas e incoloras al final del proceso; solo si no quedara una disolución límpida e incolora, calentar 5 minutos más. Finalizada la digestión, retirar los tubos y colocarlos en una gradilla para que se enfríen. <u>Mientras transcurre el tiempo de digestión, comenzar a preparar los patrones de calibración.</u>',
        'Con el digesto a temperatura ambiente, trasvasar cuantitativamente a cuatro matraces aforados de 100 mL y llevar a volumen con agua ISO grado 2. Discutir con el docente cómo realizar esta operación y su importancia.'])) +
      sub('3.3', 'Dilución apropiada de la muestra', '<p>Colocar, con pipeta aforada, una toma de 5,00 mL de cada una de las disoluciones de las muestras digeridas y de la disolución del blanco de digestión en matraces aforados de 50 mL. Agregar agua ISO grado 2 hasta aproximadamente la mitad del volumen de cada matraz.</p><p><b>Antes de llevar a volumen debe realizarse el desarrollo de color (3.6).</b></p>') +
      sub('3.4', R`Disolución de fósforo patrón intermedia de 10 mg L<sup>−1</sup> (expresado como P)`, '<p>En un matraz aforado de 50 mL, trasvasar 5 mL con pipeta aforada de la disolución patrón <i>stock</i> y llevar a volumen con agua ISO grado 2.</p>') +
      sub('3.5', 'Patrones de la curva de calibración', ol([
        'Se preparan 5 patrones para la curva de calibración:' + ul(['<b>Blanco de calibración:</b> en un matraz de 50 mL, agregar agua ISO grado 2 hasta la mitad del volumen.', 'Tomar 1,00 mL de la disolución patrón intermedia y colocar en un matraz aforado de 100 mL.', 'Tomar 1,00, 2,00 y 3,00 mL de la disolución patrón intermedia y colocar en matraces aforados de 50 mL.']),
        'Agregar agua ISO grado 2 hasta aproximadamente la mitad del volumen.',
        '<b>Esperar, para realizar el desarrollo de color, a tener todas las disoluciones de las muestras y el blanco de digestión prontas, y hacerlo al mismo tiempo.</b>'])) +
      sub('3.6', 'Preparación de la disolución B y desarrollo de color',
        '<p><b>Disolución B:</b></p>' + ol(['Pesar 0,54 g de ácido ascórbico e introducirlo en el matraz Erlenmeyer de 250 mL.', 'Agregar 50 mL de agua ISO grado 2 y agitar hasta disolución.', 'Agregar lentamente 25 mL de disolución A y agitar.', 'Agregar 25 mL de agua ISO grado 2.']) +
        '<p><b>Desarrollo de color:</b> una vez listos los patrones de calibración (curva + blanco de calibración) y las diluciones de las muestras (3 réplicas) y del blanco de digestión, agregar el reactivo B a <u>todos</u> los matraces: <b>8 mL</b> a los de 50 mL y <b>16 mL</b> al de 100 mL. Agitar por rotación, enrasar con agua ISO grado 2 y homogeneizar.</p>' +
        '<div class="lpwarn"><b>Nota:</b> el desarrollo de color se inicia cuando se agrega el reactivo B. Iniciar la cuenta de tiempo luego del agregado de reactivo B al <u>último matraz</u>. El tiempo de desarrollo de color es una variable importante (discutir con el docente).</div>' +
        '<p>Discutir con el docente el uso de los datos del blanco de calibración y del blanco de digestión, así como el uso del instrumento y el concepto de corrección por transparencia mientras se espera el desarrollo de color.</p>') +
      sub('3.7', 'Medidas', '<p>Se trabaja con 2 cubetas, realizando corrección por transparencia.</p>' + ol([
        'Medir la absorbancia a una longitud de onda de 882 nm, luego de esperar el tiempo de desarrollo de color indicado en la cartilla de la práctica.',
        'Ajustar el cero del instrumento con agua ISO grado 2. <u>Verificar cada 4 medidas aproximadamente</u> que el cero de absorbancia se mantenga estable.',
        'Llenar las cubetas hasta 1 cm por debajo del borde. Secar la cubeta en sus caras ópticas antes de colocarla en el compartimiento. Verificar que no queden burbujas de aire en la disolución.',
        'La corrección por transparencia de la cubeta donde se colocarán los patrones y las muestras se realiza utilizando agua ISO grado 2.',
        'Medir en orden creciente de concentración, empezando por el blanco de calibración e intercalando las disoluciones de las muestras y el blanco de digestión. Terminada la serie, verificar que el cero permanezca estable y comenzar nuevamente con la más diluida, repitiendo la operación una segunda vez. Discutir con el docente si las lecturas son promediables y completar la planilla de registro.']) +
        '<p>Al terminar, discutir con el docente la gestión de los residuos generados. Apagar el instrumento y dejar todo el material limpio y ordenado en el lugar de trabajo.</p>')) +
    sec('4', 'Tratamiento de datos y cálculos',
      sub('4.1', 'Obtención de la curva de calibración', ol([
        'Calcular la concentración de P de cada punto de la curva a partir de la concentración de la disolución patrón <i>stock</i> de P, la concentración de la disolución patrón intermedio, las tomas del patrón intermedio y el volumen de matraz final. Utilizar el valor de ensayo (<i>assay</i>) de la sal en los cálculos.',
        'Promediar las lecturas de cada disolución patrón y de las muestras; corregir la señal promedio según la transparencia. Restar la señal del <u>blanco de calibración</u> a cada una de las señales de los patrones.',
        R`A partir de las concentraciones de los patrones de trabajo y las absorbancias corregidas, realizar la curva de calibración. Al restar el blanco de calibración el punto (0,0) es un punto más de la curva. Verificar visualmente la linealidad y obtener el coeficiente de determinación (\(R^2\)). Un valor de \(R^2\) mayor a 0,99 se considera adecuado para aceptar un modelo lineal en este experimento. Para el modelo seleccionado, obtener los parámetros por mínimos cuadrados. Si el modelo lineal no fuera el de mejor ajuste, discutir posibles causas, así como el caso de que hubiera un valor de ordenada significativo.`,
        'Discutir si el modelo seleccionado se ajusta al cumplimiento de la ley de Bouguer-Beer.']) +
        '<p class="note"><i>Nota:</i> en este experimento, si el valor de la ordenada en el origen para los modelos lineal con ordenada y cuadrático con ordenada es menor a un 5 % del valor de la señal del primer patrón de la curva de calibración, puede considerarse poco significativo.</p>') +
      sub('4.2', 'Concentración de fósforo en leche', ol([
        '<b>A partir de la curva seleccionada obtener las concentraciones de P en las muestras. Tener en cuenta que a la absorbancia corregida de la muestra se le debe restar la absorbancia corregida del blanco de digestión.</b>',
        'Teniendo en cuenta las diluciones realizadas y las tomas en peso de leche, calcular las concentraciones de P en las muestras y expresarlas como % (m/m).',
        R`Si el coeficiente de variación (CV, o desviación estándar relativa porcentual) entre las concentraciones obtenidas es menor que 10 %, las réplicas podrán promediarse. Informar el promedio con su correspondiente incertidumbre.` + eq(R`CV\,(\%)=\frac{\text{desviación estándar de las concentraciones finales}}{\text{promedio de las concentraciones finales}}\cdot 100`)]) +
        '<p class="note"><i>Nota 1:</i> con tres concentraciones de P (una por réplica) se debe establecer un criterio para decidir si pueden promediarse en un único resultado. Estos criterios surgen de la validación del método y de los datos históricos de la determinación, y fijan una tolerancia máxima de apartamiento entre los valores. En cada experimento en Química Analítica esta especificación varía según los instrumentos y los métodos.</p>' +
        '<p class="note"><i>Nota 2:</i> la forma de tratar los blancos indicada es una de varias posibles. Otra es tomar la señal del blanco de la curva como un punto más de la calibración, y restar a la señal de la muestra <u>la diferencia entre el blanco de la curva y el blanco de digestión</u>, para no considerar un blanco sobreestimado y obtener resultados sesgados. Discutirlo con el docente.</p>' +
        '<p>Si no se cumple el criterio de promediabilidad, informar los valores obtenidos por separado y discutir las causas de la falta de precisión. Con solo 2 valores no es adecuado informar incertidumbre, ni promediarlos si no se cuenta con más repeticiones; en ese caso, discutirlo con el docente.</p>' +
        '<p class="note">La incertidumbre se expresa considerando despreciables las contribuciones sistemáticas, por lo que se estima solo el intervalo de confianza (componente aleatoria). En los experimentos de este curso, la diferencia entre la media y el valor de referencia tiene la misma probabilidad de ser positiva que negativa, por lo que se utiliza una prueba bilateral (valor de <i>t</i> de «dos colas»). La incertidumbre asociada al resultado analítico se expresa con dos dígitos: la primera cifra distinta de cero y la que le sigue, sea cero o no.</p>')) +
    sec('5', 'Informe', '<p>El informe se entrega en formato pdf, con firma y contrafirma de todos los autores. En el cuerpo del informe se incluye el gráfico de calibración utilizado. En los anexos y cálculos intermedios, utilizar todas las cifras; en el informe, completar los campos grises con las cifras significativas adecuadas (será parte de la evaluación). Como anexos se entregan:</p>' + ul(['La planilla original de la práctica (datos crudos) firmada por el docente (escaneada o foto).', 'Los gráficos correspondientes.', 'Los cálculos realizados (puede subirse más de un anexo).']) + '<p>Las planillas se completan con bolígrafo; los datos deben ser claros y no se transcriben. Un solo integrante del subgrupo sube el informe.</p>') +
    sec('6', 'Conocimientos previos requeridos', ul(['Descripción y uso de cubetas.', 'Requerimientos generales de los ejercicios de laboratorio, BPL (<i>Good Laboratory Practices</i>), cifras significativas, expresión de resultados e incertidumbre.', 'Fundamentos de espectrometría UV-Vis y espectrómetros UV-Vis de simple haz.', 'Trazado de curvas de calibración.', 'Desviaciones a la ley de Bouguer-Beer.'])) +
    sec('7', 'Preguntas de autocontrol', abc([
      '¿Por qué en algunos casos se realiza la «corrección por transparencia» para las medidas espectrofotométricas?',
      '¿Cómo podría afectar las medidas realizadas si utilizara una cubeta cilíndrica en vez de una de sección cuadrada como se utilizó en este práctico? ¿De qué material son las cubetas que se requieren para medidas? Explique.',
      '¿Por qué es necesario realizar un blanco en el proceso de preparación de la muestra? ¿Cómo podría afectar los resultados no realizar este blanco?',
      '¿Qué fuente utiliza el espectrómetro con el que trabajó en el práctico? ¿Podría utilizar alguna otra?',
      '¿Qué modelo espera que sea el de mejor ajuste a los datos experimentales? Explique.',
      '¿Cómo se selecciona la longitud de onda de trabajo? ¿Podría haber utilizado otra longitud de onda que la seleccionada en el práctico? Explique.',
      '¿Qué ajustes debe realizar en el instrumento antes de comenzar a trabajar? Explique.',
      '¿Qué factores pueden generar desviaciones a la ley de Bouguer-Beer?',
      R`Se desea determinar espectrofotométricamente la concentración de P en una muestra de leche. Para ello se digieren 0,9975 g de leche a 150 °C durante 10 min. Se lleva la disolución resultante a 250,00 mL. De esa disolución se toman 5,00 mL para desarrollo de color, llevándolos a un volumen de 25,00 mL. Se realiza una curva de calibración con soluciones patrón de distintas concentraciones de P (en mg L<sup>−1</sup>). La disolución de la muestra tiene una absorbancia de 0,481. Determinar los gramos de P por 100 g de leche y expresar con 3 cifras significativas. El modelo de calibración es \(A=0{,}720\cdot C\), con \(C\) expresada en mg L<sup>−1</sup> de P.`,
      '¿Qué precauciones se deben tener al manipular los productos químicos utilizados en este experimento?'])) +
    sec('8', 'Bibliografía', ul(['Skoog, D.; West, D.; Holler, J. F.; Crouch, S. R. <i>Fundamentos de Química Analítica</i>, 8.ª ed., McGraw-Hill, España, 2005. Cap. 24 (págs. 719-738) y Cap. 25 (págs. 780-785).', 'Skoog, D. A.; Holler, F. J.; Crouch, S. R. <i>Principios de análisis instrumental</i>, 6.ª ed., Cengage / Paraninfo, 2009. Apéndice 1, evaluación de datos analíticos, pp. 967-993.', 'Miller, J. C.; Miller, J. N. <i>Estadística y Quimiometría para Química Analítica</i>, 4.ª ed., Prentice Hall, 2002.']) + '<p class="lpsrc">Práctica adaptada de la <i>Cuaderneta de Química Analítica II – 2026</i> (Práctica C).</p>')
};

/* ================= PRÁCTICA 17 · Al(OH)3 y Mg(OH)2 en suspensión antiácida (USP 32) ================= */
P[17] = {
  titulo: 'Cuantificación de Al(OH)<sub>3</sub> y Mg(OH)<sub>2</sub> en suspensión oral antiácida, según USP 32',
  kicker: 'Práctica 17 · Trabajo integrador',
  html:
    sec('1', 'Objetivos', '<h4>Objetivo principal</h4>' + ul(['Determinar el contenido de hidróxidos de aluminio y magnesio en una suspensión oral antiácida, según la USP 32.', 'Verificar el cumplimiento de las especificaciones farmacopeicas.']) +
      '<h4>Objetivos secundarios</h4>' + ul(['Adecuar un procedimiento analítico normalizado a las condiciones del laboratorio.', 'Ejemplificar estrategias para lograr selectividad en valoraciones complejométricas.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Valoraciones complejométricas en modalidad directa y retrovaloración.', 'Patrones primarios y secundarios en las valoraciones complejométricas.', 'Estrategias para lograr selectividad en valoraciones complejométricas: influencia del pH.', 'Estrategias para lograr selectividad en valoraciones complejométricas: agentes enmascarantes.'])) +
    sec('3', 'Organización de la práctica', ul(['<b>Clase de diagramación:</b> a partir de lo estudiado previamente, los estudiantes proponen una diagramación para llevar a cabo la cuantificación. El docente actúa como guía, considerando las diferentes propuestas. Se valora muy especialmente la participación oral de cada estudiante.', '<b>Dos clases de trabajo experimental.</b>'])) +
    sec('4', 'Diagramación', ul([
      'Se utiliza como muestra <b>GELAL® Magnesia</b> (etiqueta amarilla). Se debe buscar la concentración declarada de cada analito en dicha muestra.',
      'Los estudiantes preparan <b>todas</b> las disoluciones requeridas.',
      'Se trabaja con <b>bureta de 10 mL</b>.',
      'Se debe calcular la toma de muestra considerando que se analiza la <b>totalidad de la masa</b> pesada y no se realizan diluciones de la misma (réplicas genuinas).',
      'No se dispone de matraz de 200 mL.',
      'La toma de muestra para la determinación de aluminio puede ser independiente de la toma para la determinación de magnesio.',
      'Debe considerarse un <b>mínimo de 5 determinaciones</b> para cada catión.',
      'El EDTA se valora con MgSO<sub>4</sub>·7H<sub>2</sub>O patrón primario.']) +
      '<p><b>Se recomienda:</b></p>' + ul(['Realizar un diagrama de flujo con los pasos a seguir para lograr el objetivo de la práctica, indicando la finalidad de cada etapa.', 'Realizar los cálculos previos para:' + ol(['la preparación y valoración del EDTA;', 'la preparación y valoración de la solución de Zn<sup>2+</sup>;', 'la toma y valoración de la muestra para la cuantificación de Mg(OH)<sub>2</sub>;', 'la toma y valoración de la muestra para la cuantificación de Al(OH)<sub>3</sub>.'])])) +
    sec('5', 'Procedimiento de referencia (USP 32)',
      '<p>La monografía «Alúmina y Magnesia, Suspensión Oral» indica que la suspensión contiene el equivalente a <b>no menos de 90,0 % y no más de 110,0 %</b> de las cantidades declaradas de hidróxido de aluminio [Al(OH)<sub>3</sub>] y de hidróxido de magnesio [Mg(OH)<sub>2</sub>]. Si el etiquetado expresa el aluminio como gel de hidróxido de aluminio desecado, cada mg de gel seco equivale a 0,765 mg de Al(OH)<sub>3</sub>.</p>' +
      sub('5.1', 'Preparación de la valoración (común a ambos analitos)', '<p>Transferir una cantidad medida con exactitud de suspensión oral, previamente bien agitada en su envase original, que equivalga aproximadamente a <b>1200 mg de Al(OH)<sub>3</sub></b> (según la USP) a un vaso de precipitados. Agregar 20 mL de agua, mezclar y agregar lentamente 10 mL de ácido clorhídrico. Calentar moderadamente, si es necesario, para facilitar la disolución, enfriar y filtrar a un matraz volumétrico de 200 mL. Lavar el filtro con agua, recogiendo el agua en el matraz; llevar a volumen con agua y mezclar.</p><p class="lpsrc">En el laboratorio no se dispone de matraz de 200 mL, y la toma se ajusta a la bureta de 10 mL y a las condiciones de la diagramación acordada en clase.</p>') +
      '<div class="lpcols"><div>' + '<h4>Aluminio: retrovaloración</h4>' + ol([
        'Pipetear 10 mL de la preparación de valoración a un vaso de 250 mL; agregar 20 mL de agua.',
        'Agregar, en el orden indicado y mezclando constantemente, 25,0 mL de solución volumétrica de EDTA y 20 mL de solución amortiguadora de ácido acético y acetato de amonio.',
        'Calentar a una temperatura cercana al punto de ebullición durante 5 minutos. Enfriar.',
        'Agregar 50 mL de alcohol y 2 mL de ditizona SR, y mezclar.',
        'Valorar con ZnSO<sub>4</sub> 0,05 M hasta que el color cambie de violeta verdoso a rosado intenso.',
        'Realizar una determinación con un blanco, reemplazando la preparación de valoración con 10 mL de agua, y hacer las correcciones necesarias.']) + '</div><div>' + '<h4>Magnesio: valoración directa</h4>' + ol([
        'Pipetear un volumen de la preparación de valoración que equivalga aproximadamente a 40 mg de Mg(OH)<sub>2</sub> a un vaso de 400 mL.',
        'Agregar 200 mL de agua y 20 mL de trietanolamina, y mezclar.',
        'Agregar 10 mL de solución amortiguadora de amoníaco–cloruro de amonio y 3 gotas de la solución indicadora de negro de eriocromo T. Mezclar.',
        'Enfriar la solución a una temperatura entre 3 °C y 4 °C por inmersión del vaso en un baño de hielo; retirar.',
        'Valorar con EDTA 0,05 M hasta un punto final azul.',
        'Realizar una determinación con un blanco, reemplazando la preparación de valoración con 10 mL de agua, y hacer las correcciones necesarias.']) + '</div></div>' +
      '<p class="lpsrc">Pasos tomados de las valoraciones de hidróxido de aluminio y de hidróxido de magnesio de la monografía. En el laboratorio se adaptan los volúmenes y las concentraciones a la bureta de 10 mL y a la toma de muestra que se defina en la diagramación.</p>') +
    sec('6', 'Soluciones y reactivos',
      tbl(['Solución', 'Preparación según USP 32', 'Observaciones'], [
        ['EDTA disódico 0,05 M', '18,6 g de EDTA disódico (dihidrato, 372,24 g/mol) en agua hasta 1000 mL.', 'Se normaliza con MgSO<sub>4</sub>·7H<sub>2</sub>O patrón primario (ver diagramación).'],
        ['ZnSO<sub>4</sub> 0,05 M', '14,4 g de ZnSO<sub>4</sub>·7H<sub>2</sub>O (287,56 g/mol) en agua hasta 1 L.', R`Se normaliza con EDTA: 10 mL de EDTA + 10 mL de buffer acetato + 50 mL de alcohol + 2 mL de ditizona SR; punto final rosado purpúreo claro.`],
        ['Buffer ácido acético–acetato de amonio', '77,1 g de acetato de amonio en agua; agregar 57 mL de ácido acético glacial y diluir a 1000 mL.', 'Para la retrovaloración de Al y la normalización de Zn.'],
        ['Buffer cloruro de amonio–amoníaco', '67,5 g de NH<sub>4</sub>Cl en agua; agregar 570 mL de NH<sub>4</sub>OH y diluir a 1000 mL.', 'Para la valoración de Mg.'],
        ['Ditizona SR', '25,6 mg de ditizona en 100 mL de alcohol.', 'Almacenar en lugar frío y usar dentro de los 2 meses.'],
        ['Indicador negro de eriocromo T', '200 mg de negro de eriocromo T en una mezcla de 15 mL de trietanolamina y 5 mL de alcohol deshidratado.', '3 gotas por determinación.']]) +
      '<p>Otros reactivos: ácido clorhídrico, trietanolamina, alcohol, agua destilada, MgSO<sub>4</sub>·7H<sub>2</sub>O patrón primario y baño de hielo.</p>') +
    sec('7', 'Cálculos',
      '<p>Equivalencias de la USP para soluciones de EDTA exactamente 0,05 M: 1 mL equivale a <b>3,900 mg de Al(OH)<sub>3</sub></b> (78,00 g/mol) y a <b>2,916 mg de Mg(OH)<sub>2</sub></b> (58,32 g/mol). Con la molaridad real de cada solución, y con las relaciones 1:1 entre los cationes y el EDTA:</p>' +
      '<h4>Aluminio (retrovaloración con Zn<sup>2+</sup>)</h4>' +
      eq(R`n_{\mathrm{Al}}=\left(V_{\mathrm{Zn,\,blanco}}-V_{\mathrm{Zn,\,muestra}}\right)\cdot M_{\mathrm{Zn}}\qquad m_{\mathrm{Al(OH)_3}}=n_{\mathrm{Al}}\cdot78{,}00\ \mathrm{mg/mmol}\cdot\dfrac{V_{\text{matraz}}}{V_{\text{alícuota}}}`) +
      '<h4>Magnesio (valoración directa con EDTA)</h4>' +
      eq(R`n_{\mathrm{Mg}}=\left(V_{\mathrm{EDTA,\,muestra}}-V_{\mathrm{EDTA,\,blanco}}\right)\cdot M_{\mathrm{EDTA}}\qquad m_{\mathrm{Mg(OH)_2}}=n_{\mathrm{Mg}}\cdot58{,}32\ \mathrm{mg/mmol}\cdot\dfrac{V_{\text{matraz}}}{V_{\text{alícuota}}}`) +
      '<h4>Cumplimiento de la especificación</h4>' +
      eq(R`R\,(\%)=\dfrac{m_{\text{hallada}}}{m_{\text{declarada}}}\times100\qquad90{,}0\ \%\le R\le110{,}0\ \%`) +
      '<p>Las masas se expresan por unidad de masa o de volumen de suspensión, de modo de comparar con la cantidad declarada en la etiqueta. Informar el resultado de cada catión como un intervalo de confianza al 95 %, con al menos 5 determinaciones.</p>') +
    sec('8', 'Registros e informe', '<p>Los estudiantes preparan sus propias planillas de datos, a partir de lo discutido en la clase de diagramación y siguiendo las indicaciones del docente. Disponen de <b>1 (una) semana</b> para elaborar un informe con los datos, resultados y conclusiones de la práctica.</p>') +
    sec('9', 'Preguntas de autocontrol', '<p>Se recomienda repasar los conceptos asociados a valoraciones de formación de complejos en Skoog, West, Holler y Crouch, <i>Fundamentos de química analítica</i>, 9.ª ed., cap. 17, sección 17D.</p>' + abc([
      '¿Qué indicador utilizará para valorar EDTA con MgSO<sub>4</sub>·7H<sub>2</sub>O? ¿Qué cambio espera ver? Discuta en función de qué disolución coloque en la bureta.',
      '¿A qué pH llevará a cabo la valoración anterior? ¿Por qué?',
      '¿Cómo valorará la disolución de ZnSO<sub>4</sub>·7H<sub>2</sub>O? ¿Con qué indicador? ¿A qué pH?',
      '¿Qué rol juega el HCl en la preparación de la valoración que indica la USP?',
      '¿Qué tipo de valoración es la que utiliza para cuantificar Al?',
      '¿Por qué valora el exceso de EDTA con ZnSO<sub>4</sub>·7H<sub>2</sub>O y no con MgSO<sub>4</sub>·7H<sub>2</sub>O?',
      '¿Qué indicador utiliza en la valoración anterior?',
      '¿Qué tipo de valoración es la que utiliza para cuantificar Mg? ¿A qué pH? ¿Con qué indicador?',
      '¿Cómo logra que el Al no interfiera en la valoración de Mg?',
      '¿Cómo logra que el Mg no interfiera en la valoración de Al?',
      '¿Por qué enfría la mezcla de valoración cuando determina Mg?'])) +
    sec('10', 'Documentos asociados', ul(['<i>The United States Pharmacopeia</i>, USP 32: monografías «Alúmina y Magnesia, Suspensión Oral» y «Alumbre de Amonio» (valoración con edetato disódico), y secciones de soluciones volumétricas, indicadores y soluciones reactivo.']) +
      '<details class="lpd"><summary><h2 style="font-size:19px">Páginas escaneadas de la USP 32</h2></summary><p class="lpsrc">Reproducción de las páginas de la farmacopea que acompañan al protocolo. Tocar una imagen la abre en tamaño completo.</p><figure class="lpf"><a href="practicos/img/usp32-p1.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p1.jpg" alt="USP 32, página 1 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 1 de 8. Monografías «Alumbre de Potasio» y «Alumbre de Amonio» (valoración con edetato disódico) y comienzo de «Alúmina y Magnesia, Suspensión Oral» (p. 1591).</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p2.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p2.jpg" alt="USP 32, página 2 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 2 de 8. «Alúmina y Magnesia, Suspensión Oral»: valoración de hidróxido de aluminio y de hidróxido de magnesio (p. 1592).</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p3.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p3.jpg" alt="USP 32, página 3 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 3 de 8. Soluciones volumétricas: edetato disódico 0,05 M, entre otras.</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p4.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p4.jpg" alt="USP 32, página 4 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 4 de 8. Soluciones volumétricas: sulfato de cinc 0,05 M, entre otras.</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p5.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p5.jpg" alt="USP 32, página 5 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 5 de 8. Indicadores y papeles indicadores: negro de eriocromo T, entre otros.</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p6.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p6.jpg" alt="USP 32, página 6 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 6 de 8. Soluciones reactivo: ditizona SR, entre otras.</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p7.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p7.jpg" alt="USP 32, página 7 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 7 de 8. Soluciones reactivo (continuación).</figcaption></figure><figure class="lpf"><a href="practicos/img/usp32-p8.jpg" target="_blank" rel="noopener"><img src="practicos/img/usp32-p8.jpg" alt="USP 32, página 8 de 8 de los documentos asociados" loading="lazy" style="max-width:min(100%,900px)"></a><figcaption>Página 8 de 8. Soluciones reactivo: solución amortiguadora de ácido acético–acetato de amonio y de cloruro de amonio–amoníaco.</figcaption></figure></details>' + '<p class="lpsrc">Práctica adaptada del documento «Cuantificación de Al(OH)<sub>3</sub> y Mg(OH)<sub>2</sub> en suspensión oral antiácida según método USP», de Química Analítica II (Tecnólogo Químico, Sede LATU).</p>')
};
})();