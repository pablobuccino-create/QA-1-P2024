/* Clase Teórico 17: Trabajos especiales: fuentes de información y diagramación.
   Basada en el PDF «QA 1 TQ 2026 - Teórico 18» del Dr. QF Pablo Buccino; texto reelaborado. Ecuaciones en LaTeX (MathJax); diagramas SVG. */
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
const cover = (n, h1, kicker) => add('', 'Portada', R`<div class="cover"><div><p class="ck">Química Analítica I · Curso teórico</p><h1>${h1}</h1><p class="cs">Teórico ${n}</p><p class="cl">Tecnólogo Químico · UTU – UdelaR – UTEC</p><p class="cl">Dr. QF Pablo Buccino</p></div>${window.__geo ? window.__geo(n) : ''}</div>`, { cover: 1 });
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

const A = 'Diagramación previa', B = 'Fuentes de información', C = 'Normas técnicas', D = 'Dónde buscar', E = 'Adaptar el método', Q = 'Autoevaluación', K = 'Resumen';
cover(17, 'Trabajos <em>especiales</em><br><span style="font-size:.6em">Fuentes de información y diagramación del trabajo</span>');
agenda(['Qué se espera en la diagramación previa', 'Cómo se califica el trabajo especial', 'Clasificación de las fuentes de información', 'Normas técnicas y compendios', 'Bases de datos y confiabilidad de la información', 'Adaptar un método a mi laboratorio y a mi muestra']);

add(A, 'La propuesta de trabajo', R`<div class="cols c2 top"><div>${lead('Cada grupo llega a la clase de presentación con una propuesta basada en una <b>búsqueda bibliográfica seria</b>, hecha con anticipación.', 1.7)}</div><div>${cd('c', 'Importante', 'Esta instancia se califica también de forma individual.', 1.7)}</div></div>`);
add(A, 'Qué debe definir cada grupo (1)', R`<div class="cols c2 top"><div>${ul(['El <b>analito</b>, sus propiedades químicas y su contenido aproximado en la muestra.', 'Las propiedades fisicoquímicas de la <b>muestra</b> y, si hace falta, un tratamiento previo (¿afecta la recuperación del analito?).', 'Las posibles <b>interferencias</b> y cómo separarlas.'], 1.5)}</div><div>${ul(['Un <b>método analítico</b> tomado de la bibliografía y que corresponda a técnicas vistas en el curso.', 'Se priorizan los <b>métodos normalizados</b> (ISO, AOAC, USP, APHA, ASTM…).', 'Si existe una <b>regulación</b> para el contenido del analito (farmacopea, bromatología, ambiental…).'], 1.5)}</div></div>${note('Es una guía: sirve para ordenar la búsqueda.')}`);
add(A, 'Qué debe definir cada grupo (2)', R`<div class="cols c2 top"><div>${ul(['Instrumentos necesarios.', 'Patrones y estándares.', 'Reactivos, disolventes y disoluciones de trabajo: concentración, estandarización, conservación, seguridad y disposición final.'], 1.55)}</div><div>${ul(['Curvas de calibración necesarias y su rango de concentraciones.', 'Toma y tratamiento de la muestra.', 'Un <b>cronograma de trabajo</b>.'], 1.55)}</div></div>`);
add(A, 'Ejemplo de diagramación', R`${tbl(['Punto', 'Paracetamol en comprimidos (ejemplo)'], [['Analito y contenido', 'Paracetamol, unos 500 mg por comprimido'], ['Muestra y tratamiento', 'Pulverizar varios comprimidos, pesar, disolver y filtrar los excipientes insolubles'], ['Interferencias', 'Excipientes y colorantes: se elimina lo insoluble y se mide en una λ adecuada'], ['Método', 'Espectrofotometría UV con curva de calibración externa, según una monografía farmacopeica'], ['Patrón y reactivos', 'Patrón de paracetamol con su assay; disolvente de la monografía'], ['Regulación', 'Límites de contenido de la farmacopea']], 'si')}`);
add(A, 'Calificación del trabajo especial', R`<div class="cols c2 top"><div>${eq(String.raw`NF=0{,}4\,T+0{,}4\,P+0{,}2\,TE`, 1.2)}${note('Mínimo 6 en el TE. Aporta el 20 % de la ganancia del curso.')}</div><div>${tbl(['Componente', 'Puntos'], [['Diagramación y ejecución (promedio de la diagramación y el desempeño en las 3 clases prácticas)', '5'], ['Informe', '4'], ['Presentación', '3']], 'si')}</div></div>`);

