/* Protocolos de las prácticas de laboratorio 1 a 7 (primer semestre).
   Basados en la «Cuadernilla de ejercicios de laboratorio, año 2026, v.1» de Química Analítica I (Tecnólogo Químico).
   Cada práctica es una página propia: #lab-1 … #lab-7. Las ecuaciones van en LaTeX (MathJax). */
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
const box = (t, h) => `<div class="lpbox"><b>${t}</b>${h}</div>`;
const mr = (mat, rea) => `<div class="lpcols"><div><h4>Materiales</h4>${ul(mat)}</div><div><h4>Reactivos</h4>${ul(rea)}</div></div>`;

/* Textos repetidos en varias prácticas */
const EVAL_STD = 'Se evaluará el desempeño global en el laboratorio, la manipulación correcta y segura de los materiales y los reactivos, la correcta disposición y gestión de residuos generados. Se tendrá en cuenta la precisión de los resultados obtenidos (número de valores promediables), y la correcta elaboración del informe.';
const SR_STAT = R`Sabiendo que \(\sigma_r = 0{,}00030\ \mathrm{M}\), se calculará el intervalo de repetibilidad (\(I_r = 1{,}96\cdot\sqrt{2}\cdot\sigma_r \approx 2{,}8\cdot\sigma_r\)) y se promediarán aquellos valores de concentración cuya diferencia sea menor o igual al \(I_r\). Se calculará el <b>CAI</b> como \(\dfrac{1{,}96\,\sigma_r}{\sqrt{n}}\), siendo \(n\) el número de valores promediados. Se expresará la concentración como un intervalo de confianza (95 %): [<i>concentración promedio</i> ± <i>CAI</i>] mol/L.`;

const P = window.LAB_PRACT = window.LAB_PRACT || {};

/* ================= PRÁCTICA 1 ================= */
P[1] = {
  titulo: 'Verificación de la calibración de material volumétrico',
  html:
    sec('1', 'Objetivos del práctico', ul(['Verificación de la calibración de una pipeta de 5,00 mL.', 'Verificación de la calibración del tramo 0–8 de una bureta de 10,00 mL.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Clasificación del material volumétrico utilizado en el laboratorio de Química Analítica.', 'Concepto de tolerancia. Clases A, AS, B.', 'Tiempos de vaciado y tiempos de espera en el material volumétrico.', R`Cálculo del volumen de verificación. Expresión del cálculo del \(V_{20}\).`, 'Importancia de la limpieza del material de vidrio. Agentes de limpieza.', 'Tratamiento estadístico de datos.'])) +
    sec('3', 'Conocimientos prácticos requeridos', ul(['Correcto manejo de la balanza analítica.', 'Correcto manejo de la pipeta aforada.', 'Correcto manejo de la bureta.'])) +
    sec('4', 'Parte experimental · Lineamientos generales',
      '<p class="lpsrc">El procedimiento que se da a continuación ha sido tomado del <i>Curso de Química Analítica I – Material didáctico</i> (revisión 2026). Cátedra de Química Analítica, Depto. Estrella Campos, Facultad de Química, UdelaR. ISBN 978-9974-0-1067-3.</p>' +
      ul(['Se deberá limpiar el material volumétrico previo a su utilización o verificar su limpieza.', 'El agua (ISO grado 2) vertida por el material volumétrico se transferirá a un matraz Erlenmeyer, para determinar por diferencia la masa del volumen vertido por dicho material.', '<b><u>El matraz Erlenmeyer debe estar limpio y completamente seco.</u></b>', '<b><u>No mojar el cuello del mismo al verter el agua en su interior.</u></b>', '<b><u>El matraz se sujetará siempre con una banda de papel.</u></b>']) +
      sub('4.1', 'Verificación de la pipeta de 5,00 mL', ol([
        R`Pesar un matraz Erlenmeyer de 100 mL, limpio y seco por fuera y en el cuello, con su correspondiente tapón de goma (\(m_0\)). Para ello tomarlo con una pinza o banda de papel.`,
        'Anotar la temperatura T del agua con la que se va a trabajar.',
        'Llenar la pipeta aforada con agua, enrasar correctamente.',
        'Descargar la pipeta dentro del matraz Erlenmeyer. Asegurarse de que en los toques (dos solamente) se dé un buen contacto entre el orificio de la pipeta y el fondo del matraz, de manera que el agua fluya hacia este último. No soplar el pequeño volumen que queda en la punta de la pipeta. Retirar la pipeta.',
        R`Tapar el matraz Erlenmeyer y pesarlo (\(m_1\)), con las mismas precauciones que la vez anterior. \(m_1-m_0=m_{\text{agua, aire, }T}\) (masa del agua que vierte la pipeta en el aire, a la temperatura T).`,
        R`Repetir la operación vaciando nuevamente la pipeta en el mismo matraz, sin tirar el agua colocada anteriormente. Se obtendrá una nueva masa, \(m_2\). Restarle a \(m_2\) el valor de \(m_1\) para obtener una nueva \(m_{\text{agua, aire, }T}\).`,
        R`<b>A los valores de masa que alcancen un grado de concordancia de 5,0 mg (mínimo 3 valores) se les realizará la corrección con el factor Z (mL/g) para obtener \(V_{20}\) (volumen vertido por la pipeta a 20 °C). Se deberán tener en cuenta las temperaturas de la experiencia.</b>`,
        'Llenar la planilla adjunta. No omitir ningún valor de masa.'])) +
      sub('4.2', 'Verificación del tramo 0–8 mL de una bureta de 10,00 mL', ol([
        R`Pesar un matraz Erlenmeyer de 100 mL, limpio y seco por fuera y en el cuello, con su correspondiente tapón de goma (\(m_0\)). Para ello tomarlo con una pinza o banda de papel.`,
        'Anotar la temperatura T del agua con la que se va a trabajar.',
        'Llenar la bureta con agua y enrasar correctamente en 0,00 mL.',
        '<b>Abrir la llave permitiendo que el agua caiga en el matraz pesado, cerrándola cuando se llega a unos 0,3 mL antes de la marca 8,00 mL, esperando unos segundos para que se haga mínima la película de líquido que queda adherida al interior de la bureta.</b> Luego se descarga gota a gota hasta la marca de 8,00 mL, tocando la pared interior del matraz (por debajo de la zona en la que se coloca el tapón de goma), de modo que no quede ninguna gota pendiente.',
        R`Tapar el matraz Erlenmeyer y pesarlo (\(m_1\)), con las mismas precauciones que la vez anterior. \(m_1-m_0=m_{\text{agua, aire, }T}\) (masa del agua que vierte la bureta en el tramo estudiado, en el aire, a la temperatura T).`,
        R`Repetir la operación vaciando nuevamente la bureta en el mismo matraz, sin tirar el agua colocada anteriormente. Se obtendrá una nueva masa, \(m_2\). \(m_2-m_1=m_{\text{agua, aire, }T}\).`,
        R`<b>A los valores de masa que alcancen un grado de concordancia de 10,0 mg (mínimo 3 valores) se les realizará la corrección con el factor Z (mL/g) para obtener \(V_{20}\) (volumen vertido por la bureta a 20 °C). Se deberán tener en cuenta las temperaturas de la experiencia.</b>`,
        'Llenar la planilla adjunta. No omitir ningún valor de masa.']))) +
    sec('5', 'Cálculos', R`<p>A partir de los valores de masa que cumplan los criterios de concordancia, se calcularán los volúmenes de verificación \(V_{20\,^\circ\mathrm{C}}\). Dichos volúmenes se promediarán para obtener el \(V_{20\,^\circ\mathrm{C}}\) promedio. Se calculará la desviación estándar de la muestra, el CV (%), la desviación estándar del promedio (\(s/\sqrt{n}\)) y la incertidumbre aleatoria.</p><p>Se expresará el \(V_{20\,^\circ\mathrm{C}}\) de dos formas:</p>` + ul(['con dos cifras decimales;', 'como un intervalo de confianza al 95 %.'])) +
    sec('6', 'Criterios de conformidad', R`<p>Para asegurar que el sistema de medición (operador + balanza + condiciones ambientales) es apto para verificar el instrumento, la desviación estándar del promedio (\(s/\sqrt{n}\)) de las \(n\) réplicas no debe superar un tercio de la tolerancia o máximo error, dado por el fabricante.</p>` + eq(R`\frac{s}{\sqrt{n}}\leq\frac{\text{Tolerancia}}{3}`) + R`<p>El instrumento se considerará conforme solo si el error sistemático absoluto más la incertidumbre aleatoria (\(t\cdot s/\sqrt{n}\)) se mantiene dentro de los límites de tolerancia:</p>` + eq(R`\left|V_{20\,^\circ\mathrm{C}}-V_{\mathrm{nom}}\right|+t_{n-1}\cdot\frac{s}{\sqrt{n}}\leq\text{Tolerancia}`)) +
    sec('7', 'Preguntas de autocontrol', abc([
      '¿Cuáles son las fuentes de error sistemático y aleatorio en el uso de una pipeta aforada?',
      '¿Qué entiende por tolerancia del material volumétrico? ¿Cómo se relaciona con la calidad del material de vidrio?',
      '¿Cómo se calcula el volumen de verificación del material volumétrico? ¿Qué factores de corrección se deben tener en cuenta?',
      '¿Qué es el tiempo de espera de una pipeta o una bureta?',
      '¿Por qué toma el matraz Erlenmeyer con una banda de papel?',
      '¿Cómo verifica la ausencia de suciedad en el interior del material de vidrio?',
      '¿Por qué tapa el matraz Erlenmeyer con un tapón de goma?',
      '¿Por qué no deben quedar gotas en el interior del cuello del matraz?',
      '¿Es adecuada una pipeta aforada para transferir una porción de una muestra muy viscosa (por ejemplo, un jarabe)? ¿Por qué? En caso negativo, ¿qué alternativas existen para realizar una toma de dicha muestra?'])) +
    sec('8', 'Textos de consulta', ul(['SKOOG, D. A., WEST, D. M., HOLLER, F. J., CROUCH, S. R. <i>Fundamentos de Química Analítica</i>, 8.ª ed. Thomson, España, 2005.', 'HARRIS, D. C. <i>Análisis Químico Cuantitativo</i>. Grupo Editorial Iberoamérica, México D. F., 1992.', 'BRAND. <i>Información sobre la medición de volumen</i>. BRAND GMBH + CO KG (<a href="https://www.brand.de" target="_blank" rel="noopener">www.brand.de</a>).', 'ISO 4787. <i>Material volumétrico: uso y control de la capacidad</i>.'])) +
    sec('9', 'Tablas de consulta para el cálculo', fig('p1-densidad.png', 'Tabla de densidad del agua y del aire en función de la temperatura, de 15 a 35 °C', 'Densidad del agua y del aire en función de la temperatura. Extraída de ISO 4787:2010 – <i>Laboratory glassware – Volumetric instruments – Methods for testing of capacity and for use</i>.', 'max-width:min(100%,560px)') + fig('p1-factor-z.jpg', 'Tabla del factor Z en mL/g en función de la temperatura y la presión atmosférica', 'Factor Z (mL/g) para el control de aparatos volumétricos, según temperatura de control y gama de presión atmosférica. Los valores intermedios pueden interpolarse linealmente.', 'max-width:min(100%,700px)'))
};

