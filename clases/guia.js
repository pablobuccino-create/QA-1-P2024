/* Guía de repaso: conceptos importantes (disoluciones, concentración, diluciones, estequiometría, equilibrio).
   Basada en las diapositivas 30 a 45 del PDF «QA 1 TQ 2026 - Teórico» del Dr. QF Pablo Buccino.
   Las diapositivas se arman en HTML; las ecuaciones van en LaTeX (MathJax). */
(function () {
const R = String.raw;
const fp = (x, d) => x.toFixed(d).replace('.', ',');
const fm = (x, d) => x.toFixed(d).replace('.', '{,}');
const tbl = (head, rows, cls) => `<table class="tbl ${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${(r.c || r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* ---------- Figuras ---------- */
const VI = '#a88bd8', LI = '#c9b6ec', OR = '#d9a7d6';

/* Matraz aforado: (cx, y) arriba del cuello; lvl = fracción de llenado del cuerpo */
let fid = 0;
function flask(cx, y, fill, lvl, lab, sub) {
  const id = 'fk' + (++fid), d = `M${cx - 10} ${y}L${cx - 10} ${y + 46}L${cx - 50} ${y + 112}Q${cx - 56} ${y + 128} ${cx - 40} ${y + 128}L${cx + 40} ${y + 128}Q${cx + 56} ${y + 128} ${cx + 50} ${y + 112}L${cx + 10} ${y + 46}L${cx + 10} ${y}Z`;
  const top = y + 128 - lvl * 84;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><rect x="${cx - 60}" y="${top.toFixed(1)}" width="120" height="${(y + 130 - top).toFixed(1)}" fill="${fill}" clip-path="url(#${id})"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><line x1="${cx - 10}" y1="${y + 22}" x2="${cx + 10}" y2="${y + 22}" stroke="var(--ink)" stroke-width="2"/>` +
    `<text x="${cx}" y="${y + 156}" text-anchor="middle" class="ct b">${lab}</text>` + (sub ? `<text x="${cx}" y="${y + 178}" text-anchor="middle" class="ct sm">${sub}</text>` : '');
}
const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--ink)" stroke-width="2.4" fill="none" marker-end="url(#ah)"/>`;
const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--ink)"/></marker></defs>`;

/* Misma cantidad de soluto en menos o más volumen */
function molesSVG() {
  const bk = (x, w, h, lvl, dots, lab) => {
    let s = `<path d="M${x} 40L${x} ${40 + h}L${x + w} ${40 + h}L${x + w} 40" fill="none" stroke="var(--ink)" stroke-width="2.4"/><rect x="${x + 1.5}" y="${40 + h - lvl}" width="${w - 3}" height="${lvl - 1}" fill="${LI}" fill-opacity=".7"/>`;
    dots.forEach(([a, b]) => { s += `<circle cx="${x + a * w}" cy="${40 + h - 8 - b * (lvl - 18)}" r="6" fill="${VI}" stroke="var(--ink)" stroke-width="1"/>`; });
    return s + `<text x="${x + w / 2}" y="${h + 76}" text-anchor="middle" class="ct b">${lab}</text>`;
  };
  const d = [[.2, .1], [.5, .2], [.8, .1], [.3, .55], [.65, .5], [.45, .85]];
  return `<svg class="svgfig" style="width:64%;height:auto;max-height:none;display:block;margin:0 auto" viewBox="0 0 700 300" role="img" aria-label="Dos vasos del mismo tamaño con la misma cantidad de soluto: el segundo tiene más líquido y la disolución es más diluida">${defs}` +
    bk(50, 150, 150, 70, d, 'Antes: C<tspan dy="5" font-size="13">o</tspan><tspan dy="-5">, V</tspan><tspan dy="5" font-size="13">o</tspan>') + arrow(225, 120, 385, 120) +
    `<text x="305" y="104" text-anchor="middle" class="ct">+ disolvente</text>` +
    bk(420, 150, 150, 130, d.map(([a, b]) => [a, b * .95]), 'Después: C<tspan dy="5" font-size="13">f</tspan><tspan dy="-5">, V</tspan><tspan dy="5" font-size="13">f</tspan>') +
    `<text x="310" y="290" text-anchor="middle" class="ct sm">Los dos vasos contienen los mismos moles de soluto</text></svg>`;
}

/* Una dilución con pipeta y matraz */
function dilSVG() {
  return `<svg class="svgfig" style="width:66%;height:auto;max-height:none;display:block;margin:0 auto" viewBox="0 0 720 300" role="img" aria-label="Se toma un volumen Vt de la disolución madre y se lleva a un matraz de volumen VM">${defs}` +
    flask(110, 40, LI, .8, 'Disolución madre', 'concentración C<tspan dy="5" font-size="12">o</tspan>') +
    arrow(190, 80, 330, 80) + `<text x="262" y="62" text-anchor="middle" class="ct">se toma V<tspan dy="5" font-size="12">t</tspan><tspan dy="-5"> (alícuota)</tspan></text>` +
    `<text x="262" y="104" text-anchor="middle" class="ct sm">con pipeta aforada</text>` +
    flask(420, 40, 'var(--fb)', .78, 'Matraz de V<tspan dy="5" font-size="12">M</tspan>', 'se enrasa con disolvente') +
    arrow(500, 150, 560, 150) + `<text x="575" y="142" class="ct b">C<tspan dy="5" font-size="12">f</tspan></text><text x="575" y="166" class="ct sm">disolución</text><text x="575" y="186" class="ct sm">diluida</text></svg>`;
}

