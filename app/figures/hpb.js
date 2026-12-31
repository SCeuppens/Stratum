/* Stratum figures for the unit hpb: liver, biliary tree, pancreas and spleen.
   All drawings are original schematics. Everything is wrapped in one function so that
   helper names cannot collide with figure files written for other units. */
(() => {
  const ART = '#C2433A', ART2 = '#D24B42', VEIN = '#4A6FC4', BILE = '#3E9B5A', GB = '#86BC72', GBS = '#4F8A42';
  const LIV = '#B5604F', LIVS = '#8E4536', PANC = '#F1C27D', PANCS = '#C9974A', SPL = '#9C5C7E', DUO = '#E8A28F', DUOS = '#C27A68';
  const T = '#2A9D8F', BONE = '#EFE6D3', CORD = '#EADBC2';

  const svg = (h, label) => `<svg viewBox="0 0 520 ${h}" class="figsvg" role="img" aria-label="${label}">`;
  const note = (x, y, t, a = 'start') => `<text class="flbl" x="${x}" y="${y}" font-size="10" fill="#8A8577" text-anchor="${a}">${t}</text>`;
  const hsl = (id, d, w = 12) => `<path class="hs line" data-target="${id}" d="${d}" stroke-width="${w}"/>`;
  const hsp = (id, d) => `<path class="hs" data-target="${id}" d="${d}"/>`;
  const hse = (id, cx, cy, rx, ry, rot = 0) => `<ellipse class="hs" data-target="${id}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
  const hsg = (id, pts) => `<polygon class="hs" data-target="${id}" points="${pts}"/>`;
  const vessel = (d, c, w, extra = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${extra}/>`;
  const duct = (d, w) => vessel(d, '#2E7A45', w + 2) + vessel(d, BILE, w);
  // Labels on the right: kept near the level of their structure, spread so they never overlap.
  function labels(items, top, gap, bottom, tx = 330) {
    items = [...items].sort((a, b) => a[2] - b[2]);
    const ys = []; let prev = top - gap;
    for (const it of items) { const y = Math.max(it[2], prev + gap); ys.push(y); prev = y; }
    for (let i = ys.length - 1; i >= 0; i--) { const lim = i === ys.length - 1 ? bottom : ys[i + 1] - gap; if (ys[i] > lim) ys[i] = lim; }
    return items.map((it, i) => lbl(it[0], it[1], it[2], ys[i], tx)).join('');
  }

  /* 1. Visceral surface of the liver */
  function figHpbVisceral() {
    const outline = 'M16 132 C14 76 56 38 124 34 C178 32 238 44 282 66 C306 78 312 96 300 112 C286 130 254 140 228 152 C206 162 196 182 186 206 C172 240 140 266 96 266 C52 266 20 232 16 190 Z';
    const right = 'M16 132 C14 76 56 38 110 34 L110 98 L134 104 L140 142 C124 170 104 200 100 230 L100 266 C52 266 20 232 16 190 Z';
    const left = 'M182 40 C230 44 270 56 290 70 C308 82 312 98 300 112 C286 130 254 140 228 152 C206 162 198 180 194 196 C196 176 192 160 188 142 L186 118 C190 96 186 70 182 40 Z';
    const quad = 'M150 144 L188 144 C192 160 196 176 194 196 C186 214 176 236 158 252 C150 240 146 226 147 210 C149 188 150 166 150 144 Z';
    const caud = 'M134 36 C150 34 168 36 182 40 C186 70 190 96 186 118 L140 118 C136 110 134 100 134 96 Z';
    const bare = 'M42 70 C54 50 80 40 108 38 L108 86 C86 90 60 88 42 70 Z';
    const gb = 'M140 142 C150 160 148 194 144 222 C140 250 132 272 120 272 C106 272 103 252 106 224 C110 194 124 160 134 142 Z';
    const teres = 'M188 144 C192 160 196 178 194 198 C194 206 196 214 200 222', ven = 'M186 120 C190 96 186 70 182 40';
    let s = svg(300, 'Visceral surface of the liver');
    s += `<path d="${outline}" fill="${LIV}" stroke="${LIVS}" stroke-width="1.5"/>`;
    s += `<path d="${left}" fill="#C0705D"/><path d="${quad}" fill="#C87C67"/><path d="${caud}" fill="#A9584A"/>`;
    s += `<path d="${bare}" fill="#DDAE9E" stroke="${T}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    for (const [cx, cy, rx, ry, t] of [[58, 160, 26, 32, 'renal'], [62, 228, 26, 18, 'colic'], [250, 104, 30, 16, 'gastric']])
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(0,0,0,.06)" stroke="rgba(255,255,255,.45)" stroke-dasharray="3 3"/><text class="flbl" x="${cx}" y="${cy + 3}" font-size="9" text-anchor="middle" fill="#6B4A40">${t}</text>`;
    s += `<rect x="110" y="24" width="22" height="76" rx="9" fill="${VEIN}" stroke="#36559E"/>`;
    s += `<rect x="134" y="116" width="54" height="28" rx="12" fill="#6E3328"/>`;
    s += `<circle cx="162" cy="124" r="7.5" fill="${VEIN}"/><circle cx="148" cy="136" r="4.5" fill="${BILE}"/><circle cx="176" cy="136" r="3.8" fill="${ART2}"/>`;
    s += vessel(ven, '#6E3328', 5) + vessel(ven, CORD, 2.2);
    s += vessel(teres, '#6E3328', 6) + vessel(teres, CORD, 3);
    s += `<path d="${gb}" fill="${GB}" stroke="${GBS}" stroke-width="1.4"/>` + vessel('M136 142 C140 136 144 134 148 136', BILE, 3);
    s += note(212, 22, 'posterior border') + note(222, 246, 'anterior border') + note(8, 292, "patient's right") + note(236, 292, "patient's left");
    s += hsp('lobus_hepatis_dexter', right) + hsp('lobus_hepatis_sinister', left) + hsp('lobus_quadratus', quad) + hsp('lobus_caudatus', caud) + hsp('area_nuda', bare);
    s += hsp('vesica_biliaris', gb) + `<rect class="hs" data-target="v_cava_inferior" x="108" y="22" width="26" height="80" rx="9"/><rect class="hs" data-target="porta_hepatis" x="132" y="114" width="58" height="32" rx="12"/>`;
    s += hsl('lig_teres_hepatis', teres, 12) + hsl('lig_venosum', ven, 12);
    s += labels([['v_cava_inferior', 132, 50], ['area_nuda', 80, 64], ['lig_venosum', 186, 80], ['lobus_caudatus', 160, 74], ['porta_hepatis', 188, 128],
      ['lobus_hepatis_sinister', 260, 132], ['lig_teres_hepatis', 196, 186], ['lobus_quadratus', 172, 206], ['lobus_hepatis_dexter', 70, 194], ['vesica_biliaris', 124, 250]], 14, 24, 286);
    return s + `</svg>`;
  }

  /* 2. Couinaud segments, anterior view */
  function figHpbSegments() {
    const outline = 'M14 120 C14 62 70 30 150 32 C214 34 272 60 304 100 C308 110 298 118 282 124 C252 140 232 170 216 200 C198 236 172 262 132 268 C82 274 30 262 18 222 C12 190 12 150 14 120 Z';
    const seg = {
      segmentum_hepatis_7: ['0,0 151,0 151,46 78,150 0,150', '#C9846E'],
      segmentum_hepatis_8: ['151,46 149.2,150 78,150', '#D9975C'],
      segmentum_hepatis_6: ['0,150 78,150 0,264', '#DFA28C'],
      segmentum_hepatis_5: ['78,150 149.2,150 146,266 146,320 0,320 0,264', '#EBBB88'],
      segmentum_hepatis_4: ['151,0 205,0 210.8,67.6 218.3,150 149.2,150 152,46', '#C9A47C'],
      segmentum_hepatis_4b: ['149.2,150 218.3,150 224,214 232,320 146,320 146,266', '#DBBF9A'],
      segmentum_hepatis_2: ['205,0 330,0 330,108 304,104 210.8,67.6', '#B98CA8'],
      segmentum_hepatis_3: ['210.8,67.6 304,104 330,108 330,320 232,320 224,214 218.3,150', '#D2AAC0']
    };
    let s = svg(330, 'Functional segments of the liver, anterior view');
    s += `<defs><clipPath id="hpbSegClip"><path d="${outline}"/></clipPath></defs>`;
    s += `<g clip-path="url(#hpbSegClip)">`;
    for (const [, [p, c]] of Object.entries(seg)) s += `<polygon points="${p}" fill="${c}"/>`;
    s += `<line x1="0" y1="150" x2="218" y2="150" stroke="#6E3328" stroke-width="1.2" stroke-dasharray="5 4"/>`;
    s += vessel('M162 268 C162 230 162 196 162 170 C130 160 100 156 52 154 M162 170 C186 160 206 152 218 140 C232 126 254 112 280 104', '#6C63B5', 7, 'opacity=".55"');
    s += `</g>`;
    s += `<path d="${outline}" fill="none" stroke="${LIVS}" stroke-width="1.5"/>`;
    s += `<ellipse cx="151" cy="80" rx="21" ry="15" fill="rgba(120,80,150,.30)" stroke="#6A4A8A" stroke-dasharray="3 2"/>`;
    const rhv = 'M149 46 L22 232', mhv = 'M152 46 L146 262', lhv = 'M155 46 L298 103';
    s += vessel(rhv, '#2F4F95', 7) + vessel(rhv, VEIN, 5) + vessel(mhv, '#2F4F95', 7) + vessel(mhv, VEIN, 5) + vessel(lhv, '#2F4F95', 6) + vessel(lhv, VEIN, 4);
    s += `<rect x="141" y="4" width="20" height="46" rx="8" fill="${VEIN}" stroke="#2F4F95"/>`;
    s += vessel('M208 34 L224 214 L228 244', T, 2.2);
    s += `<ellipse cx="140" cy="272" rx="13" ry="8" fill="${GB}" stroke="${GBS}"/>`;
    s += note(4, 322, "patient's right") + note(236, 322, "patient's left") + note(4, 146, 'portal plane', 'start');
    for (const [id, [p]] of Object.entries(seg)) s += `<polygon class="hs" clip-path="url(#hpbSegClip)" data-target="${id === 'segmentum_hepatis_4b' ? 'segmentum_hepatis_4' : id}" points="${p}"/>`;
    s += hse('vesica_biliaris', 140, 272, 15, 10) + hsl('lig_falciforme', 'M208 34 L224 214 L228 244', 10);
    s += hsl('v_portae_hepatis', 'M162 262 L162 172', 10);
    s += hsl('v_hepatica_dextra', rhv, 11) + hsl('v_hepatica_intermedia', mhv, 11) + hsl('v_hepatica_sinistra', lhv, 11);
    s += hse('segmentum_hepatis_1', 151, 80, 19, 13) + `<rect class="hs" data-target="v_cava_inferior" x="139" y="2" width="24" height="44" rx="8"/>`;
    s += labels([['v_cava_inferior', 161, 16], ['segmentum_hepatis_7', 56, 90], ['segmentum_hepatis_1', 168, 82], ['segmentum_hepatis_8', 128, 120], ['v_hepatica_sinistra', 240, 80],
      ['segmentum_hepatis_2', 262, 78], ['segmentum_hepatis_4', 186, 118], ['v_hepatica_dextra', 90, 112], ['v_hepatica_intermedia', 150, 140], ['lig_falciforme', 218, 150],
      ['segmentum_hepatis_3', 250, 150], ['segmentum_hepatis_6', 30, 196], ['segmentum_hepatis_5', 110, 214], ['v_portae_hepatis', 162, 236], ['vesica_biliaris', 150, 274]], 12, 20.5, 318);
    return s + `</svg>`;
  }

  /* 3. Extrahepatic bile ducts and pancreatic ducts, anterior view */
  function figHpbBiliary() {
    const gb = 'M120 96 C132 104 128 122 114 136 C100 152 92 176 84 196 C74 218 50 222 42 206 C36 190 48 166 62 146 C78 124 96 104 108 96 C112 93 116 93 120 96 Z';
    const rhd = 'M108 26 C124 36 140 48 152 60', lhd = 'M206 24 C186 36 168 48 154 60', chd = 'M153 60 C152 80 151 100 150 120';
    const cys = 'M120 100 C128 92 134 104 138 108 C142 113 145 117 150 121', cbd = 'M150 121 C150 150 147 178 141 204 C134 226 122 242 110 250';
    const duo = 'M262 150 L122 150 C102 150 92 160 92 180 L92 262 C92 284 104 292 130 292 L236 292 C252 292 258 282 258 266 L258 246';
    const panc = 'M110 168 C150 162 196 168 226 178 C256 170 284 158 304 156 C316 162 314 180 302 188 C278 200 252 208 234 222 C220 252 200 272 160 276 C130 278 110 268 108 240 C106 210 106 186 110 168 Z';
    const mpd = 'M298 176 C264 198 232 204 204 214 C174 224 150 236 130 245 C122 249 116 250 108 250', apd = 'M174 222 C152 221 128 221 108 221';
    let s = svg(320, 'Extrahepatic bile ducts and pancreatic ducts, anterior view');
    s += `<path d="M0 0 L310 0 L310 28 C250 44 200 38 160 42 C120 46 60 58 0 50 Z" fill="#E4BFB3" stroke="#C9998A"/>`;
    s += duct(rhd, 4) + duct(lhd, 4) + duct(chd, 5) + duct(cbd, 6);
    s += `<path d="${gb}" fill="${GB}" stroke="${GBS}" stroke-width="1.4"/>` + duct(cys, 3.5);
    s += `<ellipse cx="114" cy="110" rx="12" ry="9" transform="rotate(-50 114 110)" fill="#77AE63" stroke="${GBS}" stroke-dasharray="2 2"/>`;
    s += `<path d="${duo}" stroke="${DUOS}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${duo}" stroke="${DUO}" stroke-width="26" fill="none" stroke-linecap="round"/>`;
    s += `<path d="${panc}" fill="${PANC}" stroke="${PANCS}"/>`;
    s += vessel('M150 150 C149 172 146 190 141 204 C134 226 122 242 110 250', BILE, 5, 'stroke-dasharray="5 3"');
    s += vessel(mpd, '#B07F28', 3.5) + vessel(apd, '#B07F28', 2.4, 'stroke-dasharray="4 2"');
    s += `<circle cx="111" cy="250" r="5.5" fill="#2E7A45"/><circle cx="99" cy="250" r="4.5" fill="#D9786A" stroke="#9C4A3E"/><circle cx="100" cy="221" r="3.5" fill="#D9786A" stroke="#9C4A3E"/>`;
    s += note(8, 312, "patient's right") + note(230, 312, "patient's left") + note(250, 132, 'to pylorus');
    s += `<path class="hs" data-target="hepar" d="M0 0 L310 0 L310 28 C250 44 200 38 160 42 C120 46 60 58 0 50 Z"/>`;
    s += hsl('duodenum', duo, 26) + hsp('pancreas', panc) + hsp('vesica_biliaris', gb) + hse('collum_vesicae_biliaris', 114, 110, 13, 10, -50);
    s += hsl('ductus_pancreaticus', mpd, 9) + hsl('ductus_pancreaticus_accessorius', apd, 8);
    s += hsl('ductus_hepaticus_dexter', rhd, 10) + hsl('ductus_hepaticus_sinister', lhd, 10) + hsl('ductus_hepaticus_communis', chd, 11) + hsl('ductus_cysticus', cys, 10) + hsl('ductus_choledochus', cbd, 11);
    s += `<circle class="hs" data-target="ampulla_hepatopancreatica" cx="114" cy="249" r="9"/><circle class="hs" data-target="papilla_duodeni_major" cx="97" cy="252" r="9"/><circle class="hs" data-target="papilla_duodeni_minor" cx="98" cy="221" r="9"/>`;
    s += labels([['hepar', 250, 14], ['ductus_hepaticus_sinister', 196, 30], ['ductus_hepaticus_dexter', 116, 32], ['ductus_hepaticus_communis', 152, 82], ['collum_vesicae_biliaris', 120, 104],
      ['ductus_cysticus', 136, 106], ['ductus_choledochus', 148, 140], ['vesica_biliaris', 70, 170], ['pancreas', 290, 172], ['ductus_pancreaticus', 240, 200],
      ['papilla_duodeni_minor', 100, 221], ['ductus_pancreaticus_accessorius', 150, 222], ['ampulla_hepatopancreatica', 114, 250], ['papilla_duodeni_major', 98, 254], ['duodenum', 200, 292]], 14, 20.5, 312);
    return s + `</svg>`;
  }

  /* 4. Hepatocystic triangle, laparoscopic view */
  function figHpbCalot() {
    const liver = 'M0 0 L310 0 L310 98 C280 102 252 98 230 98 C200 100 168 110 138 118 C106 126 66 134 36 142 C20 146 8 150 0 152 Z';
    const liver2 = 'M0 186 C40 192 70 212 84 240 C94 262 98 284 96 300 L0 300 Z';
    const gb = 'M46 176 C38 150 60 120 90 90 C110 66 128 30 138 0 L198 0 C186 40 160 86 136 120 C118 146 96 176 76 190 C62 198 50 192 46 176 Z';
    const tri = '106,148 226,104 211,232';
    const cys = 'M74 186 C110 198 150 212 210 234', chd = 'M228 98 C224 140 218 190 211 234', cbd = 'M211 234 C208 256 206 278 204 300';
    const rha = 'M310 196 C284 190 258 182 236 172', rha2 = 'M224 168 C200 158 176 140 156 112', cya = 'M190 150 C170 146 150 140 128 136';
    const rouv = 'M10 232 C28 238 46 244 66 246';
    let s = svg(300, 'Hepatocystic triangle, laparoscopic view');
    s += `<rect x="0" y="0" width="310" height="300" rx="12" fill="#EAD2C3"/>`;
    s += `<path d="${liver}" fill="${LIV}" stroke="${LIVS}"/><path d="${liver2}" fill="${LIV}" stroke="${LIVS}"/>`;
    s += `<path d="M150 300 C172 270 232 262 310 268 L310 300 Z" fill="${DUO}" stroke="${DUOS}"/>`;
    s += `<polygon points="${tri}" fill="rgba(242,213,122,.45)" stroke="#B89A3A" stroke-dasharray="4 3"/>`;
    s += vessel(rha, ART, 4.5) + vessel('M236 172 L224 168', ART, 4.5, 'stroke-dasharray="3 3" opacity=".55"') + vessel(rha2, ART, 4.5) + vessel(cya, ART2, 3);
    s += duct(chd, 7) + duct(cbd, 8);
    s += `<path d="${gb}" fill="${GB}" stroke="${GBS}" stroke-width="1.4"/>` + duct(cys, 5);
    s += `<ellipse cx="138" cy="150" rx="7" ry="5" fill="#E9C9A6" stroke="#B08A5E"/>`;
    s += vessel(rouv, '#5E2A20', 4);
    s += note(8, 166, 'lateral') + note(258, 240, 'medial') + note(206, 16, 'fundus retracted');
    s += hsp('hepar', liver) + hsp('hepar', liver2) + hsp('duodenum', 'M150 300 C172 270 232 262 310 268 L310 300 Z') + hsp('vesica_biliaris', gb) + hsg('trigonum_cystohepaticum', tri);
    s += hsl('ductus_hepaticus_communis', chd, 12) + hsl('ductus_choledochus', cbd, 12) + hsl('a_hepatica_dextra', rha, 11) + hsl('a_hepatica_dextra', rha2, 10) + hsl('ductus_cysticus', cys, 11) + hsl('a_cystica', cya, 9);
    s += hse('nodus_cysticus', 138, 150, 12, 10) + hsl('sulcus_rouviere', rouv, 12);
    s += labels([['hepar', 260, 50], ['vesica_biliaris', 120, 90], ['a_hepatica_dextra', 270, 186], ['a_cystica', 176, 146], ['nodus_cysticus', 142, 152], ['trigonum_cystohepaticum', 180, 170],
      ['ductus_hepaticus_communis', 222, 150], ['ductus_cysticus', 150, 212], ['sulcus_rouviere', 52, 244], ['ductus_choledochus', 207, 266], ['duodenum', 260, 282]], 14, 24, 290);
    return s + `</svg>`;
  }

  /* 5. Coeliac trunk and its branches */
  function figHpbCoeliac() {
    const stom = 'M198 54 C204 30 244 18 262 40 C280 64 276 130 258 172 C240 210 186 214 156 190 L148 182 L152 166 C166 166 182 158 190 142 C200 120 200 86 198 54 Z';
    const panc = 'M104 196 C120 184 140 164 168 150 C204 136 250 130 290 128 L292 146 C256 150 220 156 192 164 C176 172 166 192 160 214 C154 240 120 252 106 238 C96 224 96 208 104 196 Z';
    const duo = 'M150 178 C128 176 106 174 96 184 C88 192 88 208 88 224 L88 244 C88 258 98 266 116 266 L180 266 C192 266 198 258 198 246 L198 234';
    const P = {
      ct: 'M159 124 L168 114', lga: 'M168 114 C176 94 188 72 198 58', lgl: 'M198 60 C204 86 204 114 194 138',
      spl: 'M168 114 C190 108 200 124 216 116 C232 108 242 124 258 116 C272 110 280 120 290 122', sg: 'M286 118 C278 100 272 80 266 60 M288 116 C284 106 280 96 274 88',
      lgeo: 'M288 128 C284 164 268 196 236 206', cha: 'M168 114 C154 114 138 116 122 118', pha: 'M122 118 C116 98 110 76 104 52',
      rha: 'M104 52 C88 42 70 34 46 30', lha: 'M104 52 C110 36 116 22 122 6', cys: 'M74 38 C70 50 64 62 58 72',
      rg: 'M114 88 C126 112 140 140 154 162 C166 164 180 156 190 142', gda: 'M122 118 C124 136 126 160 128 184',
      rgeo: 'M128 184 C152 208 190 218 234 206', spd: 'M128 184 C122 200 116 216 110 232', sma: 'M170 200 L172 340', ipd: 'M171 222 C150 228 130 234 112 236'
    };
    let s = svg(350, 'Coeliac trunk and its branches, anterior view');
    s += `<path d="M0 0 L150 0 C150 34 120 64 60 76 L0 78 Z" fill="#EFD8D0"/><ellipse cx="54" cy="84" rx="11" ry="17" transform="rotate(35 54 84)" fill="#D6E8CC" stroke="#9CBF8A"/>`;
    s += `<path d="M282 76 C302 72 316 96 314 124 C312 150 300 166 286 162 C294 140 294 102 282 76 Z" fill="#EBD2DF" stroke="#C49AB2"/>`;
    s += `<path d="${duo}" stroke="#F4D9D0" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${panc}" fill="#F8E7C6" stroke="#E2C48E"/>`;
    s += `<path d="${stom}" fill="rgba(244,214,204,.35)" stroke="#C99A8C" stroke-width="1.2" stroke-dasharray="5 3"/>`;
    s += `<rect x="150" y="0" width="16" height="350" rx="6" fill="#E9A39C" stroke="#C2433A" stroke-opacity=".5"/>`;
    s += vessel('M162 146 C168 160 170 180 170 200', '#8E2B24', 6, 'stroke-dasharray="4 3" opacity=".6"') + vessel(P.sma, '#8E2B24', 7) + vessel(P.sma, ART, 5);
    for (const k of ['lga', 'spl', 'cha', 'pha', 'gda']) s += vessel(P[k], ART, k === 'cha' || k === 'spl' ? 4.5 : 3.6);
    for (const k of ['lgl', 'sg', 'lgeo', 'rha', 'lha', 'rg', 'rgeo', 'spd', 'ipd', 'cys']) s += vessel(P[k], ART2, k === 'cys' || k === 'sg' ? 1.8 : 2.6);
    s += vessel(P.ct, '#8E2B24', 10) + vessel(P.ct, ART, 8);
    s += note(4, 342, "patient's right") + note(236, 342, "patient's left") + note(222, 160, 'stomach');
    s += `<rect class="hs" data-target="aorta_abdominalis" x="148" y="0" width="20" height="350"/>`;
    s += hsl('a_mesenterica_superior', 'M168 150 C170 170 171 200 172 340', 12) + hsl('a_gastrica_sinistra', P.lga + ' ' + P.lgl.replace('M198 60', 'M198 60'), 11) + hsl('a_splenica', P.spl, 12) + hsl('aa_gastricae_breves', P.sg, 10) + hsl('a_gastroomentalis_sinistra', P.lgeo, 10);
    s += hsl('a_gastroomentalis_dextra', P.rgeo, 10) + hsl('a_gastrica_dextra', P.rg, 10) + hsl('aa_pancreaticoduodenales_superiores', P.spd, 10) + hsl('a_pancreaticoduodenalis_inferior', P.ipd, 10);
    s += hsl('a_hepatica_communis', P.cha, 12) + hsl('a_gastroduodenalis', P.gda, 11) + hsl('a_hepatica_propria', P.pha, 11) + hsl('a_hepatica_dextra', P.rha, 10) + hsl('a_hepatica_sinistra', P.lha, 10) + hsl('a_cystica', P.cys, 9);
    s += hsl('truncus_coeliacus', P.ct, 14);
    s += labels([['a_hepatica_sinistra', 120, 12], ['a_hepatica_dextra', 60, 34], ['a_cystica', 64, 62], ['a_hepatica_propria', 112, 80], ['a_gastrica_sinistra', 190, 80], ['aa_gastricae_breves', 272, 84],
      ['a_gastrica_dextra', 134, 128], ['truncus_coeliacus', 165, 118], ['a_hepatica_communis', 140, 116], ['a_splenica', 240, 116], ['a_gastroduodenalis', 125, 150],
      ['a_gastroomentalis_sinistra', 278, 176], ['a_gastroomentalis_dextra', 200, 214], ['aa_pancreaticoduodenales_superiores', 117, 218], ['a_pancreaticoduodenalis_inferior', 146, 229],
      ['a_mesenterica_superior', 171, 290], ['aorta_abdominalis', 158, 320]], 12, 19.5, 334);
    return s + `</svg>`;
  }

  /* 6. Portal venous system */
  function figHpbPortal() {
    const pv = 'M150 192 C140 160 122 122 104 86', rpv = 'M104 86 C86 76 64 72 34 72', lpv = 'M104 86 C120 76 140 70 160 68';
    const spv = 'M292 146 C252 156 212 170 182 182 C170 186 160 190 150 192', smv = 'M144 330 C146 290 150 240 150 192', imv = 'M234 330 C230 286 220 236 204 176';
    const lgv = 'M208 44 C204 84 172 124 140 160', puv = 'M158 70 C158 130 158 220 158 296';
    let s = svg(340, 'Portal venous system, anterior view');
    s += `<path d="M0 0 L230 0 C226 50 180 100 110 116 L0 120 Z" fill="#E9C9BF" stroke="#CFA595"/>`;
    s += `<rect x="198" y="0" width="22" height="46" rx="6" fill="#F0D4CC" stroke="#D2A79A"/>`;
    s += `<path d="M282 96 C302 92 316 116 314 140 C312 166 300 182 286 178 C294 156 294 120 282 96 Z" fill="#D9B4C8" stroke="#B88AA4"/>`;
    s += `<circle cx="158" cy="306" r="9" fill="#F1E3D2" stroke="#BFA58C"/>`;
    s += vessel(smv, '#2F4F95', 12) + vessel(smv, VEIN, 10) + vessel(spv, '#2F4F95', 10) + vessel(spv, VEIN, 8) + vessel(imv, VEIN, 5);
    s += vessel(pv, '#2F4F95', 14) + vessel(pv, VEIN, 12) + vessel(rpv, VEIN, 7) + vessel(lpv, VEIN, 7);
    s += vessel(lgv, VEIN, 4) + vessel('M202 8 C212 14 204 22 212 28 C204 34 214 38 208 44', VEIN, 1.6);
    s += `<path d="M110 166 C150 152 210 150 286 150 L288 168 C230 172 190 176 176 188 C166 206 160 222 140 228 C116 230 104 212 106 192 C106 182 106 172 110 166 Z" fill="${PANC}" stroke="${PANCS}" opacity=".6"/>`;
    s += vessel(puv, VEIN, 2.2, 'stroke-dasharray="6 3"');
    for (const [x1, y1] of [[110, 262], [118, 284], [182, 286], [190, 262]]) s += vessel(`M${x1} ${y1} C${(x1 + 147) / 2} ${y1 - 8} 147 ${y1 - 14} 147 ${y1 - 20}`, VEIN, 2.4);
    s += note(240, 326, 'from rectum', 'middle') + note(110, 326, 'from small bowel', 'middle') + note(4, 140, "patient's right") + note(222, 20, 'oesophagus') + note(252, 236, "patient's left");
    s += `<path class="hs" data-target="hepar" d="M0 0 L230 0 C226 50 180 100 110 116 L0 120 Z"/>`;
    s += `<path class="hs" data-target="splen" d="M282 96 C302 92 316 116 314 140 C312 166 300 182 286 178 C294 156 294 120 282 96 Z"/>`;
    s += `<path class="hs" data-target="pancreas" d="M110 166 C150 152 210 150 286 150 L288 168 C230 172 190 176 176 188 C166 206 160 222 140 228 C116 230 104 212 106 192 C106 182 106 172 110 166 Z"/>`;
    s += `<circle class="hs" data-target="umbilicus" cx="158" cy="306" r="11"/>`;
    s += hsl('v_mesenterica_superior', smv, 14) + hsl('v_splenica', spv, 12) + hsl('v_mesenterica_inferior', imv, 11) + hsl('v_portae_hepatis', pv, 15) + hsl('v_portae_hepatis', rpv, 9) + hsl('v_portae_hepatis', lpv, 9);
    s += hsl('v_gastrica_sinistra', lgv, 10) + hsl('vv_paraumbilicales', 'M158 70 L158 120 M158 236 L158 294', 10);
    s += labels([['hepar', 60, 40], ['v_gastrica_sinistra', 198, 70], ['v_portae_hepatis', 126, 124], ['splen', 302, 120], ['pancreas', 260, 160], ['v_splenica', 250, 160],
      ['v_mesenterica_inferior', 228, 260], ['v_mesenterica_superior', 148, 256], ['vv_paraumbilicales', 158, 274], ['umbilicus', 166, 306]], 14, 26, 326);
    return s + `</svg>`;
  }

  /* 7. Pancreas and duodenum */
  function figHpbPancreas() {
    const d1 = 'M202 92 C170 92 130 92 104 96', d2 = 'M100 98 C84 104 78 120 78 140 L78 222', d3 = 'M78 226 C80 246 94 256 116 256 L212 256', d4 = 'M216 256 C236 256 246 244 250 228 L258 194';
    const duo = 'M202 92 C170 92 130 92 104 96 C86 100 78 116 78 140 L78 222 C78 246 92 256 116 256 L214 256 C236 256 246 244 250 228 L258 194 C262 184 272 180 286 182';
    const panc = 'M98 116 C120 108 150 112 168 120 C188 128 206 122 232 112 C258 102 278 88 296 82 C308 78 314 90 306 100 C290 112 264 128 240 140 C214 152 200 160 196 176 C192 192 194 212 194 228 C194 242 182 248 164 246 C140 244 110 238 100 222 C92 200 92 150 98 116 Z';
    const head = '92,108 152,110 162,170 150,206 150,244 96,232 90,170', unc = '150,204 194,206 196,236 182,248 150,244', neck = '152,110 168,118 198,124 198,176 162,170';
    const body = '198,124 232,112 270,98 284,124 240,140 214,152 198,176', tail = '270,98 300,78 314,94 284,124';
    const smv = 'M176 330 L176 178', sma = 'M194 330 L194 178', spa = 'M198 106 C220 92 240 100 258 88 C272 80 290 80 306 72', gda = 'M142 24 C142 60 141 90 140 122 C138 144 132 160 124 176';
    let s = svg(330, 'Pancreas and duodenum, anterior view');
    s += `<path d="M296 40 C314 38 318 70 312 88 C306 96 300 96 294 92 C302 76 302 54 296 40 Z" fill="#D9B4C8" stroke="#B88AA4"/>`;
    s += vessel('M176 178 L174 120 L170 40', VEIN, 9, 'stroke-dasharray="6 3" opacity=".55"') + vessel('M194 178 L194 128', ART, 6, 'stroke-dasharray="5 3" opacity=".55"');
    s += vessel('M124 30 C116 80 108 140 92 186', BILE, 4.5, 'stroke-dasharray="5 3" opacity=".7"');
    s += `<path d="${duo}" stroke="${DUOS}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${duo}" stroke="${DUO}" stroke-width="26" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M204 92 C206 78 222 66 244 64 C266 62 280 74 280 88 C280 102 264 110 246 110 C228 110 214 104 206 100 Z" fill="#F4DCD3" stroke="#D9B2A6"/>`;
    s += `<path d="${panc}" fill="${PANC}" stroke="${PANCS}" stroke-width="1.3"/>`;
    s += `<path d="M150 206 C162 214 178 214 196 210" stroke="${PANCS}" stroke-width="1" fill="none" stroke-dasharray="3 2"/><path d="M154 112 C160 140 162 160 162 172" stroke="${PANCS}" stroke-width="1" fill="none" stroke-dasharray="3 2"/>`;
    s += vessel(smv, '#2F4F95', 11) + vessel(smv, VEIN, 9) + vessel(sma, ART, 6);
    s += vessel(spa, ART, 4) + vessel('M142 24 C142 60 141 82 141 108', ART2, 3.4, 'stroke-dasharray="4 3" opacity=".6"') + vessel('M141 108 C140 130 136 152 124 176', ART2, 3.4);
    s += note(8, 322, "patient's right") + note(230, 322, "patient's left") + note(226, 58, 'stomach');
    s += hsl('pars_superior_duodeni', d1, 26) + hsl('pars_descendens_duodeni', d2, 26) + hsl('pars_horizontalis_duodeni', d3, 26) + hsl('pars_ascendens_duodeni', d4, 26);
    s += hsg('caput_pancreatis', head) + hsg('processus_uncinatus', unc) + hsg('collum_pancreatis', neck) + hsg('corpus_pancreatis', body) + hsg('cauda_pancreatis', tail);
    s += hsl('ductus_choledochus', 'M124 30 C118 70 114 100 110 120', 10) + hsl('a_gastroduodenalis', gda, 10) + hsl('a_splenica', spa, 10);
    s += hsl('v_mesenterica_superior', 'M176 330 L176 260 M176 252 L176 182', 11) + hsl('a_mesenterica_superior', 'M194 330 L194 260 M194 252 L194 182', 9);
    s += labels([['ductus_choledochus', 122, 44], ['a_gastroduodenalis', 142, 50], ['a_splenica', 256, 90], ['cauda_pancreatis', 296, 96], ['pars_superior_duodeni', 160, 92],
      ['collum_pancreatis', 180, 140], ['corpus_pancreatis', 236, 126], ['caput_pancreatis', 118, 170], ['pars_descendens_duodeni', 80, 180], ['processus_uncinatus', 170, 232],
      ['pars_ascendens_duodeni', 252, 214], ['pars_horizontalis_duodeni', 130, 258], ['v_mesenterica_superior', 176, 290], ['a_mesenterica_superior', 194, 300]], 14, 21.5, 316);
    return s + `</svg>`;
  }

  /* 8. Transverse section through the upper abdomen, seen from below */
  function figHpbSection() {
    const liver = 'M30 130 C34 80 70 44 130 40 C160 40 176 50 182 62 C170 84 150 98 140 112 C128 128 122 150 122 172 C122 192 114 210 96 222 C70 230 44 212 34 186 C28 168 28 148 30 130 Z';
    const stom = 'M184 62 C212 46 254 52 274 78 C292 102 288 134 270 148 C252 160 222 156 206 140 C194 128 186 100 184 62 Z';
    const sac = 'M146 112 C168 118 192 138 210 148 C232 160 254 160 268 156 L268 174 C246 180 222 180 200 178 C180 176 160 180 144 184 C138 166 138 132 146 112 Z';
    const panc = 'M150 190 C176 184 210 186 240 187 C252 187 260 188 266 190 L266 202 C248 204 220 202 190 202 C170 202 156 202 148 198 Z';
    const spleen = 'M270 158 C292 154 306 180 304 210 C302 236 284 252 264 248 C274 236 278 220 276 206 C274 190 274 172 270 158 Z';
    const gs = 'M270 146 C276 150 278 154 276 160', sr = 'M276 212 C262 212 248 214 236 216';
    let s = svg(300, 'Transverse section through the upper abdomen, seen from below');
    s += `<ellipse cx="156" cy="152" rx="150" ry="126" fill="#E8C9B5" stroke="#C48A6A"/><ellipse cx="156" cy="152" rx="138" ry="114" fill="#F7EFEA"/>`;
    s += `<ellipse cx="118" cy="258" rx="26" ry="16" fill="#D9867F"/><ellipse cx="194" cy="258" rx="26" ry="16" fill="#D9867F"/>`;
    s += `<circle cx="156" cy="236" r="22" fill="${BONE}" stroke="#B8A88A"/><circle cx="156" cy="262" r="7" fill="#FBF7EC" stroke="#B8A88A"/>`;
    s += `<ellipse cx="80" cy="232" rx="17" ry="24" transform="rotate(25 80 232)" fill="#C98A6A" stroke="#A66A4C"/><ellipse cx="232" cy="234" rx="17" ry="25" transform="rotate(-25 232 234)" fill="#C98A6A" stroke="#A66A4C"/>`;
    s += `<path d="${liver}" fill="${LIV}" stroke="${LIVS}"/>`;
    s += `<path d="${sac}" fill="rgba(42,157,143,.18)" stroke="${T}" stroke-dasharray="4 3"/>`;
    s += `<path d="${stom}" fill="${DUO}" stroke="${DUOS}"/>`;
    s += `<path d="${spleen}" fill="${SPL}" stroke="#6E3D58"/>`;
    s += `<path d="${panc}" fill="${PANC}" stroke="${PANCS}"/>` + vessel('M190 204 C220 205 244 205 266 203', ART, 2.4) + vessel('M190 208 C220 209 244 209 266 207', VEIN, 2.4);
    s += vessel('M144 108 C160 108 176 104 190 100', T, 3) + vessel(gs, T, 3) + vessel(sr, T, 3) + vessel('M266 190 C270 196 272 204 276 212', T, 2);
    s += `<ellipse cx="140" cy="168" rx="14" ry="12" fill="rgba(42,157,143,.15)" stroke="${T}" stroke-width="2"/>`;
    s += `<circle cx="141" cy="172" r="5.5" fill="${VEIN}"/><circle cx="134" cy="163" r="3.4" fill="${BILE}"/><circle cx="147" cy="163" r="2.8" fill="${ART2}"/>`;
    s += `<ellipse cx="128" cy="204" rx="13" ry="9" fill="${VEIN}" stroke="#2F4F95"/><circle cx="174" cy="208" r="9.5" fill="${ART2}" stroke="#9C2F28"/>`;
    s += note(124, 12, 'anterior', 'middle') + note(6, 292, "patient's right") + note(236, 292, "patient's left");
    s += hsp('hepar', liver) + hsp('bursa_omentalis', sac) + hsp('gaster', stom) + hsp('splen', spleen);
    s += hse('ren', 80, 232, 17, 24, 25) + hse('ren', 232, 234, 17, 25, -25) + hsp('pancreas', panc);
    s += hsl('omentum_minus', 'M144 108 C160 108 176 104 190 100', 10) + hsl('lig_gastrosplenicum', gs, 12) + hsl('lig_splenorenale', sr, 12);
    s += hse('lig_hepatoduodenale', 140, 167, 15, 11) + hse('foramen_omentale', 134, 188, 13, 8) + hse('v_cava_inferior', 128, 205, 13, 8) + `<circle class="hs" data-target="aorta_abdominalis" cx="174" cy="208" r="10"/>`;
    s += labels([['omentum_minus', 168, 106], ['gaster', 250, 90], ['hepar', 70, 120], ['lig_gastrosplenicum', 276, 154], ['bursa_omentalis', 200, 160], ['lig_hepatoduodenale', 152, 166],
      ['foramen_omentale', 140, 188], ['pancreas', 230, 194], ['v_cava_inferior', 128, 210], ['aorta_abdominalis', 182, 210], ['splen', 292, 220], ['lig_splenorenale', 252, 214], ['ren', 240, 246]], 30, 20, 290);
    return s + `</svg>`;
  }

  /* 9. Fetal venous return through the liver */
  function figHpbDevVeins() {
    const liver = 'M16 120 C14 70 60 40 130 40 C200 40 270 60 300 100 C306 116 290 128 270 140 C240 170 220 210 190 240 C160 262 110 266 70 254 C34 240 18 190 16 120 Z';
    const ivc = 'M120 300 L120 30', uv = 'M228 300 C226 260 222 212 204 158', dv = 'M204 158 C180 130 150 96 124 72';
    const pv = 'M176 300 C172 250 164 210 152 182', rpv = 'M152 182 C126 172 96 166 64 162', lpv = 'M152 182 C170 172 188 164 204 158';
    let s = svg(300, 'Fetal venous return through the liver');
    s += `<path d="${liver}" fill="#C9806E" stroke="${LIVS}"/>`;
    s += `<ellipse cx="120" cy="18" rx="30" ry="16" fill="#D88C86" stroke="#A85A54"/>`;
    s += vessel(ivc, '#5D4E9C', 13) + vessel(ivc, '#8A6FB8', 10);
    s += vessel('M120 72 C96 80 76 92 54 104 M120 72 C140 80 160 86 186 88', '#8A6FB8', 4);
    s += vessel(pv, '#2F4F95', 10) + vessel(pv, VEIN, 8) + vessel(rpv, VEIN, 5) + vessel(lpv, '#B0507A', 6);
    s += vessel(uv, '#9C2F28', 10) + vessel(uv, ART2, 8) + vessel(dv, '#9C2F28', 8) + vessel(dv, ART2, 6);
    s += `<circle cx="228" cy="288" r="10" fill="#F1E3D2" stroke="#BFA58C"/>`;
    for (const [x, y, r] of [[225, 240, -8], [166, 116, -50], [120, 220, 0], [172, 256, -10]]) s += `<path d="M0 -5 L5 4 L-5 4 Z" fill="#3A3A3A" transform="translate(${x} ${y}) rotate(${r})"/>`;
    s += note(150, 18, 'right atrium') + note(244, 296, 'from placenta') + note(186, 296, 'gut', 'middle') + note(4, 292, "patient's right");
    s += hsp('hepar', liver) + `<circle class="hs" data-target="umbilicus" cx="228" cy="288" r="12"/>`;
    s += hsl('v_cava_inferior', ivc, 15) + hsl('v_portae_hepatis', pv, 12) + hsl('v_portae_hepatis', rpv, 9) + hsl('v_umbilicalis', uv, 12) + hsl('ductus_venosus', dv, 12);
    s += labels([['v_cava_inferior', 120, 40], ['ductus_venosus', 168, 118], ['hepar', 60, 140], ['v_umbilicalis', 220, 200], ['v_portae_hepatis', 168, 240], ['umbilicus', 238, 286]], 20, 30, 290);
    return s + `</svg>`;
  }

  /* 10. Development of the pancreas, four stages (lateral view, ventral on the left) */
  function figHpbDevPancreas(stage = 4) {
    const gut = '#F6D99A', gutS = '#D4A24C', DORS = '#F0B65E', VENT = '#E88A5A';
    let s = svg(300, `Development of the pancreas, stage ${stage}`);
    s += note(6, 14, 'ventral') + note(268, 14, 'dorsal') + note(172, 14, 'cranial');
    if (stage === 1) s += `<ellipse cx="64" cy="92" rx="56" ry="64" fill="rgba(217,160,102,.18)" stroke="#C7A27A" stroke-dasharray="4 3"/>`;
    s += `<path d="M150 22 L150 290" stroke="${gutS}" stroke-width="34" stroke-linecap="round"/><path d="M150 22 L150 290" stroke="${gut}" stroke-width="30" stroke-linecap="round"/>`;
    s += `<path d="M150 22 L150 290" stroke="#FFF6E0" stroke-width="5" stroke-linecap="round"/>`;
    const liverBud = stage === 1 ? 'M70 90 C50 70 60 50 80 54 C96 58 104 74 100 90 C96 104 80 104 70 90 Z' : 'M30 70 C20 40 60 26 90 40 C112 50 112 82 96 96 C78 110 40 100 30 70 Z';
    s += `<path d="${liverBud}" fill="${LIV}" stroke="${LIVS}"/>`;
    const dorsal = stage <= 2 ? 'M168 96 C190 80 218 82 222 100 C226 118 200 128 168 124 Z' : 'M166 92 C200 72 262 66 286 84 C300 96 288 112 262 116 C232 120 210 128 196 150 L166 150 Z';
    s += `<path d="${dorsal}" fill="${DORS}" stroke="#B9802E"/>`;
    let bile, ventral, vx, vy;
    if (stage === 1) { bile = 'M134 140 C118 128 104 110 96 96'; ventral = [118, 148, 14, 11]; }
    else if (stage === 2) { bile = 'M150 206 C130 190 110 150 80 100'; ventral = [150, 216, 16, 12]; }
    else { bile = 'M166 172 C140 194 110 150 76 100'; ventral = [182, 168, 22, 18]; }
    [vx, vy] = ventral;
    s += stage >= 3 ? vessel(bile, BILE, 5, 'stroke-dasharray="6 3"') : duct(bile, 4);
    s += `<ellipse cx="${vx}" cy="${vy}" rx="${ventral[2]}" ry="${ventral[3]}" fill="${VENT}" stroke="#B0603A"${stage === 2 ? ' opacity=".8" stroke-dasharray="3 2"' : ''}/>`;
    if (stage === 2) s += `<path d="M112 156 C116 186 128 204 140 210" stroke="#3A3A3A" stroke-width="1.6" fill="none" stroke-dasharray="3 3"/><path d="M0 -5 L5 4 L-5 4 Z" fill="#3A3A3A" transform="translate(141 211) rotate(130)"/>`;
    if (stage === 4) {
      s += vessel('M282 92 C250 96 224 104 206 120 C194 132 188 150 184 162 C180 170 174 174 166 174', '#8A5A12', 3) + vessel('M204 122 C190 118 178 116 166 116', '#8A5A12', 2.2, 'stroke-dasharray="4 2"');
      s += `<circle cx="164" cy="174" r="4" fill="#2E7A45"/><circle cx="165" cy="116" r="3" fill="#8A5A12"/>`;
    }
    s += `<path class="hs" data-target="duodenum" d="M134 22 L166 22 L166 290 L134 290 Z"/>`;
    if (stage === 1) s += `<ellipse class="hs" data-target="septum_transversum" cx="64" cy="92" rx="56" ry="64"/>`;
    s += hsp('diverticulum_hepaticum', liverBud) + hsp('gemma_pancreatica_dorsalis', dorsal) + hsl('ductus_choledochus', bile, 11) + hse('gemma_pancreatica_ventralis', vx, vy, ventral[2] + 2, ventral[3] + 2);
    if (stage === 4) s += hsl('ductus_pancreaticus', 'M282 92 C250 96 224 104 206 120 C194 132 188 152 184 164', 9) + hsl('ductus_pancreaticus_accessorius', 'M204 122 C190 118 178 116 166 116', 8);
    const items = [['duodenum', 150, 268], ['diverticulum_hepaticum', stage === 1 ? 84 : 70, stage === 1 ? 74 : 60], ['gemma_pancreatica_dorsalis', stage <= 2 ? 200 : 250, stage <= 2 ? 100 : 90], ['ductus_choledochus', stage === 1 ? 110 : 100, stage === 1 ? 120 : 134], ['gemma_pancreatica_ventralis', vx, vy]];
    if (stage === 1) items.push(['septum_transversum', 30, 140]);
    if (stage === 4) items.push(['ductus_pancreaticus', 230, 104], ['ductus_pancreaticus_accessorius', 186, 117]);
    s += labels(items, 30, 26, 286);
    return s + `</svg>`;
  }

  const add = (id, fn, cap) => { FIGS[id] = [fn, cap]; FIGUNIT[id] = 'hpb'; };
  add('img_hpb_liver_visceral', figHpbVisceral, 'Visceral (inferior) surface of the liver, lifted up, seen from below');
  add('img_hpb_segments', figHpbSegments, 'Functional segments of the liver (Couinaud), anterior view');
  add('img_hpb_biliary', figHpbBiliary, 'Extrahepatic bile ducts and pancreatic ducts, anterior view; ducts behind the duodenum and pancreas dashed');
  add('img_hpb_calot', figHpbCalot, 'Hepatocystic triangle as seen at laparoscopic cholecystectomy, gallbladder retracted');
  add('img_hpb_coeliac', figHpbCoeliac, 'Coeliac trunk and its branches, anterior view, organs faint');
  add('img_hpb_portal', figHpbPortal, 'Portal venous system, anterior view; paraumbilical veins dashed');
  add('img_hpb_pancreas', figHpbPancreas, 'Pancreas, duodenum and superior mesenteric vessels, anterior view; structures behind the pancreas dashed');
  add('img_hpb_section', figHpbSection, 'Transverse section through the upper abdomen at about T12, seen from below as on CT');
  add('img_hpb_dev_veins', figHpbDevVeins, 'Fetal venous return through the liver (red: oxygenated blood from the placenta)');
  add('img_hpb_dev_pancreas', figHpbDevPancreas, 'Development of the pancreas, lateral view, ventral on the left');
})();