/* ================= PRÁCTICA 2 ================= */
P[2] = {
  titulo: 'Preparación y estandarización de HCl aprox. 0,250 M',
  html:
    sec('1', 'Objetivos del práctico', ul(['Preparar una solución de HCl aprox. 0,250 M a partir de HCl concentrado (36–38 %, 1,16–1,18 g/mL).', 'Estandarizar la misma contra Na₂CO₃ patrón primario.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teoría de la disociación electrolítica y definiciones de ácidos y bases.', 'Valoraciones ácido-base.', 'Curvas de titulación en valoraciones ácido-base.', 'Indicadores ácido-base (monocromáticos, dicromáticos, rango de viraje).', 'Cálculos de pH (ácidos fuertes, ácidos débiles, hidrólisis de sales).'])) +
    sec('3', 'Conocimientos prácticos requeridos', ul(['Preparación de soluciones de concentración exactamente conocida.', 'Correcta utilización del material volumétrico (matraz aforado, pipeta aforada, bureta).', 'Correcta utilización de la balanza analítica.', 'Manejo seguro de la solución concentrada de HCl.', 'Manejo del indicador heliantina (naranja de metilo).'])) +
    sec('4', 'Parte experimental · Lineamientos generales',
      sub('4.1', 'Materiales y reactivos', mr(['Matraces Erlenmeyer de 100 mL', 'Embudos', 'Navecilla para masar', 'Pipeta Pasteur', 'Bureta de 10,00 mL', 'Espátula metálica', 'Varilla de vidrio'], ['HCl concentrado (ver datos en la etiqueta de la botella)', 'Na₂CO₃ patrón primario (MM: 105,98 g/mol)', 'Heliantina (naranja de metilo) 0,1 % en agua', 'Agua destilada (equivalente a ISO grado 2)'])) +
      sub('4.2', 'Diagramación de la práctica', R`<ul><li>La reacción de valoración es \(\mathrm{Na_2CO_3}+2\,\mathrm{HCl}\to\mathrm{H_2CO_3}+2\,\mathrm{NaCl}\).</li><li>Calcular qué toma de ácido (en volumen) es necesaria para preparar 1000 mL de solución de concentración aproximadamente 0,250 M (¿qué utilizará para realizar esa toma?).</li><li>Considerar las precauciones de seguridad al preparar la solución de HCl a partir de la solución concentrada.</li><li>Calcular qué masa de Na₂CO₃ tomar para obtener un gasto de 8 mL (considerar que colocará el ácido en la bureta). Determinar si debe hacer toma en masa (balanza analítica, d = 0,0001 g) o en volumen. Considerar para este paso que el Assay del Na₂CO₃ es del 100 %.</li><li>Considerar que realizará tantas determinaciones como sea necesario para obtener como mínimo 3 promediables según el criterio establecido más adelante (ver 4.4).</li></ul>`) +
      sub('4.3', 'Procedimiento', ol([
        'Preparar la disolución de HCl a valorar, tomando el volumen necesario de HCl concentrado calculado en la parte 4.2. Dicho procedimiento será llevado a cabo maximizando las precauciones para evitar que el HCl concentrado tenga contacto con la piel o los instrumentos utilizados.',
        'Colocar la disolución problema de HCl en la bureta, previamente enjuagada con una porción de la misma.',
        'Colocar en un matraz Erlenmeyer de 100 mL una masa exactamente conocida de Na₂CO₃ de acuerdo a lo calculado en la diagramación. Dicha sustancia se encontrará en un desecador al momento de comenzar la práctica y no debe permanecer fuera del mismo por un período prolongado. Seguir las instrucciones dadas por el docente para el masado de esta sustancia.',
        'Agregar 20 mL de agua destilada en el matraz Erlenmeyer, tratando de disolver todo el sólido que eventualmente haya quedado en las paredes del mismo. Agitar hasta disolución completa.',
        'Agregar dos gotas de solución de heliantina 0,1 % (naranja de metilo).',
        'Valorar hasta el viraje del indicador (amarillo salmón, ver figura 1). Anotar el gasto de bureta (realizar la corrección del mismo con el tramo correspondiente).'
      ]) + fig('p2-naranja-metilo.jpg', 'Tres soluciones de naranja de metilo en distintas etapas de la valoración', '<b>Figura 1.</b> Soluciones de naranja de metilo (a) después del punto final, (b) en el punto final, (c) antes del punto final.', 'max-width:min(100%,340px)') + R`<ol start="7"><li>Calcular la concentración de HCl según la ecuación:` + eq(R`C_{\mathrm{HCl}}\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)=\frac{2\cdot m_{\mathrm{Na_2CO_3}}\ (\mathrm{g})\cdot\left(\mathrm{Assay}_{\mathrm{Na_2CO_3}}(\%)/100\right)}{MM_{\mathrm{Na_2CO_3}}\ \left(\mathrm{g/mol}\right)\cdot G_b\ (\mathrm{L})}`) + `</li><li>Realizar tantas determinaciones como sean necesarias (utilizando la misma disolución de HCl pero partiendo de una nueva masa de Na₂CO₃) para tener al menos 3 valores promediables según el criterio establecido en 4.4.</li></ol>`) +
      sub('4.4', 'Tratamiento estadístico de datos', '<p>' + SR_STAT.replace('Se expresará la concentración como un', 'Se expresará la concentración de HCl como un') + '</p>')) +
    sec('5', 'Evaluación', `<p>${EVAL_STD}</p>`) +
    sec('6', 'Preguntas de autocontrol', abc([
      R`Deducir la ecuación:` + eq(R`C_{\mathrm{HCl}}\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)=\frac{2\cdot m_{\mathrm{Na_2CO_3}}\ (\mathrm{g})\cdot\left(\mathrm{Assay}_{\mathrm{Na_2CO_3}}(\%)/100\right)}{MM_{\mathrm{Na_2CO_3}}\ \left(\mathrm{g/mol}\right)\cdot G_b\ (\mathrm{L})}`),
      'Busque en la bibliografía recomendada la curva de valoración de la práctica. Identifique hasta qué punto equivalente se valora en la clase.',
      '¿Qué tipo de sustancia es un indicador ácido-base?',
      '¿Cómo se clasifican los indicadores ácido-base?',
      '¿Por qué el pH del matraz de valoración, antes del agregado de ácido desde la bureta, es mayor a 7?',
      '¿Cómo gestionará los desechos de esta práctica?',
      'En caso de no contar con Na₂CO₃, ¿con qué otros patrones primarios se podría realizar esta valoración?']))
};

