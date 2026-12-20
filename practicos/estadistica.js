/* Ejercicios de tratamiento estadístico de datos (semanas 3 y 4): «Cuadernilla de ejercicios teóricos, año 2026, v.1», sección 2.
   Ruta: #lab-estadistica. Pestañas Enunciados / Resolución (misma interfaz que #lab-ejercicios). */
(function () {
const R = String.raw;
const eq = t => `<div class="lpeq">\\[${t}\\]</div>`;
const ab = a => `<ol class="abc">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const tbl = (head, rows) => `<div class="lpt"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const q = (n, h) => `<li class="ejq" value="${n}">${h}</li>`;
const s = (n, t, h) => `<section class="ejr"><h3><span>${n}</span><em class="ejt">${t}</em></h3>${h}</section>`;
const xl = t => `<p class="lpsrc"><b>En Excel:</b> ${t}</p>`;
const P = window.LAB_PRACT = window.LAB_PRACT || {};
const col = (...cols) => cols[0].map((_, i) => cols.map(c => c[i]));

const letra = `<ol class="ejl">` +
q(1, 'Las siguientes son formas de expresar el resultado de un método analítico para determinar cafeína en bebidas cola. Discuta acerca de la validez de cada una de ellas:' + ul(['Concentración de cafeína: 5,3432334 % m-m', 'Concentración de cafeína: 5,34 % m-m', 'Concentración de cafeína: (5,3432334 ± 0,23) % m-m', 'Concentración de cafeína: (5,34 ± 0,2363215) % m-m', 'Concentración de cafeína: (5,343 ± 0,236) % m-m', 'Concentración de cafeína: (5,34 ± 0,24) % m-m'])) +
q(2, 'Una muestra patrón de suero sanguíneo humano contiene 42,0 g de albúmina por litro. Cinco laboratorios (A–E) realizan cada uno seis determinaciones (en el mismo día) de la concentración de albúmina, con los siguientes resultados (en g/L):' +
  tbl(['', 'Lab A', 'Lab B', 'Lab C', 'Lab D', 'Lab E'], col([1, 2, 3, 4, 5, 6], ['42,5', '41,6', '42,1', '41,9', '41,1', '42,2'], ['39,8', '43,6', '42,1', '40,1', '43,9', '41,9'], ['43,5', '42,8', '43,8', '43,1', '42,7', '43,3'], ['35,0', '45,0', '37,1', '40,5', '36,8', '42,2'], ['42,2', '41,6', '42,0', '41,8', '42,6', '39,0'])) +
  ab(['Calcule para cada laboratorio el promedio (x̄), la desviación estándar de la muestra (<i>s</i>) y el coeficiente de variación (CV, %).', 'Discuta sobre la precisión de los resultados obtenidos por cada laboratorio.', 'La precisión asociada con las 30 determinaciones, ¿puede considerarse repetibilidad, precisión intermedia o reproducibilidad? Discuta.'])) +
q(3, 'Estudie la presencia de valores anómalos en los valores del laboratorio D del ejercicio anterior, por los métodos de Dixon y Grubbs.') +
q(4, 'Los siguientes valores corresponden a 6 determinaciones de la concentración de Mg en una muestra biológica:' + tbl(['[Mg<sup>2+</sup>] (M)', '0,012', '0,015', '0,010', '0,020', '0,016', '0,019'], []) + ab(['Exprese la concentración de catión Mg<sup>2+</sup> en dicha muestra con su incertidumbre, con un nivel de confianza del 95 %.', 'Interprete dicha expresión.'])) +
q(5, 'Se tiene una serie de 50 determinaciones de ion nitrato en una muestra de agua. El valor medio de dichas determinaciones es 3,92217 ppm y la desviación estándar (<i>s</i>) es 0,004132 ppm. Exprese la concentración de ion nitrato en dicha muestra con su incertidumbre, con un nivel de confianza del 95 %.') +
q(6, 'Dos resultados obtenidos de un analito en la misma muestra en ensayos independientes: <b>(1,071 ± 0,070) %</b> vs. <b>(0,954 ± 0,040) %</b>.' + ab(['Los valores promedio, ¿son significativamente diferentes o son indistinguibles dentro del error experimental?', '¿Cuál de los métodos está más afectado por errores aleatorios? Discuta.', '¿Cuál de los métodos está más afectado por errores sistemáticos (esto es, cuál presenta mayor sesgo)? Discuta.'])) +
q(7, 'Un analista desea evaluar dos métodos analíticos A y B para la determinación complejométrica de Fe<sup>3+</sup>. Para ello, valoró una alícuota de 10,00 mL de una solución patrón de Fe<sup>3+</sup> de 0,02000 mol/L con EDTA 0,02023 mol/L según lo indicado por cada método. Los gastos obtenidos se muestran a continuación:' +
  tbl(['G (EDTA) (mL), método A', 'G (EDTA) (mL), método B'], col(['9,90', '9,95', '9,90', '9,95', '10,00', '9,95', '9,85'], ['8,89', '9,00', '9,95', '8,80', '8,85', '8,83', '8,88'])) +
  ab(['Calcule la concentración de Fe<sup>3+</sup> con su correspondiente incertidumbre (95 %) para cada caso.', 'Según su criterio, ¿qué método parece estar menos afectado por errores aleatorios?', '¿En alguno de los casos existe evidencia estadística de sesgo? Explique.', 'Calcule la recuperación (%) para cada caso.'])) +
q(8, 'Dos estudiantes valoran una muestra de 0,1000 g de sal de Mohr (392,14 g/mol; ensayo 100 %) con KMnO<sub>4</sub> 0,01000 M. La relación estequiométrica de la valoración es 1:5 (MnO<sub>4</sub><sup>−</sup> : Fe<sup>2+</sup>). Los gastos de bureta (mL) de cada estudiante son:' +
  tbl(['Estudiante A', 'Estudiante B'], col(['5,05', '5,10', '5,15', '5,03', '5,13'], ['4,75', '5,05', '4,80', '5,13', '5,10'])) +
  ab(['¿Cuál determinación está más afectada por errores aleatorios?', '¿Cuál determinación está más afectada por errores sistemáticos?', 'Discuta posibles fuentes de errores aleatorios y sistemáticos que puedan ser asignados a dicha determinación.'])) +
q(9, 'Una estudiante realiza una valoración de HCl con NaOH (0,10523 ± 0,00054) M. Coloca 10,01 mL del ácido en el matraz de valoración y realiza 6 determinaciones, obteniendo los siguientes gastos de bureta:' +
  tbl(['Determinación', 'G<sub>NaOH</sub> (mL)'], col([1, 2, 3, 4, 5, 6], ['7,05', '8,01', '7,95', '7,86', '8,02', '8,10'])) +
  ab(['Investigue la presencia de valores anómalos en las concentraciones calculadas de HCl.', 'Calcule la concentración molar del HCl con su correspondiente incertidumbre (componente aleatorio).'])) +
q(10, 'En la determinación cuantitativa de un analito A se obtienen, luego de 5 réplicas, los siguientes valores de concentración:' +
  tbl(['Determinación', '1', '2', '3', '4', '5'], [['Conc. A (mol/L)', '0,153642', '0,153644', '0,154212', '0,152640', '0,152222']]) +
  ab([R`Indique qué valores son promediables, considerando que conoce que \(\sigma_R=0{,}00025\ \mathrm{M}\).`, 'Exprese la concentración molar de A como un IC al 95 % de confianza.'])) +
q(11, 'Durante la valoración de una solución problema de HCl con Na<sub>2</sub>CO<sub>3</sub> patrón, se obtienen los siguientes gastos para diferentes tomas de patrón primario:' +
  tbl(['Determinación', 'Masa Na<sub>2</sub>CO<sub>3</sub> (g)', 'G (mL)'], col([1, 2, 3, 4, 5, 6], ['0,1031', '0,1122', '0,1054', '0,0998', '0,1022', '0,1083'], ['8,55', '9,00', '8,55', '8,40', '8,50', '8,50'])) +
  'Determine la concentración de la solución problema de HCl con su incertidumbre si:' + ab([R`se conoce que \(\sigma_R=0{,}0003\ \mathrm{M}\).`, 'se toma como criterio de promediabilidad un CV ≤ 1 %.'])) +
`</ol>`;

const res =
`<p class="lpsrc">Resolución propuesta, con las tablas <i>t</i> de Student, Dixon y Grubbs de la cuadernilla (ver «Tablas de datos»). Las incertidumbres se expresan con 2 cifras significativas y el resultado con los mismos decimales. Intente resolver cada ejercicio antes de abrir esta pestaña.</p>` +
`<h3 class="ejh">Fórmulas utilizadas</h3>` +
eq(R`\bar{x}=\dfrac{\sum x_i}{n}\qquad s=\sqrt{\dfrac{\sum (x_i-\bar{x})^2}{n-1}}\qquad CV(\%)=\dfrac{s}{\bar{x}}\times100`) +
eq(R`\mathrm{CAI}=\dfrac{t_{n-1}\cdot s}{\sqrt{n}}\qquad \mathrm{IC}_{95\%}=\bar{x}\pm\mathrm{CAI}\qquad(\sigma\ \text{conocida: }\ \mathrm{CAI}=\dfrac{1{,}96\,\sigma}{\sqrt{n}})`) +
eq(R`Q=\dfrac{|x_{\text{sospechoso}}-x_{\text{vecino}}|}{x_{\max}-x_{\min}}\qquad G=\dfrac{|x_{\text{sospechoso}}-\bar{x}|}{s}`) +

s(1, 'Expresión de resultados',
  `<p>Criterios: (i) un resultado se informa siempre con su incertidumbre; (ii) la incertidumbre se expresa con 1 o 2 cifras significativas; (iii) el valor central se redondea hasta el mismo decimal que la incertidumbre.</p>` +
  tbl(['Expresión', 'Valoración'], [
    ['5,3432334 % m-m', 'Incorrecta: sin incertidumbre y con cifras que ningún método analítico justifica.'],
    ['5,34 % m-m', 'Incompleta: el redondeo es razonable, pero falta la incertidumbre, por lo que no se sabe cuántas cifras son confiables.'],
    ['(5,3432334 ± 0,23) % m-m', 'Incorrecta: la incertidumbre llega a los centésimos, pero el valor se da hasta la 7.ª cifra decimal; esas cifras carecen de sentido.'],
    ['(5,34 ± 0,2363215) % m-m', 'Incorrecta: incertidumbre con exceso de cifras significativas (debe tener 1 o 2).'],
    ['(5,343 ± 0,236) % m-m', 'Formalmente coherente en decimales, pero la incertidumbre tiene 3 cifras significativas; el dígito de los milésimos no es confiable. Se desaconseja.'],
    ['(5,34 ± 0,24) % m-m', '<b>Correcta</b>: incertidumbre con 2 cifras significativas y valor central con el mismo número de decimales.']])) +

s(2, 'Albúmina en suero: cinco laboratorios',
  tbl(['', 'Lab A', 'Lab B', 'Lab C', 'Lab D', 'Lab E', 'Los 30 datos'], [
    [R`\(\bar{x}\)` + ' (g/L)', '41,9', '41,9', '43,2', '39,4', '41,5', '41,6'],
    ['<i>s</i> (g/L)', '0,49', '1,7', '0,42', '3,8', '1,3', '2,2'],
    ['CV (%)', '1,2', '4,1', '0,97', '9,6', '3,1', '5,3']]) +
  ab([R`Resultados en la tabla (por ejemplo, Lab A: \(\bar{x}=\dfrac{251{,}4}{6}=41{,}9\ \mathrm{g/L}\); \(s=0{,}49\ \mathrm{g/L}\); \(CV=\dfrac{0{,}49}{41{,}9}\times100=1{,}2\ \%\)).`,
      '<b>Precisión</b> (de mayor a menor): C (0,97 %) &gt; A (1,2 %) &gt; E (3,1 %) &gt; B (4,1 %) &gt; D (9,6 %). Los laboratorios C y A son muy precisos; B y E presentan dispersión moderada (E por el valor de 39,0 g/L); D es el menos preciso, con datos entre 35,0 y 45,0 g/L. La precisión no implica exactitud: C es el más preciso pero su promedio (43,2 g/L) queda 1,2 g/L por encima del valor de referencia (42,0 g/L), lo que sugiere un error sistemático positivo; A y E, en cambio, concuerdan mejor con 42,0 g/L.',
      'Cada conjunto de 6 datos fue obtenido por un mismo laboratorio en el mismo día, y por lo tanto su dispersión representa <b>repetibilidad</b>. La dispersión de las 30 determinaciones, que mezcla resultados de laboratorios diferentes (equipos, analistas, reactivos distintos), corresponde a <b>reproducibilidad</b> (CV = 5,3 %). No es precisión intermedia, porque ésta se refiere a variaciones dentro de un mismo laboratorio (otros días, analistas o equipos).'])
  + xl('<code>=PROMEDIO(rango)</code>, <code>=DESVEST.M(rango)</code> y <code>=DESVEST.M(rango)/PROMEDIO(rango)</code> con formato de porcentaje.')) +

s(3, 'Valores anómalos en el laboratorio D',
  `<p>Datos ordenados: 35,0; 36,8; 37,1; 40,5; 42,2; 45,0 (<i>n</i> = 6; rango = 10,0). Se evalúan ambos extremos con α = 0,05.</p>` +
  tbl(['Test', 'Extremo inferior (35,0)', 'Extremo superior (45,0)', 'Valor crítico (<i>n</i> = 6, 95 %)', 'Conclusión'], [
    ['Dixon (<i>Q</i>)', R`\(\dfrac{36{,}8-35{,}0}{10{,}0}=0{,}180\)`, R`\(\dfrac{45{,}0-42{,}2}{10{,}0}=0{,}280\)`, '0,625', 'Q &lt; Q<sub>crít</sub>: ninguno es anómalo'],
    ['Grubbs (<i>G</i>)', R`\(\dfrac{39{,}43-35{,}0}{3{,}79}=1{,}17\)`, R`\(\dfrac{45{,}0-39{,}43}{3{,}79}=1{,}47\)`, '1,887', 'G &lt; G<sub>crít</sub>: ninguno es anómalo']]) +
  `<p>Con ambos tests se mantiene H<sub>0</sub>: no hay valores anómalos. Los datos del laboratorio D son muy dispersos, pero ningún dato está lo bastante alejado del resto como para descartarse; la gran dispersión es propia del laboratorio y no de un dato aislado.</p>` +
  xl('<code>=MAX(rango)</code>, <code>=MIN(rango)</code>, <code>=K.ESIMO.MENOR(rango;2)</code> para el cociente <i>Q</i>; <i>G</i> con <code>=ABS(dato-PROMEDIO(rango))/DESVEST.M(rango)</code>.')) +

s(4, 'Mg<sup>2+</sup> en muestra biológica',
  eq(R`\bar{x}=0{,}0153\ \mathrm{M}\qquad s=0{,}0039\ \mathrm{M}\qquad t_{5;\,95\%}=2{,}57`) +
  eq(R`\mathrm{CAI}=\dfrac{2{,}57\times0{,}00388}{\sqrt{6}}=0{,}0041\ \mathrm{M}`) +
  ab([R`\(\mathrm{IC}_{95\%}:\ [\mathrm{Mg^{2+}}]=(0{,}0153\pm0{,}0041)\ \mathrm{M}\)`, 'Con un 95 % de confianza, el valor verdadero de la concentración promedio de Mg<sup>2+</sup> en la muestra se encuentra entre 0,0112 M y 0,0194 M. Es decir, si se repitiera el procedimiento muchas veces, en el 95 % de los casos el intervalo calculado contendría el promedio poblacional. No quiere decir que el 95 % de las determinaciones individuales caiga dentro del intervalo.']) +
  xl('<code>=CONFIANZA.T(0,05; DESVEST.M(rango); CONTAR(rango))</code> da directamente el CAI.')) +

s(5, 'Nitrato en agua (<i>n</i> = 50)',
  `<p>Con <i>n</i> = 50 (muestra grande) la distribución <i>t</i> se aproxima a la normal, por lo que se usa <i>z</i> = 1,96 (95 %) y <i>n</i> = 50.</p>` +
  eq(R`\mathrm{CAI}=\dfrac{z\cdot s}{\sqrt{n}}=\dfrac{1{,}96\times0{,}004132}{\sqrt{50}}=0{,}0011\ \mathrm{ppm}`) +
  eq(R`[\mathrm{NO_3^-}]=(3{,}9222\pm0{,}0011)\ \mathrm{ppm}\quad(95\ \%)`)) +

s(6, 'Comparación de dos resultados',
  `<p>Se interpretan las incertidumbres como el semiancho de un IC al 95 %: A = (1,071 ± 0,070) % y B = (0,954 ± 0,040) %.</p>` +
  ab([R`Diferencia de promedios: \(|1{,}071-0{,}954|=0{,}117\ \%\). La incertidumbre combinada es \(\sqrt{0{,}070^2+0{,}040^2}=0{,}081\ \%\). Como \(0{,}117>0{,}081\), los promedios son <b>significativamente diferentes</b> (además, los intervalos [1,001; 1,141] y [0,914; 0,994] no se superponen).`,
      'Está más afectado por errores aleatorios el que tiene mayor incertidumbre, es decir, el resultado <b>A</b> (± 0,070 % frente a ± 0,040 %; en términos relativos, 6,5 % frente a 4,2 %). La incertidumbre refleja la dispersión (precisión) de los datos.',
      'Con estos datos no se puede asignar el sesgo a uno de los métodos, porque no se conoce el valor verdadero (o de referencia). Lo que se sabe es que las diferencias entre ambos son significativas, por lo cual al menos uno de los dos está afectado por un error sistemático. Para saber cuál es hay que analizar un material de referencia (o muestra de ensayo conocido) con ambos métodos y comparar cada resultado con el valor certificado.'])
  + `<figure class="lpf"><svg viewBox="0 0 640 250" role="img" aria-label="Esquema de intervalos de confianza: A, de 1,001 a 1,141 %, y B, de 0,914 a 0,994 %. Entre 0,994 y 1,001 hay una separación: los intervalos no se superponen." style="width:100%;height:auto;max-width:720px;font-family:inherit">
<g stroke="currentColor" stroke-width="1" opacity=".5"><line x1="40" y1="185" x2="600" y2="185"/>
<line x1="80" y1="181" x2="80" y2="189"/><line x1="180" y1="181" x2="180" y2="189"/><line x1="280" y1="181" x2="280" y2="189"/><line x1="380" y1="181" x2="380" y2="189"/><line x1="480" y1="181" x2="480" y2="189"/><line x1="580" y1="181" x2="580" y2="189"/></g>
<g fill="currentColor" font-size="15" text-anchor="middle" opacity=".8"><text x="80" y="206">0,90</text><text x="180" y="206">0,95</text><text x="280" y="206">1,00</text><text x="380" y="206">1,05</text><text x="480" y="206">1,10</text><text x="580" y="206">1,15</text><text x="320" y="233" font-size="15">Resultado (%)</text></g>
<g stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"><line x1="268" y1="56" x2="268" y2="185"/><line x1="282" y1="56" x2="282" y2="185"/></g>
<g stroke="var(--cob)" stroke-width="4" stroke-linecap="round"><line x1="282" y1="95" x2="562" y2="95"/><line x1="282" y1="85" x2="282" y2="105"/><line x1="562" y1="85" x2="562" y2="105"/></g>
<circle cx="422" cy="95" r="7" fill="var(--cob)"/>
<g stroke="var(--pink)" stroke-width="4" stroke-linecap="round"><line x1="108" y1="150" x2="268" y2="150"/><line x1="108" y1="140" x2="108" y2="160"/><line x1="268" y1="140" x2="268" y2="160"/></g>
<circle cx="188" cy="150" r="7" fill="var(--pink)"/>
<g fill="currentColor" font-size="15" text-anchor="middle"><text x="422" y="72" font-weight="700">A: (1,071 ± 0,070) %</text><text x="422" y="128" font-size="14" opacity=".8">[1,001 ; 1,141]</text>
<text x="188" y="127" font-weight="700">B: (0,954 ± 0,040) %</text><text x="188" y="177" font-size="14" opacity=".8">[0,914 ; 0,994]</text></g>
<g fill="currentColor" font-size="14" text-anchor="middle"><text x="275" y="30" font-weight="700">sin superposición</text><text x="275" y="47" opacity=".85">0,994 &lt; 1,001</text></g>
</svg><figcaption>Los intervalos de confianza (95 %) de A y de B no se solapan: el extremo superior de B (0,994 %) queda por debajo del extremo inferior de A (1,001 %). Por eso los promedios son significativamente diferentes.</figcaption></figure>`) +

s(7, 'Fe<sup>3+</sup> con EDTA: métodos A y B',
  `<p>Concentración de cada réplica: <i>c</i> = <i>G</i> · 0,02023 M / 10,00 mL. Valor esperado del gasto: 0,02000 · 10,00 / 0,02023 = 9,886 mL.</p>` +
  tbl(['', 'Método A', 'Método B'], [
    ['Gasto medio (mL)', '9,93', '9,03'],
    [R`\(\bar{c}\)` + ' (M)', '0,020086', '0,018265'],
    ['<i>s</i> (M)', '0,000099', '0,00083'],
    ['CV (%)', '0,49', '4,6'],
    [R`CAI (<i>t</i><sub>6</sub> = 2,45)`, '0,000091', '0,00077'],
    ['IC 95 %', '(0,02009 ± 0,00009) M', '(0,0183 ± 0,0008) M'],
    ['Recuperación (%)', '100,4', '91,3']]) +
  ab([R`\(\mathrm{CAI}=\dfrac{2{,}45\times9{,}87\times10^{-5}}{\sqrt{7}}=9{,}1\times10^{-5}\ \mathrm{M}\)` + ' (método A).',
      'El <b>método A</b> está menos afectado por errores aleatorios: su CV es 0,49 %, diez veces menor que el del método B (4,6 %).',
      R`Se compara el valor verdadero (0,02000 M) con el IC. Método A: \([0{,}01999;\,0{,}02018]\) incluye 0,02000 M, por lo que <b>no hay evidencia de sesgo</b>. Método B: \([0{,}0175;\,0{,}0190]\) no incluye 0,02000 M, por lo que <b>hay sesgo</b> (errores sistemáticos que dan resultados bajos). <i>Nota:</i> el dato 9,95 mL del método B es anómalo (<i>Q</i> = 0,826 &gt; 0,568 para <i>n</i> = 7); al excluirlo, \(\bar{c}=0{,}01795\ \mathrm{M}\), el IC es (0,01795 ± 0,00015) M y el sesgo se confirma (recuperación 89,8 %).`,
      R`\(R(\%)=\dfrac{\bar{c}}{c_{\text{verdadera}}}\times100\): método A, \(100{,}4\ \%\); método B, \(91{,}3\ \%\).`])) +

s(8, 'Sal de Mohr con KMnO<sub>4</sub>',
  eq(R`V_{\text{teórico}}=\dfrac{0{,}1000\ \mathrm{g}/392{,}14\ \mathrm{g/mol}}{5\times0{,}01000\ \mathrm{M}}=5{,}100\ \mathrm{mL}`) +
  tbl(['', 'Estudiante A', 'Estudiante B'], [
    ['Gasto medio (mL)', '5,092', '4,966'], ['<i>s</i> (mL)', '0,051', '0,18'], ['CV (%)', '1,0', '3,6'],
    ['Recuperación (%) = V<sub>medio</sub> / V<sub>teórico</sub>', '99,8', '97,4'],
    [R`<i>t</i><sub>calc</sub> = |V̄ − V<sub>teór</sub>|·√n / <i>s</i> (<i>t</i><sub>crít</sub> = 2,78)`, '0,36', '1,69']]) +
  ab(['<b>El estudiante B</b>: su CV (3,6 %) es mayor que el del estudiante A (1,0 %); hay más dispersión en sus gastos (4,75 a 5,13 mL).',
      'El promedio de B (4,966 mL) queda más alejado del valor teórico (5,100 mL): recuperación 97,4 % frente a 99,8 %. Sin embargo, para ambos <i>t</i><sub>calc</sub> &lt; <i>t</i><sub>crít</sub> (0,36 y 1,69 frente a 2,78), por lo que <b>no hay evidencia estadística de sesgo en ninguno</b>. En B la desviación de −2,6 % es mayor, pero la elevada dispersión impide afirmar que sea sistemática: el sistemático aparente de B queda «tapado» por su error aleatorio. Con más réplicas se podría confirmar o descartar.',
      '<b>Errores aleatorios:</b> apreciación del volumen en la bureta (lectura del menisco), detección visual del viraje (primer color rosado persistente), tamaño de gota, agitación irregular, variaciones de temperatura. <b>Errores sistemáticos:</b> concentración del KMnO<sub>4</sub> mal conocida (patrón secundario que se descompone y no se estandarizó), bureta o pipeta no calibradas, error de paralaje constante, pérdida de masa al pesar o transferir la sal de Mohr, oxidación parcial del Fe<sup>2+</sup> por el aire antes de valorar, sobrevaloración por no restar el gasto del blanco o por no considerar el color del indicador.'])) +

s(9, 'HCl con NaOH (0,10523 ± 0,00054) M',
  R`<p>Concentración de cada determinación: \(c_{\mathrm{HCl}}=\dfrac{G_{\mathrm{NaOH}}\cdot0{,}10523\ \mathrm{M}}{10{,}01\ \mathrm{mL}}\).</p>` +
  tbl(['Determinación', 'G (mL)', '<i>c</i><sub>HCl</sub> (M)'], [['1', '7,05', '0,07411'], ['2', '8,01', '0,08421'], ['3', '7,95', '0,08357'], ['4', '7,86', '0,08263'], ['5', '8,02', '0,08431'], ['6', '8,10', '0,08515']]) +
  ab([R`El valor sospechoso es 0,07411 M. Dixon: \(Q=\dfrac{0{,}08263-0{,}07411}{0{,}08515-0{,}07411}=0{,}77>Q_{\text{crít}}(6;95\%)=0{,}625\). Grubbs: \(\bar{x}=0{,}08233\), \(s=0{,}0041\ \Rightarrow\ G=\dfrac{0{,}08233-0{,}07411}{0{,}0041}=2{,}00>1{,}887\). Con ambos tests, el valor de la determinación 1 es <b>anómalo</b> y se descarta (probable error de operación, por ejemplo, de lectura de la bureta).`,
      R`Con las 5 determinaciones restantes: \(\bar{c}=0{,}08397\ \mathrm{M}\), \(s=0{,}00094\ \mathrm{M}\) (CV = 1,1 %); \(\mathrm{CAI}=\dfrac{2{,}78\times0{,}00094}{\sqrt{5}}=0{,}0012\ \mathrm{M}\). Resultado: \([\mathrm{HCl}]=(0{,}0840\pm0{,}0012)\ \mathrm{M}\) (componente aleatorio, 95 %). La incertidumbre de la concentración del NaOH (0,5 % relativo) es una componente sistemática que no se incluye en este intervalo.`])) +

s(10, 'Analito A con σ<sub>R</sub> conocida',
  `<p>Con σ<sub>R</sub> conocida, el <b>criterio de concordancia</b> es que dos resultados son concordantes (promediables) si su diferencia no supera 2,8 σ<sub>R</sub> (2,8 = 1,96·√2). Con σ<sub>R</sub> = 0,00025 M:</p>` +
  eq(R`|x_i-x_j|\le2{,}8\,\sigma_R=2{,}8\times0{,}00025=0{,}00070\ \mathrm{M}`) +
  `<p>Valores ordenados: 0,152222; 0,152640; 0,153642; 0,153644; 0,154212.</p>` +
  tbl(['Grupo de valores', 'Diferencia máxima (M)', 'Comparación con 0,00070 M', 'Concordantes'], [
    ['0,153642; 0,153644; 0,154212', '0,000570', '≤ 0,00070', 'sí'],
    ['0,152222; 0,152640', '0,000418', '≤ 0,00070', 'sí (grupo menor)'],
    ['0,152640 con 0,153642', '0,001002', '&gt; 0,00070', 'no'],
    ['0,152222 con 0,153642', '0,001420', '&gt; 0,00070', 'no']]) +
  ab(['Son promediables los <b>tres valores concordantes entre sí: 0,153642; 0,153644 y 0,154212 mol/L</b> (el mayor conjunto cuyas diferencias son ≤ 2,8 σ<sub>R</sub>). Se descartan 0,152222 y 0,152640 mol/L, que no concuerdan con ellos.',
      R`\(\bar{x}=0{,}153833\ \mathrm{M}\). Con σ conocida: \(\mathrm{CAI}=\dfrac{1{,}96\,\sigma_R}{\sqrt{n}}=\dfrac{1{,}96\times0{,}00025}{\sqrt{3}}=0{,}00028\ \mathrm{M}\). Resultado: \([\mathrm{A}]=(0{,}15383\pm0{,}00028)\ \mathrm{M}\) (95 %).`]) +
  xl('<code>=CONFIANZA.NORM(0,05; 0,00025; 3)</code> da el CAI con σ conocida.')) +

s(11, 'HCl valorado con Na<sub>2</sub>CO<sub>3</sub>',
  R`<p>Reacción: \(\mathrm{Na_2CO_3}+2\,\mathrm{HCl}\rightarrow2\,\mathrm{NaCl}+\mathrm{H_2CO_3}\), de modo que \(c_{\mathrm{HCl}}=\dfrac{2\,m_{\mathrm{Na_2CO_3}}}{M\,\cdot\,G}\), con \(M=105{,}99\ \mathrm{g/mol}\).</p>` +
  tbl(['Determinación', 'm (g)', 'G (mL)', '<i>c</i><sub>HCl</sub> (M)'], [['1', '0,1031', '8,55', '0,22754'], ['2', '0,1122', '9,00', '0,23524'], ['3', '0,1054', '8,55', '0,23262'], ['4', '0,0998', '8,40', '0,22419'], ['5', '0,1022', '8,50', '0,22688'], ['6', '0,1083', '8,50', '0,24042']]) +
  ab([R`<b>σ<sub>R</sub> = 0,0003 M.</b> Criterio de concordancia: diferencia entre resultados \(\le2{,}8\,\sigma_R=2{,}8\times0{,}0003=0{,}00084\ \mathrm{M}\). Ordenados: 0,22419; 0,22688; 0,22754; 0,23262; 0,23524; 0,24042 M. Solo concuerdan 0,22688 y 0,22754 M (diferencia 0,00066 M); al sumar cualquier otro valor la diferencia máxima supera 0,00084 M (por ejemplo, 0,22754 − 0,22419 = 0,00335 M). Quedan 2 valores: \(\bar{c}=0{,}22721\ \mathrm{M}\), \(\mathrm{CAI}=\dfrac{1{,}96\times0{,}0003}{\sqrt{2}}=0{,}00042\ \mathrm{M}\). Resultado: \([\mathrm{HCl}]=(0{,}2272\pm0{,}0004)\ \mathrm{M}\). Como la dispersión de los datos (CV = 2,6 %) es mucho mayor que la que se espera según σ<sub>R</sub>, casi todos los valores son descartables; esto indica que conviene repetir la determinación.`,
      R`<b>CV ≤ 1 %.</b> Con los 6 valores, CV = 2,6 %. Se descarta de a uno el valor más alejado del promedio hasta cumplir el criterio: 0,24042 (CV 2,0 %), 0,23524 (CV 1,5 %) y 0,23262 (CV = 0,78 %). Quedan 0,22754; 0,22419 y 0,22688 M: \(\bar{c}=0{,}22620\ \mathrm{M}\), \(s=0{,}00177\ \mathrm{M}\), \(\mathrm{CAI}=\dfrac{4{,}30\times0{,}00177}{\sqrt{3}}=0{,}0044\ \mathrm{M}\) (<i>t</i><sub>2</sub> = 4,30). Resultado: \([\mathrm{HCl}]=(0{,}2262\pm0{,}0044)\ \mathrm{M}\).`]) +
  `<p class="lpsrc">Los dos criterios de promediabilidad conducen a conjuntos distintos de datos y, por lo tanto, a resultados que difieren en la 3.ª cifra; ambos son compatibles dentro de sus incertidumbres.</p>`);

P.estadistica = {
  titulo: 'Tratamiento estadístico de datos',
  kicker: 'Ejercicios · Semanas 3 y 4',
  html:
    `<p class="lpsrc">Basados en la «Cuadernilla de ejercicios teóricos, año 2026, v.1» de Química Analítica I (Tecnólogo Químico), sección 2. Se recomienda resolverlos en una planilla de Excel; las tablas estadísticas están en «Tablas de datos».</p>` +
    `<div class="ejtabs" role="tablist" aria-label="Enunciados y resolución">` +
    `<button type="button" role="tab" id="ejt-l" aria-controls="ejp-l" aria-selected="true" data-ejtab="l">Enunciados</button>` +
    `<button type="button" role="tab" id="ejt-r" aria-controls="ejp-r" aria-selected="false" tabindex="-1" data-ejtab="r">Resolución</button></div>` +
    `<div class="ejpanel" id="ejp-l" role="tabpanel" aria-labelledby="ejt-l">${letra}</div>` +
    `<div class="ejpanel" id="ejp-r" role="tabpanel" aria-labelledby="ejt-r" hidden>${res}</div>`
};
})();