/* Serie de diluciones: Co → C1 → C2 → C3 */
function serieSVG() {
  const xs = [90, 270, 450, 630], labs = ['C<tspan dy="5" font-size="12">o</tspan>', 'C<tspan dy="5" font-size="12">1</tspan>', 'C<tspan dy="5" font-size="12">2</tspan>', 'C<tspan dy="5" font-size="12">3</tspan>'], fills = ['var(--a6)', 'var(--a1)', 'var(--a2)', 'var(--a4)'], lv = [.8, .62, .46, .3];
  let s = `<svg class="svgfig" style="width:72%;height:auto;max-height:none;display:block;margin:0 auto" viewBox="0 0 720 270" role="img" aria-label="Serie de diluciones sucesivas a partir de una disolución madre">${defs}`;
  xs.forEach((x, i) => { s += flask(x, 30, fills[i], lv[i], labs[i].replace(/^/, i === 0 ? 'Madre ' : ''), '') ; });
  [1, 2, 3].forEach(i => { const a = xs[i - 1] + 62, b = xs[i] - 62; s += arrow(a, 70, b, 70) + `<text x="${(a + b) / 2}" y="52" text-anchor="middle" class="ct sm">V<tspan dy="5" font-size="11">t.${i}</tspan><tspan dy="-5"> / V</tspan><tspan dy="5" font-size="11">M.${i}</tspan></text>`; });
  return s + '</svg>';
}

/* ---------- Diapositivas ---------- */
const S = [];
const add = (sec, t, h, o) => S.push(Object.assign({ sec, t, h }, o || {}));
const A = 'Disoluciones y concentración', B = 'Pureza y valor de ensayo', C = 'Diluciones', D = 'Estequiometría', E = 'Equilibrio químico';

/* 1 */ add('', 'Guía de repaso: conceptos importantes', R`<div class="cover"><div><p class="ck">Química Analítica I · Guía de repaso</p><h1>Repaso de <em>conceptos importantes</em></h1><p class="cs">Para empezar el curso con buena base</p><p class="cl">Tecnólogo Químico · UTU – UdelaR – UTEC</p><p class="cl">Dr. QF Pablo Buccino</p></div>${window.__geo?window.__geo(3):''}</div>`, { cover: 1 });
/* 2 */ add('', 'Contenido de la guía', R`<ol class="agenda"><li>Disoluciones: términos clave</li><li>Expresiones de la concentración de una disolución</li><li>Pureza química y valor de ensayo</li><li>Diluciones</li><li>Estequiometría</li><li>Equilibrio químico</li></ol>`);

/* 3 */ add(A, 'Disoluciones: términos clave', R`<div class="cols c2 top"><div class="cd" data-k="c"><h4>Disolución</h4><div>Mezcla <b>homogénea</b> de dos o más sustancias. La que se encuentra en mayor proporción es el <b>disolvente</b> y las demás son los <b>solutos</b>.</div></div><div class="cd" data-k="t"><h4>Disolución acuosa</h4><div>Disolución cuyo disolvente es <b>agua</b>.</div></div><div class="cd" data-k="p"><h4>Concentración de un soluto</h4><div><b>Magnitud</b> que expresa la proporción de soluto y de disolvente, en función de su cantidad química, su masa o su volumen.</div></div><div class="cd" data-k="c"><h4>Dilución de una disolución</h4><div>Proceso de <b>disminuir</b> la concentración de una disolución por medio del agregado de disolvente adicional.</div></div></div>`);

/* 4 */ add(A, 'Formas de expresar la concentración (1): molaridad y normalidad', tbl(['Expresión', 'Definición', 'Unidad'], [
  ['<b>Concentración molar</b>', R`\(c=\frac{n_{\text{soluto}}\ (\mathrm{mol})}{V_{\text{disolución}}\ (\mathrm{L})}\)`, 'M, o mol/L'],
  ['<b>Normalidad</b>', R`\(N=\frac{\text{equivalentes de soluto (eq)}}{V_{\text{disolución}}\ (\mathrm{L})}\)`, 'N, o eq/L']], 'big'));

/* 4b */ add(A, 'Formas de expresar la concentración (2): porcentajes', tbl(['Expresión', 'Definición', 'Unidad'], [
  ['<b>% m/m</b>', R`\(\frac{m_{\text{soluto}}\ (\mathrm{g})}{m_{\text{disolución}}\ (\mathrm{g})}\cdot 100\)`, '%'],
  ['<b>% m/v</b>', R`\(\frac{m_{\text{soluto}}\ (\mathrm{g})}{V_{\text{disolución}}\ (\mathrm{mL})}\cdot 100\)`, '%'],
  ['<b>% v/v</b>', R`\(\frac{V_{\text{soluto}}\ (\mathrm{mL})}{V_{\text{disolución}}\ (\mathrm{mL})}\cdot 100\)`, '%']], 'big'));