/* ================= PRÁCTICA 3 (unifica la estandarización de NaOH y la determinación de ácido cítrico) ================= */
const EQ_NAOH = R`C_{\mathrm{NaOH}}\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)=\frac{2\cdot m_{PP}\ (\mathrm{g})\cdot\left(\frac{\mathrm{Assay}\ (\%)}{100}\right)\left(\frac{V_{\mathrm{toma}}}{V_{\mathrm{sol},PP}}\right)}{G_b\ (\mathrm{L})\cdot MM_{PP}\ \left(\mathrm{g/mol}\right)}`;
P[3] = {
  titulo: 'Estandarización de NaOH aprox. 0,1 M y determinación del % m-m de ácido cítrico monohidrato',
  html:
    sec('1', 'Objetivos del práctico', ul(['<b>Parte A.</b> Estandarizar una solución de NaOH de concentración aproximada 0,1 M contra H₂C₂O₄·2H₂O patrón primario.', '<b>Parte B.</b> Determinar el % m-m de ácido cítrico monohidrato de una muestra por medio de una hidrovolumetría ácido-base, utilizando la disolución de NaOH estandarizada en la parte A.', 'Comparar el % m-m obtenido con el declarado por el fabricante (Assay) y evaluar la veracidad de la determinación.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teoría de la disociación electrolítica y definiciones de ácidos y bases.', 'Valoraciones ácido-base.', 'Curvas de titulación en valoraciones ácido débil – base fuerte (ácidos dipróticos y tripróticos).', 'Indicadores ácido-base (monocromáticos, dicromáticos, rango de viraje).', 'Cálculos de pH (ácidos fuertes, ácidos débiles, hidrólisis de sales).', 'Errores sistemáticos en hidrovolumetrías: sesgo.'])) +
    sec('3', 'Conocimientos prácticos requeridos', ul(['Correcta utilización del material volumétrico (matraz aforado, pipeta aforada, bureta).', 'Correcta utilización de la balanza analítica.', 'Manejo seguro de la solución concentrada de NaOH.', 'Manejo del indicador fenolftaleína.'])) +
    sec('4', 'Parte experimental · Lineamientos generales',
      sub('4.1', 'Materiales y reactivos', mr(['Matraces aforados de 50,00 o 100,00 mL', 'Pipetas aforadas de 5,00 o 10,00 mL', 'Erlenmeyer de 100 mL', 'Embudo', 'Navecilla para masar', 'Pipeta Pasteur', 'Bureta de 10,00 mL', 'Espátula metálica', 'Varilla de vidrio'], ['Solución de NaOH de concentración aproximada 0,1 M', 'H₂C₂O₄·2H₂O patrón primario (MM: 126,07 g/mol)', 'Ácido cítrico monohidrato, muestra (C₆H₈O₇·H₂O, MM: 210,14 g/mol)', 'Fenolftaleína (disolución al 0,1 % en etanol)', 'Agua destilada'])) +
      sub('4.2', 'Diagramación de la práctica',
        '<h5>Parte A · Estandarización del NaOH</h5>' + R`<ul><li>La reacción de valoración es \(2\,\mathrm{NaOH}+\mathrm{H_2C_2O_4}\to\mathrm{Na_2C_2O_4}+2\,\mathrm{H_2O}\).</li><li>Determinar qué cantidad de H₂C₂O₄·2H₂O tomar para obtener un gasto de NaOH de 8 mL (considerar que colocará la solución de NaOH en la bureta). <b>Determinar si debe hacer toma en masa (balanza analítica, d = 0,0001 g) o en volumen (matraz aforado / pipeta aforada). Para este paso, considerar que el Assay del patrón primario es 100 %.</b></li><li>Considerar que realizará tantas determinaciones como sea necesario para obtener como mínimo 3 promediables según el criterio establecido más adelante (ver 4.4).</li></ul>` +
        '<h5>Parte B · Determinación del ácido cítrico</h5><p>Sabiendo que la curva de valoración del ácido cítrico (ácido débil triprótico cuyos pK son 3,08, 4,74 y 5,40) con una base fuerte es la siguiente:</p><div class="lpcols lpc2">' + fig('p4-citrico.png', 'Estructura del ácido cítrico', '<b>Figura 2.</b> Estructura del ácido cítrico.', 'max-width:min(100%,200px);background:#fff;padding:6px;border-radius:8px') + fig('p4-curva.jpg', 'Curva de valoración del ácido cítrico con una base fuerte', '<b>Figura 3.</b> Curva de valoración del ácido cítrico con base fuerte.', 'max-width:100%') + '</div>' + ul(['Plantear la reacción de valoración del ácido cítrico con NaOH.', 'Determinar la cantidad de muestra a tomar para obtener un gasto de 8 mL.', 'Proponer un indicador ácido-base adecuado para la detección del punto final.', 'Deducir la ecuación que relaciona el % m-m del ácido cítrico monohidrato con los parámetros experimentales de la práctica.'])) +
      sub('4.3', 'Procedimiento', '<h5>Parte A · Estandarización del NaOH</h5>' + ol([
        'Solicitar al docente la solución problema de NaOH (aprox. 0,1 M).',
        'Colocar la disolución problema de NaOH en la bureta, previamente enjuagada con una porción de la misma.',
        'Colocar en un matraz Erlenmeyer de 100 mL la cantidad calculada de patrón primario (toma en masa o en volumen).',
        'Agregar 10 mL de agua destilada en el matraz Erlenmeyer.',
        'Agregar 1 gota de fenolftaleína (solución al 0,1 %).',
        'Valorar hasta el viraje del indicador (incoloro → primer tinte magenta que dura más de 30 s, ver figura 1). Anotar el gasto de bureta (realizar la corrección del mismo con el tramo correspondiente).'
      ]) + fig('p3-fenolftaleina.jpg', 'Solución de fenolftaleína con el primer tinte magenta permanente', '<b>Figura 1.</b> Solución de fenolftaleína con el primer tinte magenta permanente.', 'max-width:min(100%,240px)') + R`<ol start="7"><li>Calcular la concentración de NaOH según la ecuación (PP: H₂C₂O₄·2H₂O):` + eq(EQ_NAOH) + `</li><li>Realizar tantas determinaciones como sean necesarias para tener al menos 3 valores promediables según el criterio establecido en 4.4.</li></ol>` +
        '<h5>Parte B · Determinación del ácido cítrico en la muestra</h5>' + ol([
        'Colocar en la bureta la disolución de NaOH estandarizada en la parte A, previamente enjuagada con una porción de la misma.',
        'Colocar en un matraz Erlenmeyer de 100 mL la cantidad calculada de muestra (toma en masa o en volumen).',
        'Agregar 10 mL de agua destilada en el matraz Erlenmeyer.',
        'Agregar el indicador escogido (la cantidad será indicada por el docente).',
        'Valorar hasta el viraje del indicador. Anotar el gasto de bureta (realizar la corrección del mismo con el tramo correspondiente).',
        'Calcular el % m-m de ácido cítrico monohidrato de la muestra con la ecuación deducida en la diagramación.'])) +
      sub('4.4', 'Tratamiento estadístico de datos',
        '<h5>Parte A · Concentración del NaOH</h5><p>' + SR_STAT.replace('\\(I_r = 1{,}96\\cdot\\sqrt{2}\\cdot\\sigma_r \\approx 2{,}8\\cdot\\sigma_r\\)', '\\(I_r = 2{,}8\\cdot\\sigma_r\\)').replace('intervalo de repetibilidad', 'intervalo de réplica').replace('Se expresará la concentración como un', 'Se expresará la concentración de NaOH como un') + '</p>' +
        '<h5>Parte B · % m-m de ácido cítrico monohidrato</h5>' + R`<p>Obtener al menos 6 valores para el % m-m del ácido cítrico monohidrato. Estudiar la presencia de valores anómalos según el criterio estadístico de Dixon (test Q). Promediar los valores que correspondan y calcular la desviación estándar muestral (\(s\)). Calcular el <b>CAI</b> como \(\dfrac{t_{n-1}\cdot s}{\sqrt{n}}\). Expresar el % m-m de ácido cítrico monohidrato de la muestra como un \(\mathrm{IC}_{95\%}\): [<i>% m-m promedio de ácido cítrico monohidrato</i> ± <i>CAI</i>] %. Evaluar la presencia de sesgo en la determinación, comparando el resultado obtenido con el valor de ensayo de la muestra analizada.</p>`)) +
    sec('5', 'Evaluación', `<p>${EVAL_STD} Se tendrá en cuenta además la veracidad del % m-m de ácido cítrico obtenido en la parte B.</p>`) +
    sec('6', 'Preguntas de autocontrol', abc([
      'La curva de titulación de la parte A es la siguiente:' + fig('p3-curva-letras.png', 'Curva de titulación del ácido oxálico con NaOH con los puntos A a F señalados', '<b>Figura 4.</b> Curva de titulación de H₂C₂O₄ con NaOH.', 'max-width:min(100%,600px)') + '<p>Correlacione los puntos A a F con los siguientes números (una misma letra puede corresponder a más de un número):</p>' + '<div class="lpcols lpc4"><div>1. Exceso de NaOH</div><div>2. Primer punto equivalente</div><div>3. Solución buffer H₂C₂O₄ / HC₂O₄⁻</div><div>4. Solución de NaHC₂O₄</div><div>5. Solución de H₂C₂O₄</div><div>6. Solución buffer HC₂O₄⁻ / C₂O₄²⁻</div><div>7. Segundo punto equivalente</div><div>8. Solución de Na₂C₂O₄</div></div>',
      '¿Por qué no valora hasta el primer punto equivalente en la parte A?',
      'Calcule el pH en el segundo punto equivalente del ácido oxálico (considere la especie presente en dicho punto y qué reacción sufre).',
      'Deducir la ecuación de la concentración de NaOH:' + eq(EQ_NAOH),
      '¿Por qué puede detectar el segundo punto equivalente con fenolftaleína?',
      '¿Qué precaución se debe tener con las soluciones patrón secundario de NaOH?',
      '¿Por qué es importante agregar sólo una gota de fenolftaleína y no una cantidad cualquiera?',
      'Explicar la forma de la curva de valoración del ácido cítrico con NaOH. ¿Hasta qué punto equivalente valora en la parte B? ¿Por qué?',
      'Calcule el pH teórico de una solución de ácido cítrico preparada de la misma forma en que lo realizó en la práctica, y el pH en el punto equivalente.',
      'Justifique la elección del reactivo indicador escogido en la diagramación de la parte B.',
      '¿Cómo gestionará los desechos de esta práctica?',
      'En caso de no contar con H₂C₂O₄·2H₂O, ¿con qué otros patrones primarios se podría realizar la parte A?']))
};