add(B, 'Tres tipos de fuentes', R`<div class="cols c3 top">${cd('c', 'Primarias', 'Información <b>original</b>.', 1.7)}${cd('p', 'Secundarias', 'La <b>analizan, resumen o interpretan</b>.', 1.7)}${cd('t', 'Terciarias', 'La <b>compilan y sistematizan</b>.', 1.7)}</div>`);
add(B, 'Fuentes primarias', R`<div class="cols c2 top"><div>${ul(['Artículos en revistas arbitradas (Analytical Chemistry, Talanta, Analytica Chimica Acta, JAAS).', 'Tesis de posgrado.', 'Patentes y reportes técnicos originales.'], 1.6)}</div><div>${note('Un artículo arbitrado fue revisado por pares antes de publicarse; describe el trabajo experimental tal como lo hicieron sus autores.')}</div></div>`);
add(B, 'Fuentes secundarias y terciarias', R`<div class="cols c2 top">${cd('p', 'Secundarias', ul(['Libros de texto y manuales (Skoog, Harris, Christian).', 'Revisiones bibliográficas (review).'], 1.5))}${cd('t', 'Terciarias', ul(['Normas y métodos oficiales (ISO, AOAC, ASTM, USP, Codex, Standard Methods).', 'Enciclopedias y bases de datos (ScienceDirect, Scopus, SciELO).', 'Manuales de laboratorio y guías docentes.'], 1.4))}</div>`);
add(B, 'Cómo ubicar un artículo', R`<div class="cols c2 top"><div>${lead('Todo artículo tiene un identificador permanente: el <b>DOI</b>. Permite citarlo y encontrarlo sin ambigüedad.', 1.6)}</div><div>${note('Al reunir fuentes, anotar de inmediato autores, título, revista, año y DOI: facilita después la lista de referencias del informe.')}</div></div>`);

add(C, 'Qué es una norma técnica', R`<div class="cols c2 top"><div>${lead('Documento que establece requisitos, especificaciones, directrices o características para asegurar, de forma consistente, que un producto, proceso o servicio es adecuado a su uso.', 1.5)}</div><div>${ul(['Se establecen por <b>consenso</b> entre las partes interesadas.', 'Las aprueban organismos de normalización reconocidos.', 'Están disponibles al público.'], 1.5)}</div></div>`);
add(C, 'Características de una norma', R`${chips(['Consensuada', 'Exacta y no ambigua', 'Beneficiosa para la sociedad', 'Aprobada por organismos reconocidos', 'Disponible', 'De aplicación voluntaria u obligatoria'], 3)}`);
add(C, 'Compendios de métodos', R`${tbl(['Organismo', 'Enfoque'], [['AOAC International', 'Alimentos y sustancias en matrices de interés para la industria alimentaria, veterinaria, agricultura…'], ['ASTM International', 'Ensayos normalizados: materiales, agua, combustibles, etc.'], ['USP / Farmacopea Europea', 'Métodos analíticos para productos farmacéuticos'], ['Standard Methods (APHA–AWWA–WEF)', 'Métodos para aguas y aguas residuales'], ['ISO', 'Normas internacionales de múltiples sectores']], 'si')}`);
add(C, 'Elegir el compendio según la muestra', R`<div class="cols c2 top"><div>${chips(['Alimento: AOAC, Codex', 'Fármaco: USP, Farmacopea Europea', 'Agua: Standard Methods', 'Material o combustible: ASTM'], 2)}</div><div>${note('La norma indica el alcance (scope): a qué analitos, matrices y concentraciones se aplica. Es lo primero que hay que leer.')}</div></div>`);

add(D, 'Bases de datos y portales', R`${tbl(['Portal', 'Qué ofrece'], [['ScienceDirect', 'Artículos revisados por pares (Elsevier)'], ['ACS Publications', 'Artículos de química en inglés, de alta calidad'], ['SpringerLink', 'Libros y artículos sobre métodos analíticos'], ['Wiley Online Library', 'Incluye Journal of Separation Science y Electrophoresis'], ['SciELO', 'Acceso libre, artículos en español y portugués'], ['Google Scholar', 'Buscador académico general']], 'si')}${note('Algunas requieren acceso institucional, a través de la biblioteca universitaria.')}`);
add(D, 'Acceso a la información', R`<div class="cols c2 top"><div>${ul(['Usar el acceso institucional: biblioteca de la facultad y el portal Timbó.', 'Buscar versiones de acceso abierto (SciELO, repositorios institucionales).', 'Escribir a los autores, que suelen compartir sus trabajos.'], 1.6)}</div><div>${note('Conviene usar vías legales de acceso: son las que permiten citar la fuente sin problemas.')}</div></div>`);
add(D, 'Confiabilidad de la información', R`${tbl(['Nivel', 'Fuentes'], [['Alta', 'Normas y métodos oficiales; artículos revisados por pares en revistas de alto impacto; libros de texto, manuales y compendios universitarios'], ['Media (según el origen)', 'Tesis, monografías y otros trabajos académicos'], ['Baja: orientan, pero no se citan como fuente', 'Wikipedia, YouTube, foros, blogs, apuntes, informes de otros estudiantes, asistentes de IA']], 'si')}`);
add(D, 'Cómo usar fuentes de baja confiabilidad', R`<div class="cols c2 top"><div>${lead('Sirven para <b>orientarse</b>: entender un tema, encontrar términos y descubrir dónde buscar.', 1.7)}</div><div>${cd('p', 'Pero siempre se verifica', 'Todo dato, procedimiento o valor que se use en el trabajo debe confirmarse en una fuente de alta confiabilidad.', 1.55)}</div></div>`);