/* 4c */ add(A, 'Formas de expresar la concentración (3): ppm y ppb', tbl(['Expresión', 'Definición', 'Unidad'], [
  ['<b>ppm</b>', R`\(\frac{m_{\text{soluto}}\ (\mathrm{g})}{m_{\text{disolución}}\ (\mathrm{g})}\cdot 10^{6}\)`, 'ppm'],
  ['<b>ppb</b>', R`\(\frac{m_{\text{soluto}}\ (\mathrm{g})}{m_{\text{disolución}}\ (\mathrm{g})}\cdot 10^{9}\)`, 'ppb']], 'big') +
  R`<p class="note">En la diapositiva original el ppb figura con \(10^{12}\) (el «billón» español); en los textos internacionales y en este curso se usa \(10^{9}\), es decir, 1 ppb = 1 µg/kg.</p>`);

/* 5 */ add(A, 'Disoluciones acuosas diluidas', R`<div class="eq t" style="font-size:3cqw">\(1\ \mathrm{ppm}=1\ \mathrm{mg/L}=1\ \mu\mathrm{g/mL}\)</div><div class="cols c2 top"><div class="cd" data-k="c"><h4>¿Por qué vale la equivalencia?</h4><div>Por definición, 1 ppm es <b>1 mg de soluto por kg de disolución</b>. Si la disolución es acuosa y diluida, su densidad es \(\approx 1{,}00\ \mathrm{g/mL}\): 1 kg de disolución ocupa \(\approx 1\ \mathrm{L}\).</div></div><div class="cd" data-k="p"><h4>¿Cuándo no vale?</h4><div>Si la disolución es <b>concentrada</b> o el disolvente <b>no es agua</b>, la densidad se aparta de 1 g/mL y 1 ppm ya no equivale a 1 mg/L.</div></div></div>`);

/* 6 */ add(A, 'Normalidad', R`<ul class="ul"><li>La <b>normalidad</b> expresa los <b>equivalentes</b> de soluto por litro de disolución.</li><li>Un equivalente es la cantidad de sustancia que aporta (o consume) <b>un mol</b> de la especie reactiva: H⁺ en ácido-base, e⁻ en redox.</li></ul><div class="eq g" style="font-size:2.6cqw">\(N\ (\mathrm{eq/L})=i\cdot c\ (\mathrm{mol/L})\)</div><p class="note">\(i\): equivalentes por mol (H⁺ cedidos, OH⁻ o e⁻ intercambiados).</p>` + tbl(['Soluto (ácido-base)', 'i', 'Concentración molar', 'Normalidad'], [['HCl', '1', R`\(0{,}10\ \mathrm{M}\)`, R`\(0{,}10\ \mathrm{N}\)`], ['H₂SO₄', '2', R`\(0{,}10\ \mathrm{M}\)`, R`\(0{,}20\ \mathrm{N}\)`], ['Ca(OH)₂', '2', R`\(0{,}050\ \mathrm{M}\)`, R`\(0{,}10\ \mathrm{N}\)`]], 'xs2'));

/* 7 */ add(A, 'Conversiones útiles', R`<div class="cols c1" style="gap:1.2cqw"><div class="cd" data-k="c"><h4>De molaridad a g/L</h4><div style="font-size:1.8cqw">\(\displaystyle C\ \left(\frac{\mathrm{g}}{\mathrm{L}}\right)=c\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)\cdot MM\ \left(\frac{\mathrm{g}}{\mathrm{mol}}\right)\)</div></div><div class="cd" data-k="t"><h4>De molaridad a mg/L (≈ ppm)</h4><div style="font-size:1.8cqw">\(\displaystyle C\ \left(\frac{\mathrm{mg}}{\mathrm{L}}\right)=c\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)\cdot MM\ \left(\frac{\mathrm{g}}{\mathrm{mol}}\right)\cdot 1000\ \left(\frac{\mathrm{mg}}{\mathrm{g}}\right)\)</div></div><div class="cd" data-k="p"><h4>De % m/m a ppm</h4><div style="font-size:1.8cqw">\(C\ (\mathrm{ppm})=\%_{\,m/m}\cdot 10\,000\)</div></div></div>`);

/* 8 */ (() => {
  const c = 0.0500, MM = 58.44, gL = c * MM, mgL = gL * 1000;
  add(A, 'Ejemplo: cambios de unidades', R`<div class="cd" data-k="t"><h4>1) Molaridad a g/L y mg/L</h4><div>Una disolución de NaCl es \(0{,}0500\ \mathrm{M}\) (\(MM=58{,}44\ \mathrm{g/mol}\)).<br>\(C=0{,}0500\cdot 58{,}44=${fm(gL, 3)}\ \mathrm{g/L}\;\Rightarrow\;${fm(mgL, 0)}\ \mathrm{mg/L}\;(\approx ${fm(mgL, 0)}\ \mathrm{ppm})\).</div></div><div class="cd" data-k="p"><h4>2) % m/m a ppm</h4><div>Un agua residual contiene \(0{,}0050\,\%\ m/m\) de un contaminante.<br>\(C=0{,}0050\cdot 10\,000=50\ \mathrm{ppm}\).</div></div><div class="cd" data-k="c"><h4>3) ppm a molaridad</h4><div>Un patrón de Cu²⁺ tiene \(63{,}55\ \mathrm{ppm}\) (\(MM=63{,}55\ \mathrm{g/mol}\)).<br>\(c=63{,}55\ \mathrm{mg/L}\,/\,(63{,}55\ \mathrm{g/mol}\cdot 1000\ \mathrm{mg/g})=1{,}000\times10^{-3}\ \mathrm{M}\).</div></div>`);
})();