/* ================= PRÁCTICA 4 ================= */
P[4] = {
  titulo: 'Determinación de alcalinidad de una muestra de sales básicas',
  html:
    sec('1', 'Objetivos del práctico', ul(['Determinar la concentración molar de NaHCO₃ y Na₂CO₃ en una solución problema por medio de titulación con HCl 0,125 M.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teoría de la disociación electrolítica y definiciones de ácidos y bases.', 'Valoraciones ácido-base.', 'Curvas de titulación en valoraciones base débil – ácido fuerte.', 'Indicadores ácido-base (monocromáticos, dicromáticos, rango de viraje).', 'Cálculos de pH (ácidos fuertes, ácidos débiles, hidrólisis de sales).'])) +
    sec('3', 'Conocimientos prácticos requeridos', ul(['Correcta utilización del material volumétrico (matraz aforado, pipeta aforada, bureta).', 'Correcta utilización de la balanza analítica.', 'Manejo seguro de soluciones de HCl.', 'Manejo de los indicadores fenolftaleína y heliantina.'])) +
    sec('4', 'Parte experimental · Lineamientos generales',
      sub('4.1', 'Materiales y reactivos', mr(['Pipetas aforadas de 1,00, 5,00 y 10,00 mL', 'Erlenmeyer de 100 mL', 'Embudo', 'Pipeta Pasteur', 'Bureta de 10,00 mL'], ['Solución de HCl previamente estandarizada, de concentración aproximada 0,125 M', 'Solución problema conteniendo NaHCO₃ y Na₂CO₃', 'Fenolftaleína y naranja de metilo (disoluciones al 0,1 % en etanol)', 'Agua destilada'])) +
      sub('4.2', 'Diagramación de la práctica', R`<p>Las reacciones de valoración son:</p><p><i>Hasta la fenolftaleína (rango de viraje 8,0–9,3):</i> <b>Na₂CO₃ + HCl → NaHCO₃ + NaCl</b></p><p><i>Hasta la heliantina (rango de viraje 3,1–4,4):</i> <b>Na₂CO₃ + 2 HCl → H₂CO₃ + 2 NaCl</b> y <b>NaHCO₃ + HCl → H₂CO₃ + NaCl</b></p><ul><li>Determinar qué volumen de solución problema agregar al matraz de valoración, de tal manera de obtener un gasto de 3 mL hasta la fenolftaleína y un gasto de 8 mL hasta la heliantina, sabiendo además que la solución problema es aproximadamente 0,075 M en carbonato y 0,050 M en bicarbonato.</li></ul>`) +
      sub('4.3', 'Procedimiento', ol([
        'Solicitar al docente la solución problema de Na₂CO₃ y NaHCO₃ y la solución patrón de HCl 0,125 M.',
        'Colocar el HCl 0,125 M en la bureta de 10 mL.',
        R`Colocar en un matraz Erlenmeyer de 100 mL el volumen (\(V_T\)) de solución problema calculado en la diagramación.`,
        'Agregar agua destilada en el matraz Erlenmeyer hasta completar 20 mL.',
        'Agregar 1 gota de fenolftaleína (solución al 0,1 %).',
        R`Valorar hasta el viraje del indicador (magenta → incoloro). Anotar el gasto de bureta (\(G_1\)) (realizar la corrección del mismo con el tramo correspondiente).`,
        'Agregar una gota de heliantina (solución al 0,1 %).',
        R`Valorar hasta el viraje del indicador (amarillo salmón). Anotar el gasto de bureta (\(G_2\)) (realizar la corrección del mismo con el tramo correspondiente).`,
        'Calcular la concentración de cada una de las sales según las siguientes ecuaciones:' + eq(R`C_{\mathrm{Na_2CO_3}}\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)=\frac{C_{\mathrm{HCl}}\cdot G_1}{V_T}`) + eq(R`C_{\mathrm{NaHCO_3}}\ \left(\frac{\mathrm{mol}}{\mathrm{L}}\right)=\frac{C_{\mathrm{HCl}}\cdot\left(G_2-2G_1\right)}{V_T}`),
        'Realizar al menos 6 valoraciones sucesivas. Realizar el tratamiento estadístico de datos.'])) +
      sub('4.4', 'Tratamiento estadístico de datos', R`<p>Obtener al menos 6 valores de \(C_{\mathrm{Na_2CO_3}}\) y \(C_{\mathrm{NaHCO_3}}\). Estudiar la presencia de valores anómalos según el criterio estadístico de Dixon (test Q). Promediar los valores que correspondan y calcular la desviación estándar muestral (\(s\)). Calcular el <b>CAI</b> como \(\dfrac{t_{n-1}\cdot s}{\sqrt{n}}\). Expresar las concentraciones de ambas sales como un \(\mathrm{IC}_{95\%}\).</p>`)) +
    sec('5', 'Evaluación', '<p>Se evaluará el desempeño global en el laboratorio, la manipulación correcta y segura de los materiales y los reactivos, la correcta disposición y gestión de residuos generados. Se valorará especialmente que el valor de ensayo (dado por el fabricante en el CoA) se encuentre dentro del intervalo de confianza expresado, que el <i>CAI</i> sea lo más pequeño posible (valores con alto grado de concordancia), y la correcta elaboración del informe.</p>') +
    sec('6', 'Preguntas de autocontrol', abc([
      'Utilizando la app <a href="https://ph.lattelog.com/onetitrage" target="_blank" rel="noopener">ph.lattelog.com/onetitrage</a>, construya la curva de valoración de la práctica. Describa sus puntos característicos (especies predominantes en ellos). Busque la información necesaria en las <a href="#lab-tablas">tablas de datos</a>.',
      'Estime los pH de los dos puntos equivalentes, en función de las especies que predominan en los mismos.',
      'Estime el pH de la solución problema con los datos dados en la diagramación de la práctica (busque los Ka del sistema ácido carbónico en las tablas de Ka).',
      'Deduzca las ecuaciones del punto 9 del apartado 4.3 (Procedimiento).',
      'Busque reactivos indicadores alternativos para la detección de los puntos equivalentes.']))
};

