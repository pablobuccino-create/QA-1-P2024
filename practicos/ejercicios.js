/* Ejercicios de repaso (semana 2): «Cuadernilla de ejercicios teóricos, año 2026, v.1», 1. Ejercicios introductorios.
   Ruta: #lab-ejercicios. Dos pestañas: Enunciados y Resolución. Ecuaciones en LaTeX (MathJax). */
(function () {
const R = String.raw;
const eq = t => `<div class="lpeq">\\[${t}\\]</div>`;
const ab = a => `<ol class="abc">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const tbl = (head, rows) => `<div class="lpt"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const q = (n, h) => `<li class="ejq" value="${n}">${h}</li>`;
const s = (n, t, h) => `<section class="ejr"><h3><span>${n}</span><em class="ejt">${t}</em></h3>${h}</section>`;
const P = window.LAB_PRACT = window.LAB_PRACT || {};

const letra =
`<ol class="ejl">` +
q(1, 'Se disuelven 0,1077 g de KMnO<sub>4</sub> (158,04 g/mol) con agua, llevando a volumen en un matraz aforado de 500 mL. Calcule su concentración expresando el resultado en: ' + ab(['mol/L.', 'g/L.', 'mg/mL.'])) +
q(2, 'Se toman 14,32 mL de NaOH (40,00 g/mol) 0,01233 M. Calcule la masa y la cantidad química de NaOH contenidos en dicha toma.') +
q(3, 'El análisis de una muestra de leche vegetal indica que existen 0,010 g de Ca (40,08 g/mol) en 250 mL. Calcule la concentración de Ca en: ' + ab(['mol/L.', 'g/mL.', '% m-v.'])) +
q(4, 'Una muestra mineral contiene 0,23 mg de Be por kg de muestra (0,23 ppm de Be). ¿Qué masa de muestra hay que tomar para tener 1 g de Be?') +
q(5, 'Se desea preparar 2,00 L de solución de AgNO<sub>3</sub> 0,0500 M (169,87 g/mol) a partir del sólido grado estándar. Indique cómo procedería.') +
q(6, 'Se desea preparar una solución al 2 % (m-v) de ácido benzoico en etanol. Indique cómo procedería para preparar 1 L de la misma.') +
q(7, '¿Cómo prepara 1 L de una disolución de concentración aproximada 0,1 M de HCl a partir del ácido concentrado?') +
q(8, 'Indique cómo prepara 500 mL de una solución cuya [Na<sup>+</sup>] sea 0,01 M a partir de: ' + ab(['Na<sub>2</sub>CO<sub>3</sub> (105,98 g/mol) anhidro patrón.', 'Una solución 0,5 M de NaCl.'])) +
q(9, 'Para realizar una curva de calibración se necesitan 25 mL de una solución de Fe<sup>2+</sup> (55,84 g/mol) de concentración 10 ppm. Indique cómo prepara dicha solución a partir de sal de Mohr, Fe(NH<sub>4</sub>)<sub>2</sub>(SO<sub>4</sub>)<sub>2</sub>·6H<sub>2</sub>O (392,14 g/mol).') +
q(10, 'Se prepara una solución a partir de 4 componentes. Concentración de cada uno en la misma: NaCl, 8,0 g/L; KCl, 0,20 g/L; Na<sub>2</sub>HPO<sub>4</sub>, 1,44 g/L; KH<sub>2</sub>PO<sub>4</sub>, 0,24 g/L. Calcule la concentración total de Na<sup>+</sup>, K<sup>+</sup> y Cl<sup>−</sup> disueltos, expresada en mmol/L.<br><span class="ejd">Datos (g/mol): NaCl 58,44; KCl 74,55; Na<sub>2</sub>HPO<sub>4</sub> 141,96; KH<sub>2</sub>PO<sub>4</sub> 136,09.</span>') +
q(11, 'Se requiere preparar 100 mL de disolución que sea 1000 ppm en P (30,98 g/mol). Calcule qué masa de los siguientes compuestos es necesaria: ' + ab(['Na<sub>2</sub>HPO<sub>4</sub>·12H<sub>2</sub>O (358,20 g/mol).', 'NaH<sub>2</sub>PO<sub>4</sub> (119,98 g/mol).', 'Na<sub>2</sub>P<sub>2</sub>O<sub>7</sub> (219,92 g/mol).'])) +
q(12, 'Se requiere una disolución de Cl<sup>−</sup> de tal forma que 10,00 mL de la misma contengan 5 mmol de dicho anión. Indique cómo prepararía 250 mL de dicha solución: ' + ab(['a partir de NaCl (58,44 g/mol).', 'a partir de BaCl<sub>2</sub> (208,23 g/mol).'])) +
q(13, 'Usted encuentra una solución de H<sub>2</sub>SO<sub>4</sub> 0,3 M y de ella toma con pipeta aforada 5,00 mL. ' + ab(['¿Qué matraz aforado deberá usar para preparar, a partir de dicha toma, una solución 0,015 M?', 'Calcule el factor de dilución.'])) +
q(14, 'Complete el siguiente esquema.' + `<figure class="lpf"><img src="practicos/img/ej14-esquema.png" alt="Esquema del ejercicio 14: una balanza marca 0,1034 g de FeCl3·6H2O (M = 270,30 g/mol), que se disuelve en un matraz de V_M = 50,00 mL (concentración C0 desconocida). Una pipeta de volumen Vt desconocido transfiere a un segundo matraz de V_M desconocido, con Cf = 7,65·10⁻⁴ M." loading="lazy"><figcaption>Esquema del ejercicio 14. Incógnitas: C<sub>0</sub>, V<sub>t</sub> y el V<sub>M</sub> del segundo matraz.</figcaption></figure>`) +
q(15, 'Categorice las siguientes sustancias químicas según se comporten como ÁCIDOS o BASES.' +
  tbl(['', '', '', '', '', ''], [['HCl', 'NaOH', 'CH<sub>3</sub>COOH', 'Ca(OH)<sub>2</sub>', 'H<sub>2</sub>SO<sub>3</sub>', 'H<sub>2</sub>S'], ['H<sub>2</sub>SO<sub>4</sub>', 'HNO<sub>3</sub>', 'NH<sub>3</sub>', 'H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>', 'Mg(OH)<sub>2</sub>', 'H<sub>3</sub>BO<sub>3</sub>'], ['H<sub>3</sub>PO<sub>4</sub>', 'KOH', 'H<sub>2</sub>CO<sub>3</sub>', 'HNO<sub>2</sub>', 'HClO<sub>4</sub>', 'Al(OH)<sub>3</sub>']]).replace('<thead><tr><th></th><th></th><th></th><th></th><th></th><th></th></tr></thead>', '') +
  ab(['Plantee las reacciones correspondientes de disociación en medio acuoso. Si se trata de especies débiles, plantee la expresión de la constante de equilibrio.', 'Elija cuatro ácidos y cuatro bases de la tabla anterior y plantee su reacción de neutralización igualada. Nombre la sal formada y prediga su comportamiento ácido-base. Indique qué igualdad se debe cumplir para que los reactivos estén en proporción estequiométrica.'])) +
`</ol>`;

const M = x => `\\mathrm{${x}}`;
const res =
`<p class="lpsrc">Resolución propuesta. Los resultados se dan con las cifras significativas que corresponden a los datos; la resolución muestra el planteo, no solo el número final. Intente resolver cada ejercicio antes de abrir esta pestaña.</p>` +

s(1, 'KMnO<sub>4</sub> en matraz de 500 mL',
  `<p>Cantidad química y concentración molar:</p>` +
  eq(R`n=\dfrac{m}{M}=\dfrac{0{,}1077\ \mathrm{g}}{158{,}04\ \mathrm{g/mol}}=6{,}815\times10^{-4}\ \mathrm{mol}\qquad c=\dfrac{n}{V}=\dfrac{6{,}815\times10^{-4}\ \mathrm{mol}}{0{,}500\ \mathrm{L}}`) +
  ab([R`\(c=1{,}363\times10^{-3}\ \mathrm{mol/L}\)`, R`\(\rho=\dfrac{0{,}1077\ \mathrm{g}}{0{,}500\ \mathrm{L}}=0{,}2154\ \mathrm{g/L}\)`, R`\(0{,}2154\ \mathrm{g/L}=0{,}2154\ \mathrm{mg/mL}\)` + ' (g/L y mg/mL son numéricamente iguales).'])) +

s(2, 'Toma de NaOH 0,01233 M',
  eq(R`n=c\cdot V=0{,}01233\ \mathrm{mol/L}\times0{,}01432\ \mathrm{L}=1{,}766\times10^{-4}\ \mathrm{mol}=0{,}1766\ \mathrm{mmol}`) +
  eq(R`m=n\cdot M=1{,}766\times10^{-4}\ \mathrm{mol}\times40{,}00\ \mathrm{g/mol}=7{,}063\times10^{-3}\ \mathrm{g}=7{,}063\ \mathrm{mg}`)) +

s(3, 'Calcio en leche vegetal',
  eq(R`n_{\mathrm{Ca}}=\dfrac{0{,}010\ \mathrm{g}}{40{,}08\ \mathrm{g/mol}}=2{,}495\times10^{-4}\ \mathrm{mol}`) +
  ab([R`\(c=\dfrac{2{,}495\times10^{-4}\ \mathrm{mol}}{0{,}250\ \mathrm{L}}=9{,}98\times10^{-4}\ \mathrm{mol/L}\)`, R`\(\rho=\dfrac{0{,}010\ \mathrm{g}}{250\ \mathrm{mL}}=4{,}0\times10^{-5}\ \mathrm{g/mL}\)`, R`\(\%\,\text{m-v}=\dfrac{0{,}010\ \mathrm{g}}{250\ \mathrm{mL}}\times100=4{,}0\times10^{-3}\ \%\)` + ' (0,0040 g cada 100 mL).'])) +

s(4, 'Masa de mineral para obtener 1 g de Be',
  `<p>0,23 ppm equivale a 0,23 mg de Be por kg de muestra (0,23 × 10<sup>−3</sup> g/kg):</p>` +
  eq(R`m_{\text{muestra}}=\dfrac{1\ \mathrm{g\ Be}}{0{,}23\times10^{-3}\ \mathrm{g\ Be/kg}}=4{,}3\times10^{3}\ \mathrm{kg}\approx4{,}3\ \text{toneladas}`)) +

s(5, '2,00 L de AgNO<sub>3</sub> 0,0500 M',
  eq(R`n=c\cdot V=0{,}0500\ \mathrm{mol/L}\times2{,}00\ \mathrm{L}=0{,}100\ \mathrm{mol}\qquad m=0{,}100\ \mathrm{mol}\times169{,}87\ \mathrm{g/mol}=16{,}99\ \mathrm{g}`) +
  `<p><b>Procedimiento:</b> pesar en balanza analítica 16,99 g de AgNO<sub>3</sub> grado estándar (secado previamente) en un vaso de precipitados, disolver con agua destilada, trasvasar cuantitativamente a un matraz aforado de 2,00 L (enjuagando el vaso y el embudo), llevar a volumen con agua destilada, homogeneizar y guardar en frasco color caramelo (el AgNO<sub>3</sub> es fotosensible).</p>`) +

s(6, '1 L de ácido benzoico 2 % (m-v) en etanol',
  eq(R`m=\dfrac{2\ \mathrm{g}}{100\ \mathrm{mL}}\times1000\ \mathrm{mL}=20\ \mathrm{g}`) +
  `<p><b>Procedimiento:</b> pesar 20 g de ácido benzoico, disolver en un volumen de etanol menor a 1 L (en vaso o directamente en el matraz), llevar a volumen en matraz aforado de 1 L con etanol y homogeneizar. El volumen final es 1 L de solución, no 1 L de etanol agregado.</p>`) +

s(7, '1 L de HCl ≈ 0,1 M a partir del ácido concentrado',
  `<p>Se usan los datos típicos de la etiqueta del HCl concentrado: 37 % m-m y densidad 1,19 g/mL (verificar los del frasco).</p>` +
  eq(R`c_{\mathrm{conc}}=\dfrac{0{,}37\times1{,}19\ \mathrm{g/mL}\times1000\ \mathrm{mL/L}}{36{,}46\ \mathrm{g/mol}}\approx12{,}1\ \mathrm{mol/L}`) +
  eq(R`V_{\mathrm{conc}}=\dfrac{c_f\,V_f}{c_{\mathrm{conc}}}=\dfrac{0{,}1\ \mathrm{M}\times1000\ \mathrm{mL}}{12{,}1\ \mathrm{M}}\approx8{,}3\ \mathrm{mL}`) +
  `<p><b>Procedimiento:</b> en campana, medir unos 8,3 mL de HCl concentrado con pipeta graduada (o probeta), agregarlos a un matraz aforado de 1 L que ya contenga algo de agua destilada (siempre el ácido sobre el agua), llevar a volumen y homogeneizar. Como el ácido concentrado no es patrón primario (concentración y pureza inciertas), la solución es de concentración <i>aproximada</i> y debe valorarse (estandarizarse) antes de usarse.</p>`) +

s(8, '500 mL con [Na<sup>+</sup>] = 0,01 M',
  `<p>Se necesitan <i>n</i>(Na<sup>+</sup>) = 0,01 mol/L × 0,500 L = 5,0 mmol.</p>` +
  ab([R`<b>Na<sub>2</sub>CO<sub>3</sub>:</b> cada mol aporta 2 mol de Na<sup>+</sup>, entonces \(n_{\mathrm{Na_2CO_3}}=\dfrac{5{,}0\ \mathrm{mmol}}{2}=2{,}5\ \mathrm{mmol}\) y \(m=2{,}5\times10^{-3}\ \mathrm{mol}\times105{,}98\ \mathrm{g/mol}=0{,}2650\ \mathrm{g}\).` + ' Pesar 0,2650 g de patrón (seco), disolver, trasvasar a matraz de 500 mL y aforar.',
       R`<b>NaCl 0,5 M:</b> \(V=\dfrac{n}{c}=\dfrac{5{,}0\ \mathrm{mmol}}{0{,}5\ \mathrm{mmol/mL}}=10{,}0\ \mathrm{mL}\)` + '. Tomar 10,00 mL con pipeta aforada, pasar a matraz de 500 mL y aforar con agua destilada (factor de dilución 50).'])) +

s(9, '25 mL de Fe<sup>2+</sup> 10 ppm desde sal de Mohr',
  `<p>10 ppm = 10 mg/L, por lo que 25 mL requieren solo 0,25 mg de Fe, y la sal equivalente (1,76 mg) no puede pesarse con exactitud. Conviene preparar primero una solución madre concentrada y diluir en dos etapas.</p>` +
  eq(R`m_{\text{sal}}=\dfrac{m_{\mathrm{Fe}}\cdot M_{\text{sal}}}{M_{\mathrm{Fe}}}=\dfrac{0{,}100\ \mathrm{g}\times392{,}14}{55{,}84}=0{,}7022\ \mathrm{g}`) +
  ul2([ '<b>Madre (1000 ppm):</b> pesar 0,7022 g de sal de Mohr (contienen 100,0 mg de Fe), disolver con agua acidulada con unas gotas de H<sub>2</sub>SO<sub>4</sub> (evita la oxidación e hidrólisis del Fe<sup>2+</sup>) y aforar a 100 mL.',
        R`<b>Intermedia (100 ppm):</b> pipetear 5,00 mL de la madre a un matraz de 50 mL y aforar (\(1000\times5/50=100\ \mathrm{ppm}\)).`,
        R`<b>Final (10 ppm):</b> pipetear 2,50 mL de la intermedia a un matraz de 25 mL y aforar (\(100\times2{,}5/25=10\ \mathrm{ppm}\)).`])) +

s(10, 'Concentración total de Na<sup>+</sup>, K<sup>+</sup> y Cl<sup>−</sup>',
  tbl(['Componente', 'g/L', 'mmol/L = (g/L) / M × 1000', 'Aporta'], [
    ['NaCl', '8,0', '136,9', '136,9 Na<sup>+</sup> y 136,9 Cl<sup>−</sup>'],
    ['KCl', '0,20', '2,683', '2,683 K<sup>+</sup> y 2,683 Cl<sup>−</sup>'],
    ['Na<sub>2</sub>HPO<sub>4</sub>', '1,44', '10,14', '2 × 10,14 = 20,29 Na<sup>+</sup>'],
    ['KH<sub>2</sub>PO<sub>4</sub>', '0,24', '1,764', '1,764 K<sup>+</sup>']]) +
  eq(R`[\mathrm{Na^+}]=136{,}9+20{,}29=157{,}2\ \mathrm{mmol/L}`) +
  eq(R`[\mathrm{K^+}]=2{,}683+1{,}764=4{,}45\ \mathrm{mmol/L}`) +
  eq(R`[\mathrm{Cl^-}]=136{,}9+2{,}683=139{,}6\ \mathrm{mmol/L}`)) +

s(11, '100 mL de solución 1000 ppm en P',
  eq(R`m_{\mathrm{P}}=1000\ \mathrm{mg/L}\times0{,}100\ \mathrm{L}=100\ \mathrm{mg}\qquad n_{\mathrm{P}}=\dfrac{0{,}100\ \mathrm{g}}{30{,}98\ \mathrm{g/mol}}=3{,}228\times10^{-3}\ \mathrm{mol}`) +
  ab([R`Na<sub>2</sub>HPO<sub>4</sub>·12H<sub>2</sub>O (1 P por fórmula): \(m=3{,}228\times10^{-3}\times358{,}20=1{,}156\ \mathrm{g}\)`,
      R`NaH<sub>2</sub>PO<sub>4</sub> (1 P por fórmula): \(m=3{,}228\times10^{-3}\times119{,}98=0{,}3873\ \mathrm{g}\)`,
      R`Na<sub>2</sub>P<sub>2</sub>O<sub>7</sub> (2 P por fórmula): \(m=\dfrac{3{,}228\times10^{-3}}{2}\times219{,}92=0{,}3549\ \mathrm{g}\)`])) +

s(12, '250 mL de solución con 5 mmol de Cl<sup>−</sup> cada 10,00 mL',
  eq(R`[\mathrm{Cl^-}]=\dfrac{5\ \mathrm{mmol}}{10{,}00\ \mathrm{mL}}=0{,}500\ \mathrm{M}\qquad n_{\mathrm{Cl^-}}=0{,}500\ \mathrm{M}\times0{,}250\ \mathrm{L}=0{,}125\ \mathrm{mol}`) +
  ab([R`NaCl (1 Cl⁻ por fórmula): \(m=0{,}125\ \mathrm{mol}\times58{,}44\ \mathrm{g/mol}=7{,}305\ \mathrm{g}\)` + '. Pesar, disolver, trasvasar a matraz de 250 mL y aforar.',
      R`BaCl<sub>2</sub> (2 Cl⁻ por fórmula): \(n_{\mathrm{BaCl_2}}=0{,}0625\ \mathrm{mol}\) y \(m=0{,}0625\times208{,}23=13{,}01\ \mathrm{g}\)` + '. Pesar, disolver, trasvasar a matraz de 250 mL y aforar.'])) +

s(13, 'Dilución de H<sub>2</sub>SO<sub>4</sub> 0,3 M',
  eq(R`c_1V_1=c_2V_2\;\Rightarrow\;V_2=\dfrac{0{,}3\ \mathrm{M}\times5{,}00\ \mathrm{mL}}{0{,}015\ \mathrm{M}}=100\ \mathrm{mL}`) +
  ab(['Matraz aforado de <b>100 mL</b>: se coloca la toma de 5,00 mL y se afora.', R`\(FD=\dfrac{c_1}{c_2}=\dfrac{V_2}{V_1}=\dfrac{0{,}3}{0{,}015}=\dfrac{100\ \mathrm{mL}}{5{,}00\ \mathrm{mL}}=20\)` + ' (dilución 1:20).'])) +

s(14, 'Esquema de la dilución del FeCl<sub>3</sub>·6H<sub>2</sub>O',
  `<p>La balanza del esquema marca <b>0,1034 g</b> de FeCl<sub>3</sub>·6H<sub>2</sub>O, disueltos y aforados en un matraz de 50,00 mL.</p>` +
  eq(R`C_0=\dfrac{0{,}1034\ \mathrm{g}}{270{,}30\ \mathrm{g/mol}\times0{,}05000\ \mathrm{L}}=7{,}65\times10^{-3}\ \mathrm{M}`) +
  eq(R`FD=\dfrac{C_0}{C_f}=\dfrac{7{,}65\times10^{-3}}{7{,}65\times10^{-4}}=10`) +
  `<p>Con factor de dilución 10 hay que elegir una pipeta aforada y un matraz comerciales: <b>V<sub>t</sub> = 10,00 mL</b> y <b>V<sub>M</sub> = 100,00 mL</b> (por ejemplo; también valdrían 5,00 mL en 50,00 mL o 25,00 mL en 250,0 mL, que dan el mismo factor).</p>` +
  eq(R`C_f=\dfrac{C_0\,V_t}{V_M}=\dfrac{7{,}65\times10^{-3}\ \mathrm{M}\times10{,}00\ \mathrm{mL}}{100{,}00\ \mathrm{mL}}=7{,}65\times10^{-4}\ \mathrm{M}`) +
  tbl(['Incógnita', 'Valor'], [['C<sub>0</sub>', '7,65 × 10<sup>−3</sup> M'], ['V<sub>t</sub>', '10,00 mL'], ['V<sub>M</sub> (segundo matraz)', '100,00 mL']])) +

s(15, 'Ácidos y bases',
  `<h4>a) Clasificación y disociación</h4>` +
  tbl(['Sustancia', 'Tipo', 'Disociación en agua', 'Constante (si es débil)'], [
    ['HCl', 'ácido fuerte', R`\(\mathrm{HCl}\rightarrow\mathrm{H^+}+\mathrm{Cl^-}\)`, '—'],
    ['HNO<sub>3</sub>', 'ácido fuerte', R`\(\mathrm{HNO_3}\rightarrow\mathrm{H^+}+\mathrm{NO_3^-}\)`, '—'],
    ['HClO<sub>4</sub>', 'ácido fuerte', R`\(\mathrm{HClO_4}\rightarrow\mathrm{H^+}+\mathrm{ClO_4^-}\)`, '—'],
    ['H<sub>2</sub>SO<sub>4</sub>', 'ácido fuerte (1.ª disociación); la 2.ª es débil', R`\(\mathrm{H_2SO_4}\rightarrow\mathrm{H^+}+\mathrm{HSO_4^-}\)<br>\(\mathrm{HSO_4^-}\rightleftharpoons\mathrm{H^+}+\mathrm{SO_4^{2-}}\)`, R`\(K_{a2}=\dfrac{[\mathrm{H^+}][\mathrm{SO_4^{2-}}]}{[\mathrm{HSO_4^-}]}\)`],
    ['CH<sub>3</sub>COOH', 'ácido débil', R`\(\mathrm{CH_3COOH}\rightleftharpoons\mathrm{H^+}+\mathrm{CH_3COO^-}\)`, R`\(K_a=\dfrac{[\mathrm{H^+}][\mathrm{CH_3COO^-}]}{[\mathrm{CH_3COOH}]}\)`],
    ['HNO<sub>2</sub>', 'ácido débil', R`\(\mathrm{HNO_2}\rightleftharpoons\mathrm{H^+}+\mathrm{NO_2^-}\)`, R`\(K_a=\dfrac{[\mathrm{H^+}][\mathrm{NO_2^-}]}{[\mathrm{HNO_2}]}\)`],
    ['H<sub>2</sub>SO<sub>3</sub>', 'ácido débil (diprótico)', R`\(\mathrm{H_2SO_3}\rightleftharpoons\mathrm{H^+}+\mathrm{HSO_3^-}\)<br>\(\mathrm{HSO_3^-}\rightleftharpoons\mathrm{H^+}+\mathrm{SO_3^{2-}}\)`, R`\(K_{a1}=\dfrac{[\mathrm{H^+}][\mathrm{HSO_3^-}]}{[\mathrm{H_2SO_3}]}\);  \(K_{a2}=\dfrac{[\mathrm{H^+}][\mathrm{SO_3^{2-}}]}{[\mathrm{HSO_3^-}]}\)`],
    ['H<sub>2</sub>S', 'ácido débil (diprótico)', R`\(\mathrm{H_2S}\rightleftharpoons\mathrm{H^+}+\mathrm{HS^-}\)<br>\(\mathrm{HS^-}\rightleftharpoons\mathrm{H^+}+\mathrm{S^{2-}}\)`, R`\(K_{a1}=\dfrac{[\mathrm{H^+}][\mathrm{HS^-}]}{[\mathrm{H_2S}]}\);  \(K_{a2}=\dfrac{[\mathrm{H^+}][\mathrm{S^{2-}}]}{[\mathrm{HS^-}]}\)`],
    ['H<sub>2</sub>CO<sub>3</sub>', 'ácido débil (diprótico)', R`\(\mathrm{H_2CO_3}\rightleftharpoons\mathrm{H^+}+\mathrm{HCO_3^-}\)<br>\(\mathrm{HCO_3^-}\rightleftharpoons\mathrm{H^+}+\mathrm{CO_3^{2-}}\)`, R`\(K_{a1}=\dfrac{[\mathrm{H^+}][\mathrm{HCO_3^-}]}{[\mathrm{H_2CO_3}]}\);  \(K_{a2}=\dfrac{[\mathrm{H^+}][\mathrm{CO_3^{2-}}]}{[\mathrm{HCO_3^-}]}\)`],
    ['H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>', 'ácido débil (diprótico)', R`\(\mathrm{H_2C_2O_4}\rightleftharpoons\mathrm{H^+}+\mathrm{HC_2O_4^-}\)<br>\(\mathrm{HC_2O_4^-}\rightleftharpoons\mathrm{H^+}+\mathrm{C_2O_4^{2-}}\)`, R`\(K_{a1}=\dfrac{[\mathrm{H^+}][\mathrm{HC_2O_4^-}]}{[\mathrm{H_2C_2O_4}]}\);  \(K_{a2}=\dfrac{[\mathrm{H^+}][\mathrm{C_2O_4^{2-}}]}{[\mathrm{HC_2O_4^-}]}\)`],
    ['H<sub>3</sub>PO<sub>4</sub>', 'ácido débil (triprótico)', R`\(\mathrm{H_3PO_4}\rightleftharpoons\mathrm{H^+}+\mathrm{H_2PO_4^-}\)<br>\(\mathrm{H_2PO_4^-}\rightleftharpoons\mathrm{H^+}+\mathrm{HPO_4^{2-}}\)<br>\(\mathrm{HPO_4^{2-}}\rightleftharpoons\mathrm{H^+}+\mathrm{PO_4^{3-}}\)`, R`\(K_{a1}=\dfrac{[\mathrm{H^+}][\mathrm{H_2PO_4^-}]}{[\mathrm{H_3PO_4}]}\);  \(K_{a2}=\dfrac{[\mathrm{H^+}][\mathrm{HPO_4^{2-}}]}{[\mathrm{H_2PO_4^-}]}\);  \(K_{a3}=\dfrac{[\mathrm{H^+}][\mathrm{PO_4^{3-}}]}{[\mathrm{HPO_4^{2-}}]}\)`],
    ['H<sub>3</sub>BO<sub>3</sub>', 'ácido débil (monoprótico; actúa como ácido de Lewis)', R`\(\mathrm{B(OH)_3}+\mathrm{H_2O}\rightleftharpoons\mathrm{B(OH)_4^-}+\mathrm{H^+}\)`, R`\(K_a=\dfrac{[\mathrm{B(OH)_4^-}][\mathrm{H^+}]}{[\mathrm{B(OH)_3}]}\)`],
    ['NaOH', 'base fuerte', R`\(\mathrm{NaOH}\rightarrow\mathrm{Na^+}+\mathrm{OH^-}\)`, '—'],
    ['KOH', 'base fuerte', R`\(\mathrm{KOH}\rightarrow\mathrm{K^+}+\mathrm{OH^-}\)`, '—'],
    ['Ca(OH)<sub>2</sub>', 'base fuerte (poco soluble; lo disuelto se disocia por completo)', R`\(\mathrm{Ca(OH)_2}\rightarrow\mathrm{Ca^{2+}}+2\,\mathrm{OH^-}\)`, R`\(K_{ps}=[\mathrm{Ca^{2+}}][\mathrm{OH^-}]^2\)`],
    ['Mg(OH)<sub>2</sub>', 'base poco soluble', R`\(\mathrm{Mg(OH)_2(s)}\rightleftharpoons\mathrm{Mg^{2+}}+2\,\mathrm{OH^-}\)`, R`\(K_{ps}=[\mathrm{Mg^{2+}}][\mathrm{OH^-}]^2\)`],
    ['NH<sub>3</sub>', 'base débil', R`\(\mathrm{NH_3}+\mathrm{H_2O}\rightleftharpoons\mathrm{NH_4^+}+\mathrm{OH^-}\)`, R`\(K_b=\dfrac{[\mathrm{NH_4^+}][\mathrm{OH^-}]}{[\mathrm{NH_3}]}\)`],
    ['Al(OH)<sub>3</sub>', 'base débil, poco soluble y anfótera', R`\(\mathrm{Al(OH)_3(s)}\rightleftharpoons\mathrm{Al^{3+}}+3\,\mathrm{OH^-}\)`, R`\(K_{ps}=[\mathrm{Al^{3+}}][\mathrm{OH^-}]^3\)`]]) +
  `<p class="lpsrc">En el caso de los ácidos polipróticos, cada etapa tiene su propia constante y K<sub>a1</sub> &gt; K<sub>a2</sub> &gt; K<sub>a3</sub>. Para los hidróxidos poco solubles la constante de equilibrio es el producto de solubilidad.</p>` +
  `<h4>b) Neutralización</h4>` +
  tbl(['Ácido + base', 'Reacción igualada', 'Sal', 'Carácter de la solución de la sal'], [
    ['HCl + NaOH', R`\(\mathrm{HCl}+\mathrm{NaOH}\rightarrow\mathrm{NaCl}+\mathrm{H_2O}\)`, 'cloruro de sodio', 'neutra: ambos iones provienen de un ácido y una base fuertes y no se hidrolizan (pH ≈ 7)'],
    ['CH<sub>3</sub>COOH + KOH', R`\(\mathrm{CH_3COOH}+\mathrm{KOH}\rightarrow\mathrm{CH_3COOK}+\mathrm{H_2O}\)`, 'acetato de potasio', R`básica: \(\mathrm{CH_3COO^-}+\mathrm{H_2O}\rightleftharpoons\mathrm{CH_3COOH}+\mathrm{OH^-}\)`],
    ['HNO<sub>3</sub> + NH<sub>3</sub>', R`\(\mathrm{HNO_3}+\mathrm{NH_3}\rightarrow\mathrm{NH_4NO_3}\)`, 'nitrato de amonio', R`ácida: \(\mathrm{NH_4^+}+\mathrm{H_2O}\rightleftharpoons\mathrm{NH_3}+\mathrm{H_3O^+}\)`],
    ['H<sub>3</sub>PO<sub>4</sub> + Ca(OH)<sub>2</sub>', R`\(2\,\mathrm{H_3PO_4}+3\,\mathrm{Ca(OH)_2}\rightarrow\mathrm{Ca_3(PO_4)_2}+6\,\mathrm{H_2O}\)`, 'fosfato de calcio (poco soluble)', R`básica: el \(\mathrm{PO_4^{3-}}\) es la base conjugada de un ácido débil y se hidroliza (\(\mathrm{PO_4^{3-}}+\mathrm{H_2O}\rightleftharpoons\mathrm{HPO_4^{2-}}+\mathrm{OH^-}\))`]]) +
  `<p><b>Proporción estequiométrica:</b> los reactivos están en proporción estequiométrica cuando los equivalentes de ácido igualan a los equivalentes de base, es decir, cuando el número de moles de H<sup>+</sup> que puede ceder el ácido es igual al de moles de OH<sup>−</sup> que aporta la base:</p>` +
  eq(R`n_{\text{ácido}}\cdot i_{\text{ácido}}=n_{\text{base}}\cdot i_{\text{base}}\quad\Longleftrightarrow\quad N_{\text{ácido}}\,V_{\text{ácido}}=N_{\text{base}}\,V_{\text{base}}`) +
  `<p>donde <i>i</i> es el número de H<sup>+</sup> cedidos por mol de ácido (o de OH<sup>−</sup> aportados por mol de base). En el último ejemplo: <i>n</i>(H<sub>3</sub>PO<sub>4</sub>) · 3 = <i>n</i>(Ca(OH)<sub>2</sub>) · 2, es decir, 2 mol de ácido por cada 3 mol de base.</p>`);

function ul2(a) { return `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`; }

P.ejercicios = {
  titulo: 'Ejercicios introductorios',
  kicker: 'Ejercicios de repaso · Semana 2',
  html:
    `<p class="lpsrc">Basados en la «Cuadernilla de ejercicios teóricos, año 2026, v.1» de Química Analítica I (Tecnólogo Químico), sección 1.</p>` +
    `<div class="ejtabs" role="tablist" aria-label="Enunciados y resolución">` +
    `<button type="button" role="tab" id="ejt-l" aria-controls="ejp-l" aria-selected="true" data-ejtab="l">Enunciados</button>` +
    `<button type="button" role="tab" id="ejt-r" aria-controls="ejp-r" aria-selected="false" tabindex="-1" data-ejtab="r">Resolución</button></div>` +
    `<div class="ejpanel" id="ejp-l" role="tabpanel" aria-labelledby="ejt-l">${letra}</div>` +
    `<div class="ejpanel" id="ejp-r" role="tabpanel" aria-labelledby="ejt-r" hidden>${res}</div>`
};
})();