/* 9 */ add(B, 'Pureza química y valor de ensayo (assay)', R`<div class="cols c2 top"><div><ul class="ul xs"><li>La <b>pureza</b> de una sustancia es la relación entre la masa que realmente corresponde a esa sustancia y la masa total, que puede incluir otras sustancias (<b>impurezas</b>).</li></ul><div class="eq t" style="font-size:1.8cqw">\(\displaystyle P_X\ (\%)=\frac{\text{masa de }X\text{ pura}}{\text{masa total}}\cdot100\)</div><ul class="ul xs"><li>La pureza máxima es <b>100 %</b>.</li><li>En el práctico usaremos el <b>valor de ensayo</b> («título» o «assay»), que conceptualmente es <b>diferente</b> de la pureza.</li><li>El valor de ensayo <b>puede ser mayor que 100 %</b> y se usa tal cual.</li></ul></div><div class="cd" data-k="p"><h4>Certificado de análisis (fragmento)</h4><div><p class="note" style="margin-top:0!important">Ácido oxálico 2-hidrato p. a. (A.C.S.)</p>` + tbl(['Análisis', 'Especificación', 'Resultado'], [['Aspecto', 'Sólido cristalino blanco', 'Cumple'], { c: ['<b>Título</b>', '<b>99,5–102,5 %</b>', '<b>100,2 %</b>'], cls: 'hl' }, ['Materia insoluble', '0,005 %', '0,004 %'], ['Cloruro (Cl)', '0,002 %', 'Cumple'], ['Hierro (Fe)', '2 ppm', 'Cumple']], 'xs2') + R`</div></div></div>`);

/* 10 */ (() => {
  const m = 1.2800, ens = 99.2, mr = m * ens / 100, imp = m - mr;
  add(B, 'Ejemplo: corregir por el valor de ensayo', R`<p class="lead sm">Se pesaron <span style="white-space:nowrap">\(${fm(m, 4)}\ \mathrm{g}\)</span> de ácido oxálico dihidrato. El certificado del reactivo informa un valor de ensayo de <span style="white-space:nowrap">\(99{,}2\,\%\).</span> ¿Qué masa de ácido oxálico dihidrato hay realmente en lo que se pesó?</p><div class="cols c2 top"><div class="cd" data-k="t"><h4>Datos</h4><div>\(m_{\text{pesada}}=${fm(m, 4)}\ \mathrm{g}\)<br>\(\text{valor de ensayo}=99{,}2\,\%\)</div></div><div class="cd" data-k="p"><h4>Masa corregida por el valor de ensayo</h4><div>\(m_{\text{real}}=${fm(m, 4)}\cdot\dfrac{99{,}2}{100}=\mathbf{${fm(mr, 4)}\ \mathrm{g}}\)</div></div></div><p class="note">Los 0,0102 g restantes no corresponden al analito: el valor de ensayo menor a 100 % indica que la masa real es menor que la pesada.</p><div class="eq g" style="font-size:2cqw">\(m_{\text{real}}=m_{\text{pesada}}\cdot\dfrac{\text{valor de ensayo}}{100}\)</div>`);
})();

/* 11 */ add(C, 'Diluciones: se conservan los moles de soluto', molesSVG() + R`<div class="eq t" style="font-size:2.6cqw">\(C_o\cdot V_o=C_f\cdot V_f\)</div><p class="note">Al agregar disolvente cambia el volumen, no la cantidad de soluto: \(n=C\cdot V\) es la misma antes y después.</p>`);

/* 12 */ add(C, 'Diluciones con pipeta y matraz', R`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3cqw;align-items:center"><div><div class="eq t" style="font-size:2.8cqw">\(C_o\cdot V_t=C_f\cdot V_M\)</div><p class="note" style="margin-top:1.4cqw!important"><b>V<sub>t</sub></b>: volumen <b>tomado</b> de la disolución madre (alícuota), con pipeta aforada.</p><p class="note"><b>V<sub>M</sub></b>: volumen del <b>matraz aforado</b> (volumen final), que se enrasa con disolvente.</p><p class="note"><b>C<sub>o</sub></b>: concentración de la disolución madre. <b>C<sub>f</sub></b>: concentración de la disolución diluida.</p><p class="note">No importa el volumen total de la disolución concentrada, sino únicamente el que se toma.</p></div><img class="fig contain" src="clases/g1/dilucion.png" alt="Se toma con una pipeta aforada, de la disolución madre de concentración Co, un volumen Vt que se lleva a un matraz aforado de volumen VM, que se enrasa con disolvente para obtener la disolución diluida de concentración Cf" style="height:36cqw;width:auto;max-width:100%;background:#fff;border-radius:0"></div>`);

/* 13 */ add(C, 'Cómo despejar y el factor de dilución', R`<div class="cols c2 top"><div class="eq t" style="font-size:2.6cqw">\(\displaystyle C_f=C_o\cdot\frac{V_t}{V_M}\)</div><div class="eq g" style="font-size:2.6cqw">\(\displaystyle C_o=C_f\cdot\frac{V_M}{V_t}\)</div></div><ul class="ul"><li>\(C_f\) (la disolución diluida) es <b>siempre menor</b> que \(C_o\) (la disolución madre).</li><li>El cociente \(V_t/V_M\) se denomina <b>factor de dilución</b> y es siempre <b>menor que 1</b>.</li></ul><p class="note">Convención del curso. Muchos textos definen el factor de dilución al revés (\(V_M/V_t\), mayor que 1, «se diluyó 50 veces»); conviene aclarar siempre cuál se usa.</p>`);