/* ================= PRÁCTICA 5 ================= */
P[5] = {
  titulo: 'Determinación complejométrica del % m-m de NiSO₄·6H₂O en una muestra',
  html:
    sec('1', 'Objetivos del práctico', ul(['Determinación del % m-m de NiSO₄·6H₂O en una muestra por medio de una retrovaloración con EDTA / MgSO₄·7H₂O.', 'Comparar el % m-m obtenido con el declarado por el fabricante (Assay) y evaluar la veracidad de la determinación.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Conceptos generales sobre compuestos de coordinación metal-EDTA. Efecto quelato.', 'Factores que afectan las valoraciones con EDTA.', 'Concepto de retrovaloración.', 'Complejometrías con EDTA. Estequiometría y relación molar en el punto equivalente.', 'Indicadores metalocrómicos (NET) y su utilización. Detección del punto equivalente.', 'Tratamiento estadístico de datos (tal como fue visto en el práctico del mismo tema).', 'Utilizar la bibliografía recomendada en el teórico de este tema.'])) +
    sec('3', 'Conocimientos prácticos requeridos', ul(['Preparación de soluciones de concentración exactamente conocida.', 'Correcta utilización del material volumétrico (matraz aforado, pipeta aforada, bureta).', 'Correcta utilización de la balanza analítica.', 'Preparación de soluciones amortiguadoras.', 'Manejo seguro de la solución concentrada de NH₃.', 'Manejo del NET.'])) +
    sec('4', 'Parte experimental · Lineamientos generales',
      sub('4.1', 'Materiales y reactivos', mr(['Matraz aforado de 100,00 mL', 'Erlenmeyer de 250 mL', 'Embudo', 'Bureta de 10,00 mL', 'Pipeta aforada de 10,00 mL', 'Espátula', 'Varilla de vidrio'], ['EDTA disódico dihidratado (corroborar la disponibilidad)', 'MgSO₄·7H₂O (en higróstato)', 'NET al 1 % m/m en NaCl', 'NH₃ concentrado', 'NH₄Cl para análisis', 'Muestra: NiSO₄·6H₂O', 'Agua destilada'])) +
      sub('4.2', 'Diagramación de la práctica', R`<p>Determinar la concentración de la solución de EDTA y de la solución de MgSO₄·7H₂O requeridas, tal que:</p><ul><li>La toma de la sal de Ni²⁺ sea de aproximadamente 0,1000 g.</li><li>El gasto de bureta para el blanco sea 8,00 mL de la solución de MgSO₄·7H₂O.</li><li>El gasto de bureta para la retrovaloración sea 2,00 mL de la solución de MgSO₄·7H₂O.</li><li>El volumen de toma de EDTA para blanco y retrovaloración será 10,00 mL.</li></ul><p>Determinar la masa de MgSO₄·7H₂O a tomar para preparar un volumen adecuado de solución patrón de MgSO₄·7H₂O, considerando que se realizarán como mínimo 6 determinaciones independientes (6 blancos y 6 retrovaloraciones).</p><p>Con el mismo criterio, determinar la masa a tomar de EDTA (bajo la forma que esté disponible ese día) para preparar un volumen adecuado de solución de EDTA.</p>`) +
      sub('4.3', 'Procedimiento', '<ol>' +
        '<li>Preparar una solución buffer de pH = 10, disolviendo 16,9 g de NH₄Cl para análisis en una mínima cantidad de agua destilada contenida en un matraz de 250 mL. Agregar 143 mL de NH₃ concentrado (<b>¡CUIDADO, manejar en campana de extracción! ¡Evitar el contacto con la piel y las vías respiratorias!</b>). Llevar a volumen con agua destilada. Esta solución la prepara una sola persona para todo el grupo.</li>' +
        '<li>Preparar un volumen adecuado de solución de EDTA de la concentración calculada en la diagramación de la práctica.</li>' +
        R`<li>Preparar un volumen adecuado de solución de MgSO₄·7H₂O de la concentración calculada en la diagramación de la práctica. Registrar la masa tomada y el código del matraz aforado utilizado. Calcular la concentración molar de la solución patrón primario (\(MM_{\mathrm{MgSO_4\cdot7H_2O}}=246{,}47\ \mathrm{g/mol}\)).</li></ol>` +
        '<h5>Retrovaloración</h5><ol start="4">' +
        R`<li>Pesar en forma exacta una masa de la sal de Ni²⁺ de aproximadamente 0,1 g. Masar dentro de un matraz Erlenmeyer de 250 mL. Registrar la masa en la tabla adjunta (\(m_0\)).</li>` +
        '<li>Agregar con pipeta aforada 10,00 mL de la solución de EDTA al matraz anterior. Agitar hasta disolución. Registrar el código de la pipeta aforada.</li><li>Agregar 5,0 mL de la solución buffer NH₄⁺/NH₃.</li><li>Agregar 5 mL de agua destilada y, por último, una punta de espátula de NET. Observar el color de la solución contenida en el matraz de valoración.</li>' +
        R`<li>Valorar la solución resultante con MgSO₄·7H₂O hasta la primera coloración rojiza. Registrar el gasto CORREGIDO de bureta (\(G_R\)).</li><li>Registrar el código de la bureta utilizada.</li></ol>` +
        '<h5>Blanco</h5><ol start="10"><li>Agregar con pipeta aforada (la misma que en el punto 5) 10,00 mL de la solución de EDTA a un matraz de 250 mL.</li><li>Agregar 5,0 mL de la solución buffer NH₄⁺/NH₃.</li><li>Agregar 5 mL de agua destilada y, por último, una punta de espátula de NET. Observar el color de la solución contenida en el matraz de valoración.</li>' +
        R`<li>Valorar la solución resultante con MgSO₄·7H₂O hasta la primera coloración rojiza. Registrar el gasto CORREGIDO de bureta (\(G_B\)).</li><li>Repetir la retrovaloración y el blanco (puntos 4 a 13) al menos 5 veces más.</li><li>Calcular la masa de NiSO₄·6H₂O en la toma según la ecuación (expresar \(G\) en litros):` + eq(R`m_{\mathrm{NiSO_4\cdot6H_2O}}=MM_{\mathrm{NiSO_4\cdot6H_2O}}\cdot C_{\mathrm{MgSO_4\cdot7H_2O}}\cdot\left(G_B-G_R\right)`) + `</li><li>Calcular el % m-m de NiSO₄·6H₂O en la muestra como:` + eq(R`\%_{m\text{-}m}\ \mathrm{NiSO_4\cdot6H_2O}=\frac{m_{\mathrm{NiSO_4\cdot6H_2O}}\ (\mathrm{g})}{m_0\ (\mathrm{g})}\cdot100`) + '</li></ol>') +
      sub('4.4', 'Tratamiento estadístico de datos', R`<p>Para la práctica no se cuenta con información estadística histórica previa. Se aplicará el test de Dixon (Q) (\(\alpha=0{,}05\)) para descartar posibles valores anómalos. Los valores que no sean anómalos se promediarán (% m-m promedio) y se calculará su desviación estándar muestral (\(s\)). Calcular el <b>CAI</b> como \(\dfrac{t_{n-1}\cdot s}{\sqrt{n}}\) y expresar el % de NiSO₄·6H₂O como un intervalo de confianza al 95 %. Calcular el CV (%).</p>`)) +
    sec('5', 'Evaluación', '<p>Se evaluará la veracidad y la precisión obtenida en la realización de la práctica, así como la ausencia de valores anómalos. Se valorará especialmente que el valor de ensayo (dado por el fabricante en el CoA) se encuentre dentro del intervalo de confianza expresado, y que el <i>CAI</i> sea lo más pequeño posible (valores con alto grado de concordancia).</p>') +
    sec('6', 'Preguntas de autocontrol', abc([
      '¿Cuál es el patrón primario utilizado en la práctica? ¿Cómo se conserva y por qué?',
      'Deduzca la ecuación del punto 15 de la parte 4.3, a partir del esquema general de la retrovaloración de la práctica.',
      'Razone y diagrame la curva de titulación correspondiente a la titulación del EDTA con el Mg²⁺ (considere que coloca en la bureta al Mg²⁺ en lugar del EDTA).',
      '¿Por qué utiliza un buffer de pH = 10 en esta práctica?',
      'Mencione formas de lograr selectividad en la valoración de una mezcla de metales.',
      'Suponga que debe valorar un determinado catión metálico que precipita al pH de trabajo. ¿Cómo solucionaría este problema? ¿Qué precauciones debe tener?',
      '¿Cómo es la estequiometría de la reacción Mg²⁺ + EDTA? ¿Y la del Ni²⁺ + EDTA?',
      R`Sin consultar tablas de \(K_f\) para los complejos metal-EDTA, y en virtud de lo que hará en la práctica, razone y deduzca qué complejo es más estable al pH de trabajo: MgY²⁻ o NiY²⁻.`]))
};

