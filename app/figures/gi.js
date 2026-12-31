/* Stratum figures for the unit gi: stomach, intestines and their blood supply.
   Own drawings (schematic, not to scale). Everything is wrapped in one function so that
   no helper name can clash with figures from other units. */
(() => {
  const ART = '#C2433A', ART2 = '#D24B42', VEIN = '#4A6FC4', NERVE = '#E2B82C', PER = '#2A9D8F', BONE = '#EFE6D3';
  const STOM = '#E8A28F', STOM_D = '#B8705E', SB = '#F0B8A0', SB_D = '#C98A7A', COLON = '#D9A066', COLON_D = '#A9773E';
  const note = (x, y, t, a = 'start') => `<text class="flbl" x="${x}" y="${y}" font-size="10" fill="#8A8577" text-anchor="${a}">${t}</text>`;
  const hsl = (id, d, w = 12) => `<path class="hs line" data-target="${id}" d="${d}" stroke-width="${w}"/>`;
  /* labels on the right; items are [id, [x, y]] points on the drawing, spread so they never overlap */
  function labels(items, { start = 10, gap = 22, lift = 60, tx = 330, max = 1e9 } = {}) {
    items = [...items].sort((a, b) => a[1][1] - b[1][1]);
    const n = items.length, ly = []; let prev = start - gap;
    items.forEach(([, [, y]], i) => { prev = Math.max(y - lift, prev + gap); ly.push(prev); });
    if (ly[n - 1] > max) { ly[n - 1] = max; for (let i = n - 2; i >= 0; i--) ly[i] = Math.min(ly[i], ly[i + 1] - gap); }
    return items.map(([id, [x, y]], i) => lbl(id, x, y, ly[i], tx)).join('');
  }

  /* ---------- 1. Parts of the stomach ---------- */
  const STOM_PATH = 'M168 80 C170 120 178 160 190 192 C172 204 140 200 110 188 L96 176 L84 176 L84 204 L96 204 C120 228 160 262 205 262 C248 262 266 222 264 160 C262 110 256 62 232 44 C212 30 192 46 190 70 Z';
  const OES = 'M168 80 C164 50 158 24 152 0 L176 0 C180 24 186 46 190 70 Z';
  const BULB = 'M84 176 C66 172 44 172 34 182 C26 190 26 202 26 214 L26 300 L52 300 L52 214 C54 206 66 204 84 204 Z';

  function figGiStomach() {
    let s = `<svg viewBox="0 0 520 320" class="figsvg" role="img" aria-label="Parts of the stomach, anterior view">`;
    s += `<defs><clipPath id="giStomClip1"><path d="${STOM_PATH}"/></clipPath></defs>`;
    s += `<rect x="0" y="0" width="310" height="320" rx="12" fill="#F7EFEA"/>`;
    s += `<path d="${OES}" fill="#E4B7A8" stroke="${STOM_D}" stroke-width="1.2"/>`;
    s += `<path d="${BULB}" fill="${SB}" stroke="${SB_D}" stroke-width="1.2"/>`;
    s += `<path d="${STOM_PATH}" fill="${STOM}" stroke="${STOM_D}" stroke-width="1.6"/>`;
    /* region tints, clipped to the stomach */
    s += `<g clip-path="url(#giStomClip1)"><polygon points="180,0 310,0 310,86 186,74" fill="rgba(255,255,255,.2)"/>`;
    s += `<polygon points="122,150 190,194 272,300 122,300" fill="rgba(160,70,55,.10)"/><polygon points="96,150 122,150 122,300 96,300" fill="rgba(160,70,55,.22)"/></g>`;
    s += `<g stroke="${STOM_D}" stroke-width="1" stroke-dasharray="4 3" fill="none"><path d="M190 72 L262 86"/><path d="M190 194 L238 256"/><path d="M120 193 L124 236"/></g>`;
    /* window into the body showing the gastric folds */
    s += `<ellipse cx="226" cy="158" rx="22" ry="42" fill="#C97F6C" stroke="${STOM_D}"/>`;
    for (const dx of [-12, -4, 4, 12]) s += `<path d="M${226 + dx} 122 q4 9 0 18 q-4 9 0 18 q4 9 0 18 q-4 9 0 18" stroke="#EDB9AA" stroke-width="2.2" fill="none"/>`;
    s += `<rect x="83" y="174" width="13" height="32" rx="3" fill="#B8705E"/>`;
    s += note(8, 314, "patient's right") + note(302, 314, "patient's left", 'end');
    const cl = 'clip-path="url(#giStomClip1)"';
    s += `<polygon class="hs" ${cl} data-target="corpus_gastricum" points="150,74 310,86 310,300 272,300 190,194 150,190"/>`;
    s += `<polygon class="hs" ${cl} data-target="fundus_gastricus" points="180,0 310,0 310,86 188,74"/>`;
    s += `<polygon class="hs" ${cl} data-target="antrum_pyloricum" points="122,150 190,194 272,300 122,300"/>`;
    s += `<polygon class="hs" ${cl} data-target="canalis_pyloricus" points="96,150 122,150 122,300 96,300"/>`;
    s += `<path class="hs" data-target="ampulla_duodeni" d="M82 176 C66 172 44 172 34 182 C26 190 26 202 26 226 L52 226 C54 206 66 204 82 204 Z"/>`;
    s += `<path class="hs" data-target="oesophagus" d="M166 62 C162 40 157 20 151 0 L177 0 C181 22 185 40 188 58 Z"/>`;
    s += `<ellipse class="hs" data-target="plicae_gastricae" cx="226" cy="158" rx="22" ry="42"/>`;
    s += `<rect class="hs" data-target="pylorus" x="80" y="172" width="18" height="36" rx="4"/>`;
    s += `<ellipse class="hs" data-target="pars_cardiaca" cx="180" cy="88" rx="16" ry="13"/>`;
    s += hsl('curvatura_minor', 'M170 108 C172 140 180 168 188 188', 11) + hsl('curvatura_minor', 'M178 198 C156 202 130 196 104 184', 11);
    s += hsl('curvatura_major', 'M104 210 C128 234 162 262 205 262 C248 262 266 222 264 160 C262 112 256 68 236 48', 12);
    s += `<circle class="hs" data-target="incisura_angularis" cx="189" cy="194" r="10"/><circle class="hs" data-target="incisura_cardialis" cx="192" cy="66" r="9"/>`;
    s += labels([['oesophagus', [168, 28]], ['incisura_cardialis', [194, 64]], ['fundus_gastricus', [234, 66]], ['pars_cardiaca', [182, 90]],
      ['plicae_gastricae', [240, 136]], ['curvatura_minor', [173, 130]], ['corpus_gastricum', [252, 200]], ['ampulla_duodeni', [44, 186]], ['pylorus', [90, 190]],
      ['incisura_angularis', [189, 194]], ['canalis_pyloricus', [110, 214]], ['antrum_pyloricum', [168, 236]], ['curvatura_major', [222, 260]]], { start: 12, gap: 23, lift: 40, max: 306 });
    return s + `</svg>`;
  }

  /* ---------- 2. Coeliac trunk and the arteries of the stomach ---------- */
  function figGiCoeliac() {
    const lg = 'M136 128 C146 114 158 102 166 94 C162 124 170 164 184 196', rg = 'M64 114 C70 146 80 164 98 170 C130 182 164 192 182 196';
    const ch = 'M136 128 L66 132', ph = 'M66 132 L60 0', gda = 'M66 132 L64 236';
    const rgo = 'M64 228 C80 238 92 244 104 250 C132 266 166 274 205 274', lgo = 'M205 274 C254 274 278 228 276 160 C275 140 280 124 288 114';
    const spl = 'M136 128 C178 136 236 124 288 112 L296 106';
    const sg = ['M292 102 C282 96 270 92 259 90', 'M293 94 C282 80 266 68 252 64', 'M295 86 C284 66 262 52 240 48'];
    let s = `<svg viewBox="0 0 520 320" class="figsvg" role="img" aria-label="Arteries of the stomach, anterior view">`;
    s += `<rect x="0" y="0" width="310" height="320" rx="12" fill="#F7EFEA"/>`;
    s += `<rect x="122" y="0" width="15" height="176" rx="6" fill="${ART2}" opacity=".9"/>`;
    s += `<ellipse cx="296" cy="98" rx="12" ry="36" fill="#9B5A86" stroke="#6E3A5E" transform="rotate(12 296 98)"/>`;
    s += `<path d="${spl}" stroke="${ART}" stroke-width="4" fill="none"/>`;
    s += `<path d="${OES}" fill="#E4B7A8" stroke="${STOM_D}" stroke-width="1.2"/>`;
    s += `<path d="${STOM_PATH}" fill="#F1CBBE" fill-opacity=".93" stroke="${STOM_D}" stroke-width="1.4"/>`;
    s += `<path d="${spl}" stroke="${ART}" stroke-width="3" fill="none" stroke-dasharray="5 4" opacity=".55"/>`;
    s += `<path d="${gda}" stroke="${ART}" stroke-width="3.4" fill="none"/>`;
    s += `<path d="${BULB}" fill="${SB}" fill-opacity=".92" stroke="${SB_D}" stroke-width="1.2"/><path d="M64.6 174 L64.2 206" stroke="${ART}" stroke-width="2.6" stroke-dasharray="4 3" opacity=".85"/>`;
    for (const d of [ch, ph]) s += `<path d="${d}" stroke="${ART}" stroke-width="4" fill="none"/>`;
    for (const d of [lg, rg, rgo, lgo]) s += `<path d="${d}" stroke="${ART}" stroke-width="2.6" fill="none"/>`;
    for (const d of sg) s += `<path d="${d}" stroke="${ART}" stroke-width="1.8" fill="none"/>`;
    s += `<circle cx="136" cy="128" r="5" fill="${ART}"/>`;
    s += note(70, 15, 'to liver') + note(8, 314, "patient's right") + note(302, 314, "patient's left", 'end');
    s += `<path class="hs" data-target="gaster" d="${STOM_PATH}"/>`;
    s += `<ellipse class="hs" data-target="splen" cx="296" cy="98" rx="14" ry="38" transform="rotate(12 296 98)"/>`;
    s += `<path class="hs" data-target="duodenum" d="${BULB}"/>`;
    s += `<rect class="hs" data-target="aorta_abdominalis" x="120" y="138" width="19" height="38"/><rect class="hs" data-target="aorta_abdominalis" x="120" y="0" width="19" height="116"/>`;
    s += hsl('a_splenica', 'M156 132 C194 132 240 122 284 112', 12) + hsl('a_hepatica_communis', 'M126 129 L70 132', 11) + hsl('a_hepatica_propria', 'M65 120 L60 8', 11);
    s += hsl('a_gastroduodenalis', 'M66 144 L64 226', 11) + hsl('a_gastrica_sinistra', lg, 11) + hsl('a_gastrica_dextra', 'M66 126 C70 150 80 164 98 170 C124 180 150 190 170 194', 10);
    s += hsl('a_gastroomentalis_dextra', 'M68 232 C100 248 150 272 200 274', 11) + hsl('a_gastroomentalis_sinistra', 'M210 274 C254 274 278 228 276 160 C275 140 280 128 286 118', 11);
    s += sg.map(d => hsl('aa_gastricae_breves', d, 9)).join('');
    s += `<circle class="hs" data-target="truncus_coeliacus" cx="135" cy="128" r="9"/>`;
    s += labels([['a_hepatica_propria', [62, 50]], ['aa_gastricae_breves', [270, 62]], ['a_gastrica_sinistra', [160, 104]], ['splen', [304, 120]],
      ['truncus_coeliacus', [138, 128]], ['a_hepatica_communis', [100, 130]], ['a_splenica', [210, 128]], ['aorta_abdominalis', [129, 160]], ['gaster', [224, 200]],
      ['a_gastrica_dextra', [126, 180]], ['a_gastroduodenalis', [65, 220]], ['duodenum', [38, 270]], ['a_gastroomentalis_dextra', [140, 266]], ['a_gastroomentalis_sinistra', [268, 240]]],
      { start: 10, gap: 22, lift: 50, max: 306 });
    return s + `</svg>`;
  }

  /* ---------- 3. The duodenum and its relations ---------- */
  function figGiDuodenum() {
    const D1 = 'M140 62 L74 62', D2 = 'M74 62 Q48 62 48 88 L48 206', D3 = 'M48 206 Q48 232 74 232 L184 232', D4 = 'M184 232 Q204 232 204 212 L204 160';
    const DJ = 'M204 160 Q204 140 222 142 Q240 146 252 166 L266 196';
    const panc = 'M66 80 C100 76 128 76 138 82 C144 90 148 96 154 98 C194 88 250 66 300 54 C306 58 308 66 304 72 C258 92 206 112 168 126 C162 142 164 168 166 186 C168 204 160 214 146 216 C120 220 86 220 70 214 C62 180 60 110 66 80 Z';
    const sma = 'M158 148 C156 186 157 224 160 330', smaHid = 'M166 84 C160 104 157 128 158 148';
    const smv = 'M142 330 C141 262 140 200 142 150', smvHid = 'M142 150 L142 114', pv = 'M142 114 C126 96 110 74 102 40', pvTop = 'M102 40 L98 0';
    const spv = 'M300 78 C246 98 190 112 142 114';
    const cbd = 'M90 0 L90 48', cbdHid = 'M90 48 C88 90 76 122 58 150';
    const gda = 'M118 24 L116 50', gdaHid = 'M116 50 L114 100', ch = 'M160 26 L118 24 L112 0';
    const susp = 'M156 28 C172 62 186 104 200 146';
    let s = `<svg viewBox="0 0 520 330" class="figsvg" role="img" aria-label="The duodenum and its relations, anterior view">`;
    s += `<rect x="0" y="0" width="310" height="330" rx="12" fill="#F7EFEA"/>`;
    [70, 145, 220, 295].forEach((y, i) => { s += `<rect x="130" y="${y - 30}" width="40" height="56" rx="8" fill="${BONE}" stroke="#D8CBB0"/>`; s += note(6, y + 4, 'L' + (i + 1)) + `<path d="M22 ${y} L32 ${y}" stroke="#B8B0A0" stroke-dasharray="2 2"/>`; });
    s += `<rect x="106" y="0" width="22" height="330" rx="8" fill="${VEIN}" opacity=".85"/><rect x="158" y="0" width="17" height="310" rx="7" fill="${ART2}"/>`;
    s += `<path d="${ch}" stroke="${ART}" stroke-width="3.5" fill="none"/>`;
    s += `<path d="${susp}" stroke="#B0806A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    s += `<path d="${panc}" fill="#F1C27D" stroke="#C99A4E" stroke-width="1.2"/>`;
    for (const d of [smaHid]) s += `<path d="${d}" stroke="${ART}" stroke-width="4" fill="none" stroke-dasharray="5 4" opacity=".7"/>`;
    for (const d of [smvHid, spv, pv]) s += `<path d="${d}" stroke="${VEIN}" stroke-width="5" fill="none" stroke-dasharray="5 4" opacity=".7"/>`;
    s += `<path d="${susp}" stroke="#B0806A" stroke-width="3" fill="none" stroke-dasharray="4 4" opacity=".7" clip-path="url(#giPancClip)"/>`;
    s += `<path d="${cbdHid}" stroke="#5E8C31" stroke-width="3.5" fill="none" stroke-dasharray="4 3"/><path d="${gdaHid}" stroke="${ART}" stroke-width="3" fill="none" stroke-dasharray="4 3"/>`;
    /* duodenal loop */
    const tube = d => `<path d="${d}" stroke="${SB_D}" stroke-width="28" fill="none"/>`, tubeIn = d => `<path d="${d}" stroke="${SB}" stroke-width="25" fill="none"/>`;
    s += `<path d="M140 50 L150 44 C168 34 186 30 200 30 L200 74 C186 74 170 78 150 80 L140 74 Z" fill="${STOM}" stroke="${STOM_D}"/>`;
    for (const d of [D1, D2, D3, D4, DJ]) s += tube(d);
    for (const d of [D1, D2, D3, D4, DJ]) s += tubeIn(d);
    s += `<rect x="136" y="48" width="9" height="28" rx="2" fill="#B8705E"/>`;
    /* window into the descending part */
    s += `<rect x="40" y="104" width="17" height="70" rx="5" fill="#E7A88F" stroke="${SB_D}" stroke-width=".8"/>`;
    s += `<circle cx="53" cy="120" r="3" fill="#B86A55"/><path d="M45 140 Q52 136 57 141" stroke="#B86A55" stroke-width="1.6" fill="none"/><circle cx="53" cy="150" r="5" fill="#B86A55"/><circle cx="53" cy="150" r="1.6" fill="#7A3A2A"/>`;
    s += `<path d="${cbd}" stroke="#5E8C31" stroke-width="3.5" fill="none"/><path d="${gda}" stroke="${ART}" stroke-width="3" fill="none"/><path d="${pvTop}" stroke="${VEIN}" stroke-width="5" fill="none"/>`;
    s += `<path d="${sma}" stroke="${ART}" stroke-width="4.5" fill="none"/><path d="${smv}" stroke="${VEIN}" stroke-width="6" fill="none"/>`;
    s += note(212, 324, "patient's left") + note(36, 324, "patient's right");
    s += `<defs><clipPath id="giPancClip"><path d="${panc}"/></clipPath></defs>`;
    /* hotspots */
    s += `<path class="hs" data-target="pancreas" d="${panc}"/><path class="hs" data-target="gaster" d="M146 48 L150 44 C168 34 186 30 200 30 L200 74 C186 74 170 78 150 80 L146 76 Z"/>`;
    s += `<rect class="hs" data-target="v_cava_inferior" x="104" y="236" width="26" height="94"/><rect class="hs" data-target="aorta_abdominalis" x="164" y="248" width="16" height="62"/><rect class="hs" data-target="aorta_abdominalis" x="164" y="130" width="14" height="80"/>`;
    s += hsl('pars_superior_duodeni', 'M134 62 L70 62', 26) + hsl('pars_descendens_duodeni', 'M48 82 L48 212', 26) + hsl('pars_horizontalis_duodeni', 'M60 232 L186 232', 26);
    s += hsl('pars_ascendens_duodeni', 'M204 222 L204 170', 26) + hsl('jejunum', 'M232 146 Q244 152 252 166 L266 196', 24);
    s += hsl('a_mesenterica_superior', sma, 10) + hsl('v_mesenterica_superior', 'M142 330 C141 262 140 200 142 160', 10) + hsl('m_suspensorius_duodeni', 'M158 34 C172 62 184 96 194 128', 10);
    s += hsl('v_portae_hepatis', 'M100 0 L102 40', 10) + hsl('ductus_choledochus', 'M90 0 L90 40', 9) + hsl('a_gastroduodenalis', 'M118 26 L116 46', 9);
    s += `<circle class="hs" data-target="flexura_duodenojejunalis" cx="210" cy="150" r="13"/><circle class="hs" data-target="papilla_duodeni_minor" cx="53" cy="120" r="7"/><circle class="hs" data-target="papilla_duodeni_major" cx="53" cy="150" r="8"/>`;
    s += labels([['ductus_choledochus', [90, 26]], ['v_portae_hepatis', [100, 20]], ['a_gastroduodenalis', [117, 38]], ['m_suspensorius_duodeni', [176, 80]], ['pars_superior_duodeni', [100, 62]],
      ['pancreas', [240, 84]], ['gaster', [190, 40]], ['papilla_duodeni_minor', [56, 120]], ['flexura_duodenojejunalis', [214, 146]], ['papilla_duodeni_major', [57, 151]], ['pars_descendens_duodeni', [42, 190]],
      ['jejunum', [258, 180]], ['pars_ascendens_duodeni', [210, 196]], ['a_mesenterica_superior', [159, 262]], ['pars_horizontalis_duodeni', [100, 236]], ['v_mesenterica_superior', [141, 280]],
      ['aorta_abdominalis', [170, 290]], ['v_cava_inferior', [117, 306]]], { start: 13, gap: 17.2, lift: 60, max: 320 });
    return s + `</svg>`;
  }

  /* ---------- helpers for tubes drawn along a centre line ---------- */
  function smooth(p) {                      // Catmull-Rom spline through the points, as cubic Beziers
    let d = `M${p[0][0]} ${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`;
    }
    return d;
  }
  function along(p, step) {                 // points every `step` along the polyline, with unit normals
    const out = []; let carry = 0;
    for (let i = 0; i < p.length - 1; i++) {
      const [x0, y0] = p[i], [x1, y1] = p[i + 1], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
      for (let t = carry; t < L; t += step) out.push([x0 + ux * t, y0 + uy * t, -uy, ux]);
      carry = (carry - L) % step; if (carry < 0) carry += step;
    }
    return out;
  }

  /* ---------- 4. Jejunum and ileum compared ---------- */
  function arcRow(y, x0, x1, n, h) {        // one row of arterial arcades: n loops between x0 and x1
    const w = (x1 - x0) / n; let d = `M${x0} ${y}`;
    for (let i = 0; i < n; i++) d += ` Q${(x0 + w * (i + .5)).toFixed(1)} ${y - h} ${(x0 + w * (i + 1)).toFixed(1)} ${y}`;
    return [d, Array.from({ length: n + 1 }, (_, i) => x0 + w * i), w];
  }
  function figGiJejIl() {
    let s = `<svg viewBox="0 0 520 320" class="figsvg" role="img" aria-label="Two loops of small intestine with their mesentery">`;
    s += `<rect x="0" y="0" width="310" height="320" rx="12" fill="#F7EFEA"/><path d="M155 14 L155 306" stroke="#DCCFC4" stroke-dasharray="3 4"/>`;
    const art = (d, w) => `<path d="${d}" stroke="${ART}" stroke-width="${w}" fill="none"/>`;
    /* loop A (jejunum): wide tube, clear mesentery with windows, one arcade row, long vasa recta */
    const fanA = 'M14 70 L146 70 L100 300 L60 300 Z', fanB = 'M164 66 L296 66 L250 300 L210 300 Z';
    s += `<path d="${fanA}" fill="#F8EFD8" stroke="${PER}" stroke-width="1.2"/><path d="M38 190 L122 190 L100 300 L60 300 Z" fill="url(#pFat2)" opacity=".8"/>`;
    const [jA, jJ] = arcRow(150, 32, 128, 4, 22);
    s += art('M80 300 L80 222 M80 222 C68 204 58 180 56 150 M80 222 C92 204 102 180 104 150', 3) + art(jA, 2.4) + art('M80 150 L80 222', 2.4);
    for (let i = 0; i <= 12; i++) { const x = 32 + i * 8, xt = 80 + (x - 80) * 1.32; s += art(`M${x} ${i % 2 ? 142 : 138} L${xt.toFixed(1)} 70`, 1.3); }
    s += `<rect x="12" y="34" width="136" height="36" rx="10" fill="${SB}" stroke="${SB_D}" stroke-width="1.4"/>`;
    s += `<rect x="56" y="38" width="50" height="28" rx="4" fill="#E9A08A" stroke="${SB_D}" stroke-width=".8"/>`;
    for (let x = 59; x < 106; x += 4) s += `<path d="M${x} 39 L${x} 65" stroke="#F6C8B8" stroke-width="1.6"/>`;
    /* loop B (ileum): narrower, fatty mesentery, several arcade rows, short vasa recta */
    s += `<path d="${fanB}" fill="url(#pFat)" stroke="${PER}" stroke-width="1.2"/>`;
    const rows = [[228, 200, 260, 2], [192, 192, 268, 4], [156, 184, 276, 6], [120, 178, 282, 8]].map(([y, x0, x1, n]) => [y, ...arcRow(y, x0, x1, n, 12)]);
    s += art('M230 300 L230 262 M230 262 C218 252 212 240 212 232 M230 262 C242 252 248 240 248 232', 3);
    rows.forEach(([y, d, J, w], k) => {
      s += art(d, 2);
      if (k < rows.length - 1) { const [y2, , J2] = rows[k + 1]; J.slice(1, -1).forEach(x => { const t = J2.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a); s += art(`M${(x).toFixed(1)} ${y - 10} L${t.toFixed(1)} ${y2}`, 1.6); }); }
      if (k === 0) J.forEach(x => { s += art(`M${x.toFixed(1)} ${y} L${x < 230 ? 212 : 248} 232`, 1.6); });
    });
    for (let i = 0; i <= 17; i++) { const x = 180 + i * 6, xt = 230 + (x - 230) * 1.25; s += art(`M${x} 112 L${xt.toFixed(1)} 66`, 1.1); }
    s += `<rect x="162" y="40" width="136" height="26" rx="9" fill="#F3C7B2" stroke="${SB_D}" stroke-width="1.2"/>`;
    s += `<ellipse cx="200" cy="47" rx="18" ry="5" fill="#E6C59A" stroke="#C49A62" stroke-width=".8"/>`;
    for (const x of [188, 194, 200, 206, 212]) s += `<circle cx="${x}" cy="47" r="1.6" fill="#B48A50"/>`;
    s += `<rect x="244" y="43" width="44" height="20" rx="4" fill="#EAB49F" stroke="${SB_D}" stroke-width=".8"/>`;
    for (const x of [254, 268, 280]) s += `<path d="M${x} 44 L${x} 62" stroke="#F6D2C4" stroke-width="1.4"/>`;
    s += note(80, 312, 'loop A', 'middle') + note(230, 312, 'loop B', 'middle');
    /* hotspots */
    s += `<path class="hs" data-target="mesenterium" d="${fanA}"/><path class="hs" data-target="mesenterium" d="${fanB}"/>`;
    s += `<path class="hs" data-target="vasa_recta" d="M14 72 L146 72 L134 132 L26 132 Z"/><path class="hs" data-target="vasa_recta" d="M166 68 L294 68 L286 108 L174 108 Z"/>`;
    s += `<rect class="hs" data-target="jejunum" x="12" y="34" width="136" height="36" rx="10"/><rect class="hs" data-target="ileum" x="162" y="40" width="136" height="26" rx="9"/>`;
    s += hsl('arcus_arteriosi_intestini', jA, 12) + rows.map(r => hsl('arcus_arteriosi_intestini', r[1], 12)).join('');
    s += hsl('aa_jejunales_ileales', 'M80 298 L80 226', 12) + hsl('aa_jejunales_ileales', 'M230 298 L230 264', 12);
    s += `<rect class="hs" data-target="plicae_circulares" x="56" y="38" width="50" height="28" rx="4"/><rect class="hs" data-target="plicae_circulares" x="244" y="43" width="44" height="20" rx="4"/>`;
    s += `<ellipse class="hs" data-target="noduli_lymphoidei_aggregati" cx="200" cy="47" rx="19" ry="7"/>`;
    s += labels([['jejunum', [30, 42]], ['plicae_circulares', [106, 52]], ['noduli_lymphoidei_aggregati', [216, 47]], ['ileum', [296, 56]], ['vasa_recta', [128, 100]],
      ['arcus_arteriosi_intestini', [272, 156]], ['mesenterium', [262, 210]], ['aa_jejunales_ileales', [232, 280]]], { start: 18, gap: 30, lift: 30, max: 300, tx: 322 });
    return s + `</svg>`;
  }

  /* ---------- the colon frame, shared by figures 5 and 6 ---------- */
  const CF = {
    asc: [[54, 238], [50, 200], [48, 160], [50, 118], [56, 94], [68, 80]],
    trans: [[68, 80], [90, 72], [120, 82], [150, 90], [180, 88], [210, 78], [240, 62], [262, 50]],
    desc: [[262, 50], [278, 56], [284, 80], [286, 130], [284, 170], [280, 204]],
    sig: [[280, 204], [270, 228], [248, 242], [222, 236], [204, 244], [190, 262], [182, 280]],
    rect: [[182, 280], [178, 304], [176, 334]]
  };
  const CF_ALL = [...CF.asc, ...CF.trans.slice(1), ...CF.desc.slice(1), ...CF.sig.slice(1)];
  const ILEUM_T = 'M150 214 C120 218 96 224 76 230', APPX = 'M64 262 C72 278 90 292 112 294';

  /* ---------- 5. The large intestine ---------- */
  function figGiColon() {
    const W = 28;
    let s = `<svg viewBox="0 0 520 334" class="figsvg" role="img" aria-label="The large intestine, anterior view">`;
    s += `<rect x="0" y="0" width="310" height="334" rx="12" fill="#F7EFEA"/>`;
    s += `<path d="${ILEUM_T}" stroke="${SB_D}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="${ILEUM_T}" stroke="${SB}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    const meso = 'M68 266 C82 280 96 286 110 290 L118 236 C100 238 84 248 72 258 Z';
    s += `<path d="${meso}" fill="rgba(242,213,122,.7)" stroke="${PER}" stroke-width="1"/><path d="M110 290 C100 280 90 270 84 254" stroke="${ART}" stroke-width="1.6" fill="none"/>`;
    s += `<path d="${APPX}" stroke="#B5785A" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${APPX}" stroke="#E2A27E" stroke-width="7.5" fill="none" stroke-linecap="round"/>`;
    const tube = smooth(CF_ALL);
    s += `<path d="${tube}" stroke="${COLON_D}" stroke-width="${W + 3}" fill="none" stroke-linejoin="round"/><path d="${tube}" stroke="${COLON}" stroke-width="${W}" fill="none" stroke-linejoin="round"/>`;
    s += `<ellipse cx="56" cy="244" rx="27" ry="25" fill="${COLON}" stroke="${COLON_D}" stroke-width="1.5"/>`;
    for (const [x, y, nx, ny] of along(CF_ALL.slice(1), 15)) s += `<path d="M${(x - nx * W / 2).toFixed(1)} ${(y - ny * W / 2).toFixed(1)} L${(x + nx * W / 2).toFixed(1)} ${(y + ny * W / 2).toFixed(1)}" stroke="${COLON_D}" stroke-width="1.3" opacity=".7"/>`;
    s += `<path d="${smooth(CF_ALL.slice(1))}" stroke="#F0CFA0" stroke-width="4" fill="none" opacity=".95"/>`;
    const appo = along(CF.trans.slice(2).concat(CF.desc.slice(1), CF.sig.slice(1)), 34).map(([x, y, nx, ny], i) => { const k = i % 2 ? -1 : 1; return [x + k * nx * (W / 2 + 5), y + k * ny * (W / 2 + 5), Math.atan2(ny, nx) * 180 / Math.PI]; });
    for (const [cx, cy, r] of appo) s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="5" ry="3.5" fill="#F2D57A" stroke="#C9A646" stroke-width=".8" transform="rotate(${r.toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
    const rec = smooth(CF.rect);
    s += `<path d="${rec}" stroke="#A9773E" stroke-width="35" fill="none"/><path d="${rec}" stroke="#C98A6A" stroke-width="32" fill="none"/>`;
    s += `<ellipse cx="54" cy="240" rx="15" ry="17" fill="#E9B98A" stroke="${COLON_D}" stroke-width=".8"/>`;
    s += `<path d="M48 232 Q58 228 66 234 Q58 240 48 236 Z" fill="#C98A6A" stroke="#8C5A3A" stroke-width=".8"/><circle cx="56" cy="251" r="2.4" fill="#8C5A3A"/>`;
    s += note(8, 328, "patient's right") + note(210, 328, "patient's left");
    const seg = (id, p, w = W + 4) => hsl(id, smooth(p), w);
    s += seg('colon_ascendens', CF.asc.slice(0, 5)) + seg('colon_transversum', CF.trans.slice(1, 7)) + seg('colon_descendens', CF.desc.slice(2)) + seg('colon_sigmoideum', CF.sig) + seg('rectum', CF.rect, 36);
    s += `<path class="hs" data-target="mesoappendix" d="${meso}"/>`;
    s += hsl('ileum', 'M150 214 C120 218 100 222 86 228', 16) + hsl('appendix_vermiformis', APPX, 12);
    s += `<path class="hs" data-target="caecum" d="M30 240 A27 25 0 0 0 82 248 L80 264 L30 264 Z"/>`;
    s += `<circle class="hs" data-target="flexura_coli_dextra" cx="62" cy="84" r="17"/><circle class="hs" data-target="flexura_coli_sinistra" cx="270" cy="54" r="17"/>`;
    s += `<rect class="hs" data-target="haustra_coli" x="34" y="132" width="30" height="40" rx="6"/><rect class="hs" data-target="haustra_coli" x="140" y="74" width="34" height="30" rx="6"/>`;
    s += hsl('taeniae_coli', smooth([[285, 110], [286, 130], [285, 160]]), 7) + hsl('taeniae_coli', smooth([[49, 190], [48, 172]]), 7);
    s += appo.map(([cx, cy]) => `<circle class="hs" data-target="appendices_omentales" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7"/>`).join('');
    s += `<path class="hs" data-target="papilla_ilealis" d="M46 230 Q58 224 68 234 Q58 244 46 238 Z"/>`;
    s += labels([['flexura_coli_sinistra', [272, 50]], ['flexura_coli_dextra', [64, 82]], ['colon_transversum', [160, 92]], ['appendices_omentales', [238, 48]], ['haustra_coli', [50, 150]],
      ['taeniae_coli', [286, 140]], ['colon_descendens', [292, 180]], ['colon_ascendens', [62, 196]], ['ileum', [130, 216]], ['papilla_ilealis', [60, 233]], ['colon_sigmoideum', [236, 240]],
      ['caecum', [40, 258]], ['mesoappendix', [104, 266]], ['appendix_vermiformis', [100, 294]], ['rectum', [180, 310]]], { start: 10, gap: 21, lift: 50, max: 322 });
    return s + `</svg>`;
  }

  /* ---------- 6. Superior and inferior mesenteric arteries ---------- */
  function figGiMesenteric() {
    let s = `<svg viewBox="0 0 520 334" class="figsvg" role="img" aria-label="Superior and inferior mesenteric arteries, anterior view">`;
    s += `<rect x="0" y="0" width="310" height="334" rx="12" fill="#F7EFEA"/>`;
    const tube = smooth(CF_ALL), rec = smooth(CF.rect);
    s += `<path d="${tube}" stroke="#EAD0AC" stroke-width="22" fill="none" stroke-linejoin="round"/><path d="${rec}" stroke="#E8C8B4" stroke-width="26" fill="none"/>`;
    s += `<ellipse cx="56" cy="244" rx="22" ry="20" fill="#EAD0AC"/><path d="${ILEUM_T}" stroke="#F4D8CC" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    s += `<path d="${APPX}" stroke="#EFCDB8" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="144" y="20" width="12" height="244" rx="5" fill="${ART2}" opacity=".45"/><path d="M147 262 L124 318 M153 262 L168 300" stroke="${ART2}" stroke-width="7" opacity=".4" stroke-linecap="round"/>`;
    const marg = smooth([[72, 236], [68, 200], [66, 160], [68, 122], [76, 104], [92, 96], [120, 102], [150, 108], [180, 106], [210, 96], [238, 82], [258, 70], [266, 84], [268, 130], [266, 166], [262, 194], [250, 214], [230, 222], [210, 226]]);
    s += `<path d="${marg}" stroke="${ART}" stroke-width="2" fill="none"/>`;
    const sma = 'M150 122 C138 148 118 196 98 236';
    const mc = 'M146 130 C148 120 150 114 150 106 M150 106 C130 102 110 98 92 96 M150 106 C176 104 200 98 226 88';
    const rc = 'M134 162 C114 160 90 158 68 158', ic = 'M104 226 C92 232 80 236 66 238 M98 234 C106 244 118 244 128 220', app = 'M84 232 C88 248 96 266 104 286';
    const jej = ['M145 134 C162 130 176 128 192 130', 'M137 152 C156 150 174 152 192 156', 'M128 172 C146 176 164 180 182 184', 'M118 192 C132 200 146 206 160 210'];
    const fork = ['M192 130 l8 -6 M192 130 l8 6', 'M192 156 l8 -5 M192 156 l7 7', 'M182 184 l8 -4 M182 184 l6 7', 'M160 210 l8 -3 M160 210 l4 8'];
    const ima = 'M150 210 C164 220 178 236 188 252', lc = 'M156 214 C196 210 236 196 266 170 M240 192 C254 160 262 120 264 92';
    const sig = 'M174 232 C196 228 214 226 232 222 M182 244 C196 244 206 242 214 238', sr = 'M188 252 C186 276 182 300 178 326';
    for (const d of [sma, ima]) s += `<path d="${d}" stroke="${ART}" stroke-width="4" fill="none"/>`;
    for (const d of [mc, rc, ic, lc, sig, sr, ...jej]) s += `<path d="${d}" stroke="${ART}" stroke-width="2.5" fill="none"/>`;
    for (const d of fork) s += `<path d="${d}" stroke="${ART}" stroke-width="1.6" fill="none"/>`;
    s += `<path d="${app}" stroke="${ART}" stroke-width="1.6" fill="none"/>`;
    s += `<circle cx="264" cy="64" r="22" fill="none" stroke="#B23A31" stroke-width="1.6" stroke-dasharray="3 3"/>`;
    s += note(8, 328, "patient's right") + note(210, 328, "patient's left");
    const seg = (id, p, w = 24) => hsl(id, smooth(p), w);
    s += seg('colon_ascendens', CF.asc.slice(0, 5)) + seg('colon_transversum', CF.trans.slice(1, 7)) + seg('colon_descendens', CF.desc.slice(2)) + seg('colon_sigmoideum', CF.sig) + seg('rectum', CF.rect, 28);
    s += `<ellipse class="hs" data-target="caecum" cx="56" cy="248" rx="22" ry="16"/><circle class="hs" data-target="flexura_coli_sinistra" cx="270" cy="54" r="15"/>`;
    s += `<rect class="hs" data-target="aorta_abdominalis" x="141" y="20" width="18" height="96"/><rect class="hs" data-target="aorta_abdominalis" x="146" y="226" width="12" height="38"/>`;
    s += hsl('a_marginalis_coli', marg, 9) + jej.map(d => hsl('aa_jejunales_ileales', d, 10)).join('');
    s += hsl('a_colica_media', mc, 10) + hsl('a_colica_dextra', rc, 10) + hsl('a_ileocolica', ic, 10) + hsl('a_appendicularis', app, 8);
    s += hsl('a_colica_sinistra', lc, 10) + hsl('aa_sigmoideae', sig, 10) + hsl('a_rectalis_superior', sr, 10);
    s += hsl('a_mesenterica_superior', 'M150 122 C138 148 118 196 102 230', 11) + hsl('a_mesenterica_inferior', ima, 11);
    s += labels([['flexura_coli_sinistra', [282, 60]], ['colon_transversum', [194, 84]], ['a_colica_media', [170, 104]], ['a_marginalis_coli', [267, 120]], ['a_mesenterica_superior', [140, 144]],
      ['aa_jejunales_ileales', [188, 150]], ['a_colica_dextra', [92, 159]], ['colon_ascendens', [48, 190]], ['a_colica_sinistra', [248, 184]], ['aorta_abdominalis', [150, 196]],
      ['a_mesenterica_inferior', [164, 222]], ['aa_sigmoideae', [214, 226]], ['a_ileocolica', [82, 236]], ['colon_sigmoideum', [250, 242]], ['a_appendicularis', [96, 268]], ['a_rectalis_superior', [184, 300]]],
      { start: 10, gap: 19.5, lift: 60, max: 322 });
    return s + `</svg>`;
  }

  /* ---------- 7. Portal vein and portosystemic anastomoses ---------- */
  function figGiPortal() {
    const SYS = '#7A5BA8';
    const liver = 'M10 14 L196 14 C200 30 190 50 168 62 C130 82 70 96 10 104 Z', stom = 'M196 44 C214 34 246 34 262 52 C276 70 272 104 250 118 C232 128 214 122 204 110 C214 96 212 72 196 60 Z';
    const pv = 'M106 70 C118 96 132 124 148 150', spv = 'M288 116 C250 126 196 140 148 150', smv = 'M148 150 C146 196 140 240 132 300';
    const imv = 'M214 296 C220 250 220 196 206 142', srv = 'M214 296 C206 306 196 312 186 316', lgv = 'M134 126 C156 108 178 84 196 62 L198 40', oes = 'M198 40 C198 24 200 12 202 0';
    const puv = 'M98 74 C92 120 86 170 82 222', panc = 'M110 158 C140 136 220 124 292 104 L300 120 C230 142 160 158 126 176 C112 182 104 170 110 158 Z';
    let s = `<svg viewBox="0 0 520 330" class="figsvg" role="img" aria-label="Hepatic portal vein and the portosystemic anastomoses">`;
    s += `<rect x="0" y="0" width="310" height="330" rx="12" fill="#F7EFEA"/>`;
    s += `<path d="${liver}" fill="#C08070" opacity=".45" stroke="#9B4A3C"/><path d="${stom}" fill="#F1CBBE" stroke="${STOM_D}"/>`;
    s += `<path d="M190 40 L188 0 L210 0 L208 46 Z" fill="#E4B7A8" stroke="${STOM_D}"/>`;
    s += `<ellipse cx="292" cy="104" rx="12" ry="30" fill="#9B5A86" opacity=".7" transform="rotate(14 292 104)"/>`;
    s += `<ellipse cx="184" cy="316" rx="26" ry="14" fill="#C98A6A" opacity=".75"/><circle cx="82" cy="226" r="5" fill="#D9B8A8" stroke="#A07A6A"/>`;
    for (const a of [0, 60, 120, 180, 240, 300]) { const r = a * Math.PI / 180; s += `<path d="M${(82 + 7 * Math.cos(r)).toFixed(1)} ${(226 + 7 * Math.sin(r)).toFixed(1)} q${(10 * Math.cos(r + .5)).toFixed(1)} ${(10 * Math.sin(r + .5)).toFixed(1)} ${(18 * Math.cos(r)).toFixed(1)} ${(18 * Math.sin(r)).toFixed(1)}" stroke="${SYS}" stroke-width="2" fill="none"/>`; }
    s += `<path d="M194 316 C214 312 236 318 256 322 M178 322 C168 326 150 326 130 324" stroke="${SYS}" stroke-width="2.4" fill="none"/>`;
    s += `<path d="${oes}" stroke="${SYS}" stroke-width="2.6" fill="none"/>`;
    for (const d of [pv, spv, smv, imv, srv, lgv, puv]) s += `<path d="${d}" stroke="${VEIN}" stroke-width="${d === pv ? 9 : d === lgv || d === puv || d === srv ? 3 : 5}" fill="none" stroke-linecap="round"/>`;
    for (const [x, y, x2, y2] of [[144, 190, 176, 196], [143, 214, 174, 228], [140, 240, 168, 256], [146, 176, 112, 180], [138, 226, 100, 236]]) s += `<path d="M${x} ${y} L${x2} ${y2}" stroke="${VEIN}" stroke-width="2"/>`;
    s += `<path d="${panc}" fill="#F1C27D" opacity=".6" stroke="#C99A4E"/>`;
    [[200, 26, 1], [82, 226, 2], [208, 310, 3]].forEach(([x, y, n]) => { s += `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#B23A31" stroke-width="1.6" stroke-dasharray="3 2"/><text class="flbl" x="${x + 14}" y="${y + 4}" font-size="10" fill="#B23A31">${n}</text>`; });
    s += note(8, 324, 'blue: portal') + note(8, 312, 'violet: systemic');
    s += `<path class="hs" data-target="hepar" d="${liver}"/><path class="hs" data-target="gaster" d="${stom}"/><path class="hs" data-target="pancreas" d="${panc}"/>`;
    s += `<ellipse class="hs" data-target="splen" cx="292" cy="104" rx="13" ry="31" transform="rotate(14 292 104)"/><ellipse class="hs" data-target="rectum" cx="184" cy="318" rx="26" ry="12"/>`;
    s += hsl('v_splenica', 'M282 118 C250 126 196 140 160 148', 10) + hsl('v_mesenterica_superior', 'M147 166 C146 196 140 240 132 300', 11) + hsl('v_mesenterica_inferior', 'M214 290 C220 250 220 196 206 146', 10);
    s += hsl('v_rectalis_superior', srv, 9) + hsl('v_gastrica_sinistra', 'M140 122 C160 104 178 84 196 64', 9) + hsl('vv_paraumbilicales', 'M98 80 C92 120 86 170 83 214', 9);
    s += hsl('oesophagus', 'M199 38 L199 0', 14) + hsl('v_portae_hepatis', 'M108 74 C118 96 132 124 146 146', 13);
    s += `<circle class="hs" data-target="umbilicus" cx="82" cy="226" r="9"/>`;
    s += labels([['oesophagus', [204, 12]], ['hepar', [60, 50]], ['gaster', [250, 70]], ['v_portae_hepatis', [122, 100]], ['v_gastrica_sinistra', [176, 86]], ['splen', [298, 100]],
      ['vv_paraumbilicales', [92, 140]], ['v_splenica', [240, 130]], ['pancreas', [270, 116]], ['v_mesenterica_inferior', [219, 220]], ['v_mesenterica_superior', [142, 230]],
      ['umbilicus', [86, 228]], ['v_rectalis_superior', [200, 308]], ['rectum', [170, 318]]], { start: 10, gap: 22, lift: 70, max: 318 });
    return s + `</svg>`;
  }

  /* ---------- 8. Layers of the gut wall ---------- */
  function figGiWall() {
    let s = `<svg viewBox="0 0 520 270" class="figsvg" role="img" aria-label="Section through the wall of the small intestine">`;
    s += `<defs><pattern id="giCirc" width="10" height="5" patternUnits="userSpaceOnUse"><rect width="10" height="5" fill="#C4554D"/><path d="M0 2.5 L10 2.5" stroke="#A03E37" stroke-width="1.2"/></pattern>`;
    s += `<pattern id="giLong" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#D98880"/><circle cx="4" cy="4" r="1.6" fill="#B0605A"/></pattern></defs>`;
    s += `<rect x="0" y="0" width="310" height="270" rx="12" fill="#F2F4F3"/>`;
    s += `<rect x="10" y="46" width="290" height="28" fill="#F0B8A0"/>`;
    for (let x = 16; x < 296; x += 22) s += `<path d="M${x} 47 L${x} 26 Q${x + 6} 16 ${x + 12} 26 L${x + 12} 47 Z" fill="#F0B8A0" stroke="#C98A7A" stroke-width="1"/><path d="M${x + 6} 44 L${x + 6} 28" stroke="${ART}" stroke-width=".8" opacity=".7"/>`;
    s += `<path d="M10 46.5 L300 46.5" stroke="#F0B8A0" stroke-width="2"/>`;
    s += `<rect x="10" y="74" width="290" height="6" fill="#B86A5E"/>`;
    s += `<rect x="10" y="80" width="290" height="56" fill="#F6EBDD"/>`;
    for (let x = 30; x < 300; x += 46) s += `<circle cx="${x}" cy="96" r="3.6" fill="${ART2}"/><circle cx="${x + 9}" cy="97" r="4.6" fill="${VEIN}"/>`;
    s += `<path d="M14 122 C60 114 100 130 150 120 C200 112 240 130 296 120" stroke="${NERVE}" stroke-width="1.2" fill="none"/>`;
    for (let x = 40; x < 300; x += 52) s += `<ellipse cx="${x}" cy="${122 - (x % 3)}" rx="7" ry="4" fill="#F2CF3A" stroke="#B8961E"/>`;
    s += `<rect x="10" y="136" width="290" height="48" fill="url(#giCirc)"/>`;
    s += `<rect x="10" y="184" width="290" height="12" fill="#EAD9C8"/><path d="M12 190 L298 190" stroke="${NERVE}" stroke-width="1.4"/>`;
    for (let x = 30; x < 300; x += 44) s += `<ellipse cx="${x}" cy="190" rx="9" ry="4.6" fill="#F2CF3A" stroke="#B8961E"/>`;
    s += `<rect x="10" y="196" width="290" height="30" fill="url(#giLong)"/>`;
    s += `<rect x="10" y="226" width="290" height="6" fill="${PER}"/>`;
    s += note(14, 15, 'lumen') + note(14, 254, 'peritoneal cavity');
    s += `<rect class="hs" data-target="villi_intestinales" x="10" y="6" width="290" height="40"/><rect class="hs" data-target="tunica_mucosa" x="10" y="46" width="290" height="27"/>`;
    s += `<rect class="hs" data-target="tela_submucosa" x="10" y="82" width="290" height="54"/><rect class="hs" data-target="stratum_circulare" x="10" y="136" width="290" height="48"/>`;
    s += `<rect class="hs" data-target="stratum_longitudinale" x="10" y="197" width="290" height="29"/>`;
    s += `<rect class="hs" data-target="lamina_muscularis_mucosae" x="10" y="71" width="290" height="12"/><rect class="hs" data-target="peritoneum_viscerale" x="10" y="224" width="290" height="11"/>`;
    s += `<rect class="hs" data-target="plexus_submucosus" x="10" y="113" width="290" height="16"/><rect class="hs" data-target="plexus_myentericus" x="10" y="184" width="290" height="12"/>`;
    s += labels([['villi_intestinales', [296, 30]], ['tunica_mucosa', [296, 60]], ['lamina_muscularis_mucosae', [296, 77]], ['tela_submucosa', [296, 100]], ['plexus_submucosus', [290, 121]],
      ['stratum_circulare', [296, 160]], ['plexus_myentericus', [294, 190]], ['stratum_longitudinale', [296, 211]], ['peritoneum_viscerale', [296, 229]]], { start: 26, gap: 24, lift: 0, max: 244 });
    return s + `</svg>`;
  }

  /* ---------- 9. Rotation of the midgut, four stages ---------- */
  function figGiRotation(stage = 4) {
    const SBc = '#F0B8A0', COc = '#D9A066';
    const tubeP = (d, c, w = 12) => `<path d="${d}" stroke="${c === SBc ? SB_D : COLON_D}" stroke-width="${w + 2.5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    let s = `<svg viewBox="0 0 520 300" class="figsvg" role="img" aria-label="Rotation of the midgut, stage ${stage} of 4">`;
    s += `<rect x="0" y="0" width="310" height="300" rx="12" fill="#F7EFEA"/>`;
    const H = [], L = [];  // hotspots and label points
    if (stage === 1) {
      s += note(8, 14, 'left side view, week 5') + note(300, 14, 'ventral →', 'end') + note(8, 292, '↓ caudal');
      s += `<rect x="14" y="24" width="18" height="262" rx="6" fill="${BONE}" stroke="#D8CBB0"/><rect x="36" y="24" width="9" height="262" rx="4" fill="${ART2}"/>`;
      s += `<path d="M45 70 C120 70 200 96 262 150 C200 204 120 216 45 226 Z" fill="rgba(42,157,143,.14)" stroke="${PER}" stroke-width="1"/>`;
      s += `<path d="M70 30 C96 26 120 34 126 50 C130 64 112 74 92 70 C76 66 66 50 70 30 Z" fill="${STOM}" stroke="${STOM_D}"/>`;
      const cr = 'M96 74 C92 92 104 104 140 108 C190 112 236 124 256 146', ca = 'M256 154 C236 178 190 196 140 200 C110 202 84 206 70 222 L62 270';
      s += tubeP(cr, SBc) + tubeP(ca, COc);
      s += `<circle cx="196" cy="190" r="7" fill="${COc}" stroke="${COLON_D}"/>`;
      s += `<path d="M45 150 L254 150" stroke="${ART}" stroke-width="3.5"/>`;
      s += `<path d="M262 150 L292 150" stroke="#E6C36A" stroke-width="6" stroke-linecap="round"/><circle cx="300" cy="150" r="9" fill="#F6D98A" stroke="#C9A646"/>`;
      H.push(hsl('crus_craniale_ansae', cr, 14), hsl('crus_caudale_ansae', ca, 14), hsl('a_mesenterica_superior', 'M50 150 L246 150', 10), hsl('ductus_omphaloentericus', 'M264 150 L294 150', 12),
        `<circle class="hs" data-target="caecum" cx="196" cy="190" r="10"/>`, `<path class="hs" data-target="gaster" d="M70 30 C96 26 120 34 126 50 C130 64 112 74 92 70 C76 66 66 50 70 30 Z"/>`);
      L.push(['gaster', [118, 46]], ['crus_craniale_ansae', [190, 114]], ['a_mesenterica_superior', [150, 150]], ['ductus_omphaloentericus', [282, 150]], ['caecum', [200, 192]], ['crus_caudale_ansae', [120, 202]]);
    } else {
      const wall = stage === 2 ? 'M24 18 L286 18 L286 176 Q286 200 260 200 L190 200 L190 204 L120 204 L120 200 L50 200 Q24 200 24 176 Z' : 'M24 18 L286 18 L286 262 Q286 290 258 290 L52 290 Q24 290 24 262 Z';
      s += note(8, 14, stage === 2 ? 'front view, weeks 6–10' : stage === 3 ? 'front view, about week 10' : 'front view, after fixation') + note(300, 14, "patient's left →", 'end');
      s += `<path d="${wall}" fill="#FBF6F2" stroke="#D7C3B5" stroke-width="1.4"/>`;
      s += `<path d="M30 22 L170 22 C166 46 140 62 100 70 C70 76 44 76 30 74 Z" fill="#C08070" opacity=".45"/>`;
      s += `<path d="M190 30 C210 24 240 28 250 44 C258 60 246 76 226 76 C210 76 200 64 190 54 Z" fill="${STOM}" stroke="${STOM_D}"/>`;
      s += `<rect x="150" y="18" width="10" height="${stage === 2 ? 180 : 250}" rx="4" fill="${ART2}" opacity=".5"/>`;
      H.push(`<path class="hs" data-target="hepar" d="M30 22 L170 22 C166 46 140 62 100 70 C70 76 44 76 30 74 Z"/>`);
      L.push(['hepar', [70, 50]]);
      if (stage === 2) {
        s += `<path d="M120 200 L120 292 L190 292 L190 200" fill="#EDE3D6" stroke="#C9B9A6" stroke-width="1.2"/>`;
        const duo = 'M190 62 C176 70 160 74 150 84 C138 98 150 112 160 118', cr = 'M160 118 C150 140 132 150 128 170 C124 190 140 200 132 220 C126 236 140 250 136 266 C134 276 146 284 154 286';
        const ca = 'M154 286 C168 284 178 272 176 256 C174 236 172 196 176 160 C178 140 190 128 214 128 C236 128 250 146 252 170 L254 196';
        s += tubeP(duo, SBc, 11) + tubeP(cr, SBc) + tubeP(ca, COc);
        s += `<circle cx="178" cy="252" r="7" fill="${COc}" stroke="${COLON_D}"/>`;
        s += `<path d="M155 100 L155 282" stroke="${ART}" stroke-width="3.5"/><path d="M155 288 L155 298" stroke="#E6C36A" stroke-width="6" stroke-linecap="round"/>`;
        H.push(`<path class="hs" data-target="funiculus_umbilicalis" d="M120 204 L120 292 L190 292 L190 204 Z"/>`, hsl('crus_caudale_ansae', ca, 14), hsl('crus_craniale_ansae', cr, 14), hsl('a_mesenterica_superior', 'M155 104 L155 278', 9),
          hsl('ductus_omphaloentericus', 'M155 288 L155 298', 12), `<circle class="hs" data-target="caecum" cx="178" cy="252" r="9"/>`);
        L.push(['a_mesenterica_superior', [155, 110]], ['crus_caudale_ansae', [214, 128]], ['crus_craniale_ansae', [130, 190]], ['funiculus_umbilicalis', [186, 220]], ['caecum', [182, 254]], ['ductus_omphaloentericus', [158, 294]]);
      } else {
        const sbCoils = stage === 3 ? 'M176 120 C210 110 246 124 240 148 C234 170 196 162 196 182 C196 204 240 196 244 220 C248 244 210 250 196 240'
          : 'M178 120 C214 112 248 128 238 150 C228 170 186 160 186 184 C186 206 236 198 232 222 C228 244 178 236 150 246 C126 254 108 250 96 236';
        const duo = 'M190 62 C170 70 120 70 112 96 C104 122 112 148 140 152 L176 152 C186 150 188 136 180 122';
        s += tubeP(duo, SBc, 11);
        s += `<path d="M150 151 L162 151" stroke="${SB}" stroke-width="10" stroke-dasharray="2 2" opacity=".8"/>`;
        s += tubeP(sbCoils, SBc);
        let colon;
        if (stage === 3) colon = 'M84 96 C110 96 140 100 180 98 C220 96 250 92 262 104 C270 120 268 170 266 220';
        else colon = 'M70 246 C64 210 62 150 66 110 C70 92 84 90 104 94 C140 100 180 104 220 94 C250 88 266 94 268 116 C270 160 270 210 262 238 C254 256 226 258 210 270';
        s += tubeP(colon, COc, 14);
        const cx = stage === 3 ? 82 : 70, cy = stage === 3 ? 100 : 252;
        s += `<circle cx="${cx}" cy="${cy}" r="11" fill="${COc}" stroke="${COLON_D}"/>`;
        if (stage === 4) s += `<path d="M70 262 C72 274 80 282 90 286" stroke="#B5785A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M176 134 L96 232" stroke="${PER}" stroke-width="3" stroke-dasharray="6 4"/>`;
        s += `<path d="M155 60 L155 ${stage === 3 ? 270 : 262}" stroke="${ART}" stroke-width="3.5"/>`;
        if (stage === 3) s += `<path d="M120 290 L120 298 L190 298 L190 290" fill="#EDE3D6" stroke="#C9B9A6"/>`;
        H.push(hsl('duodenum', duo, 12), hsl('intestinum_tenue', sbCoils, 14));
        if (stage === 3) {
          H.push(hsl('colon_transversum', 'M96 96 C130 100 180 98 220 96 C246 94 258 96 262 104', 14), hsl('colon_descendens', 'M266 116 C268 150 268 190 266 220', 14));
          L.push(['duodenum', [114, 110]], ['colon_transversum', [200, 97]], ['a_mesenterica_superior', [155, 196]], ['intestinum_tenue', [240, 220]], ['colon_descendens', [267, 170]]);
        } else {
          H.push(hsl('colon_ascendens', 'M68 238 C64 210 62 150 66 112', 14), hsl('colon_transversum', 'M90 92 C140 100 180 104 220 94 C246 88 260 92 266 104', 14),
            hsl('colon_descendens', 'M268 120 C270 160 270 200 264 236', 14), hsl('radix_mesenterii', 'M176 134 L96 232', 9), hsl('appendix_vermiformis', 'M70 262 C72 274 80 282 90 286', 8));
          L.push(['duodenum', [114, 110]], ['colon_transversum', [190, 101]], ['radix_mesenterii', [140, 178]], ['colon_ascendens', [64, 180]], ['a_mesenterica_superior', [155, 210]],
            ['intestinum_tenue', [232, 222]], ['colon_descendens', [268, 170]], ['appendix_vermiformis', [86, 284]]);
        }
        H.push(`<circle class="hs" data-target="caecum" cx="${cx}" cy="${cy}" r="13"/>`, hsl('a_mesenterica_superior', `M155 64 L155 ${stage === 3 ? 266 : 258}`, 9));
        L.push(['caecum', [cx, cy]]);
      }
    }
    s += H.join('');
    s += labels(L, { start: 18, gap: 26, lift: 40, max: 288 });
    return s + `</svg>`;
  }

  FIGS.img_gi_stomach = [figGiStomach, 'Parts of the stomach, anterior view'];
  FIGS.img_gi_coeliac = [figGiCoeliac, 'Coeliac trunk and the arteries of the stomach, anterior view (dashed: behind the stomach or duodenum)'];
  FIGS.img_gi_duodenum = [figGiDuodenum, 'The duodenum and its relations, anterior view (dashed: behind the pancreas or duodenum)'];
  FIGS.img_gi_jejunum_ileum = [figGiJejIl, 'Two loops of small intestine with their mesentery'];
  FIGS.img_gi_colon = [figGiColon, 'The large intestine, anterior view, caecum opened'];
  FIGS.img_gi_mesenteric = [figGiMesenteric, 'Superior and inferior mesenteric arteries, anterior view (dashed ring: splenic flexure watershed)'];
  FIGUNIT.img_gi_jejunum_ileum = 'gi'; FIGUNIT.img_gi_colon = 'gi'; FIGUNIT.img_gi_mesenteric = 'gi';
  FIGS.img_gi_portal = [figGiPortal, 'Hepatic portal vein and portosystemic anastomoses (1 oesophageal, 2 paraumbilical, 3 rectal)'];
  FIGS.img_gi_wall = [figGiWall, 'Section through the wall of the small intestine'];
  FIGS.img_gi_rotation = [figGiRotation, 'Rotation of the midgut'];
  FIGUNIT.img_gi_portal = 'gi'; FIGUNIT.img_gi_wall = 'gi'; FIGUNIT.img_gi_rotation = 'gi';
  FIGUNIT.img_gi_stomach = 'gi'; FIGUNIT.img_gi_coeliac = 'gi'; FIGUNIT.img_gi_duodenum = 'gi';
})();