/* 14 */ (() => {
  const cf = 0.2000 * 5 / 100, vt = 250 * 0.0200 / 0.500;
  add(C, 'Ejemplos resueltos de dilución', R`<div class="cols c2 top" style="font-size:1.0em"><div class="cd" data-k="c"><h4>Calcular \(C_f\)</h4><div style="font-size:1.9cqw"><p style="margin:0 0 1.4cqw;line-height:1.5">Se toman \(5{,}00\ \mathrm{mL}\) de una disolución \(0{,}2000\ \mathrm{M}\) y se llevan a \(100{,}0\ \mathrm{mL}\).</p><div style="font-size:1.9cqw;margin:0 0 1.4cqw;padding:.8cqw 1.2cqw;line-height:2.1;text-align:center;background:rgba(255,255,255,.7);border-radius:.8cqw;border:1px solid var(--line)">\(C_f=0{,}2000\cdot\dfrac{5{,}00}{100{,}0}=${fm(cf, 4)}\ \mathrm{M}\)</div><p style="margin:0;line-height:1.5"><b>Factor de dilución:</b> \(\dfrac{5{,}00}{100{,}0}=0{,}0500\)</p></div></div><div class="cd" data-k="t"><h4>Calcular \(V_t\)</h4><div style="font-size:1.9cqw"><p style="margin:0 0 1.4cqw;line-height:1.5">Se necesitan \(250{,}0\ \mathrm{mL}\) de \(0{,}0200\ \mathrm{M}\) a partir de una disolución \(0{,}500\ \mathrm{M}\).</p><div style="font-size:1.9cqw;margin:0 0 1.4cqw;padding:.8cqw 1.2cqw;line-height:2.1;text-align:center;background:rgba(255,255,255,.7);border-radius:.8cqw;border:1px solid var(--line)">\(V_t=\dfrac{C_f\cdot V_M}{C_o}\)<br>\(=\dfrac{0{,}0200\cdot250{,}0}{0{,}500}=${fm(vt, 1)}\ \mathrm{mL}\)</div><p style="margin:0 0 1.6cqw;line-height:1.5"><b>Procedimiento:</b> se toman \(${fm(vt, 1)}\ \mathrm{mL}\) con pipeta aforada y se enrasa a \(250{,}0\ \mathrm{mL}\) en matraz aforado.</p></div></div></div>`);
})();

/* 15 */ add(C, 'Diluciones seriadas', serieSVG() + R`<div class="eq" style="font-size:1.7cqw">\(\displaystyle C_2=C_o\cdot\frac{V_{t.1}}{V_{M.1}}\cdot\frac{V_{t.2}}{V_{M.2}}\qquad C_n=C_o\cdot\frac{V_{t.1}}{V_{M.1}}\cdot\frac{V_{t.2}}{V_{M.2}}\cdots\frac{V_{t.n}}{V_{M.n}}\)</div><p class="note">La salida de cada paso es la entrada del siguiente: los factores de dilución se <b>multiplican</b>.</p>`);

/* 16 */ (() => {
  const c3 = 1000 * 0.1 ** 3, c2 = 1000 * (5 / 100) * (10 / 50);
  add(C, 'Ejemplos resueltos de diluciones seriadas', R`<div class="cols c2 top"><div class="cd" data-k="c"><h4>Tres pasos iguales</h4><div style="font-size:1.9cqw"><p style="margin:0 0 1.4cqw;line-height:1.5">Patrón de \(1000\ \mathrm{ppm}\).</p><p style="margin:0 0 1.4cqw;line-height:1.5">En cada paso se toma \(1{,}00\ \mathrm{mL}\) y se lleva a \(10{,}0\ \mathrm{mL}\).</p><div style="font-size:1.9cqw;margin:0 0 1.4cqw;padding:.8cqw 1.2cqw;line-height:2.1;text-align:center;background:rgba(255,255,255,.7);border-radius:.8cqw;border:1px solid var(--line)">\(C_3=1000\cdot\left(\dfrac{1{,}00}{10{,}0}\right)^{3}\)<br>\(=${fm(c3, 2)}\ \mathrm{ppm}\)</div></div></div><div class="cd" data-k="t"><h4>Dos pasos distintos</h4><div style="font-size:1.9cqw"><p style="margin:0 0 1.4cqw;line-height:1.5">Patrón de \(1000\ \mathrm{ppm}\).</p><p style="margin:0 0 1.4cqw;line-height:1.5">Paso 1: \(5{,}00\to100{,}0\ \mathrm{mL}\).<br>Paso 2: \(10{,}0\to50{,}0\ \mathrm{mL}\).</p><div style="font-size:1.9cqw;margin:0 0 1.4cqw;padding:.8cqw 1.2cqw;line-height:2.1;text-align:center;background:rgba(255,255,255,.7);border-radius:.8cqw;border:1px solid var(--line)">\(C_2=1000\cdot\dfrac{5{,}00}{100{,}0}\cdot\dfrac{10{,}0}{50{,}0}\)<br>\(=${fm(c2, 1)}\ \mathrm{ppm}\)</div></div></div></div><p class="note" style="margin-top:2cqw">Para obtener una concentración muy baja conviene diluir en varios pasos: así se evitan pipetas de volúmenes muy pequeños, que cargan más error.</p>`);
})();

