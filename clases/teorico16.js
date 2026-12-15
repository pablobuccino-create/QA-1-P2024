/* Clase Teórico 16: Instrumentación espectrométrica.
   Basada en el PDF «QA 1 TQ 2026 - Teórico 17» del Dr. QF Pablo Buccino; texto reelaborado. Ecuaciones en LaTeX (MathJax); diagramas SVG. */
(function () {
const R = String.raw;
const tbl = (head, rows, cls) => `<table class="tbl ${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${(r.c || r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const eq = (tex, sz, cls) => `<div class="eq ${cls || ''}" style="font-size:${sz || 2.3}cqw">\\(\\displaystyle ${tex}\\)</div>`;
const cd = (k, h, body, fs) => `<div class="cd" data-k="${k}"><h4>${h}</h4><div${fs ? ` style="font-size:${fs}cqw"` : ''}>${body}</div></div>`;
const svg = (w, h, aria, inner, mw) => `<svg class="svgfig" style="width:100%;height:auto;max-height:none;display:block;margin:0 auto${mw ? ';max-width:' + mw + 'px' : ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${inner}</svg>`;
const tx = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" class="ct" text-anchor="${o.a || 'middle'}"${o.s ? ` style="font-size:${o.s}px${o.b ? ';font-weight:700' : ''}"` : ''}${o.f ? ` fill="${o.f}"` : ''}>${t}</text>`; };
const ln = (x1, y1, x2, y2, c, w, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || 'var(--ink)'}" stroke-width="${w || 2}"${d ? ` stroke-dasharray="${d}"` : ''} stroke-linecap="round"/>`;
const axes = (L, T, Rr, B, xl, yl) => `<path d="M${L} ${T}V${B}H${Rr}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + tx((L + Rr) / 2, B + 34, xl, { s: 15 }) + `<text transform="translate(${L - 30} ${(T + B) / 2}) rotate(-90)" text-anchor="middle" class="ct" style="font-size:15px">${yl}</text>`;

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
const cover = (n, h1, kicker) => add('', 'Portada', R`<div class="cover"><div><p class="ck">Química Analítica I · Curso teórico</p><h1>${h1}</h1><p class="cs">Teórico 12 · parte 2 de 2</p><p class="cl">Tecnólogo Químico · UTU – UdelaR – UTEC</p><p class="cl">Dr. QF Pablo Buccino</p></div>${window.__geo ? window.__geo(n) : ''}</div>`, { cover: 1 });
const agenda = items => add('', 'Contenido de la clase', `<ol class="agenda">${items.map(i => `<li>${i}</li>`).join('')}</ol>`);
const quiz = (sec, qs) => qs.forEach((q, i) => add(sec, `Pregunta ${i + 1} de ${qs.length}`, mcq(i + 1, q[0], q[1], q[2], q[3])));
const resumen = (sec, arr) => arr.forEach((r, i) => add(sec, r[0], `<div class="cols c3 top">${r[1].map((a, j) => cd(['c', 't', 'p'][j], a[0], a[1], 1.8)).join('')}</div>`));
const refs = items => add('', 'Referencias bibliográficas', `<ul class="ul sm">${items.map(i => `<li>${i}</li>`).join('')}</ul>`);
/* Curvas de titulación calculadas (balance de cargas) */
const KW = 1e-14;
const phSolve = g => { let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(Math.pow(10, -m)) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
const phAcid = (c, vb) => { const vt = c.Va + vb + (c.Vw || 0), na = c.Cb * vb / vt, ca = c.Ca * c.Va / vt, K = (c.pKas || []).map(p => Math.pow(10, -p));
  return phSolve(h => { let t = [1], s = 1; K.forEach((k, i) => { t.push(t[i] * k / h); s += t[i + 1]; }); let q = 0; t.forEach((x, i) => q += i * x / s); return h + na - KW / h - ca * q; }); };
const phBase = (c, va) => { const vt = c.Va + va + (c.Vw || 0), cl = c.Cb * va / vt, cbs = c.Ca * c.Va / vt, Ka = Math.pow(10, -c.pKa);
  return phSolve(h => h + cbs * h / (h + Ka) - KW / h - cl); };
const phSalt = (c, va) => { const vt = c.Va + va + (c.Vw || 0), cl = c.Cb * va / vt, ca = c.Ca * c.Va / vt, K = c.pKas.map(p => Math.pow(10, -p)), nmax = K.length;
  return phSolve(h => { let t = [1], s = 1; K.forEach((k, i) => { t.push(t[i] * k / h); s += t[i + 1]; }); let q = 0; t.forEach((x, i) => q += i * x / s); return c.na * ca + h - cl - KW / h - ca * q; }); };
const tcurve = (list, o) => {
  o = o || {}; const W = 640, H = o.H || 400, L = 62, Rr = W - 18, T = 16, B = H - 58, xm = o.xmax;
  const X = v => L + (Rr - L) * v / xm, Y = p => B - (B - T) * p / 14;
  let s = axes(L, T, Rr, B, o.xl || 'Volumen de valorante (mL)', 'pH');
  for (let p = 0; p <= 14; p += 2) s += tx(L - 10, Y(p) + 5, p, { a: 'end', s: 14 }) + ln(L, Y(p), Rr, Y(p), 'var(--line)', 1);
  for (let v = 0; v <= xm + 1e-9; v += o.xstep || xm / 4) s += tx(X(v), B + 20, +v.toFixed(2), { s: 14 });
  (o.bands || []).forEach(b => { s += `<rect x="${L}" y="${Y(b.hi)}" width="${Rr - L}" height="${Y(b.lo) - Y(b.hi)}" fill="${b.c || 'var(--fs)'}" fill-opacity=".5"/>` + tx(Rr - 6, Y(b.hi) + 16, b.t, { a: 'end', s: 13, b: 1 }); });
  list.forEach(c => { let d = ''; const n = 160; for (let i = 0; i <= n; i++) { const v = xm * i / n, p = Math.max(0, Math.min(14, c.salt ? phSalt(c, v) : c.base ? phBase(c, v) : phAcid(c, v))); d += (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(p).toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="${c.col || 'var(--a3)'}" stroke-width="3.5" stroke-linejoin="round"/>`; });
  (o.vlines || []).forEach(v => { s += ln(X(v), B, X(v), T, 'var(--ink)', 1.2, '5 5'); });
  (o.pts || []).forEach(p => { s += `<circle cx="${X(p.v)}" cy="${Y(p.ph)}" r="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>` + tx(X(p.v) + (p.dx || 12), Y(p.ph) + (p.dy || 5), p.t, { a: p.a || 'start', s: 14, b: 1 }); });
  (o.labels || []).forEach(l => { s += tx(X(l.v), Y(l.ph), l.t, { a: l.a || 'start', s: 14, b: 1, f: l.col }); });
  return svg(W, H, o.aria || 'Curva de titulación: pH en función del volumen de valorante', s, o.mw || 640);
};