/* ================= PRÁCTICA 6 ================= */
P[6] = {
  titulo: 'Valoración de una solución de H₂O₂ con KMnO₄ previamente estandarizado',
  html:
    sec('1', 'Objetivos del práctico', ul(['Valorar una disolución de KMnO₄ de concentración aproximada 0,02 M.', 'Utilizando la disolución previamente estandarizada, determinar la concentración de una solución problema de H₂O₂ (peróxido de hidrógeno de uso tópico, aproximadamente 10 volúmenes).', 'Verificar el cumplimiento de las especificaciones de la USP para el producto analizado.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Conceptos generales sobre reacciones redox.', 'Teoría de las valoraciones redox.', 'Uso de disoluciones de KMnO₄ como patrón secundario.', 'Definición de «volúmenes» para expresar la concentración de H₂O₂.'])) +
    sec('3', 'Conocimientos prácticos requeridos', ul(['Correcta utilización del material volumétrico (matraz aforado, pipeta aforada, bureta).', 'Correcta utilización de la balanza analítica.', 'Gestión de desechos.'])) +
    sec('4', 'Parte experimental · Lineamientos generales',
      sub('4.1', 'Materiales y reactivos', mr(['Balanza analítica (d = 0,0001 g)', 'Pipetas aforadas de 1,00, 5,00 y 10,00 mL', 'Matraces aforados de 50,00 y 100,00 mL', 'Erlenmeyer de 100 mL', 'Embudo', 'Pipeta Pasteur', 'Bureta de 10,00 mL', 'Plancha calefactora'], ['H₂C₂O₄·2H₂O patrón primario', 'Disolución de KMnO₄ 0,02 mol/L', 'Disolución de H₂SO₄ (1:4)', 'Solución problema de H₂O₂ aprox. 10 volúmenes'])) +
      sub('4.2', 'Diagramación de la práctica', R`<p>Sabiendo que las reacciones involucradas son las siguientes:</p><p><i>Valoración del KMnO₄:</i></p>` + eq(R`5\,\mathrm{H_2C_2O_4}+2\,\mathrm{KMnO_4}+3\,\mathrm{H_2SO_4}\to10\,\mathrm{CO_2}+2\,\mathrm{MnSO_4}+\mathrm{K_2SO_4}+8\,\mathrm{H_2O}`) + '<p><i>Valoración de la muestra problema:</i></p>' + eq(R`5\,\mathrm{H_2O_2}+2\,\mathrm{KMnO_4}+3\,\mathrm{H_2SO_4}\to5\,\mathrm{O_2}+2\,\mathrm{MnSO_4}+\mathrm{K_2SO_4}+8\,\mathrm{H_2O}`) + ul(['Calcular la toma de patrón primario que se requiere para obtener un gasto de bureta de 8 mL durante la estandarización del KMnO₄.', 'Calcular la toma de solución problema de H₂O₂ que se requiere para obtener un gasto de bureta de 8 mL durante la valoración con KMnO₄.'])) +
      sub('4.3', 'Procedimiento', '<h5>I) Valoración del KMnO₄</h5><ol>' +
        '<li>Llenar la bureta con la disolución de KMnO₄, <u>enrasando con la parte superior del menisco</u>.</li>' +
        '<li>En el matraz de valoración transferir una toma de H₂C₂O₄·2H₂O para tener en el punto equivalente un gasto de 8 mL de disolución de KMnO₄. Agregar luego 5,0 mL de la disolución de H₂SO₄ en agua (1:4) y 10,0 mL de H₂O.</li>' +
        '<li>Descargar en frío aproximadamente 1 mL de la disolución de KMnO₄ sobre el matraz de valoración. Calentar sobre plancha calefactora hasta desaparición del color rosado de la disolución.</li>' +
        '<li>Continuar la valoración. El punto final queda determinado por la presencia del primer exceso de KMnO₄: aparición del tinte rosado más tenue posible que perdure por más de 30 segundos.</li>' +
        '<li>Repetir el ensayo hasta obtener 3 valores concordantes de la molaridad de KMnO₄.</li></ol><p>La concentración molar de KMnO₄ se calcula según la siguiente ecuación:</p>' +
        eq(R`C_{\mathrm{KMnO_4}}\ (\mathrm{M})=\frac{2}{5}\cdot\frac{1}{G_b}\cdot\frac{m_{\mathrm{H_2C_2O_4\cdot2H_2O}}\cdot\left(\mathrm{Assay}\ (\%)/100\right)}{MM_{\mathrm{H_2C_2O_4\cdot2H_2O}}}\cdot\frac{V_{\mathrm{toma}}}{V_{\mathrm{matraz}}}`) +
        '<h5>II) Valoración de la muestra</h5><ol>' +
        '<li>Llenar la bureta con la disolución de KMnO₄, <u>enrasando con la parte superior del menisco</u>.</li>' +
        '<li>En el matraz de valoración transferir una toma adecuada de la muestra original que contenga la cantidad de H₂O₂ necesaria para obtener un gasto de 8 mL de disolución de KMnO₄. Agregar luego 5,0 mL de la disolución de H₂SO₄ en agua (1:4) y 10 mL de H₂O.</li>' +
        '<li>Valorar en frío con la disolución de KMnO₄ hasta llegar a la aparición del tinte rosado más tenue posible que perdure por más de 30 segundos.</li>' +
        '<li>Repetir el ensayo hasta obtener 3 valores concordantes de concentración de la muestra original de H₂O₂ expresada en volúmenes. Realizar las correcciones por dilución que sean pertinentes.</li></ol>' +
        eq(R`C_{\mathrm{H_2O_2}}\ (\mathrm{vol})=\frac{5}{2}\cdot\frac{C_{\mathrm{KMnO_4}}\ (\mathrm{M})\cdot G_b\ (\mathrm{mL})}{V_{\mathrm{toma}}\ (\mathrm{mL})}\cdot11{,}2\ \left(\frac{\mathrm{vol}}{\mathrm{M}}\right)`)) +
      sub('4.4', 'Tratamiento estadístico de datos', R`<h5>Estandarización de la disolución patrón secundario</h5><p>A partir de los gastos de KMnO₄ (previa corrección por tramo de bureta), la masa de H₂C₂O₄·2H₂O patrón primario (MM = 126,07 g/mol) pesada en la balanza analítica, el volumen de disolución de patrón primario y el volumen de verificación de la pipeta aforada utilizada, se obtienen los valores de concentración molar de la disolución patrón secundario. Se promediarán aquellos valores concordantes, determinados sabiendo que \(\sigma_r=5{,}1\times10^{-5}\ \mathrm{mol/L}\). La incertidumbre asociada al resultado final se calcula utilizando la misma desviación estándar.</p><h5>Contenido de peróxido de hidrógeno en la muestra</h5><p>Para la muestra, el resultado final se expresará como volúmenes de H₂O₂. El intervalo de réplica y la incertidumbre se calcularán sabiendo que \(\sigma_r=0{,}025\) vol.</p>`) +
      sub('4.5', 'Cumplimiento con especificación farmacopeica', '<p>Según USP, una solución de uso tópico de peróxido de hidrógeno 3 % (m/v) debe contener no menos de 2,5 g y no más de 3,5 g de peróxido de hidrógeno por cada 100 mL. Verificar el cumplimiento de la solución problema según la especificación de USP (USP 30 NF 25, pág. 2556).</p>')) +
    sec('5', 'Evaluación', '<p>Se evaluará el desempeño global en el laboratorio, la manipulación correcta y segura de los materiales y los reactivos, la correcta disposición y gestión de residuos generados. Se tendrá en cuenta la veracidad y precisión de los resultados obtenidos (valor medio y número de valores promediables), y la correcta elaboración del informe.</p>') +
    sec('6', 'Preguntas de autocontrol', abc([
      '¿Por qué calienta la solución luego de agregar 1 mL de KMnO₄ sobre la solución de H₂C₂O₄?',
      '¿Por qué enrasa con la parte superior del menisco?',
      '¿Cómo se define la unidad «volúmenes» para el H₂O₂?',
      '¿Por qué se requiere agregar H₂SO₄ al medio de valoración cuando se utiliza KMnO₄?',
      '¿Cómo se identifica el punto final de esta valoración?',
      'Deducir las ecuaciones de la parte 4.3, con las cuales calcula las concentraciones de la disolución patrón secundario y de la muestra problema.',
      R`Calcular el \(\Delta E^0\) para la reacción entre el KMnO₄ y el H₂O₂.`,
      'Si el H₂O₂ usualmente se utiliza como <b>oxidante</b>, ¿por qué en esta instancia actúa como <b>reductor</b>?']))
};