/* 17 */ add(D, 'Estequiometría: la ecuación química', R`<p class="lead sm">Interpretación de la información que da una ecuación química.</p><div class="cd" data-k="c"><h4>Antes que nada</h4><div>La ecuación tiene que estar <b>correctamente balanceada</b>: el mismo número de átomos y de cargas en ambos lados.</div></div><div class="eq t" style="font-size:2.3cqw">\(a\,A\,(e_1)+b\,B\,(e_2)\to c\,C\,(e_3)+d\,D\,(e_4)\)</div><ul class="ul xs"><li>A, B: reactivos. C, D: productos.</li><li>\((e_i)\): estado de agregación de cada especie: (s), (l), (g), (ac).</li><li>\(a,\ b,\ c,\ d\): coeficientes estequiométricos.</li></ul>`);

/* 18 */ add(D, 'Las relaciones estequiométricas', R`<div class="eq g" style="font-size:2.4cqw">\(a\,A+b\,B\to c\,C+d\,D\)</div><p class="lead" style="text-align:center">«<b>a</b> moles de A reaccionan con <b>b</b> moles de B para dar <b>c</b> moles de C y <b>d</b> moles de D»</p><p class="lead sm" style="text-align:center">Numéricamente:</p><div class="eq t" style="font-size:2.6cqw">\(\displaystyle \frac{n_A}{a}=\frac{n_B}{b}=\frac{n_C}{c}=\frac{n_D}{d}\)</div><p class="note">Los moles que reaccionan o se forman, divididos por su coeficiente, dan siempre el mismo número.</p>`);

/* 19 */ add(D, 'Ejemplo de estequiometría', R`<div class="eq" style="font-size:2.1cqw">\(3\,\mathrm{Ca(OH)_2}+2\,\mathrm{H_3PO_4}\to\mathrm{Ca_3(PO_4)_2}+6\,\mathrm{H_2O}\)</div>` + tbl(['Escenario', R`\(n_{\mathrm{Ca(OH)_2}}/3\)`, R`\(n_{\mathrm{H_3PO_4}}/2\)`, R`\(n_{\mathrm{Ca_3(PO_4)_2}}/1\)`, R`\(n_{\mathrm{H_2O}}/6\)`], [
  ['3 mol de Ca(OH)₂ reaccionan', R`\(3/3=1\)`, R`\(2/2=1\)`, R`\(1/1=1\)`, R`\(6/6=1\)`],
  ['6 mol de Ca(OH)₂ reaccionan', R`\(6/3=2\)`, R`\(4/2=2\)`, R`\(2/1=2\)`, R`\(12/6=2\)`],
  ['1,5 mol de Ca(OH)₂ reaccionan', R`\(1{,}5/3=0{,}5\)`, R`\(1/2=0{,}5\)`, R`\(0{,}5/1=0{,}5\)`, R`\(3/6=0{,}5\)`],
  ['0,75 mol de Ca(OH)₂ reaccionan', R`\(0{,}75/3=0{,}25\)`, R`\(0{,}5/2=0{,}25\)`, R`\(0{,}25/1=0{,}25\)`, R`\(1{,}5/6=0{,}25\)`]], 'xs2') + R`<p class="note">Comprobación del balance: Ca 3 = 3; P 2 = 2; O \(6+8=14=8+6\); H \(6+6=12=12\).</p>`);

/* 20 */ (() => {
  const nc = 0.30, np = 0.25, rc = nc / 3, rp = np / 2, ext = Math.min(rc, rp), prod = ext * 1, hp = np - 2 * ext, ag = 6 * ext;
  add(D, 'Reactivo limitante', R`<div class="cd" data-k="c"><h4>Enunciado</h4><div>Se mezclan \(0{,}30\ \mathrm{mol}\) de \(\mathrm{Ca(OH)_2}\) con \(0{,}25\ \mathrm{mol}\) de \(\mathrm{H_3PO_4}\) (misma ecuación). ¿Cuál se agota primero y cuánto producto se forma?</div></div><div class="cols c2 top"><div class="cd" data-k="t"><h4>Cociente \(n/\text{coef.}\)</h4><div>\(\mathrm{Ca(OH)_2}:\ 0{,}30/3=${fm(rc, 3)}\)<br>\(\mathrm{H_3PO_4}:\ 0{,}25/2=${fm(rp, 3)}\)<br>El <b>menor</b> cociente corresponde al <b>reactivo limitante</b>: \(\mathrm{Ca(OH)_2}\).</div></div><div class="cd" data-k="p"><h4>Resultado</h4><div>\(n_{\mathrm{Ca_3(PO_4)_2}}=${fm(prod, 3)}\ \mathrm{mol}\); \(n_{\mathrm{H_2O}}=${fm(ag, 2)}\ \mathrm{mol}\).<br>Sobran \(0{,}25-2\cdot${fm(ext, 3)}=${fm(hp, 3)}\ \mathrm{mol}\) de \(\mathrm{H_3PO_4}\).</div></div></div>`);
})();

