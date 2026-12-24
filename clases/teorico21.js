/* Clase Teórico 19: Introducción al cálculo de incertidumbre analítica.
   Fuente del tema: guía Eurachem/CITAC «Quantifying Uncertainty in Analytical Measurement», 3.ª ed. (2012).
   Contenido reelaborado y ejemplos de elaboración propia. Las ecuaciones van en LaTeX (MathJax); los diagramas son SVG. */
(function () {
const R = String.raw;
const tbl = (head, rows, cls) => `<table class="tbl ${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${(r.c || r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const eq = (tex, sz, cls) => `<div class="eq ${cls || ''}" style="font-size:${sz || 2.3}cqw">\\(\\displaystyle ${tex}\\)</div>`;
const cd = (k, h, body, fs) => `<div class="cd" data-k="${k}"><h4>${h}</h4><div${fs ? ` style="font-size:${fs}cqw"` : ''}>${body}</div></div>`;
const svg = (w, h, aria, inner, mw) => `<svg class="svgfig" style="width:100%;height:auto;max-height:none;display:block;margin:0 auto${mw ? ';max-width:' + mw + 'px' : ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${inner}</svg>`;
const tx = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" class="ct" text-anchor="${o.a || 'middle'}"${o.s ? ` style="font-size:${o.s}px${o.b ? ';font-weight:700' : ''}"` : ''}${o.f ? ` fill="${o.f}"` : ''}>${t}</text>`; };
const ln = (x1, y1, x2, y2, c, w, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || 'var(--ink)'}" stroke-width="${w || 2}"${d ? ` stroke-dasharray="${d}"` : ''} stroke-linecap="round"/>`;
const axes = (L, T, Rr, B, xl, yl) => `<path d="M${L} ${T}V${B}H${Rr}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + tx((L + Rr) / 2, B + 44, xl, { s: 15 }) + `<text transform="translate(${L - 52} ${(T + B) / 2}) rotate(-90)" text-anchor="middle" class="ct" style="font-size:15px">${yl}</text>`;

const S = [];
const add = (sec, t, h, o) => S.push(Object.assign({ sec, t, h }, o || {}));
const mcq = (n, q, opts, ok, exp) => R`<p class="q">${q}</p><div class="opts" role="group" aria-label="Opciones de respuesta">${opts.map((o, i) => `<button type="button" class="opt" data-ok="${i === ok ? 1 : 0}"><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div><div class="xp" aria-live="polite"><span class="rs2"></span> ${exp}</div>`;
const chip = (t, c) => `<div style="background:${c};border:1px solid var(--line);border-radius:1.2cqw;padding:1.6cqw 1cqw;text-align:center;font:700 2cqw Archivo,sans-serif;color:var(--ink);display:flex;align-items:center;justify-content:center;min-height:7.5cqw">${t}</div>`;
const COL = ['var(--fb)', 'var(--ft)', 'var(--fp)', 'var(--fs)'];
const chips = (arr, n) => `<div style="display:grid;grid-template-columns:repeat(${n || 3},1fr);gap:1.4cqw;margin-top:1.2cqw">${arr.map((t, i) => chip(t, COL[i % 4])).join('')}</div>`;
const lead = (t, sz) => `<p class="lead nj sm"${sz ? ` style="font-size:${sz}cqw"` : ''}>${t}</p>`;
const ul = (items, sz) => `<ul class="ul xs" style="font-size:${sz || 1.95}cqw">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const note = t => `<p class="note">${t}</p>`;
const cards = (arr, fs, n) => `<div class="cols ${n == 2 ? 'c2' : n == 4 ? 'c2' : 'c3'} top">${arr.map((a, i) => cd(['c', 't', 'p'][i % 3], a[0], a[1], fs)).join('')}</div>`;
const agenda = items => add('', 'Contenido de la clase', `<ol class="agenda">${items.map(i => `<li>${i}</li>`).join('')}</ol>`);
const quiz = (sec, qs) => qs.forEach((q, i) => add(sec, `Pregunta ${i + 1} de ${qs.length}`, mcq(i + 1, q[0], q[1], q[2], q[3])));
const resumen = (sec, arr) => arr.forEach((r, i) => add(sec, r[0], `<div class="cols c3 top">${r[1].map((a, j) => cd(['c', 't', 'p'][j], a[0], a[1], 1.8)).join('')}</div>`));
const refs = items => add('', 'Referencias bibliográficas', `<ul class="ul sm">${items.map(i => `<li>${i}</li>`).join('')}</ul>`);

const cover = (n, h1) => add('', 'Portada', R`<div class="cover"><div><p class="ck">Química Analítica I · Curso teórico</p><h1>${h1}</h1><p class="cs">Teórico 19</p><p class="cl">Tecnólogo Químico · UTU – UdelaR – UTEC</p><p class="cl">Dr. QF Pablo Buccino</p><p class="cl" style="font-size:1.6cqw;opacity:.8">Fuente del tema: guía Eurachem/CITAC «Quantifying Uncertainty in Analytical Measurement», 3.ª ed. (2012)</p></div>${window.__geo ? window.__geo(n) : ''}</div>`, { cover: 1 });
const EST = 'https://pablobuccino-create.github.io/EstadisticApp/incertidumbre.html';

/* ---------- Figuras ---------- */
const BX = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 8}" fill="${c}" stroke="var(--ink)" stroke-width="1.6"/>`;

/* Diagrama de causa y efecto (Ishikawa) */
function fish(head, bones) {
  const y0 = 165;
  let s = ln(30, y0, 612, y0, 'var(--ink)', 3) + `<polygon points="612,${y0 - 10} 636,${y0} 612,${y0 + 10}" fill="var(--ink)"/>`;
  s += BX(638, y0 - 36, 130, 72, 'var(--fp)', 14) + tx(703, y0 - 6, head[0], { s: 17, b: 1 }) + tx(703, y0 + 17, head[1], { s: 14 });
  bones.forEach(b => {
    const yy = b.up ? 52 : 278;
    s += ln(b.x, yy, b.x + 80, y0, 'var(--ink)', 2.5);
    s += BX(b.x - 62, b.up ? yy - 32 : yy, 124, 32, b.c, 8) + tx(b.x, b.up ? yy - 10 : yy + 22, b.t, { s: 16, b: 1 });
    b.items.forEach((it, i) => {
      const f = b.up ? .35 + .25 * i : .3 + .25 * i, px = b.x + 80 * f, py = yy + (y0 - yy) * f;
      s += ln(px - 14, py, px, py, 'var(--ink)', 1.5) + tx(px - 18, py + 5, it, { a: 'end', s: 14 });
    });
  });
  return svg(780, 330, 'Diagrama de causa y efecto con las fuentes de incertidumbre', s, 780);
}

/* Tres distribuciones: rectangular, triangular, normal */
function dists() {
  const pan = (x0, title, shape, f1, f2) => {
    const b = 150, cx = x0 + 110;
    let s = ln(x0 + 10, b, x0 + 210, b, 'var(--ink)', 2);
    s += shape(cx, b);
    s += ln(cx - 70, b - 4, cx - 70, b + 6, 'var(--ink)', 2) + ln(cx + 70, b - 4, cx + 70, b + 6, 'var(--ink)', 2) + ln(cx, b - 4, cx, b + 6, 'var(--ink)', 2);
    s += tx(cx - 70, b + 24, '−a', { s: 15 }) + tx(cx, b + 24, 'x', { s: 15 }) + tx(cx + 70, b + 24, '+a', { s: 15 });
    s += tx(cx, 28, title, { s: 18, b: 1 }) + tx(cx, b + 56, f1, { s: 17, b: 1 }) + tx(cx, b + 80, f2, { s: 14 });
    return s;
  };
  const rect = (cx, b) => `<rect x="${cx - 70}" y="${b - 80}" width="140" height="80" fill="var(--fb)" stroke="var(--ink)" stroke-width="2"/>`;
  const tri = (cx, b) => `<polygon points="${cx - 70},${b} ${cx},${b - 95} ${cx + 70},${b}" fill="var(--ft)" stroke="var(--ink)" stroke-width="2"/>`;
  const nor = (cx, b) => { let d = ''; for (let i = -100; i <= 100; i += 4) { const v = i / 100 * 3.2; d += `${i === -100 ? 'M' : 'L'}${(cx + v * 33).toFixed(1)} ${(b - 95 * Math.exp(-v * v / 2)).toFixed(1)} `; } return `<path d="${d}L${cx + 105.6} ${b}L${cx - 105.6} ${b}Z" fill="var(--fs)" stroke="var(--ink)" stroke-width="2"/>`; };
  return svg(780, 270, 'Distribuciones rectangular, triangular y normal', pan(10, 'Rectangular', rect, 'u = a/√3', 'todos igual de probables') + pan(260, 'Triangular', tri, 'u = a/√6', 'el centro es más probable') + pan(510, 'Normal', nor, 'u = U/k', 'dato con k conocido'), 780);
}

/* Campana normal con ±2u */
function campana() {
  const X = v => 390 + v * 100, Y = y => 230 - y * 190;
  let d = '', sh = '';
  for (let i = -350; i <= 350; i += 5) { const v = i / 100; d += `${i === -350 ? 'M' : 'L'}${X(v).toFixed(1)} ${Y(Math.exp(-v * v / 2)).toFixed(1)} `; }
  for (let i = -200; i <= 200; i += 5) { const v = i / 100; sh += `${i === -200 ? `M${X(v)} 230L` : 'L'}${X(v).toFixed(1)} ${Y(Math.exp(-v * v / 2)).toFixed(1)} `; }
  sh += `L${X(2)} 230Z`;
  let s = `<path d="${sh}" fill="var(--fb)" stroke="none"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + ln(60, 230, 720, 230, 'var(--ink)', 2);
  [[-2, '−2u'], [-1, '−u'], [0, 'y'], [1, '+u'], [2, '+2u']].forEach(a => { s += ln(X(a[0]), 226, X(a[0]), 236, 'var(--ink)', 2) + tx(X(a[0]), 256, a[1], { s: 16 }); });
  s += ln(X(-2), 232, X(-2), Y(Math.exp(-2)), 'var(--ink)', 1.5, '5 4') + ln(X(2), 232, X(2), Y(Math.exp(-2)), 'var(--ink)', 1.5, '5 4');
  s += tx(390, 140, '≈ 95 %', { s: 24, b: 1 }) + tx(390, 166, 'de los valores razonables', { s: 15 });
  s += `<path d="M${X(-2)} 282H${X(2)}" stroke="var(--ink)" stroke-width="2"/>` + ln(X(-2), 276, X(-2), 288, 'var(--ink)', 2) + ln(X(2), 276, X(2), 288, 'var(--ink)', 2) + tx(390, 306, 'U = 2 · u', { s: 16, b: 1 });
  return svg(780, 320, 'Distribución normal con el intervalo de más o menos dos incertidumbres estándar', s, 780);
}

/* Barras de contribución */
function barras(items) {
  let s = '';
  items.forEach((it, i) => {
    const y = 18 + i * 56, w = 4.4 * it[1];
    s += tx(250, y + 26, it[0], { a: 'end', s: 17 }) + `<rect x="265" y="${y}" width="${Math.max(w, 3)}" height="38" rx="6" fill="${it[2]}" stroke="var(--ink)" stroke-width="1.6"/>` + tx(265 + Math.max(w, 3) + 10, y + 26, it[1].toLocaleString('es-UY', { maximumFractionDigits: 0 }) + ' %', { a: 'start', s: 17, b: 1 });
  });
  s += ln(265, 8, 265, 18 + items.length * 56, 'var(--ink)', 2);
  return svg(780, 30 + items.length * 56, 'Contribución de cada fuente a la varianza combinada', s, 780);
}

/* Resultado frente a un límite */
function limite() {
  const X = v => 70 + (v - 8) * 190;
  let s = ln(70, 232, 740, 232, 'var(--ink)', 2);
  [8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5].forEach(v => { s += ln(X(v), 228, X(v), 238, 'var(--ink)', 1.5) + tx(X(v), 258, v.toLocaleString('es-UY', { minimumFractionDigits: 1 }), { s: 15 }); });
  s += tx(405, 286, 'Concentración (mg/L)', { s: 15 });
  s += ln(X(10), 28, X(10), 232, 'var(--pk)', 3, '8 5') + tx(X(10), 20, 'Límite 10,0 mg/L', { s: 16, b: 1 });
  [[10.4, .2, 70, 'var(--fp)', 'Supera el límite', 0], [9.8, .6, 124, 'var(--fs)', 'No concluyente', -64], [9.0, .4, 178, 'var(--fb)', 'Cumple', 0]].forEach(r => {
    s += ln(X(r[0] - r[1]), r[2], X(r[0] + r[1]), r[2], 'var(--ink)', 3) + ln(X(r[0] - r[1]), r[2] - 9, X(r[0] - r[1]), r[2] + 9, 'var(--ink)', 3) + ln(X(r[0] + r[1]), r[2] - 9, X(r[0] + r[1]), r[2] + 9, 'var(--ink)', 3) + `<circle cx="${X(r[0])}" cy="${r[2]}" r="7" fill="${r[3]}" stroke="var(--ink)" stroke-width="2"/>`;
    s += tx(X(r[0]) + r[5], r[2] - 16, r[4], { s: 14, b: 1 });
  });
  s += tx(X(10.4) + 56, 74, '10,40 ± 0,20', { a: 'start', s: 14 }) + tx(X(9.8) + 128, 128, '9,80 ± 0,60', { a: 'start', s: 14 }) + tx(X(9.0) + 80, 182, '9,00 ± 0,40', { a: 'start', s: 14 });
  return svg(780, 300, 'Tres resultados con su incertidumbre expandida frente a un límite de 10,0 mg/L', s, 780);
}

/* Resultado ± U y valor verdadero */
function resu() {
  let s = ln(60, 120, 720, 120, 'var(--ink)', 2);
  s += ln(250, 95, 250, 145, 'var(--ink)', 3) + ln(530, 95, 530, 145, 'var(--ink)', 3) + ln(250, 120, 530, 120, 'var(--ink)', 5) + `<circle cx="390" cy="120" r="9" fill="var(--fb)" stroke="var(--ink)" stroke-width="2.5"/>`;
  s += tx(390, 78, 'resultado y', { s: 17, b: 1 }) + tx(250, 172, 'y − U', { s: 17 }) + tx(530, 172, 'y + U', { s: 17 });
  s += ln(440, 120, 440, 60, 'var(--pk)', 2.5, '6 4') + tx(440, 48, 'valor verdadero (desconocido)', { s: 15, f: 'var(--pk)' });
  s += tx(390, 216, 'El valor verdadero se encuentra, con alta probabilidad, dentro de este intervalo', { s: 16 });
  return svg(780, 250, 'Intervalo y ± U que contiene al valor verdadero', s, 780);
}

/* ---------- Diapositivas ---------- */
const A = 'Introducción', B = 'Proceso de estimación', C = 'Tipo A y Tipo B', D = 'Combinación y expansión', E = 'Ejemplo 1: dilución', F = 'Ejemplo 2: patrón de cadmio', G = 'Ejemplo 3: NaOH con biftalato', H = 'Informar el resultado', Q = 'Autoevaluación', K = 'Resumen';
const fuente = '<p class="note">Fuente del tema: guía Eurachem/CITAC «Quantifying Uncertainty in Analytical Measurement», 3.ª ed. (2012).</p>';
const steps = (arr) => `<div style="display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;align-items:stretch;gap:1cqw;margin-top:1.4cqw">${arr.map((a, i) => (i ? '<div style="font-size:3cqw;align-self:center">→</div>' : '') + `<div style="background:${COL[i]};border:1px solid var(--line);border-radius:1.2cqw;padding:1.4cqw 1cqw;text-align:center"><div style="font:800 3cqw Archivo,sans-serif">${i + 1}</div><div style="font:700 1.7cqw Archivo,sans-serif;margin:.4cqw 0">${a[0]}</div><div style="font:500 1.5cqw Inter,sans-serif;line-height:1.35">${a[1]}</div></div>`).join('')}</div>`;

cover(21, 'Introducción al cálculo de <em>incertidumbre analítica</em>');
agenda(['¿Qué es la incertidumbre y por qué importa?', 'Error e incertidumbre', 'Los cuatro pasos para estimarla', 'Incertidumbres de Tipo A y de Tipo B', 'Combinación de incertidumbres e incertidumbre expandida', 'Ejemplos resueltos: dilución, patrón de cadmio y valoración de NaOH', 'Cómo informar el resultado y compararlo con un límite']);

add(A, 'Un resultado sin incertidumbre está incompleto', R`${lead('Al medir, el resultado nunca es «el» valor exacto: es una <b>estimación</b>. Para usarlo hay que saber <b>cuánto puede confiarse en él</b>.', 2.4)}<div class="cols c3 top" style="margin-top:1.6cqw">${cd('c', 'Comparar con un límite', 'Un resultado de 9,8 mg/L, ¿cumple un límite de 10,0 mg/L? Depende de cuán incierto sea el 9,8.', 1.8)}${cd('t', 'Comparar resultados', 'Dos laboratorios dan 10,2 y 9,6 mg/L. ¿Son diferentes o coinciden dentro de la incertidumbre?', 1.8)}${cd('p', 'Calidad del laboratorio', 'Estimar la incertidumbre es un requisito de la acreditación (ISO/IEC 17025) y muestra qué paso del método conviene mejorar.', 1.8)}</div>`);
add(A, '¿Qué es la incertidumbre de medida?', R`${cd('c', 'Definición', 'Parámetro asociado al resultado de una medición que <b>caracteriza la dispersión de los valores</b> que razonablemente podrían atribuirse a la magnitud medida (el <b>mensurando</b>).', 2)}<div class="cols c2 top" style="margin-top:1.4cqw">${cd('t', 'Se expresa como…', 'Una desviación estándar (incertidumbre <b>estándar</b>, \\(u\\)) o como un intervalo (incertidumbre <b>expandida</b>, \\(U\\)).', 1.85)}${cd('p', 'Ejemplo', 'Se informa \\(c=1002{,}7\\pm1{,}8\ \\mathrm{mg/L}\\): el valor se espera dentro de ese intervalo.', 1.85)}</div>${fuente}`);
add(A, 'Error e incertidumbre no son lo mismo', R`${tbl(['', 'Error', 'Incertidumbre'], [['¿Qué es?', 'Diferencia entre el resultado y el valor verdadero', 'Intervalo de valores razonables alrededor del resultado'], ['¿Se conoce?', 'No, porque el valor verdadero es desconocido', 'Sí, se estima a partir de los datos y la información disponible'], ['Signo', '+ o −', 'Siempre positiva'], ['¿Se corrige?', 'El error sistemático conocido se corrige', 'No se corrige: se informa junto con el resultado']], 'xs')}<p class="note">Los errores sistemáticos conocidos se corrigen antes; lo que queda sin conocer es lo que describe la incertidumbre.</p>`);
add(A, 'Fuentes de incertidumbre en un análisis', R`<div class="cols c2 top"><div>${ul(['<b>Muestreo</b> y preparación de la muestra', '<b>Pureza</b> de patrones y reactivos', '<b>Masa</b>: calibración y repetibilidad de la balanza', '<b>Volumen</b>: calibración del material, temperatura, llenado', '<b>Instrumento</b>: calibración, deriva, ruido', '<b>Curva de calibración</b> (ajuste)', '<b>Operador</b> y condiciones del ambiente'], 1.95)}</div>${cd('p', 'Idea clave', 'Cada paso del método aporta una <b>pequeña incertidumbre</b>. La incertidumbre del resultado final es la <b>combinación</b> de todas ellas.', 1.95)}</div>`);

add(B, 'Los cuatro pasos de la guía Eurachem', R`${steps([['Mensurando', 'Qué se mide y cómo se calcula el resultado'], ['Fuentes', 'Identificar qué aporta incertidumbre'], ['Cuantificar', 'Estimar \\(u\\) de cada fuente'], ['Combinar', 'Obtener \\(u_c\\) y \\(U\\)']])}${fuente}`);
add(B, 'Paso 1: especificar el mensurando', R`<div class="cols c2 top"><div>${lead('Se escribe la <b>ecuación</b> que relaciona el resultado con las magnitudes que se miden. Ejemplo: concentración de un patrón preparado por pesada.', 2)}${eq(String.raw`c=\frac{m\cdot P}{V}\cdot 1000`, 2.8)}</div>${cd('c', 'Variables', '<ul class="ul xs" style="font-size:1.9cqw"><li>\\(m\\): masa del sólido (mg)</li><li>\\(P\\): pureza (fracción)</li><li>\\(V\\): volumen del matraz (mL)</li><li>\\(c\\): concentración (mg/L)</li></ul>')}</div>`);
add(B, 'Paso 2: identificar las fuentes', R`${fish(['c (mg/L)', 'resultado'], [{ up: 1, x: 170, c: 'var(--fb)', t: 'Pureza P', items: ['certificado'] }, { up: 0, x: 170, c: 'var(--ft)', t: 'Masa m', items: ['calibración balanza', 'repetibilidad'] }, { up: 1, x: 440, c: 'var(--fs)', t: 'Volumen V', items: ['calibración matraz', 'repetibilidad de llenado', 'temperatura'] }])}<p class="note">Diagrama de causa y efecto: cada «espina» es una magnitud de la ecuación y sus ramas, las fuentes que aportan incertidumbre.</p>`);
add(B, 'Paso 3: cuantificar cada fuente', R`<div class="cols c2 top">${cd('c', 'Tipo A', 'Se calcula con un <b>análisis estadístico de una serie de mediciones</b> repetidas.<br><br>Ejemplo: la repetibilidad de \\(n\\) lecturas.', 1.95)}${cd('t', 'Tipo B', 'Se obtiene de <b>otra información</b>: certificados de calibración, tolerancias del fabricante, datos de la bibliografía, experiencia.<br><br>Ejemplo: «matraz de 100 mL, ±0,08 mL».', 1.95)}</div><p class="lead nj sm" style="margin-top:1.4cqw">En ambos casos el resultado es una <b>incertidumbre estándar</b> \(u\): se expresa como una desviación estándar.</p>`);
add(C, 'Tipo A: a partir de una serie de medidas', R`<div class="cols c2 top"><div>${lead('Con \\(n\\) repeticiones, la incertidumbre del <b>promedio</b> es la desviación estándar del promedio:', 1.95)}${eq(String.raw`u(\bar{x})=\frac{s}{\sqrt{n}}`, 2.6)}</div><div>${tbl(['Lectura', 'c (mg/L)'], [['1', '10,2'], ['2', '10,4'], ['3', '10,1'], ['4', '10,3'], ['5', '10,0']], 'num xs')}<p class="lead nj sm" style="font-size:1.8cqw;margin-top:.8cqw">\(\bar{x}=10{,}20\) mg/L; \(s=0{,}16\) mg/L (0,158 sin redondear)</p>${eq(String.raw`u=\frac{s}{\sqrt{5}}=0{,}071\ \mathrm{mg/L}`, 1.9)}</div></div>`);
add(C, 'Tipo B: distribuciones de probabilidad', R`${dists()}<p class="note">\(a\) es el semiancho del intervalo (±a) que informa el certificado o el fabricante.</p>`);
add(C, 'Cómo elegir la distribución', R`<div class="cols c3 top">${cd('c', 'Rectangular', 'Solo se conocen los <b>límites</b> (±a), sin más datos. Es la opción por defecto.<br>\\(u=a/\\sqrt{3}\\)', 1.75)}${cd('t', 'Triangular', 'Los valores cercanos al centro son más probables. Se usa para el <b>material volumétrico</b> aforado.<br>\\(u=a/\\sqrt{6}\\)', 1.75)}${cd('p', 'Normal', 'El certificado informa \\(U\\) con un factor \\(k\\) (por ejemplo, ±0,0004 g con \\(k=2\\)).<br>\\(u=U/k\\)', 1.75)}</div>`);
add(C, 'Ejemplos de conversión a incertidumbre estándar', R`${tbl(['Fuente', 'Dato', 'Distribución', 'u'], [['Matraz de 100 mL', '±0,08 mL', 'triangular', '0,033 mL'], ['Pipeta de 10 mL', '±0,02 mL', 'triangular', '0,0082 mL'], ['Bureta', '±0,03 mL', 'triangular', '0,012 mL'], ['Balanza (certificado)', '±0,0004 g, k = 2', 'normal', '0,00020 g'], ['Pureza del patrón', '99,95 ± 0,05 %', 'rectangular', '0,029 %'], ['Patrón 0,1000 M', '±0,0002 M', 'rectangular', '0,00012 M']], 'num xs')}<p class="note">Estos datos se usan en los ejemplos 1 y 3.</p>`);

add(D, 'Incertidumbre estándar relativa', R`<div class="cols c2 top"><div>${lead('Al combinar magnitudes en un producto o cociente conviene usar la incertidumbre <b>relativa</b>:', 1.95)}${eq(String.raw`u_{rel}(x)=\frac{u(x)}{x}`, 2.6)}</div>${cd('c', 'Ejemplo', 'Matraz de \\(V=100{,}0\\) mL con \\(u=0{,}033\\) mL:<br>\\(u_{rel}=\\dfrac{0{,}033}{100{,}0}=3{,}3\\times10^{-4}\\)<br>(o 0,033 %).', 1.9)}</div>`);
add(D, 'Reglas de combinación', R`<div class="cols c2 top">${cd('c', 'Suma o resta: \\(y=a+b\\) o \\(y=a-b\\)', eq(String.raw`u_c(y)=\sqrt{u^2(a)+u^2(b)}`, 2) + '<p style="font-size:1.8cqw;margin:0">Se combinan las incertidumbres <b>absolutas</b>.</p>', 1.9)}${cd('t', 'Producto o cociente: \\(y=\\dfrac{a\\cdot b}{c}\\)', eq(String.raw`u_{rel}(y)=\sqrt{u_{rel}^2(a)+u_{rel}^2(b)+u_{rel}^2(c)}`, 1.7) + '<p style="font-size:1.8cqw;margin:0">Se combinan las incertidumbres <b>relativas</b>.</p>', 1.9)}</div><p class="note">Se suman los cuadrados («en cuadratura»): es poco probable que todas las fuentes se desvíen a la vez en el mismo sentido.</p>`);
add(D, 'Un ejemplo numérico de la regla', R`<div class="cols c2 top"><div>${lead('Un resultado depende de dos factores independientes con incertidumbres relativas de <b>0,30 %</b> y <b>0,40 %</b>.', 1.95)}${eq(String.raw`u_{rel}=\sqrt{0{,}30^2+0{,}40^2}`, 2)}${eq(String.raw`u_{rel}=0{,}50\ \%`, 2)}</div>${cd('p', 'Observación', 'La suma directa daría 0,70 %. Al combinar en cuadratura, <b>la fuente mayor domina</b>: una incertidumbre pequeña apenas modifica el total.', 1.9)}</div>`);
add(D, 'Incertidumbre expandida', R`<div class="cols c2 top"><div>${lead('Para dar un intervalo con alta confianza se multiplica la incertidumbre combinada por un <b>factor de cobertura</b> \\(k\\):', 1.95)}${eq(String.raw`U=k\cdot u_c`, 3)}${ul(['En la práctica, \\(k=2\\), que corresponde a una confianza de aproximadamente <b>95 %</b>.', 'Con \\(k=3\\) la confianza es de casi 99 %.'], 1.85)}</div><div>${campana()}</div></div>`);
add(D, 'Cómo se lee el resultado final', R`${resu()}<p class="lead nj sm" style="margin-top:.6cqw">Se informa \(y\pm U\). La incertidumbre estándar \(u_c\) cubre solo un 68 %; \(U\) con \(k=2\) cubre alrededor de 95 %.</p>`);

add(E, 'Ejemplo 1: dilución de un patrón', R`<div class="cols c2 top"><div>${lead('Se toman <b>10,00 mL</b> de un patrón de HCl <b>0,1000 M</b> (±0,0002 M) con pipeta aforada y se llevan a <b>100,0 mL</b> en un matraz.', 1.95)}${eq(String.raw`c_f=\frac{c_0\cdot V_t}{V_M}`, 2)}${eq(String.raw`c_f=0{,}01000\ \mathrm{M}`, 2)}</div>${cd('c', 'Fuentes de incertidumbre', '<ul class="ul xs" style="font-size:1.85cqw"><li>\\(c_0\\): concentración del patrón</li><li>\\(V_t\\): pipeta de 10 mL</li><li>\\(V_M\\): matraz de 100 mL</li></ul>', 1.9)}</div>`);
add(E, 'Ejemplo 1: incertidumbres estándar', R`${tbl(['Magnitud', 'Valor', 'Dato', 'u', 'u relativa'], [['\\(c_0\\)', '0,1000 M', '±0,0002 M (rect.)', '0,00012 M', '1,2×10⁻³'], ['\\(V_t\\)', '10,00 mL', '±0,02 mL (triang.)', '0,0082 mL', '8,2×10⁻⁴'], ['\\(V_M\\)', '100,0 mL', '±0,08 mL (triang.)', '0,033 mL', '3,3×10⁻⁴']], 'num xs')}<p class="note">Rectangular: \(a/\sqrt{3}\). Triangular: \(a/\sqrt{6}\). Es un producto y un cociente: se combinan las incertidumbres relativas.</p>`);
add(E, 'Ejemplo 1: combinación y resultado', R`${eq(String.raw`u_{rel}=\sqrt{(1{,}2\cdot10^{-3})^2+(8{,}2\cdot10^{-4})^2+(3{,}3\cdot10^{-4})^2}=1{,}5\cdot10^{-3}`, 1.7)}<div class="cols c2 top"><div>${eq(String.raw`u_c=0{,}01000\cdot1{,}5\cdot10^{-3}=1{,}5\cdot10^{-5}\ \mathrm{M}`, 1.35)}${eq(String.raw`U=2\cdot u_c=2{,}9\cdot10^{-5}\ \mathrm{M}`, 1.8)}</div>${cd('p', 'Resultado', '\\(c_f=(1{,}0000\\pm0{,}0029)\\times10^{-2}\\ \\mathrm{M}\\)<br>(\\(k=2\\), confianza ≈ 95 %).<br><span style=\"font-size:.8em\">\\(U\\) calculada sin redondear \\(u_c\\).</span>', 1.9)}</div>`);
add(E, 'Ejemplo 1: ¿qué fuente pesa más?', R`${barras([['Concentración del patrón', 63, 'var(--fb)'], ['Pipeta de 10 mL', 32, 'var(--ft)'], ['Matraz de 100 mL', 5, 'var(--fp)']])}<p class="lead nj sm" style="margin-top:.4cqw">Porcentaje de la varianza combinada. Mejorar la pipeta o el patrón reduce \(U\); el matraz casi no influye.</p>`);

add(E, 'Ejemplo 1b: ¿10 en 100 o 5 en 50?', R`<div class="cols c2 top"><div>${lead('Una dilución <b>1:10</b> puede hacerse con distinto material. ¿Cuál da un factor de dilución más preciso?', 1.9)}${eq(String.raw`F=\frac{V_M}{V_t}=10`, 2.4)}<p class="lead nj sm" style="font-size:1.8cqw">Opción A: pipeta de 10 mL y matraz de 100 mL.<br>Opción B: pipeta de 5 mL y matraz de 50 mL.</p></div><div>${tbl(['Material', 'Dato', 'u', 'u relativa'], [['Pipeta 10 mL', '±0,02 mL', '0,0082 mL', '8,2×10⁻⁴'], ['Matraz 100 mL', '±0,08 mL', '0,033 mL', '3,3×10⁻⁴'], ['Pipeta 5 mL', '±0,015 mL', '0,0061 mL', '1,2×10⁻³'], ['Matraz 50 mL', '±0,06 mL', '0,024 mL', '4,9×10⁻⁴']], 'num xs')}<p class="note">Todas triangulares: \(a/\sqrt{6}\).</p></div></div>`);
add(E, 'Ejemplo 1b: comparación de los factores de dilución', R`${eq(String.raw`u_{rel}(F)=\sqrt{u_{rel}^2(V_t)+u_{rel}^2(V_M)}`, 1.9)}<div class="cols c2 top">${cd('c', 'A: 10 mL en 100 mL', '\\(u_{rel}=\\sqrt{(8{,}2\\times10^{-4})^2+(3{,}3\\times10^{-4})^2}\\)<br>\\(u_{rel}=8{,}8\\times10^{-4}\\)<br>\\(u(F)=0{,}0088\\), \\(U=0{,}018\\)<br><b>F = 10,000 ± 0,018</b>', 1.75)}${cd('t', 'B: 5 mL en 50 mL', '\\(u_{rel}=\\sqrt{(1{,}2\\times10^{-3})^2+(4{,}9\\times10^{-4})^2}\\)<br>\\(u_{rel}=1{,}3\\times10^{-3}\\)<br>\\(u(F)=0{,}013\\), \\(U=0{,}026\\)<br><b>F = 10,000 ± 0,026</b>', 1.75)}</div><p class="note">Con el material de menor volumen la incertidumbre del factor es cerca de un 50 % mayor, sobre todo por la pipeta. Conviene diluir con los volúmenes mayores que el trabajo permita.</p>`);
add(F, 'Ejemplo 2: patrón de cadmio (Eurachem A1)', R`<div class="cols c2 top"><div>${lead('Se pesan <b>100,28 mg</b> de cadmio metálico (pureza <b>0,9999 ± 0,0001</b>) y se disuelven en un matraz de <b>100,0 mL</b>.', 1.9)}${eq(String.raw`c=\frac{m\cdot P}{V}\cdot1000`, 1.9)}${eq(String.raw`c=1002{,}7\ \mathrm{mg/L}`, 1.9)}</div>${cd('c', 'Incertidumbres estándar', '<ul class="ul xs" style="font-size:1.8cqw"><li>\\(P\\): \\(0{,}0001/\\sqrt{3}=0{,}000058\\) (rect.)</li><li>\\(m\\): \\(u=0{,}050\\) mg (balanza)</li><li>\\(V\\): tres contribuciones (siguiente diapositiva)</li></ul>', 1.8)}</div>${fuente}`);
add(F, 'Ejemplo 2: incertidumbre del volumen', R`${tbl(['Contribución', 'Dato', 'u (mL)'], [['Calibración del matraz', '±0,1 mL, triangular: \\(0{,}1/\\sqrt{6}\\)', '0,041'], ['Repetibilidad del llenado', 's de 10 llenados y pesadas', '0,020'], ['Temperatura', '±4 °C × 2,1×10⁻⁴ °C⁻¹ × 100 mL = 0,084 mL, rect.', '0,048']], 'num xs')}${eq(String.raw`u(V)=\sqrt{0{,}041^2+0{,}020^2+0{,}048^2}=0{,}066\ \mathrm{mL}\qquad u_{rel}(V)=6{,}6\cdot10^{-4}`, 1.8)}`);
add(F, 'Ejemplo 2: combinación y resultado', R`<div class="cols c2 top"><div>${tbl(['Magnitud', 'u relativa'], [['Pureza \\(P\\)', '5,8×10⁻⁵'], ['Masa \\(m\\)', '5,0×10⁻⁴'], ['Volumen \\(V\\)', '6,6×10⁻⁴']], 'num xs')}${eq(String.raw`u_{rel}=8{,}3\cdot10^{-4}`, 1.9)}</div><div>${eq(String.raw`u_c=1002{,}7\cdot8{,}3\cdot10^{-4}=0{,}84\ \mathrm{mg/L}`, 1.4)}${eq(String.raw`U=2\cdot u_c=1{,}7\ \mathrm{mg/L}`, 1.8)}${cd('p', 'Resultado', '\\(c=1002{,}7\\pm1{,}7\\ \\mathrm{mg/L}\\) (\\(k=2\\)). La pureza casi no aporta; domina el <b>volumen</b>.', 1.8)}</div></div><p class="note">\(u_{rel}=\sqrt{(5{,}8\cdot10^{-5})^2+(5{,}0\cdot10^{-4})^2+(6{,}6\cdot10^{-4})^2}\). La guía redondea pasos intermedios y informa \(U=1{,}8\) mg/L.</p>`);

add(G, 'Ejemplo 3: estandarización de NaOH con biftalato', R`<div class="cols c2 top"><div>${lead('Se pesan <b>0,5105 g</b> de biftalato de potasio (KHP, <b>99,95 ± 0,05 %</b>, \\(M=204{,}22\\) g/mol) y se valoran con NaOH. Gasto, 5 repeticiones: 25,18; 25,22; 25,20; 25,19; 25,21 mL.', 1.8)}${eq(String.raw`c=\frac{1000\cdot m\cdot P}{M\cdot V}`, 1.9)}${eq(String.raw`c=0{,}09915\ \mathrm{M}`, 1.9)}</div>${cd('c', 'Dos enfoques', '<ul class="ul xs" style="font-size:1.8cqw"><li><b>A. Tradicional:</b> solo la repetibilidad del gasto, con \\(t\\cdot s/\\sqrt{n}\\).</li><li><b>B. Propagación:</b> todas las fuentes (masa, pureza, bureta y temperatura) combinadas.</li></ul>', 1.8)}</div><p class="note">Ejemplo simplificado: se desprecia la incertidumbre de \(M\) y la del punto final. Gasto, 5 repeticiones.</p>`);
add(G, 'Ejemplo 3A: cinco concentraciones', R`<div class="cols c2 top"><div>${lead('Enfoque <b>tradicional</b>: con cada gasto se calcula una concentración, con \\(m\\), \\(P\\) y \\(M\\) fijos.', 1.9)}${eq(String.raw`c_i=\frac{1000\cdot m\cdot P}{M\cdot V_i}`, 2)}<p class="lead nj sm" style="font-size:1.8cqw">Se trata el <b>componente aleatorio</b>: la dispersión de los resultados obtenidos al repetir la valoración.</p></div><div>${tbl(['Repetición', '\\(V_i\\) (mL)', '\\(c_i\\) (mol/L)'], [['1', '25,18', '0,09923'], ['2', '25,22', '0,09907'], ['3', '25,20', '0,09915'], ['4', '25,19', '0,09919'], ['5', '25,21', '0,09911']], 'num xs')}</div></div>`);
add(G, 'Ejemplo 3A: incertidumbre por repetibilidad', R`<div class="cols c2 top"><div>${eq(String.raw`\bar{c}=0{,}099147\ \mathrm{M}`, 1.5)}${eq(String.raw`s=6{,}2\cdot10^{-5}\ \mathrm{M}`, 1.5)}${eq(String.raw`U=\frac{t\cdot s}{\sqrt{n}}`, 1.4)}${eq(String.raw`U=\frac{2{,}776\cdot s}{\sqrt{5}}=7{,}7\cdot10^{-5}\ \mathrm{M}`, 1.3)}</div>${cd('p', 'Resultado', '\\(c=0{,}099147\\pm0{,}000077\\ \\mathrm{mol/L}\\)<br>(95 %, \\(t=2{,}776\\) para 4 grados de libertad).<br><br>Es un intervalo de confianza del promedio: solo contiene el efecto de la <b>repetibilidad</b>.', 1.8)}</div>`);
add(G, 'Ejemplo 3B: incertidumbres estándar', R`${tbl(['Magnitud', 'Valor', 'Cálculo de u', 'u', 'u relativa'], [['\\(m\\)', '0,5105 g', 'certificado, k = 2', '0,00020 g', '3,9×10⁻⁴'], ['\\(P\\)', '0,9995', '\\(0{,}0005/\\sqrt{3}\\)', '0,00029', '2,9×10⁻⁴'], ['\\(V\\) (Tipo A)', '25,20 mL', '\\(s/\\sqrt{n}\\), \\(s=0{,}016\\) mL', '0,0071 mL', '—'], ['\\(V\\) (calibración)', '—', '\\(0{,}03/\\sqrt{6}\\)', '0,012 mL', '—'], ['\\(V\\) (temperatura)', '±3 °C', '\\(25{,}20\\cdot2{,}1\\cdot10^{-4}\\cdot3/\\sqrt{3}\\)', '0,0092 mL', '—'], ['\\(V\\) (total)', '25,20 mL', '\\(\\sqrt{0{,}0071^2+0{,}012^2+0{,}0092^2}\\)', '0,017 mL', '6,7×10⁻⁴']], 'num xs')}<p class="note">Temperatura: dilatación del agua, 2,1×10⁻⁴ °C⁻¹ (la del vidrio se desprecia); distribución rectangular.</p>`);
add(G, 'Ejemplo 3B: combinación y resultado', R`${eq(String.raw`u_{rel}=\sqrt{(3{,}9\cdot10^{-4})^2+(2{,}9\cdot10^{-4})^2+(6{,}7\cdot10^{-4})^2}=8{,}3\cdot10^{-4}`, 1.7)}<div class="cols c2 top"><div>${eq(String.raw`u_c=0{,}09915\cdot8{,}3\cdot10^{-4}=8{,}2\cdot10^{-5}\ \mathrm{M}`, 1.5)}${eq(String.raw`U=2\cdot u_c=1{,}6\cdot10^{-4}\ \mathrm{M}`, 1.8)}</div>${cd('p', 'Resultado', '\\(c_{\\mathrm{NaOH}}=0{,}09915\\pm0{,}00016\\ \\mathrm{mol/L}\\)<br>(\\(k=2\\), confianza ≈ 95 %).', 1.9)}</div>`);
add(G, 'Ejemplo 3B: contribuciones', R`${barras([['Calibración de la bureta', 35, 'var(--fs)'], ['Masa de KHP', 22, 'var(--fb)'], ['Temperatura', 19, 'var(--ft)'], ['Pureza del KHP', 12, 'var(--fp)'], ['Repetibilidad del gasto', 12, 'var(--fg)']])}<p class="lead nj sm" style="margin-top:.4cqw">El volumen (calibración, temperatura y repetibilidad) suma casi dos tercios: una bureta de mejor clase y trabajar a temperatura controlada son lo que más reduce \(U\).</p>`);

add(G, 'Ejemplo 3: comparación de los dos enfoques', R`${tbl(['Enfoque', 'Qué incluye', 'Resultado (mol/L)'], [['A. Tradicional', 'Solo la repetibilidad del gasto', '0,099147 ± 0,000077'], ['B. Propagación', 'Masa, pureza y bureta (calibración, repetibilidad y temperatura)', '0,09915 ± 0,00016']], 'xs')}<p class="lead nj sm" style="margin-top:1.4cqw">El enfoque B da una incertidumbre mayor porque incluye fuentes que no se ven al repetir la valoración (como la calibración de la balanza y de la bureta, y la temperatura). El enfoque A <b>subestima</b> \(U\) si esas fuentes importan.</p>`);
add(H, 'Cómo informar el resultado', R`<div class="cols c2 top">${cd('c', 'Qué se informa', '<ul class="ul xs" style="font-size:1.85cqw"><li>El <b>resultado</b> con sus unidades.</li><li>La <b>incertidumbre expandida</b> \\(U\\).</li><li>El <b>factor de cobertura</b> \\(k\\) y el nivel de confianza.</li></ul>', 1.85)}${cd('t', 'Cifras significativas', '<ul class="ul xs" style="font-size:1.85cqw"><li>\\(U\\) con <b>dos</b> cifras significativas.</li><li>El resultado se redondea al <b>mismo decimal</b> que \\(U\\).</li></ul>', 1.85)}</div>${cd('p', 'Ejemplo de redacción', '«\\(c=0{,}09915\\pm0{,}00016\ \\mathrm{mol/L}\\). La incertidumbre expandida se calculó con \\(k=2\\), lo que corresponde a un nivel de confianza de aproximadamente 95 %.»', 1.85)}`);
add(H, 'Comparar el resultado con un límite', R`${limite()}<p class="lead nj sm" style="margin-top:.4cqw">Si el intervalo \(y\pm U\) queda <b>entero a un lado</b> del límite, se puede decidir. Si lo <b>cruza</b>, el resultado no es concluyente.</p>`);
add(H, 'Calcular con EstadisticApp', R`<div class="cols c2 top"><div>${lead('La herramienta <b>Incertidumbre</b> de EstadisticApp aplica la guía Eurachem/CITAC y el GUM: se cargan las fuentes, se combinan y se obtiene \\(U\\) con el aporte de cada una.', 1.95)}<p style="margin-top:1.6cqw"><a class="lnk" href="${EST}" target="_blank" rel="noopener">Abrir la herramienta</a></p></div>${cd('c', 'Para practicar', 'Repetir con la herramienta los ejemplos 1 a 3 de esta clase y comprobar que se obtienen los mismos valores de \\(u_c\\) y \\(U\\).', 1.9)}</div>`);

quiz(Q, [
  [R`Un certificado indica que un matraz tiene un volumen de ±0,10 mL, sin más información. Tratándolo como distribución rectangular, \(u\) vale:`, ['0,058 mL', '0,10 mL', '0,041 mL', '0,20 mL'], 0, R`En una distribución rectangular \(u=a/\sqrt{3}=0{,}10/1{,}732=0{,}058\) mL.`],
  [R`Un resultado es el cociente de dos magnitudes con incertidumbres relativas de 0,30 % y 0,40 %. La incertidumbre relativa combinada es:`, ['0,50 %', '0,70 %', '0,10 %', '1,2 %'], 0, R`Se combinan en cuadratura: \(\sqrt{0{,}3^2+0{,}4^2}=0{,}50\) %, y no 0,70 % como daría la suma directa.`],
  [R`Una valoración tiene \(u_c=0{,}000070\) M. La incertidumbre expandida con \(k=2\) es:`, ['0,00014 M', '0,000070 M', '0,00035 M', '0,000035 M'], 0, R`\(U=k\cdot u_c=2\cdot0{,}000070=0{,}00014\) M, con una confianza de aproximadamente 95 %.`],
  [R`Un resultado de 9,80 ± 0,60 mg/L (\(k=2\)) se compara con un límite de 10,0 mg/L. La conclusión correcta es:`, ['No es concluyente: el intervalo 9,20–10,40 incluye el límite', 'Cumple, porque 9,80 es menor que 10,0', 'No cumple, porque 10,40 es mayor que 10,0', 'Cumple, porque la incertidumbre es menor que el resultado'], 0, R`El intervalo \(9{,}80\pm0{,}60\) cruza el límite de 10,0 mg/L, así que no se puede afirmar ni que cumple ni que no cumple.`]
]);
resumen(K, [
  ['Resumen: conceptos', [['Incertidumbre', 'Parámetro que caracteriza la dispersión de los valores razonables del mensurando. No es el error.'], ['Cuatro pasos', 'Mensurando, fuentes (causa y efecto), cuantificar y combinar.'], ['Tipo A y B', 'A: estadística de repeticiones, \\(s/\\sqrt{n}\\). B: certificados y especificaciones, con \\(a/\\sqrt{3}\\), \\(a/\\sqrt{6}\\) o \\(U/k\\).']]],
  ['Resumen: cálculo e informe', [['Combinar', 'Suma y resta: incertidumbres absolutas en cuadratura. Producto y cociente: relativas en cuadratura.'], ['Expandir', '\\(U=k\\cdot u_c\\), con \\(k=2\\) para ≈ 95 % de confianza.'], ['Informar', 'Resultado ± \\(U\\), con \\(k\\), dos cifras significativas en \\(U\\); compararlo con límites mirando el intervalo.']]]
]);
refs(['Ellison, S. L. R.; Williams, A. (eds.). <i>Quantifying Uncertainty in Analytical Measurement</i>, guía Eurachem/CITAC CG 4, 3.ª ed., 2012. Existe edición en español.', 'JCGM 100:2008. <i>Evaluation of measurement data: Guide to the expression of uncertainty in measurement</i> (GUM).', 'JCGM 200:2012. <i>International vocabulary of metrology</i> (VIM), 3.ª ed.', 'Los ejemplos 2 (patrón de cadmio) y 3 (NaOH con biftalato) siguen el planteo de los ejemplos A1 y A2 de la guía, con datos simplificados.']);

window.CLASES = window.CLASES || {};
window.CLASES.t21 = { id: 't21', titulo: 'Teórico 19 · Introducción al cálculo de incertidumbre analítica', slides: S };
})();
