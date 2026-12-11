/* Tablas de datos de consulta (separadas de los protocolos). Se muestran en #lab-tablas */
(function(){
const R=String.raw;
const P=window.LAB_PRACT=window.LAB_PRACT||{};
const img=(f,alt,cap,w)=>`<figure class="lpf"><img src="practicos/img/${f}" alt="${alt}" loading="lazy" style="max-width:min(100%,${w||'100%'})"><figcaption>${cap}</figcaption></figure>`;
const tb=(head,rows,cls)=>`<div class="lpt"><table class="${cls||''}"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i==0?' class="n"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sec=(n,t,h)=>`<section class="lps" id="tb-${n}"><h2><span>${n}</span>${t}</h2>${h}</section>`;
P.tablas={titulo:'Tablas de datos',html:
`<nav class="lpidx" aria-label="Índice de tablas"><a href="#lab-tablas" data-tb="a">a · Estadísticas</a><a href="#lab-tablas" data-tb="b">b · Patrones</a><a href="#lab-tablas" data-tb="c">c · Ácidos y bases concentrados</a><a href="#lab-tablas" data-tb="d">d · Acidez</a><a href="#lab-tablas" data-tb="e">e · Indicadores</a><a href="#lab-tablas" data-tb="f">f · Potenciales</a><a href="#lab-tablas" data-tb="g">g · K<sub>ps</sub></a></nav>`+
sec('a','Tablas estadísticas',
 '<h3>Distribución <i>t</i> de Student</h3>'+img('tb-t-student.jpg','Tabla de la distribución t de Student','Tabla A.2. La distribución <i>t</i>: valores críticos de |<i>t</i>| para 90, 95, 98 y 99 % de confianza según los grados de libertad.','640px')+
 '<h3>Test de Dixon (<i>Q</i>)</h3>'+img('tb-dixon.jpg','Valores críticos de Q de Dixon','Valores críticos para el cociente de rechazo <i>Q</i>. Se rechaza el dato si <i>Q</i> &gt; <i>Q</i><sub>crít</sub>.','640px')+
 '<h3>Test de Grubbs (<i>G</i>)</h3>'+img('tb-grubbs.jpg','Valores críticos de G de Grubbs','Tabla A.6. Valores críticos de <i>G</i> (<i>P</i> = 0,05) para un contraste de dos colas. Tomados de Barnett y Lewis, <i>Outliers in Statistical Data</i>, 2.ª ed., 1984.','640px'))+
sec('b','Patrones primarios y secundarios',
 '<h3>Sustancias para patrones primarios</h3>'+tb(['Sustancia','Fórmula','MM (g/mol)','Conservación'],[
 ['Carbonato de sodio','Na<sub>2</sub>CO<sub>3</sub>','105,99','Estufa 105 °C, 2 h'],
 ['Ácido oxálico dihidratado','H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>·2H<sub>2</sub>O','126,08','Temperatura ambiente'],
 ['Sulfato de magnesio heptahidratado','MgSO<sub>4</sub>·7H<sub>2</sub>O','246,52','Higróstato'],
 ['Yodato de potasio','KIO<sub>3</sub>','214,00','Estufa 105 °C, 2 h'],
 ['Dicromato de potasio','K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>','294,20','Estufa 105 °C, 2 h'],
 ['Cloruro de sodio','NaCl','58,44','Estufa 105 °C, 2 h'],
 ['Sal de Mohr','Fe(NH<sub>4</sub>)<sub>2</sub>(SO<sub>4</sub>)<sub>2</sub>·6H<sub>2</sub>O','392,14','Temperatura ambiente'],
 ['Tetraborato de sodio decahidratado (bórax)','Na<sub>2</sub>B<sub>4</sub>O<sub>7</sub>·10H<sub>2</sub>O','381,42','Higróstato'],
 ['Ftalato ácido de potasio','KHC<sub>8</sub>H<sub>4</sub>O<sub>4</sub>','204,23','Temperatura ambiente'],
 ['Tris(hidroximetil)aminometano','(HOCH<sub>2</sub>)<sub>3</sub>CNH<sub>2</sub>','121,16','Temperatura ambiente']])+
 '<h3>Sustancias para patrones secundarios</h3>'+tb(['Sustancia','Fórmula','MM (g/mol)','Conservación'],[
 ['Permanganato de potasio','KMnO<sub>4</sub>','158,04','Frascos ámbar'],
 ['Tiosulfato de sodio pentahidratado','Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>·5H<sub>2</sub>O','248,22','Temperatura ambiente'],
 ['EDTA disódico dihidratado','Na<sub>2</sub>H<sub>2</sub>Y·2H<sub>2</sub>O','372,20','Temperatura ambiente'],
 ['Yodo','I<sub>2</sub>','253,80','Frascos ámbar'],
 ['Peróxido de hidrógeno','H<sub>2</sub>O<sub>2</sub>','34,02','Heladera'],
 ['Nitrato de plata','AgNO<sub>3</sub>','169,88','Temperatura ambiente, frasco oscuro']]))+
sec('c','Ácidos y bases concentrados',
 tb(['Reactivo','Fórmula','MM (g/mol)','Densidad (g/mL)','% m-m','Concentración (mol/L)'],[
 ['Ácido acético glacial','CH<sub>3</sub>COOH','60,06','1,05','99,5','17,4'],
 ['Ácido clorhídrico','HCl','36,46','1,18','35–37','12'],
 ['Ácido sulfúrico','H<sub>2</sub>SO<sub>4</sub>','98,09','1,84','96–98','18'],
 ['Ácido nítrico','HNO<sub>3</sub>','63,02','1,42','65–71','16'],
 ['Ácido fosfórico','H<sub>3</sub>PO<sub>4</sub>','98,00','1,70','85','14,7'],
 ['Amoníaco','NH<sub>3</sub>','17,04','0,90','28','14,8']])+
 '<p class="note">Los valores corresponden a reactivos típicos. Verifique siempre la densidad y el porcentaje en la etiqueta del frasco o en el certificado de análisis (CoA) del lote que utilice.</p>')+
sec('d','Constantes de acidez y basicidad',img('tb-acidez.jpg','Tabla de constantes de acidez Ka y pKa de ácidos comunes','Constantes de acidez (<i>K</i><sub>a</sub>) y valores de p<i>K</i><sub>a</sub> de ácidos comunes y de sus bases conjugadas. La flecha indica el sentido en que aumenta la fuerza del ácido y de la base conjugada.','720px'))+
sec('e','Indicadores ácido-base',img('tb-indicadores-tabla.jpg','Tabla de indicadores ácido-base importantes','Algunos indicadores ácido-base importantes: intervalo de transición, p<i>K</i><sub>a</sub>, cambio de color y tipo de indicador.','720px')+img('tb-indicadores-rangos.jpg','Rangos de viraje de indicadores en función del pH','Intervalos de viraje de los indicadores en función del pH.','560px'))+
sec('f','Potenciales estándar de reducción',img('tb-potenciales.jpg','Tabla de potenciales estándar de reducción','Potenciales estándar de reducción (<i>E</i>°, en V). El F<sub>2</sub> es el oxidante más fuerte y el HF es el reductor más débil; el Li es el reductor más fuerte y el Li<sup>+</sup> es el oxidante más débil.','760px')+'<p class="note"><b>El F<sub>2</sub> es el OXIDANTE MÁS FUERTE</b>, el HF es el REDUCTOR MÁS DÉBIL. <b>El Li es el REDUCTOR MÁS FUERTE</b>, el Li<sup>+</sup> es el OXIDANTE MÁS DÉBIL.</p>')+
sec('g','Constantes del producto de solubilidad',img('tb-kps-1.jpg','Constantes del producto de solubilidad a 25 °C, primera parte','Constantes del producto de solubilidad a 25 °C (1 de 2).','680px')+img('tb-kps-2.jpg','Constantes del producto de solubilidad, segunda parte','Constantes del producto de solubilidad (2 de 2). Datos tomados de A. E. Martell y R. M. Smith, <i>Critical Stability Constants</i>, vols. 3–6, Plenum, 1976–1989. En la mayoría de los casos, para diluciones infinitas y 25 °C.','680px'))
};
})();