/* 21 */ add(E, 'Equilibrio químico: tipos de reacciones', R`<div class="cols c2 top"><div class="cd" data-k="c"><h4>Irreversibles</h4><div><b>Completas</b> o cuantitativas.<div class="eq" style="margin-top:1cqw;font-size:1.9cqw">\(\mathrm{NaCl\,(ac)}\to\mathrm{Na^{+}\,(ac)}+\mathrm{Cl^{-}\,(ac)}\)</div></div></div><div class="cd" data-k="t"><h4>Reversibles</h4><div><b>Incompletas</b>.<div class="eq" style="margin-top:1cqw;font-size:1.9cqw">\(\mathrm{NH_3\,(ac)}+\mathrm{H_2O\,(l)}\rightleftharpoons\mathrm{NH_4^{+}\,(ac)}+\mathrm{OH^{-}\,(ac)}\)</div></div></div></div><ul class="ul xs"><li>Alcanzan un estado final en el que <b>coexisten reactivos y productos</b>: no son cuantitativas.</li><li>La extensión del equilibrio depende de la <b>constante de equilibrio</b>, que a su vez depende de la <b>temperatura</b>.</li><li>Cuanto más <b>grande</b> es la constante, <b>mayor</b> es la extensión de la reacción; cuanto más <b>pequeña</b>, <b>menor</b>.</li></ul>`);

/* 22 */ add(E, 'La constante de equilibrio', R`<div class="eq" style="font-size:2.1cqw">\(\mathrm{NH_3\,(ac)}+\mathrm{H_2O\,(l)}\rightleftharpoons\mathrm{NH_4^{+}\,(ac)}+\mathrm{OH^{-}\,(ac)}\)</div><div class="eq t" style="font-size:2.6cqw">\(\displaystyle K_{eq}=\frac{[\mathrm{NH_4^{+}}]_{eq}\,[\mathrm{OH^{-}}]_{eq}}{[\mathrm{NH_3}]_{eq}}\)</div><div class="cd" data-k="p"><h4>Fases condensadas</h4><div>Las <b>fases condensadas puras</b> (sólidos y líquidos, como el agua disolvente) <b>no van</b> en la expresión de \(K_{eq}\).</div></div><p class="note">Productos en el numerador, reactivos en el denominador, cada concentración elevada a su coeficiente estequiométrico.</p>`);

/* 23 */ add(E, 'Concentraciones en el equilibrio: tabla ICE', R`<p class="lead sm">Para predecir las concentraciones en el equilibrio hay que conocer \(K_{eq}\) y las concentraciones iniciales.</p>` + tbl(['', R`\([\mathrm{NH_3}]\)`, R`\([\mathrm{NH_4^{+}}]\)`, R`\([\mathrm{OH^{-}}]\)`], [['<b>Inicial</b>', R`\(C_o\)`, '0', '0'], ['<b>Cambio</b>*', R`\(-x\)`, R`\(+x\)`, R`\(+x\)`], ['<b>Equilibrio</b>', R`\(C_o-x\)`, R`\(x\)`, R`\(x\)`]], 'xs2') + R`<div class="cols c2 top"><div class="eq">\(\displaystyle K_{eq}=\frac{x^{2}}{C_o-x}\)</div><div class="eq t">\(x^{2}+K_{eq}\,x-K_{eq}\,C_o=0\)</div></div><p class="note">* Dado por la estequiometría de la reacción y por el sentido en que ocurre. Se resuelve la ecuación de segundo grado y se toma la raíz positiva.</p>`);

/* 24 */ (() => {
  const K = 1.8e-5, Co = 0.100, x = (-K + Math.sqrt(K * K + 4 * K * Co)) / 2, xa = Math.sqrt(K * Co), poh = -Math.log10(x), ph = 14 - poh;
  const sci = (v, d) => { const e = Math.floor(Math.log10(v)), m = v / 10 ** e; return fm(m, d) + '\\times10^{' + e + '}'; };
  add(E, 'Ejemplo: amoníaco en agua', R`<div class="cd" data-k="c"><h4>Enunciado</h4><div>Disolución de \(\mathrm{NH_3}\) \(0{,}100\ \mathrm{M}\), con \(K_{eq}=K_b=1{,}8\times10^{-5}\) (25 °C). ¿Cuáles son las concentraciones en el equilibrio?</div></div><div class="cols c2 top"><div class="cd" data-k="t"><h4>Ecuación de segundo grado</h4><div>\(x^{2}+1{,}8\times10^{-5}\,x-1{,}8\times10^{-6}=0\)<br>\(x=\dfrac{-K+\sqrt{K^{2}+4KC_o}}{2}=${sci(x, 2)}\ \mathrm{M}\)</div></div><div class="cd" data-k="p"><h4>Resultado</h4><div>\([\mathrm{OH^{-}}]=[\mathrm{NH_4^{+}}]=${sci(x, 2)}\ \mathrm{M}\)<br>\([\mathrm{NH_3}]=0{,}100-${sci(x, 2)}\approx${fm(Co - x, 4)}\ \mathrm{M}\)<br>\(\mathrm{pOH}=${fm(poh, 2)}\); \(\mathrm{pH}=${fm(ph, 2)}\)</div></div></div><p class="note">Como \(x\ll C_o\), también sirve la aproximación \(x\approx\sqrt{K\,C_o}=${sci(xa, 2)}\ \mathrm{M}\) (diferencia de \(${fm((xa - x) / x * 100, 1)}\,\%\)).</p>`);
})();