/* ================= PRÁCTICA 7 · Yodopovidona ================= */
P[7] = {
  titulo: 'Valoración de una solución de I₂ de uso tópico (yodopovidona)',
  html:
    sec('1', 'Objetivos del práctico', ul(['Preparación de una solución de Na₂S₂O₃ de concentración aproximada 0,05 M y valoración de la misma por yodometría, utilizando KIO₃ patrón primario / KI.', 'Valoración de una solución problema de I₂ con la solución valorada de Na₂S₂O₃.', 'Verificar el cumplimiento de las especificaciones de la USP para el producto analizado.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teórico Redox Parte II (yodi- y yodometrías) y bibliografía asociada (Skoog, Harris, etc.).'])) +
    sec('3', 'Parte experimental',
      sub('3.1', 'Diagramación de la práctica',
        '<h5>Preparación de la solución de Na₂S₂O₃</h5><p>Calcular la masa de Na₂S₂O₃·5H₂O (248,19 g/mol) necesaria para preparar 100,00 mL de solución 0,05 M.</p>' +
        '<h5>Valoración de la solución de Na₂S₂O₃</h5><p>Se valorará la solución de Na₂S₂O₃ con KIO₃ / KI. Sabiendo que la relación molar entre KIO₃ y Na₂S₂O₃ es:</p>' + eq(R`\frac{n_{\mathrm{yodato}}}{1}=\frac{n_{\mathrm{tiosulfato}}}{6}`) + '<p>determinar la masa necesaria de KIO₃ (214,00 g/mol) para obtener un gasto de bureta de 8 mL.</p><p class="lpsrc">Tener en cuenta que para esta práctica se utilizará un exceso de KI y medio ácido dado por H₂SO₄ 4 M. Además, se utilizará solución de almidón como indicador del punto final.</p>' +
        '<h5>Valoración de la solución problema de I₂ con la solución estandarizada de Na₂S₂O₃</h5><p>Calcular el volumen de toma de solución problema de I₂ (concentración aproximada 1 % p-v de I₂) para obtener un gasto de 8,0 mL.</p>') +
      sub('3.2', 'Tratamiento estadístico de datos', R`<p>Se promediarán al menos 3 valores cuyo coeficiente de variación sea menor a 1 %. Calcular con dichos valores la desviación estándar muestral (\(s\)) y el <b>CAI</b>, y expresar el resultado como un \(\mathrm{IC}_{95\%}\).</p>`)) +
    sec('4', 'Preguntas de autocontrol', abc([
      '¿Qué es el anión triyoduro? ¿Es lo mismo que yoduro? ¿Cómo se forma?',
      '¿Qué es una YODI-metría? ¿Qué es una YODO-metría?',
      'Mencione cómo se prepara y se conserva una solución de I₂.',
      'Escriba todas las reacciones químicas involucradas en la valoración del Na₂S₂O₃ con KIO₃ / KI y deduzca la relación estequiométrica entre n (yodato) y n (tiosulfato).',
      'Exprese la C (Na₂S₂O₃) en función del G<sub>b</sub> y de la masa de KIO₃ empleada.',
      'Imagine que el laboratorio no cuenta con KIO₃. ¿Hay alternativas químicas para realizar la presente práctica?',
      'Calcule cuál es la masa mínima de KI necesaria durante la valoración del Na₂S₂O₃.',
      '¿Es la reacción entre I₂ y Na₂S₂O₃ adecuada para ser utilizada en una valoración? Justifique calculando su K<sub>eq</sub>.',
      'Escriba la reacción química correspondiente a la valoración de la muestra problema (considere al I₂ como analito, no a la yodopovidona).',
      '¿Qué indicador usa en la práctica? ¿Por qué se usa dicho indicador? ¿En qué momento lo agrega?']))
};

