/* Práctica 13 · Diseño de curvas de calibración. Aplicaciones (ejercicios).
   Fuente: «Práctico de ejercicios – Curvas de calibración» del cuadernillo de laboratorio de Química Analítica I (2026).
   Ruta: #lab-calibracion. Pestañas Enunciados / Resolución. */
(function () {
const R = String.raw;
const eq = t => `<div class="lpeq">\\[${t}\\]</div>`;
const ab = a => `<ol class="abc">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const tbl = (head, rows) => `<div class="lpt"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const q = (n, h) => `<li class="ejq" value="${n}">${h}</li>`;
const s = (n, t, h) => `<section class="ejr"><h3><span>${n}</span><em class="ejt">${t}</em></h3>${h}</section>`;
const xl = t => `<p class="lpsrc"><b>En Excel:</b> ${t}</p>`;
const col = (...cols) => cols[0].map((_, i) => cols.map(c => c[i]));
const P = window.LAB_PRACT = window.LAB_PRACT || {};

const letra = `<ol class="ejl">` +
q(1, 'Plantee un esquema de diluciones adecuado para realizar la práctica 14, «Dosificación espectrofotométrica de paracetamol en jarabe». Considere que para realizarla cuenta con matraces aforados de 25,00; 50,00 y 100,00 mL (estos dos últimos verificados), pipetas de 5,00 y 10,00 mL (verificadas) y de 1,00; 2,00; 3,00; 25,00 y 50,00 mL (no verificadas), y buretas de 10,00 mL (verificadas). Tenga en cuenta también las diluciones para la muestra, que declara una concentración de paracetamol de 240 mg/5 mL y es un jarabe de densidad 1,15 g/mL.') +
q(2, 'La curva de calibración de la práctica 15 («Dosificación espectrofotométrica de Fe(II) por desarrollo de color») se diseñará teniendo en cuenta:' +
  ul(['La absortividad teórica del complejo Fe(fen)<sub>3</sub><sup>2+</sup> (11 100 L·mol<sup>−1</sup>·cm<sup>−1</sup>).', 'Se supondrá válido, en el rango de concentraciones de trabajo, el cumplimiento de la ley de Beer.', 'Se trabajará en el rango de absorbancias de 0,020 a 0,900.']) +
  'En función de lo anterior, calcule la <i>c</i>(Fe) máx. y la <i>c</i>(Fe) mín. de la curva (en mol Fe/L y ppm de Fe) y proponga un esquema adecuado de diluciones, a partir de una (o más de una) disolución stock de Fe(II) preparada a partir de una masa adecuada de sal de Mohr, Fe(NH<sub>4</sub>)<sub>2</sub>(SO<sub>4</sub>)<sub>2</sub>·6H<sub>2</sub>O (392,14 g/mol). Considere que dispone de los mismos materiales que en el ejercicio 1.') +
q(3, 'Durante la obtención de la curva de calibración para la dosificación de Cr por espectrometría de absorción atómica se obtienen los siguientes datos:' +
  tbl(['C (ppm)', 'A<sub>1</sub>', 'A<sub>2</sub>', 'A<sub>3</sub>'], col(['0,0', '0,5', '1,0', '2,5', '5,0', '7,5', '10,0'], ['0,0243', '0,0543', '0,0984', '0,2430', '0,4960', '0,7490', '0,9730'], ['0,0252', '0,0552', '0,0934', '0,2540', '0,4890', '0,7560', '0,9880'], ['0,0249', '0,0539', '0,0942', '0,2662', '0,4800', '0,7620', '0,8000'])) +
  '<p>A partir de estos datos, utilizando Excel, construya la curva de calibración y explore diferentes modelos de mejor ajuste (lineal y cuadrático, con y sin ordenada en el origen). Elija un modelo basándose en los criterios de inspección visual, R<sup>2</sup> y residuales.</p><p>En base al modelo elegido, calcule la concentración (ppm) de Cr en una muestra de efluente, sabiendo que el esquema de dilución de la muestra fue el siguiente:</p>' +
  `<figure class="lpf"><img src="practicos/img/cal-efluente.png" alt="Esquema de dilución del efluente: 1,00 mL del efluente se llevan a un matraz de 50,00 mL; de esa solución, 10,00 mL se llevan a un matraz de 100,00 mL, y se miden." loading="lazy" style="max-width:min(100%,560px)"><figcaption>Esquema de dilución de la muestra de efluente: 1,00 mL → 50,00 mL; 10,00 mL → 100,00 mL; medidas.</figcaption></figure>` +
  '<p>Las absorbancias para la dilución de la muestra fueron 0,5159; 0,5201 y 0,5099.</p>') +
`<li class="ejhd">Ejercicios complementarios</li>` +
q(4, 'Se desea cuantificar Bi (208,9 g/mol) por espectrofotometría de desarrollo de color. Un complejo entre Bi(III) y tiourea posee una absortividad molar de 9320 L/(cm·mol) a 470 nm. Se cuenta con patrón de Bi(NO<sub>3</sub>)<sub>3</sub>·5H<sub>2</sub>O (485,07 g/mol), espectrofotómetro de simple haz con celdas de cuarzo y plástico de 1 cm de camino óptico.' +
  ab(['Diagrame una curva de calibración de Bi(III) de 5 puntos de tal manera que cubran el rango 20 % – 80 % de transmitancia.', 'Una muestra contiene 500 ppm de Bi. ¿Puede ser cuantificada por medio de la curva diagramada en la parte anterior? Si la respuesta es afirmativa, indique cómo procedería a realizarlo.'])) +
q(5, 'Se desea cuantificar Cr en los afluentes de una fábrica. Se cuenta con K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> patrón (294,2 g/mol, ensayo 99,5 %). El procedimiento analítico a seguir indica que se debe construir una curva de calibración de 5 puntos en el rango 0,1 – 1,0 ppm de Cr, midiendo a 350 nm.' +
  ab(['Indique cómo construir dicha curva.', 'Una muestra de afluente contiene una concentración de Cr aproximadamente 4000 mg/L. Proponga diluciones adecuadas para poder medir dicha muestra con la curva de calibración de la parte a.'])) +
`</ol>`;

const res =
`<p class="lpsrc">Resolución propuesta. En los ejercicios de diseño hay más de un esquema posible; se propone uno compatible con el material disponible (matraces de 50,00 y 100,00 mL y pipetas de 5,00 y 10,00 mL, todos verificados, y bureta de 10,00 mL). Cada dilución se calcula con <i>c</i><sub>1</sub>·<i>V</i><sub>1</sub> = <i>c</i><sub>2</sub>·<i>V</i><sub>2</sub>. Intente resolver cada ejercicio antes de abrir esta pestaña.</p>` +

s(1, 'Curva de calibración de paracetamol y muestra de jarabe',
  `<p><b>Criterio de diseño:</b> se sigue el rango de la práctica 14, 0–10 mg/L con 6 niveles (blanco incluido), y se evita pipetear volúmenes pequeños de soluciones concentradas usando soluciones stock sucesivas.</p>` +
  ul([
    '<b>Stock 1 (≈ 1000 mg/L):</b> pesar ≈ 100 mg de paracetamol patrón (con precisión de 0,1 mg), agregar 1,5 mL de etanol, disolver y enrasar a 100,00 mL.',
    R`<b>Stock 2 (≈ 100 mg/L):</b> 10,00 mL del stock 1 (pipeta verificada) a matraz de 100,00 mL, enrasar (\(FD=10\)).`,
    '<b>Patrones:</b> en matraces de 50,00 mL, agregar con la bureta los volúmenes del stock 2 de la tabla y enrasar con agua bidestilada. El blanco es agua bidestilada.']) +
  eq(R`c_{\text{patrón}}=\dfrac{c_{\text{stock 2}}\cdot V_{\text{stock 2}}}{50{,}00\ \mathrm{mL}}`) +
  tbl(['Nivel', 'V del stock 2 (mL)', 'c (mg/L)'], [['Blanco', '0', '0'], ['1', '1,00', '2,0'], ['2', '2,00', '4,0'], ['3', '3,00', '6,0'], ['4', '4,00', '8,0'], ['5', '5,00', '10,0']]) +
  `<p><b>Muestra.</b> El jarabe contiene 240 mg/5 mL = 48 mg/mL, es decir, 48 000 mg/L; en masa, 240 mg/(5 mL · 1,15 g/mL) = 41,7 mg/g. El objetivo es llegar al punto medio de la curva (≈ 5 mg/L), lo que requiere un factor de dilución total ≈ 9600.</p>` +
  ul([
    R`Pesar ≈ 1,2 g de jarabe (≈ 1,04 mL) en un matraz de 100,00 mL y enrasar: \(\dfrac{1{,}2\ \mathrm{g}\times41{,}7\ \mathrm{mg/g}}{0{,}1000\ \mathrm{L}}\approx501\ \mathrm{mg/L}\).`,
    R`10,00 mL de esa solución a matraz de 100,00 mL y enrasar: ≈ 50,1 mg/L (\(FD=10\)).`,
    R`10,00 mL de esa solución a otro matraz de 100,00 mL y enrasar: ≈ <b>5,0 mg/L</b> (\(FD=10\)), concentración cercana al nivel 3 de la curva.`]) +
  `<p>Se prepara por triplicado genuino (tres pesadas independientes). Con la concentración medida en la curva, <i>c</i><sub>med</sub> (mg/L), y <i>m</i> la masa de jarabe pesada (g):</p>` +
  eq(R`\dfrac{\mathrm{mg}}{5\ \mathrm{mL}}=\dfrac{c_{\mathrm{med}}\times100\times0{,}1000\ \mathrm{L}}{m}\times1{,}15\ \mathrm{g/mL}\times5\ \mathrm{mL}`) +
  `<p class="lpsrc">Según la USP, el contenido debe estar entre 90 % y 110 % de lo declarado, es decir, entre 216 y 264 mg/5 mL.</p>`) +

s(2, 'Curva de calibración de Fe(II)',
  `<p>Se usa una celda de <i>b</i> = 1 cm. Por la ley de Beer, <i>c</i> = <i>A</i>/(ε·<i>b</i>).</p>` +
  eq(R`c_{\min}=\dfrac{0{,}020}{11\,100\ \mathrm{L\,mol^{-1}\,cm^{-1}}\times1\ \mathrm{cm}}=1{,}80\times10^{-6}\ \mathrm{mol/L}\ \Rightarrow\ 1{,}80\times10^{-6}\times55{,}84\ \mathrm{g/mol}=0{,}10\ \mathrm{ppm\ Fe}`) +
  eq(R`c_{\max}=\dfrac{0{,}900}{11\,100\times1}=8{,}11\times10^{-5}\ \mathrm{mol/L}\ \Rightarrow\ 8{,}11\times10^{-5}\times55{,}84=4{,}53\ \mathrm{ppm\ Fe}`) +
  `<p><b>Esquema de diluciones</b> (curva de 5 puntos y blanco, en matraces de 50,00 mL, con los reactivos de la práctica 15):</p>` +
  ul([
    R`<b>Stock 1 (1000 mg/L de Fe):</b> \(m=\dfrac{0{,}1000\ \mathrm{g\ Fe}\times392{,}14}{55{,}84}=0{,}7023\ \mathrm{g}\) de sal de Mohr, disueltos en agua con unas gotas de H<sub>2</sub>SO<sub>4</sub> (evita la oxidación del Fe(II)) y enrasados a 100,00 mL.`,
    R`<b>Stock 2 (100 mg/L):</b> 10,00 mL del stock 1 a matraz de 100,00 mL (\(FD=10\)).`,
    R`<b>Stock 3 (20,0 mg/L):</b> 10,00 mL del stock 2 a matraz de 50,00 mL (\(FD=5\)).`,
    '<b>Patrones:</b> volúmenes del stock 3 medidos con la bureta, en matraces de 50,00 mL, más los reactivos auxiliares, y enrasar.']) +
  eq(R`c_{\text{patrón}}=\dfrac{20{,}0\ \mathrm{mg/L}\times V_{\text{stock 3}}}{50{,}00\ \mathrm{mL}}=0{,}400\ V_{\text{stock 3}}\ (\mathrm{mg/L,\ con\ }V\ \mathrm{en\ mL})`) +
  tbl(['Nivel', 'V del stock 3 (mL)', 'c (mg/L Fe)', 'c (mol/L)', '<i>A</i> esperada'], [
    ['Blanco', '0', '0', '0', '0'], ['1', '1,00', '0,400', R`\(7{,}16\times10^{-6}\)`, '0,080'], ['2', '2,50', '1,00', R`\(1{,}79\times10^{-5}\)`, '0,199'], ['3', '5,00', '2,00', R`\(3{,}58\times10^{-5}\)`, '0,398'], ['4', '7,50', '3,00', R`\(5{,}37\times10^{-5}\)`, '0,596'], ['5', '10,00', '4,00', R`\(7{,}16\times10^{-5}\)`, '0,795']]) +
  `<p>Todas las absorbancias esperadas quedan dentro del rango 0,020–0,900. El nivel 5 (4,00 mg/L) es el máximo que se obtiene con una sola entrega de la bureta de 10,00 mL del stock 3 y queda por debajo de <i>c</i><sub>máx</sub> (4,53 ppm).</p>`) +

s(3, 'Cr por absorción atómica: elección del modelo',
  `<p><b>Inspección de los datos.</b> Las réplicas son consistentes entre sí en todos los niveles (CV ≤ 5 %) con excepción de la tercera réplica de 10,0 ppm (0,8000), que se aparta 0,17–0,19 unidades de las otras dos (0,9730 y 0,9880) y es mucho menor de lo que se espera por la tendencia lineal de los demás puntos (≈ 0,98). Los tests de Dixon (<i>Q</i> = 0,92 &lt; 0,970 para <i>n</i> = 3) y de Grubbs (<i>G</i> = 1,15 &lt; 1,155) no la califican como anómala al 95 %, pero el estudio de residuos la señala claramente.</p>` +
  tbl(['Modelo', 'R<sup>2</sup>, los 21 puntos', 'R<sup>2</sup>, sin el dato 0,8000 (20 puntos)'], [
    ['Lineal con ordenada', '0,9869', '0,99875'], ['Lineal sin ordenada', '0,9936*', '0,99923*'], ['Cuadrático con ordenada', '0,9880', '0,99878'], ['Cuadrático sin ordenada', '0,9946*', '0,99925*']]) +
  `<p class="lpsrc">* Los modelos sin ordenada tienen un R<sup>2</sup> calculado respecto del origen (como lo hace Excel al forzar la intersección en cero), por lo que <b>no es comparable</b> con el de los modelos con ordenada.</p>` +
  ul([
    '<b>Con los 21 puntos</b> el R<sup>2</sup> es bajo para una calibración (&lt; 0,995) y los residuos del nivel de 10 ppm son de signo negativo y grandes (−0,15 en la réplica de 0,8000, frente a ≤ 0,045 en valor absoluto en los demás puntos); el modelo cuadrático apenas mejora el ajuste (0,9880) porque la curvatura la fuerza un solo dato.',
    '<b>Sin el dato 0,8000</b> todos los modelos con ordenada alcanzan R<sup>2</sup> ≈ 0,9988 y los residuos quedan entre −0,018 y +0,020 sin tendencia clara. El término cuadrático es despreciable (2×10<sup>−4</sup>, frente a 0,096 del término lineal), por lo que no se justifica.',
    'El modelo sin ordenada deja residuos positivos en el blanco (≈ +0,025 en las tres réplicas), es decir que el blanco tiene señal: se necesita la ordenada.']) +
  `<p><b>Modelo elegido:</b> lineal con ordenada, sin el dato 0,8000, que se descarta por tener un residuo muy superior al resto (probable error de operación en esa réplica; lo recomendable es repetirla).</p>` +
  eq(R`A=0{,}0977\cdot C_{\mathrm{ppm}}+0{,}0095\qquad R^2=0{,}9988`) +
  `<p><b>Muestra.</b> Concentración medida en la solución final, <i>C</i> = (<i>A</i> − 0,0095)/0,0977:</p>` +
  tbl(['Réplica', 'A', 'C (ppm)'], [['1', '0,5159', '5,18'], ['2', '0,5201', '5,23'], ['3', '0,5099', '5,12']]) +
  eq(R`\bar{C}=5{,}18\ \mathrm{ppm},\quad s=0{,}052\ \mathrm{ppm},\quad CV=1{,}0\ \%,\quad \mathrm{CAI}=\dfrac{4{,}30\times0{,}052}{\sqrt{3}}=0{,}13\ \mathrm{ppm}`) +
  `<p>Factor de dilución de la muestra: (50,00/1,00) × (100,00/10,00) = 50 × 10 = 500.</p>` +
  eq(R`[\mathrm{Cr}]_{\text{efluente}}=(5{,}18\pm0{,}13)\ \mathrm{ppm}\times500=(2{,}59\pm0{,}07)\times10^{3}\ \mathrm{ppm}\quad(95\ \%)`) +
  `<p class="lpsrc">Si se utilizaran los 21 puntos, la recta sería <i>A</i> = 0,0933·<i>C</i> + 0,0171 y el resultado, 2,67 × 10<sup>3</sup> ppm: una diferencia de 3 %, causada solo por el dato dudoso.</p>` +
  xl('graficar <i>A</i> vs <i>C</i> (dispersión), agregar «línea de tendencia» lineal o polinómica de orden 2, mostrando ecuación y R<sup>2</sup>; para forzar el origen tildar «Establecer intersección = 0». Los residuos se obtienen con <code>Datos → Análisis de datos → Regresión → Residuos</code>, o con <code>=ESTIMACION.LINEAL(y;x;VERDADERO;VERDADERO)</code>.')) +

s(4, 'Curva de Bi(III) con tiourea',
  `<p>Rango de transmitancia 20–80 %: <i>A</i> = −log <i>T</i>, con <i>A</i> de 0,0969 (<i>T</i> = 80 %) a 0,699 (<i>T</i> = 20 %). Con <i>c</i> = <i>A</i>/(ε<i>b</i>), ε = 9320 y <i>b</i> = 1 cm:</p>` +
  eq(R`c_{\min}=\dfrac{0{,}0969}{9320}=1{,}04\times10^{-5}\ \mathrm{M}\ (2{,}2\ \mathrm{ppm})\qquad c_{\max}=\dfrac{0{,}699}{9320}=7{,}50\times10^{-5}\ \mathrm{M}\ (15{,}7\ \mathrm{ppm})`) +
  ab([`<b>Curva de 5 puntos</b> equiespaciados dentro del rango 2,2–15,7 ppm: 3, 6, 9, 12 y 15 ppm de Bi.` +
      ul([R`<b>Stock 1 (1000 ppm):</b> \(m=0{,}1000\ \mathrm{g\ Bi}\times\dfrac{485{,}07}{208{,}9}=0{,}2322\ \mathrm{g}\) de Bi(NO<sub>3</sub>)<sub>3</sub>·5H<sub>2</sub>O en 100,00 mL (acidulado con HNO<sub>3</sub> para evitar la hidrólisis del Bi<sup>3+</sup>).`, R`<b>Stock 2 (100 ppm):</b> 10,00 mL del stock 1 a matraz de 100,00 mL.`, `<b>Patrones:</b> volúmenes del stock 2 medidos con la bureta en matraces de 50,00 mL, más el reactivo de tiourea (igual cantidad en todos, incluido el blanco), y enrasar.`]) +
      tbl(['c (ppm)', 'V del stock 2 (mL)', '<i>A</i> esperada', '%<i>T</i> esperada'], [['3', '1,50', '0,134', '73,5'], ['6', '3,00', '0,268', '54,0'], ['9', '4,50', '0,402', '39,7'], ['12', '6,00', '0,535', '29,1'], ['15', '7,50', '0,669', '21,4']]),
      R`<b>No directamente</b>: 500 ppm equivalen a \(A=9320\times\dfrac{500}{208{,}9\times1000}=22{,}3\), muy por encima del máximo de la curva (15 ppm, <i>A</i> = 0,67). Sí puede cuantificarse <b>previa dilución</b> hasta ≈ 10 ppm (punto central de la curva), con un factor de dilución de 50: 5,00 mL de la muestra a matraz de 50,00 mL (≈ 50 ppm; <i>FD</i> = 10) y luego 10,00 mL de esa solución a matraz de 50,00 mL con el reactivo de tiourea, igual que los patrones (≈ 10 ppm; <i>FD</i> = 5). La concentración de la muestra es la leída en la curva multiplicada por 50.`])) +

s(5, 'Curva de Cr(VI) en el rango 0,1–1,0 ppm',
  eq(R`m_{\mathrm{K_2Cr_2O_7}}=\dfrac{0{,}1000\ \mathrm{g\ Cr}\times294{,}2}{2\times52{,}00\times0{,}995}=0{,}2843\ \mathrm{g}\quad(\text{para 1000 ppm en 100,00 mL})`) +
  ab([`<b>Preparación de la curva</b> (PA del Cr = 52,00 g/mol):` +
      ul(['<b>Stock 1 (1000 ppm Cr):</b> pesar 0,2843 g de K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> patrón (con precisión de 0,1 mg; el factor 0,995 corrige por el ensayo del 99,5 %), disolver y enrasar a 100,00 mL.', R`<b>Stock 2 (100 ppm):</b> 10,00 mL del stock 1 a matraz de 100,00 mL.`, R`<b>Stock 3 (10,0 ppm):</b> 10,00 mL del stock 2 a matraz de 100,00 mL.`, '<b>Patrones:</b> volúmenes del stock 3 (pipetas verificadas y bureta) a matraces de 100,00 mL, enrasar; blanco con el mismo medio sin Cr. Medir a 350 nm.']) +
      eq(R`c_{\text{patrón}}=\dfrac{10{,}0\ \mathrm{ppm}\times V_{\text{stock 3}}}{100{,}00\ \mathrm{mL}}`) +
      tbl(['Nivel', 'V del stock 3 (mL)', 'c (ppm Cr)'], [['1', '1,00', '0,10'], ['2', '3,00', '0,30'], ['3', '5,00', '0,50'], ['4', '7,00', '0,70'], ['5', '10,00', '1,0']]),
      R`<b>Diluciones de la muestra</b> (≈ 4000 mg/L): se busca llegar al centro de la curva, ≈ 0,5 ppm, lo que requiere \(FD=\dfrac{4000}{0{,}5}=8000\). Con tres diluciones 1:20 (5,00 mL a matraz de 100,00 mL, ambos verificados): 4000 → 200 → 10,0 → <b>0,50 mg/L</b>. Factor total: \(20^3=8000\). La concentración de la muestra es la leída en la curva multiplicada por 8000.`]));

P.calibracion = {
  titulo: 'Diseño de curvas de calibración. Aplicaciones',
  kicker: 'Práctica 13 · Ejercicios',
  html:
    `<p class="lpsrc">Basados en el «Práctico de ejercicios – Curvas de calibración» del cuadernillo de laboratorio de Química Analítica I (Tecnólogo Químico, 2026).</p>` +
    `<div class="ejtabs" role="tablist" aria-label="Enunciados y resolución">` +
    `<button type="button" role="tab" id="ejt-l" aria-controls="ejp-l" aria-selected="true" data-ejtab="l">Enunciados</button>` +
    `<button type="button" role="tab" id="ejt-r" aria-controls="ejp-r" aria-selected="false" tabindex="-1" data-ejtab="r">Resolución</button></div>` +
    `<div class="ejpanel" id="ejp-l" role="tabpanel" aria-labelledby="ejt-l">${letra}</div>` +
    `<div class="ejpanel" id="ejp-r" role="tabpanel" aria-labelledby="ejt-r" hidden>${res}</div>`
};
})();