/* Autoevaluación */
const mcq = (n, q, opts, ok, exp) => R`<p class="q">${q}</p><div class="opts" role="group" aria-label="Opciones de respuesta">${opts.map((o, i) => `<button type="button" class="opt" data-ok="${i === ok ? 1 : 0}"><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div><div class="xp" aria-live="polite"><span class="rs2"></span> ${exp}</div>`;
add('Autoevaluación', 'Pregunta 1 de 4', mcq(1, R`Una muestra de \(250{,}0\ \mathrm{mL}\) de agua contiene \(2{,}5\ \mathrm{mg}\) de plomo. ¿Cuál es su concentración aproximada en ppm?`, [R`\(10\ \mathrm{ppm}\)`, R`\(0{,}010\ \mathrm{ppm}\)`, R`\(625\ \mathrm{ppm}\)`, R`\(1{,}0\ \mathrm{ppm}\)`], 0, R`En agua diluida \(1\ \mathrm{ppm}=1\ \mathrm{mg/L}\). \(C=\dfrac{2{,}5\ \mathrm{mg}}{0{,}2500\ \mathrm{L}}=10\ \mathrm{mg/L}\approx10\ \mathrm{ppm}\).`));
add('Autoevaluación', 'Pregunta 2 de 4', mcq(2, R`Se toman \(5{,}00\ \mathrm{mL}\) de una disolución \(0{,}500\ \mathrm{M}\) y se llevan a \(250{,}0\ \mathrm{mL}\). ¿Cuál es la concentración final?`, [R`\(0{,}0100\ \mathrm{M}\)`, R`\(0{,}100\ \mathrm{M}\)`, R`\(25{,}0\ \mathrm{M}\)`, R`\(0{,}0250\ \mathrm{M}\)`], 0, R`\(C_f=C_o\dfrac{V_t}{V_M}=0{,}500\cdot\dfrac{5{,}00}{250{,}0}=0{,}0100\ \mathrm{M}\).`));
add('Autoevaluación', 'Pregunta 3 de 4', mcq(3, R`En \(3\,\mathrm{Ca(OH)_2}+2\,\mathrm{H_3PO_4}\to\mathrm{Ca_3(PO_4)_2}+6\,\mathrm{H_2O}\), ¿cuántos moles de \(\mathrm{Ca(OH)_2}\) reaccionan con \(0{,}60\ \mathrm{mol}\) de \(\mathrm{H_3PO_4}\)?`, [R`\(0{,}90\ \mathrm{mol}\)`, R`\(0{,}40\ \mathrm{mol}\)`, R`\(0{,}60\ \mathrm{mol}\)`, R`\(1{,}8\ \mathrm{mol}\)`], 0, R`\(\dfrac{n_{\mathrm{Ca(OH)_2}}}{3}=\dfrac{n_{\mathrm{H_3PO_4}}}{2}=0{,}30\;\Rightarrow\;n_{\mathrm{Ca(OH)_2}}=0{,}90\ \mathrm{mol}\).`));
add('Autoevaluación', 'Pregunta 4 de 4', mcq(4, R`En \(\mathrm{NH_3\,(ac)}+\mathrm{H_2O\,(l)}\rightleftharpoons\mathrm{NH_4^{+}\,(ac)}+\mathrm{OH^{-}\,(ac)}\), ¿qué especie <b>no</b> aparece en la expresión de \(K_{eq}\)?`, [R`\(\mathrm{H_2O\,(l)}\)`, R`\(\mathrm{NH_3}\)`, R`\(\mathrm{NH_4^{+}}\)`, R`\(\mathrm{OH^{-}}\)`], 0, R`El agua líquida, el disolvente, es una fase condensada y no se incluye: \(K_{eq}=\dfrac{[\mathrm{NH_4^{+}}][\mathrm{OH^{-}}]}{[\mathrm{NH_3}]}\).`));

add('Guía de estudio', 'Guía de estudio: ¿qué deberías poder hacer?', R`<div class="cols c2 top"><div class="cd" data-k="c"><h4>Conceptos</h4><div><ul class="ul xs ckl"><li>Definir <b>disolución, disolvente, soluto y concentración</b>.</li><li>Distinguir las expresiones de concentración y sus <b>unidades</b>.</li><li>Explicar la diferencia entre <b>pureza y valor de ensayo</b>.</li><li>Explicar por qué en una dilución <b>se conservan los moles</b> de soluto.</li><li>Distinguir reacciones <b>reversibles e irreversibles</b> y qué indica la magnitud de \(K_{eq}\).</li></ul></div></div><div class="cd" data-k="t"><h4>Cálculos</h4><div><ul class="ul xs ckl"><li>Pasar entre <b>mol/L, g/L, mg/L (ppm) y % m/m</b>.</li><li>Calcular la <b>masa a pesar</b> con el valor de ensayo.</li><li>Resolver diluciones con \(C_o V_t=C_f V_M\) y <b>seriadas</b>.</li><li>Usar las <b>relaciones molares</b> de una ecuación balanceada y hallar el reactivo limitante.</li><li>Armar la <b>tabla ICE</b> y resolver \(K_{eq}=x^2/(C_o-x)\).</li></ul></div></div></div>`);

add('', 'Para repasar', R`<ul class="ul"><li>Brown, LeMay, Bursten. <i>Química. La ciencia central</i>: capítulos 3, 4 y 15.</li><li>Chang, Overby. <i>Química</i> (13.ª ed.): capítulos 3, 4 y 14.</li></ul><p class="note">Los capítulos 3 y 4 de ambos textos corresponden a estequiometría y a reacciones en disolución acuosa; el 15 (Brown) y el 14 (Chang) a equilibrio químico.</p>`);

window.CLASES = window.CLASES || {};
window.CLASES.g1 = { id: 'g1', titulo: 'Guía de repaso · Conceptos importantes', slides: S };
})();