/* ================= PRÁCTICA 10 · KBr por retro-Volhard ================= */
P[10] = {
  titulo: 'Determinación del % m-m de una muestra de KBr',
  html:
    sec('1', 'Objetivos del práctico', ul(['Aplicación del método de Volhard para la determinación del % m-m de una muestra de KBr.'])) +
    sec('2', 'Conocimientos teóricos requeridos', ul(['Teórico Argentometrías, métodos de Volhard, Mohr y Fajans, y bibliografía asociada (Skoog, Harris, etc.).'])) +
    sec('3', 'Parte experimental',
      '<p>Sabiendo que la muestra posee aproximadamente un 100 % m-m de KBr y que además:</p>' + ul(['Se cuenta con una solución de AgNO₃ 0,1 M.', 'Se cuenta con una solución valorada de KSCN 0,12500 M.']) +
      '<p>Determinar:</p>' + ul(['El volumen de solución de AgNO₃ a agregar en el blanco para obtener un gasto de solución valorada de KSCN de 8,00 mL.', 'La toma de la muestra problema a agregar en la retrovaloración, para obtener un gasto de solución de KSCN de 2,00 mL.']) +
      '<p class="note"><i>Nota:</i> se utilizarán 2 mL de HNO₃ 1:2 por cada valoración. Para la detección del punto final se utilizará una solución recién preparada de Fe(NO₃)₃ 0,5 M (0,5 mL).</p>' +
      sub('3.1', 'Tratamiento estadístico de datos', R`<p>Se analizará la presencia de valores anómalos por medio del test de Dixon y se promediarán aquellos que cumplan H<sub>0</sub> para dicho test estadístico. Con el promedio y la desviación estándar muestral (\(s\)) se calculará el <b>CAI</b> y se expresará el resultado como un \(\mathrm{IC}_{95\%}\).</p>`)) +
    sec('4', 'Preguntas de autocontrol', abc([
      'Defina valoración de precipitación. Defina argentometría.',
      '¿Cómo se define K<sub>ps</sub>? ¿La K<sub>ps</sub> está relacionada con la solubilidad de un compuesto iónico?',
      '¿Es posible aplicar la metodología de la clase de hoy para valorar una solución problema de NaCl de igual concentración? En caso contrario, proponga alternativas.',
      '¿En qué se basa la detección del punto final en la práctica de hoy?',
      '¿Qué otras formas conoce para detectar el punto final en una argentometría?',
      '¿Cuál es la solubilidad de AgSCN a 25 °C? ¿Y la del AgBr?',
      '¿Cómo prepararía una solución valorada de KSCN? ¿Y una solución valorada de AgNO₃?',
      'Calcular el pAg en el punto equivalente del blanco de la clase de hoy.',
      'Proponga dos maneras de dosificar las siguientes especies: MgCl₂, HBr, FeCl₂, NH₄SCN, Na₂C₂O₄, Na₂S, K₂CO₃.']))
};
})();