const speciesAt = (K, h) => { let t = [1], s = 1; K.forEach((k, i) => { t.push(t[i] * k / h); s += t[i + 1]; }); return t.map(x => x / s); };
const alphaFig = (pKas, names, o) => { o = o || {}; const W = 640, H = 360, L = 62, Rr = W - 18, T = 16, B = H - 58, K = pKas.map(p => Math.pow(10, -p)), X = p => L + (Rr - L) * p / 14, Y = a => B - (B - T) * a;
  let s = axes(L, T, Rr, B, 'pH', 'Fracción molar α');
  for (let a = 0; a <= 1.001; a += .25) s += tx(L - 10, Y(a) + 5, a.toFixed(2).replace('.', ','), { a: 'end', s: 13 }) + ln(L, Y(a), Rr, Y(a), 'var(--line)', 1);
  for (let p = 0; p <= 14; p += 2) s += tx(X(p), B + 20, p, { s: 14 });
  let lastp = -9; pKas.forEach(p => { s += ln(X(p), B, X(p), T, 'var(--ink)', 1.2, '5 5'); if (p - lastp > 1.2) s += tx(X(p), T - 3, 'pKa ' + String(p).replace('.', ','), { s: 12 }); lastp = p; });
  const cols = ['var(--a3)', 'var(--a2)', 'var(--a6)', 'var(--a10)', 'var(--a4)']; const n = K.length + 1;
  for (let j = 0; j < n; j++) { let d = ''; for (let i = 0; i <= 140; i++) { const p = 14 * i / 140; d += (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(speciesAt(K, Math.pow(10, -p))[j]).toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="${cols[j % 5]}" stroke-width="3.5"/>`; const mid = j == 0 ? (pKas[0] - 1.8) : j == n - 1 ? (pKas[n - 2] + 1.8) : (pKas[j - 1] + pKas[j]) / 2; s += tx(X(Math.max(.8, Math.min(13.2, mid))), Y(.93) + (j % 2 ? 14 : 0), names[j], { s: 14, b: 1, f: cols[j % 5] }); }
  return svg(W, H, o.aria || 'Diagrama de distribución de especies en función del pH', s, o.mw || 640); };
const betaFig = (pKas, C, o) => { o = o || {}; const W = 640, H = 340, L = 62, Rr = W - 18, T = 16, B = H - 58, K = pKas.map(p => Math.pow(10, -p)), X = p => L + (Rr - L) * p / 14;
  const f = p => { const h = Math.pow(10, -p), a = speciesAt(K, h); let m1 = 0, m2 = 0; a.forEach((x, i) => { m1 += i * x; m2 += i * i * x; }); return 2.303 * (h + KW / h + C * (m2 - m1 * m1)); };
  let mx = 0; for (let i = 0; i <= 140; i++) { const p = 14 * i / 140; if (p > 1.5 && p < 12.5) mx = Math.max(mx, f(p)); } mx *= 1.15; const Y = b => B - (B - T) * Math.min(b, mx) / mx;
  let s = axes(L, T, Rr, B, 'pH', 'Capacidad amortiguadora β'); for (let p = 0; p <= 14; p += 2) s += tx(X(p), B + 20, p, { s: 14 });
  pKas.forEach(p => { s += ln(X(p), B, X(p), T, 'var(--ink)', 1.2, '5 5') + tx(X(p), T - 3, 'pKa ' + String(p).replace('.', ','), { s: 12 }); });
  let d = ''; for (let i = 0; i <= 280; i++) { const p = 14 * i / 280; d += (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(f(p)).toFixed(1); }
  s += `<path d="${d}" fill="none" stroke="var(--a3)" stroke-width="3.5"/>`;
  return svg(W, H, o.aria || 'Capacidad amortiguadora en función del pH', s, o.mw || 640); };

const axes2 = (L, T, Rr, B, xl, yl) => axes(L, T, Rr, B, xl, '').replace(/<text transform[^>]*><\/text>/, '') + `<text transform="translate(${L - 68} ${(T + B) / 2}) rotate(-90)" text-anchor="middle" class="ct" style="font-size:17px">${yl}</text>`;
const errFig = () => { const W = 640, H = 290, L = 150, Rr = W - 24, T = 12, B = H - 54, X = a => L + (Rr - L) * a / 2, Y = e => B - (B - T) * e / 12;
  let s = axes2(L, T, Rr, B, 'Absorbancia', 'Error relativo en C (%)'); for (let e = 0; e <= 12; e += 4) s += tx(L - 6, Y(e) + 5, e, { a: 'end', s: 16 }) + ln(L, Y(e), Rr, Y(e), 'var(--line)', 1);
  for (let a = 0; a <= 2; a += .5) s += tx(X(a), B + 21, a.toFixed(1).replace('.', ','), { s: 17 });
  const f = a => { const t = Math.pow(10, -a); return 100 * 0.434 * 0.005 / (t * a); }; let d = ''; for (let a = 0.06; a <= 2; a += .02) d += (d ? 'L' : 'M') + X(a).toFixed(1) + ' ' + Y(Math.min(f(a), 12)).toFixed(1); s += `<path d="${d}" fill="none" stroke="var(--a3)" stroke-width="3.5"/>`;
  s += ln(X(.434), Y(f(.434)), X(.434), B, 'var(--ink)', 1.5, '5 4') + `<circle cx="${X(.434)}" cy="${Y(f(.434))}" r="6.5" fill="var(--a6)"/>` + tx(X(.434) + 14, Y(5.6), 'mínimo: A = 0,434 (1,4 %)', { s: 17, b: 1, a: 'start' }) + tx(X(1.15), Y(8), 'con ΔT = 0,5 %', { s: 16, a: 'start' });
  return svg(W, H, 'Error relativo en la concentración según la absorbancia', s, 700); };
const A = 'Repaso y esquema', B = 'Fuentes y selectores', C = 'Cubetas y detectores', D = 'Diseño de espectrómetros', E = 'Aplicaciones UV-Vis', F = 'Espectroscopía IR', Q = 'Autoevaluación', K = 'Resumen';
cover(16, 'Instrumentación <em>espectrométrica</em><br><span style="font-size:.6em">Componentes, diseño y aplicaciones UV-Vis e IR</span>');
agenda(['Los cinco componentes de un espectrómetro', 'Fuentes de radiación y selectores de longitud de onda', 'Cubetas y detectores; ruido y error en la absorbancia', 'Equipos de simple y doble haz', 'Aplicaciones en UV-Visible: orgánicos, inorgánicos y mezclas', 'Introducción a la espectroscopía infrarroja']);

add(A, 'Repaso de la clase anterior', R`<div class="cols c2 top"><div>${ul(['Modelo cuántico: E = h·ν.', 'Emisión y absorción; relajación radiante y no radiante.', 'Luz poli y monocromática; color de las disoluciones.'], 1.55)}</div><div>${ul(['Transmitancia y absorbancia.', 'Ley de Bouguer–Lambert–Beer: A = ε·b·C, con ε = f(λ, disolvente, fase).', 'Desviaciones físicas, químicas e instrumentales.'], 1.55)}</div></div>`);
add(A, 'Cinco componentes fundamentales', R`${chips(['1. Fuente estable de energía radiante', '2. Selector de longitud de onda', '3. Contenedor de muestra', '4. Detector (transductor)', '5. Procesamiento y lectura'], 3)}${note('Es el esquema común a la espectrometría de absorción molecular en IR, visible y UV.')}`);

add(B, 'Requisitos de una fuente', R`<div class="cols c2 top"><div>${ul(['Haz de potencia suficiente.', 'Intensidad estable durante tiempos razonables.'], 1.8)}</div><div>${cd('c', 'Dos tipos', ul(['<b>Continuas:</b> espectro de emisión continuo.', '<b>Lineales:</b> pocas líneas espectrales, bandas muy estrechas.'], 1.55))}</div></div>`);
add(B, 'Fuentes continuas habituales', R`${tbl(['Fuente', 'Región', 'Uso típico'], [['Lámpara de deuterio', 'UV (≈ 190–400 nm)', 'Medidas en el ultravioleta'], ['Lámpara de tungsteno-halógeno', 'Visible e IR cercano (≈ 350–2500 nm)', 'Medidas en el visible'], ['Lámpara de arco de xenón', 'UV-Visible, intensa', 'Fluorescencia y equipos de mayor potencia']], 'si')}${note('Valores aproximados; muchos equipos combinan una lámpara de deuterio y una de tungsteno con cambio automático.')}`);
add(B, 'Selector de longitud de onda', R`<div class="cols c2 top"><div>${ul(['Descompone la radiación policromática de la fuente.', 'Aísla una banda pequeña que se considera “monocromática”.', 'A menor ancho de banda, mayor monocromaticidad.'], 1.6)}</div><div>${cd('c', 'Por qué importa', 'De la banda depende que se cumpla la ley de Beer y también la selectividad y la sensibilidad del método.', 1.55)}</div></div>`);
add(B, 'Selectividad y sensibilidad: elegir λ', R`<div class="cols c2 top">${cd('c', 'Selectividad', 'Medir en una λ donde el analito absorba fuerte y las interferencias, no.', 1.6)}${cd('p', 'Sensibilidad', 'Medir donde ε sea lo más alta posible, sin perder linealidad ni exactitud: se refleja en la pendiente de la curva.', 1.5)}</div>`);
add(B, 'Monocromadores', R`<div class="cols c2 top">${cd('c', 'De prisma', 'Dispersa la luz por refracción.', 1.7)}${cd('p', 'De rejilla de reflexión', 'Dispersa por difracción en una rejilla; es el más común hoy.', 1.7)}</div>${note('El nombre viene de “mono” (uno) y “chromos” (color).')}`);
add(B, 'Rendijas y ancho de banda', R`<div class="cols c2 top"><div>${ul(['Una ranura estrecha reduce el ancho de banda efectivo.', 'También disminuye la potencia del haz emergente.', 'El ancho de banda mínimo práctico está limitado por la sensibilidad del detector.'], 1.6)}</div><div>${note('Siempre hay un compromiso entre pureza espectral y señal disponible.')}</div></div>`);
add(B, 'Filtros', R`<div class="cols c2 top">${cd('c', 'De absorción', ul(['Más económicos; vidrios coloreados.', 'Anchos de banda de 30 a 250 nm.', 'Para medidas a λ fija.'], 1.5))}${cd('p', 'De interferencia', ul(['Basados en interferencia óptica.', 'Bandas más estrechas: 5 a 20 nm.', 'Comunes en medidas de absorción.'], 1.5))}</div>${note('Los equipos que usan filtros se llaman filtrofotómetros.')}`);

add(C, 'Cubetas', R`${tbl(['Material', 'Intervalo útil (nm)'], [['Cuarzo', 'Desde el UV (menos de 350 nm) hasta el visible'], ['Vidrio de silicato', '375 – 2000'], ['Poliestireno (PS) óptico', '340 – 900'], ['Polimetacrilato (PMMA) óptico', '300 – 900']], 'si')}${note('Valores típicos; el material debe ser transparente en la región de trabajo. Se toman por las caras no ópticas y se secan al aire.')}`);
add(C, 'Detectores: transductores', R`<div class="cols c2 top"><div>${lead('Un detector convierte la energía radiante en una señal eléctrica proporcional a la intensidad de la luz.', 1.55)}</div><div>${cd('c', 'Un buen detector', ul(['Responde rápido a bajos niveles de energía en un amplio rango de λ.', 'Da una señal fácil de amplificar.', 'Sin ruido eléctrico.'], 1.4))}</div></div>`);
add(C, 'Señal y ruido', R`<div class="cols c2 top"><div>${lead('El <b>ruido</b> son las fluctuaciones de la señal: el resultado de muchas variables aleatorias no controladas, del instrumento y del sistema químico. Limita la precisión.', 1.5)}</div><div>${cd('c', 'Relación señal/ruido (S/R)', 'Parámetro de mérito. Se mejora con filtrado, suavizado, promediado o transformada de Fourier.', 1.5)}</div></div>`);
add(C, 'El error según la absorbancia', R`${errFig()}${note('Con una incertidumbre fija en T, el error relativo en C es mínimo cerca de A = 0,434. Lo práctico: trabajar entre A ≈ 0,1 y 1.')}`);
add(C, 'Fototubos y fotomultiplicadores', R`<div class="cols c2 top"><div>${lead('Se basan en el <b>efecto fotoeléctrico</b>: los fotones que inciden sobre un metal u óxido liberan electrones y la corriente es proporcional al número de fotones.', 1.5)}</div><div>${cd('c', 'Fotomultiplicador (PMT)', ul(['Un fotocátodo emite electrones.', 'Una serie de dínodos los multiplica.', 'El ánodo recoge una corriente proporcional a la luz.'], 1.35))}</div></div>${note('A partir de un solo fotón se obtiene una gran cantidad de electrones: sensibilidad y rapidez muy altas.')}`);

add(D, 'Simple haz y doble haz', R`<div class="cols c2 top">${cd('c', 'Simple haz', 'Un único camino óptico: se mide primero la referencia (A = 0) y luego la muestra.', 1.55)}${cd('p', 'Doble haz', 'La luz pasa por la referencia y por la muestra; se compara P<sub>muestra</sub> con P<sub>referencia</sub>.', 1.55)}</div>${eq(String.raw`A=-\log\frac{P}{P_0}\approx-\log\frac{P_{muestra}}{P_{referencia}}`, 1.25)}`);
add(D, 'Doble haz en el espacio y en el tiempo', R`<div class="cols c2 top">${cd('c', 'En el espacio', 'Dos haces simultáneos con dos detectores: difícil igualarlos.', 1.6)}${cd('p', 'En el tiempo', 'Un solo detector que recibe alternadamente cada haz; es la modalidad preferida.', 1.6)}</div>`);
add(D, 'Ventajas y costo del doble haz', R`<div class="cols c2 top">${cd('c', 'Ventajas', ul(['Medidas más rápidas.', 'Compensa fluctuaciones de la fuente.', 'Compensa variaciones de la fuente con λ.'], 1.55))}${cd('p', 'Desventajas', ul(['Instrumentos más complejos.', 'Más costosos.'], 1.6))}</div>`);

add(E, 'Aplicaciones del UV-Visible', R`<div class="cols c2 top"><div>${ul(['<b>Amplia aplicabilidad:</b> inorgánicos, orgánicos y bioquímicos.', '<b>Alta sensibilidad:</b> detección típica de 10⁻⁴ a 10⁻⁵ M; hasta 10⁻⁷ M con mejoras.', '<b>Selectividad moderada a alta:</b> se elige λ para evitar interferencias.'], 1.45)}</div><div>${ul(['<b>Buena exactitud:</b> errores relativos de 1 a 5 %, reducibles con cuidados.', '<b>Compatibilidad:</b> se acopla con facilidad a HPLC.'], 1.45)}</div></div>`);
add(E, 'Moléculas orgánicas: cromóforos', R`<div class="cols c2 top"><div>${lead('Anillos aromáticos e insaturaciones (C=C, C=O, N=O, C=N, C≡N, N=N) tienen electrones fáciles de excitar con UV: son <b>cromóforos</b> (“portadores de color”).', 1.45)}</div><div>${cd('c', 'Conjugación', 'Cuantas más insaturaciones conjugadas, más se corre la absorción del UV hacia el visible.', 1.5)}</div></div>`);
add(E, 'Qué se analiza por UV-Vis orgánico', R`<div class="cols c2 top"><div>${ul(['Alimentos: cafeína, colorantes como la tartrazina.', 'Fármacos: ácido acetilsalicílico, paracetamol.', 'Vitaminas, como el acetato de vitamina A.'], 1.65)}</div><div>${ul(['Compuestos naturales y hormonas.', 'Toxinas y drogas de abuso.', 'Contaminantes orgánicos.'], 1.65)}</div></div>`);
add(E, 'Metales de transición', R`<div class="cols c2 top"><div>${lead('Sus electrones en orbitales <b>d</b> se excitan con facilidad y absorben en el visible: por eso sus iones son coloreados.', 1.55)}</div><div>${cd('c', 'El color depende de', ul(['El estado de oxidación.', 'Los ligandos que forman complejos.', 'El disolvente y el pH.'], 1.5))}</div></div>`);
add(E, 'Efecto de los ligandos: Ni(II)', R`${tbl(['Complejo', 'Ligando'], [['[Ni(H₂O)₆]²⁺', 'Agua'], ['[Ni(NH₃)₆]²⁺', 'Amoníaco'], ['[Ni(en)₃]²⁺', 'Etilendiamina'], ['[NiCl₄]²⁻', 'Cloruro']], 'si')}${note('El mismo ion, con distintos ligandos, absorbe en distinta λ y por eso cambia de color.')}`);
add(E, 'Complejos de transferencia de carga', R`<div class="cols c2 top"><div>${lead('Metales de transición con ligandos orgánicos que ceden electrones. Su ε supera los 10 000 L·mol⁻¹·cm⁻¹: <b>alta sensibilidad</b>.', 1.5)}</div><div>${eq(String.raw`\mathrm{Fe^{3+}}+\mathrm{SCN^-}\rightarrow\mathrm{Fe(SCN)^{2+}}\ \text{(rojo)}`, 1.15)}${eq(String.raw`\mathrm{Fe^{2+}}+3\,\mathrm{fen}\rightarrow\mathrm{Fe(fen)_3^{2+}}\ \text{(naranja)}`, 1.15)}${note('También: I₃⁻ con almidón forma un complejo azul.')}</div></div>`);
add(E, 'Desarrollo de color', R`<div class="cols c2 top"><div>${lead('Analitos que no absorben pueden determinarse haciéndolos reaccionar con un reactivo que genere un producto coloreado.', 1.55)}</div><div>${cd('c', 'Requisitos', 'La reacción debe ser <b>cuantitativa y selectiva</b>.', 1.5)}${note('Ejemplos: 1,10-fenantrolina, dietilditiocarbamato y difeniltiocarbazona.')}</div></div>`);
add(E, 'Mezclas de analitos', R`<div class="cols c2 top"><div>${lead('Si se cumple la ley de Beer, las absorbancias se suman. Con dos λ se plantea un sistema de dos ecuaciones.', 1.5)}</div><div>${eq(String.raw`\begin{aligned}A_{\lambda_1}&=\varepsilon_{M,1}\,b\,C_M+\varepsilon_{N,1}\,b\,C_N\\A_{\lambda_2}&=\varepsilon_{M,2}\,b\,C_M+\varepsilon_{N,2}\,b\,C_N\end{aligned}`, 1.4)}</div></div>`);
add(E, 'Ejemplo: dos absorbentes', R`<div class="cols c2 top"><div>${tbl(['', 'ε(λ₁)', 'ε(λ₂)'], [['M', '8,0×10³', '1,0×10³'], ['N', '2,0×10³', '6,0×10³']], 'si')}${note('b = 1,00 cm; A(λ₁) = 0,500 y A(λ₂) = 0,350.')}</div><div>${eq(String.raw`8000\,C_M+2000\,C_N=0{,}500`, 1.5)}${eq(String.raw`1000\,C_M+6000\,C_N=0{,}350`, 1.5)}${eq(String.raw`C_M=C_N=5{,}0\times10^{-5}\ \mathrm M`, 1.3)}</div></div>`);

add(F, 'La región infrarroja', R`<div class="cols c3 top">${cd('c', 'IR cercano', 'Sobretonos y combinaciones de vibraciones.', 1.55)}${cd('p', 'IR medio', 'La región más usada para identificar grupos funcionales.', 1.55)}${cd('t', 'IR lejano', 'Vibraciones de enlaces con átomos pesados y rotaciones.', 1.55)}</div>`);
add(F, 'Vibraciones moleculares', R`<div class="cols c2 top"><div>${lead('La radiación IR provoca transiciones entre estados vibracionales. Una molécula es como un conjunto de esferas unidas por resortes; cada vibración posible es un <b>modo</b>.', 1.45)}</div><div>${note('A mayor complejidad de la molécula, mayor cantidad de modos de vibración.')}</div></div>`);
add(F, 'Cada enlace, su propia absorción', R`${tbl(['Enlace o grupo', 'Número de onda aproximado (cm⁻¹)'], [['O–H (alcohol, ancho)', '3200 – 3600'], ['N–H', '3300 – 3500'], ['C–H alifático', '2850 – 3000'], ['C≡N', '2210 – 2260'], ['C=O', '1670 – 1780'], ['C=C', '1620 – 1680'], ['C–O', '1000 – 1300']], 'si')}${note('Valores orientativos; la posición exacta depende del entorno químico.')}`);
add(F, 'Usos del IR', R`<div class="cols c2 top"><div>${ul(['Identificar grupos funcionales.', 'Comparar el espectro con bases de datos y “huellas” de referencia.', 'Confirmar la identidad de materias primas.'], 1.55)}</div><div>${note('Existen bases de datos de espectros de libre acceso, como el NIST Chemistry WebBook.')}</div></div>`);

quiz(Q, [
  [R`¿Qué ventaja tiene un espectrómetro de doble haz?`, ['Compensa las fluctuaciones de la fuente de radiación', 'Es más simple y barato', 'No necesita detector', 'Elimina la necesidad de una referencia'], 0, R`Al comparar casi al mismo tiempo la muestra y la referencia se cancelan los cambios de la fuente; el costo es mayor complejidad.`],
  [R`Para medir en 280 nm en una cubeta, el material adecuado es:`, ['Cuarzo', 'Vidrio de silicato', 'Poliestireno', 'Cualquiera de los tres'], 0, R`El vidrio y el poliestireno absorben en esa región; el cuarzo es transparente en el UV.`],
  [R`Con \(\varepsilon_M=8{,}0\times10^3\) y \(\varepsilon_N=2{,}0\times10^3\) en \(\lambda_1\), una mezcla equimolar \(5{,}0\times10^{-5}\) M de ambos (b = 1 cm) da una absorbancia, a esa λ, de:`, ['0,500', '0,400', '0,100', '1,000'], 0, R`\(A=(8{,}0+2{,}0)\times10^3\cdot5{,}0\times10^{-5}=0{,}500\).`],
  [R`¿Qué tienen en común los cromóforos?`, ['Insaturaciones o anillos aromáticos con electrones fáciles de excitar', 'Son siempre iones metálicos', 'Son moléculas saturadas', 'No absorben en el UV'], 0, R`C=C, C=O, N=O, C≡N y los aromáticos absorben fuerte en el UV; la conjugación lo desplaza al visible.`]]);
resumen(K, [['Resumen: instrumentación', [['Componentes', 'Fuente, selector de λ, cubeta, detector y procesador de señal.'], ['Selectores', 'Monocromador (prisma o rejilla) o filtros; ancho de banda y potencia en compromiso.'], ['Diseño', 'Doble haz compensa la fuente, a mayor costo; trabajar con A entre 0,1 y 1.']]], ['Resumen: aplicaciones', [['Orgánicos', 'Cromóforos: aromáticos e insaturaciones; la conjugación corre λ hacia el visible.'], ['Inorgánicos', 'Metales d, complejos de transferencia de carga y desarrollo de color.'], ['IR', 'Vibraciones: cada grupo absorbe en una zona característica del número de onda.']]]]);
refs(['Skoog, D. A.; West, D. M.; Holler, F. J.; Crouch, S. R. <i>Fundamentos de química analítica</i>, 9.ª ed., cap. 23.', 'Skoog, D. A.; Holler, F. J.; Crouch, S. R. <i>Principios de análisis instrumental</i>, 7.ª ed., 2018, cap. 13 y 14.', 'NIST Chemistry WebBook (webbook.nist.gov).']);

window.CLASES = window.CLASES || {};
window.CLASES.t16 = { id: 't16', titulo: 'Teórico 12 · Instrumentación espectrométrica', slides: S };
})();