add(E, 'Adaptar el proceso', R`<div class="cols c2 top"><div>${lead('Las normas son la referencia más confiable, pero el analista las <b>adapta</b> a las condiciones reales del laboratorio y a su muestra.', 1.55)}</div><div>${ul(['Equipamiento disponible.', 'Matriz de la muestra.', 'Concentración esperada.', 'Interferencias.'], 1.6)}</div></div>`);
add(E, 'Preguntas para hacerse', R`<div class="cols c2 top"><div>${ul(['¿Tengo los instrumentos y reactivos que indica la norma?', '¿Qué estándares de referencia necesito?', '¿El alcance de la norma contempla mi muestra?'], 1.55)}</div><div>${ul(['¿En qué se diferencia mi matriz de la descrita en la norma?', '¿Puedo cuantificar el analito con exactitud en mi muestra?', '¿Hay interferencias? ¿Cuáles y cómo se eliminan?'], 1.55)}</div></div>`);
add(E, 'Validar y verificar un método', R`<div class="cols c2 top"><div>${cd('c', 'Definición', 'Demostrar con evidencia experimental que un método es adecuado para su propósito, y que sus resultados son confiables y reproducibles.', 1.45)}</div><div>${cd('p', 'Los métodos normalizados', 'No se validan: se <b>verifica</b> que su desempeño es adecuado en nuestro laboratorio.', 1.45)}</div></div>${note('En Química Analítica I no se realiza la validación; se estudia en el curso siguiente.')}`);
add(E, 'Parámetros que se evalúan', R`<div class="cols c2 top"><div>${ul(['<b>Veracidad:</b> cercanía del promedio a un valor de referencia.', '<b>Precisión:</b> variabilidad de los resultados.', '<b>Linealidad y rango de trabajo.</b>'], 1.55)}</div><div>${ul(['<b>Límite de detección (LOD) y de cuantificación (LOQ).</b>', '<b>Selectividad o especificidad:</b> cuantificar sin interferencias.', '<b>Robustez:</b> estabilidad frente a pequeñas variaciones.'], 1.55)}</div></div>`);

quiz(Q, [
  [R`Un artículo original publicado en una revista arbitrada es una fuente:`, ['Primaria', 'Secundaria', 'Terciaria', 'No confiable'], 0, R`Presenta información original y fue revisado por pares.`],
  [R`¿Cuál es la primera pregunta al elegir una norma para analizar mi muestra?`, ['Si su alcance (scope) contempla mi analito y mi matriz', 'Si el costo de la norma es bajo', 'Si fue publicada este año', 'Si la norma es de aplicación obligatoria'], 0, R`Si la muestra queda fuera del alcance, hay que adaptar el método y comprobar que funciona.`],
  [R`Un método normalizado que se usa en el laboratorio:`, ['Se verifica, pero no se valida', 'Se valida por completo', 'No requiere ninguna comprobación', 'Se reemplaza por un método de un foro'], 0, R`Se demuestra que su desempeño es adecuado en las condiciones propias, sin repetir la validación completa.`],
  [R`Un grupo reúne información de un blog, de un video y de la norma AOAC aplicable. ¿Cómo debería usarlas?`, ['Basar el método en la norma y usar las otras solo para orientarse', 'Tomar el procedimiento del blog', 'Promediar los tres procedimientos', 'Citar el video como fuente principal'], 0, R`Las fuentes de baja confiabilidad orientan; el procedimiento se fundamenta en la norma.`]]);
resumen(K, [['Resumen: diagramación y fuentes', [['Propuesta', 'Analito, muestra, interferencias, método normalizado, regulación, instrumentos, patrones y reactivos, calibración y cronograma.'], ['Fuentes', 'Primarias (originales), secundarias (analizan) y terciarias (compilan).'], ['Confiabilidad', 'Normas y papers arbitrados arriba; blogs, videos y foros solo orientan.']]], ['Resumen: normas y adaptación', [['Normas', 'Consensuadas, exactas, aprobadas, disponibles; leer siempre el alcance.'], ['Adaptar', 'Instrumentos, matriz, concentración e interferencias de mi laboratorio.'], ['Verificar', 'Un método normalizado no se valida: se verifica su desempeño.']]]]);
refs(['IUPAC. <i>Compendium of Chemical Terminology</i> (Gold Book), goldbook.iupac.org.', 'Skoog, D. A.; West, D. M.; Holler, F. J.; Crouch, S. R. <i>Fundamentos de química analítica</i>, 9.ª ed., 2015.', 'Harris, D. C. <i>Análisis químico cuantitativo</i>, 3.ª ed., 1992.']);

window.CLASES = window.CLASES || {};
window.CLASES.t17 = { id: 't17', titulo: 'Teórico 17 · Trabajos especiales: fuentes de información y diagramación', slides: S };
})();
