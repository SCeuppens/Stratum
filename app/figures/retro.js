/* Stratum figures for unit "retro": retroperitoneum, kidneys and great vessels.
   Own schematic drawings, not to scale. Everything stays inside this function so that
   names cannot clash with other units' figure files. */
(() => {
  const ART = '#D24B42', ARTD = '#8E2A24', VEN = '#4A6FC4', VEND = '#2B4A8E', NRV = '#F2CF3A', NRVD = '#A88A12';
  const BONE = '#EFE6D3', BONED = '#B8A88A', KID = '#B9675C', KIDD = '#7E3B33', ADR = '#E8A93E', ADRD = '#A8701C';
  const URE = '#F6EFD9', URED = '#B39A63', MUS = '#C9675E', MUSD = '#9C3D37', T = '#2A9D8F', MUTED = '#8A8577';

  const tube = (d, w, fill, edge, extra = '') => `<path d="${d}" stroke="${edge}" stroke-width="${w + 2}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/><path d="${d}" stroke="${fill}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const art = (d, w = 4) => tube(d, w, ART, ARTD);
  const vein = (d, w = 5) => tube(d, w, VEN, VEND);
  const nerve = (d, w = 2.4) => tube(d, w, NRV, NRVD);
  const uret = (d, w = 4) => tube(d, w, URE, URED);
  const hl = (id, d, w = 12) => `<path class="hs line" data-target="${id}" d="${d}" stroke-width="${w}"/>`;
  const hp = (id, d, extra = '') => `<path class="hs" data-target="${id}" d="${d}" ${extra}/>`;
  const he = (id, cx, cy, rx, ry, extra = '') => `<ellipse class="hs" data-target="${id}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${extra}/>`;
  const txt = (x, y, t, a = 'start') => `<text class="flbl" x="${x}" y="${y}" style="font-size:10px" fill="${MUTED}" text-anchor="${a}">${t}</text>`;
  /* mirror a path written as "x y" pairs across the midline x = 155 */
  const mir = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${+(310 - x).toFixed(1)} ${y}`);
  /* bean outline: dir = +1 when the hilum faces +x, -1 when it faces -x */
  const bean = (cx, cy, rx, ry, dir = 1, notch = 0.3, wid = 0.42) => {
    const pts = [];
    for (let i = 0; i < 72; i++) {
      const t = (i / 72) * 2 * Math.PI, dev = Math.atan2(Math.sin(t), Math.cos(t));
      const r = 1 - notch * Math.exp(-((dev / wid) ** 2));
      pts.push(`${(cx + dir * rx * r * Math.cos(t)).toFixed(1)} ${(cy + ry * r * Math.sin(t)).toFixed(1)}`);
    }
    return `M${pts.join(' L')} Z`;
  };
  /* labels on the right: items [id, [x, y]] sorted by y, spread to keep a minimum gap */
  const labels = (items, { top = 12, bottom = 400, gap = 21, x = 330 } = {}) => {
    const it = [...items].sort((a, b) => a[1][1] - b[1][1]), ly = [];
    it.forEach(([, [, y]], i) => ly.push(Math.max(y, top, i ? ly[i - 1] + gap : top)));
    for (let i = it.length - 1; i >= 0; i--) ly[i] = Math.min(ly[i], i === it.length - 1 ? bottom : ly[i + 1] - gap);
    for (let i = 0; i < it.length; i++) ly[i] = Math.max(ly[i], i ? ly[i - 1] + gap : top);
    return it.map(([id, [px, py]], i) => lbl(id, px, py, ly[i], x)).join('');
  };

  /* ---------- 1. posterior abdominal wall: muscles, diaphragm, lumbar plexus ---------- */
  function figRetroWall() {
    let s = `<svg viewBox="0 0 520 412" class="figsvg" role="img" aria-label="Posterior abdominal wall seen from the front">`;
    s += `<rect x="0" y="0" width="310" height="412" rx="12" fill="#F3E3DB"/>`;
    const ilium = 'M136 292 C118 266 104 246 84 240 C58 234 30 242 14 262 C16 300 22 322 32 336 L60 362 L140 334 Z';
    const ql = 'M112 112 L64 124 C60 160 60 200 64 240 L104 244 C108 200 110 156 114 112 Z';
    const ta = 'M64 124 C40 130 22 140 14 150 L14 252 C24 250 44 244 64 240 Z';
    const ili = 'M100 248 C72 240 40 246 20 266 C24 300 30 322 40 340 C66 362 86 386 96 410 L112 410 C106 340 104 290 106 252 Z';
    const psoas = 'M140 98 C130 100 120 104 116 112 C112 150 108 200 104 250 C100 290 100 340 104 410 L126 410 C126 350 132 300 140 262 C142 210 142 150 140 98 Z';
    const rib = 'M138 84 C116 92 92 106 66 126';
    const dia = 'M10 152 C8 80 60 16 155 16 C250 16 302 80 300 152 L246 124 L196 108 L172 100 L168 62 Q155 54 142 62 L138 100 L114 108 L64 124 Z';
    const crR = 'M142 62 C146 100 148 150 150 206 L156 206 C156 150 156 100 152 70 Z';
    const crL = 'M168 62 C164 100 162 140 160 172 L154 172 C154 130 156 95 158 70 Z';
    const med = 'M142 64 Q155 52 168 64', medial = 'M138 100 Q126 96 114 108', lateral = 'M114 108 Q88 108 64 124';
    const nv = {
      n_subcostalis: 'M114 124 C96 132 72 142 40 158',
      n_iliohypogastricus: 'M113 146 C94 158 66 178 30 200',
      n_ilioinguinalis: 'M111 166 C94 182 70 204 38 232',
      n_cutaneus_femoris_lateralis: 'M106 228 C86 252 58 286 34 324',
      n_femoralis: 'M103 262 C100 300 103 350 110 410',
      n_genitofemoralis: 'M132 196 C128 250 122 320 118 410',
      n_obturatorius: 'M140 268 C142 300 140 340 136 410'
    };
    const symp = 'M140 96 L141 284';
    for (const d of [ilium, mir(ilium)]) s += `<path d="${d}" fill="${BONE}" stroke="${BONED}" stroke-width="1.2"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="136" y="${64 + i * 36}" width="38" height="30" rx="5" fill="${BONE}" stroke="${BONED}"/><rect x="138" y="${94 + i * 36}" width="34" height="6" fill="#DCE6EE"/>`;
    s += `<path d="M136 284 L174 284 L166 344 Q155 352 144 344 Z" fill="${BONE}" stroke="${BONED}"/>`;
    for (const d of [rib, mir(rib)]) s += `<path d="${d}" stroke="${BONED}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${BONE}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    for (const d of [ta, mir(ta)]) s += `<path d="${d}" fill="url(#pTr)" opacity=".75"/>`;
    for (const d of [ql, mir(ql)]) s += `<path d="${d}" fill="#B9524A" stroke="${MUSD}" stroke-width=".8"/>`;
    for (const d of [ili, mir(ili)]) s += `<path d="${d}" fill="#D58275" stroke="${MUSD}" stroke-width=".8"/>`;
    s += `<path d="${dia}" fill="#C4554D" opacity=".8"/><path d="M96 34 C120 24 190 24 214 34 C200 50 176 46 155 40 C134 46 110 50 96 34 Z" fill="#EDE3D6" opacity=".9"/>`;
    s += `<path d="${crR}" fill="#B04A42" stroke="${MUSD}" stroke-width=".8"/><path d="${crL}" fill="#B04A42" stroke="${MUSD}" stroke-width=".8"/>`;
    s += `<ellipse cx="155" cy="80" rx="5" ry="12" fill="#6E3A33"/>`;
    for (const d of [med, medial, lateral, mir(medial), mir(lateral)]) s += `<path d="${d}" stroke="#F1E6D2" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    for (const d of [psoas, mir(psoas)]) s += `<path d="${d}" fill="${MUS}" stroke="${MUSD}" stroke-width=".8"/>`;
    for (const d of [symp, mir(symp)]) { s += `<path d="${d}" stroke="${NRVD}" stroke-width="2" fill="none"/>`; for (let y = 108; y < 284; y += 36) s += `<ellipse cx="${d === symp ? 140.5 : 169.5}" cy="${y}" rx="3" ry="4.5" fill="${NRV}" stroke="${NRVD}"/>`; }
    for (const d of Object.values(nv)) s += nerve(d) + nerve(mir(d));
    s += txt(8, 404, "patient's right") + txt(302, 404, "patient's left", 'end');
    // hotspots: large first, thin last
    s += hp('diaphragma', dia) + hp('m_transversus', ta) + hp('m_transversus', mir(ta)) + hp('m_quadratus_lumborum', ql) + hp('m_quadratus_lumborum', mir(ql));
    s += hp('m_iliacus', ili) + hp('m_iliacus', mir(ili)) + hp('m_psoas_major', psoas) + hp('m_psoas_major', mir(psoas));
    s += hp('crus_dextrum_diaphragmatis', crR) + hp('crus_sinistrum_diaphragmatis', crL);
    s += hl('lig_arcuatum_medianum', med, 9) + hl('lig_arcuatum_mediale', medial, 9) + hl('lig_arcuatum_mediale', mir(medial), 9) + hl('lig_arcuatum_laterale', lateral, 9) + hl('lig_arcuatum_laterale', mir(lateral), 9);
    s += hl('truncus_sympathicus', symp, 9) + hl('truncus_sympathicus', mir(symp), 9);
    for (const [id, d] of Object.entries(nv)) s += hl(id, d, 10) + hl(id, mir(d), 10);
    s += labels([['diaphragma', [232, 44]], ['lig_arcuatum_medianum', [158, 58]], ['crus_sinistrum_diaphragmatis', [161, 140]], ['crus_dextrum_diaphragmatis', [153, 192]],
      ['lig_arcuatum_mediale', [184, 100]], ['lig_arcuatum_laterale', [220, 112]], ['n_subcostalis', [222, 136]], ['n_iliohypogastricus', [220, 164]], ['n_ilioinguinalis', [226, 194]],
      ['m_transversus', [290, 168]], ['m_quadratus_lumborum', [232, 226]], ['truncus_sympathicus', [169.5, 228]], ['m_psoas_major', [192, 236]], ['n_cutaneus_femoris_lateralis', [240, 266]],
      ['n_genitofemoralis', [186, 300]], ['n_femoralis', [207, 330]], ['n_obturatorius', [171, 352]], ['m_iliacus', [236, 340]]], { top: 12, bottom: 404, gap: 21.5 });
    return s + `</svg>`;
  }

  /* ---------- 2. great vessels, kidneys, suprarenal glands and ureters ---------- */
  function figRetroVessels() {
    let s = `<svg viewBox="0 0 520 444" class="figsvg" role="img" aria-label="Great vessels and kidneys seen from the front">`;
    s += `<rect x="0" y="0" width="310" height="444" rx="12" fill="#F4E8E1"/>`;
    s += `<path d="M10 52 C80 16 230 16 300 52" stroke="#C4554D" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>`;
    [['T12', 70], ['L1', 110], ['L2', 150], ['L3', 190], ['L4', 230], ['L5', 270], ['S1', 310]].forEach(([t, y]) => s += txt(6, y + 3, t) + `<path d="M24 ${y} L30 ${y}" stroke="${MUTED}" stroke-width=".8"/>`);
    const kR = bean(70, 170, 30, 52, 1), kL = bean(240, 150, 30, 52, -1);
    const adR = 'M48 130 C54 114 70 98 86 90 C92 104 98 116 102 128 C86 121 64 121 48 130 Z', adL = 'M226 100 C208 108 204 134 214 152 C216 136 222 118 238 106 Z';
    const peR = 'M84 168 L96 170 L102 194 L96 198 L84 186 Z', peL = 'M226 148 L214 150 L208 176 L214 180 L226 166 Z';
    const rra = 'M157 130 C134 136 110 146 86 160', lra = 'M175 124 C196 126 212 132 228 140';
    const ivc = 'M136 18 L136 260', aorta = 'M166 44 L166 232';
    const civR = 'M136 258 C130 280 124 300 120 320 C118 360 116 400 114 444', civL = 'M136 258 C160 272 184 292 196 318 C200 360 202 400 204 444';
    const ciaR = 'M166 232 C150 256 134 282 120 306', ciaL = 'M166 232 C182 256 198 282 210 306';
    const eiaR = 'M120 306 C112 340 104 380 98 444', eiaL = 'M210 306 C218 340 226 380 230 444';
    const iiaR = 'M120 306 C128 330 136 360 142 400', iiaL = 'M210 306 C202 330 194 360 186 400';
    const lrv = 'M222 152 C202 142 182 136 148 138', rrv = 'M86 168 C104 164 116 160 124 158';
    const urR = 'M99 196 C106 216 110 240 112 270 C114 290 116 300 118 312 C122 350 132 392 140 444';
    const urL = 'M211 182 C206 206 202 236 200 266 C199 286 200 298 206 310 C204 350 194 392 182 444';
    const gvR = 'M126 180 C120 212 112 242 104 272 C96 302 92 340 90 444', gaR = 'M157 152 C146 158 134 168 123 182 C117 212 109 242 101 272 C93 302 89 340 87 444';
    const gvL = 'M204 142 C202 180 200 220 202 250 C206 290 214 340 220 444', gaL = 'M175 152 C186 162 196 176 200 192 C198 222 197 252 199 272 C203 302 211 342 217 444';
    const ima = 'M172 190 C182 205 188 225 190 250 C190 270 186 290 180 312';
    const sma = 'M166 112 C164 140 160 174 154 214';
    const ct = 'M166 72 L166 64', cha = 'M166 66 C154 62 144 60 132 62', spl = 'M166 66 C182 60 196 58 214 60', lga = 'M166 66 C166 58 162 52 158 46';
    const iphR = 'M162 58 C150 50 130 44 110 40', iphL = 'M170 58 C182 50 200 44 222 40';
    for (const d of [kR, kL]) s += `<path d="${d}" fill="${KID}" stroke="${KIDD}" stroke-width="1.2"/>`;
    s += `<path d="${adR}" fill="${ADR}" stroke="${ADRD}"/><path d="${adL}" fill="${ADR}" stroke="${ADRD}"/>`;
    s += `<path d="${peR}" fill="${URE}" stroke="${URED}"/><path d="${peL}" fill="${URE}" stroke="${URED}"/>`;
    s += art(rra, 3.5) + art(iphR, 2) + art(iphL, 2);
    s += vein(civL, 8);
    s += vein(ivc, 22) + vein(civR, 8) + vein(rrv, 6);
    s += art(aorta, 17) + art(lra, 3.5);
    s += art(ciaR, 8) + art(ciaL, 8) + art(eiaR, 6) + art(eiaL, 6) + art(iiaR, 5) + art(iiaL, 5);
    s += vein(lrv, 6.5);
    s += uret(urR) + uret(urL);
    s += tube(gaR, 1.4, ART, ARTD) + vein(gvR, 2.4) + tube(gaL, 1.4, ART, ARTD) + vein(gvL, 2.4);
    s += art(ima, 3) + art(sma, 4.5);
    s += art(cha, 2.6) + art(spl, 2.6) + art(lga, 2) + `<circle cx="166" cy="68" r="5" fill="${ART}" stroke="${ARTD}"/>`;
    s += txt(36, 438, "patient's right") + txt(276, 438, "patient's left", 'end');
    // hotspots
    s += hp('ren', kR) + hp('ren', kL) + hp('glandula_suprarenalis', adR) + hp('glandula_suprarenalis', adL);
    s += hl('v_cava_inferior', ivc, 24) + hl('aorta_abdominalis', aorta, 19);
    s += hl('a_iliaca_communis', ciaR, 10) + hl('a_iliaca_communis', ciaL, 10) + hl('v_iliaca_communis', 'M136 262 C130 280 124 300 120 320', 10) + hl('v_iliaca_communis_sinistra', 'M150 266 C170 280 186 294 196 318', 10);
    s += hl('v_iliaca_externa', 'M120 330 C118 360 116 400 114 444', 9) + hl('v_iliaca_externa', 'M197 330 C200 360 202 400 204 444', 9);
    s += hl('a_iliaca_externa', eiaR, 9) + hl('a_iliaca_externa', eiaL, 9) + hl('a_iliaca_interna', iiaR, 9) + hl('a_iliaca_interna', iiaL, 9);
    s += hl('a_renalis', rra, 8) + hl('a_renalis', lra, 8) + hl('v_renalis_dextra', rrv, 9) + hl('v_renalis_sinistra', lrv, 9);
    s += hp('pelvis_renalis', peR) + hp('pelvis_renalis', peL);
    s += hl('v_testicularis_dextra', gvR, 8) + hl('v_testicularis_sinistra', gvL, 8);
    s += hl('ureter', urR, 9) + hl('ureter', urL, 9);
    s += hl('a_mesenterica_inferior', ima, 9) + hl('a_mesenterica_superior', sma, 9);
    s += hl('a_phrenica_inferior', iphR, 8) + hl('a_phrenica_inferior', iphL, 8) + `<circle class="hs" data-target="truncus_coeliacus" cx="166" cy="67" r="9"/>`;
    s += labels([['a_phrenica_inferior', [210, 42]], ['truncus_coeliacus', [170, 68]], ['glandula_suprarenalis', [218, 120]], ['a_renalis', [206, 128]], ['v_renalis_sinistra', [192, 141]],
      ['a_mesenterica_superior', [162, 160]], ['ren', [258, 172]], ['pelvis_renalis', [218, 164]], ['v_testicularis_sinistra', [202, 196]], ['aorta_abdominalis', [172, 180]],
      ['v_renalis_dextra', [108, 163]], ['v_cava_inferior', [139, 214]], ['a_mesenterica_inferior', [188, 228]], ['v_testicularis_dextra', [116, 228]], ['a_iliaca_communis', [192, 274]],
      ['v_iliaca_communis_sinistra', [160, 272]], ['v_iliaca_communis', [127, 292]], ['ureter', [203, 330]], ['a_iliaca_interna', [196, 360]], ['a_iliaca_externa', [224, 400]], ['v_iliaca_externa', [116, 410]]],
      { top: 12, bottom: 436, gap: 20.5 });
    return s + `</svg>`;
  }

  /* ---------- 3. coronal section of the right kidney ---------- */
  function figRetroKidney() {
    let s = `<svg viewBox="0 0 520 404" class="figsvg" role="img" aria-label="Coronal section of the right kidney, anterior view">`;
    s += `<rect x="0" y="0" width="310" height="404" rx="12" fill="#F6EFE9"/>`;
    const cx = 138, cy = 198, N = 0.42, W = 0.4;
    const P = (rx, ry, th, ox = cx, oy = cy) => [ox + rx * Math.cos(th), oy - ry * Math.sin(th)];
    const f = p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    const sc = [172, cy], sinus = 'M218 138 C198 112 150 108 134 138 C118 170 118 226 134 258 C150 288 198 284 218 258 Z';
    s += `<path d="${bean(cx, cy, 106, 174, 1, N, W)}" fill="#8E4A41"/><path d="${bean(cx, cy, 102, 170, 1, N, W)}" fill="#C7776B"/>`;
    const angs = [64.5, 97.5, 130.5, 163.5, 196.5, 229.5, 262.5, 295.5].map(a => a * Math.PI / 180);
    const pyr = angs.map(a => { const b1 = P(80, 146, a - 0.19), b2 = P(80, 146, a + 0.19), ap = P(44, 78, a, sc[0], sc[1]); return { a, b1, b2, ap, d: `M${f(b1)} Q${f(P(74, 136, a))} ${f(b2)} L${f(ap)} Z` }; });
    for (const p of pyr) {
      s += `<path d="${p.d}" fill="#9E5248" stroke="#7E3B33" stroke-width=".8"/>`;
      for (const k of [-0.1, 0, 0.1]) s += `<path d="M${f(P(76, 140, p.a + k))} L${f(p.ap)}" stroke="rgba(255,255,255,.2)" stroke-width="1"/>`;
    }
    // interlobar arteries in the columns, arcuate arteries along the pyramid bases
    pyr.slice(0, -1).forEach((p, i) => {
      const am = (p.a + pyr[i + 1].a) / 2;
      s += `<path d="M${f(P(46, 82, am, sc[0], sc[1]))} L${f(P(80, 146, am))}" stroke="${ART}" stroke-width="1.6"/>`;
    });
    for (const p of pyr) s += `<path d="M${f(P(81, 148, p.a - 0.24))} Q${f(P(86, 156, p.a))} ${f(P(81, 148, p.a + 0.24))}" stroke="${ART}" stroke-width="1.4" fill="none" opacity=".85"/>`;
    s += `<path d="${sinus}" fill="url(#pFat)"/>`;
    const pelvis = 'M192 172 C210 164 230 170 240 186 C248 202 244 220 234 234 C228 242 226 250 228 262 L218 262 C216 252 214 244 208 236 C196 222 186 190 192 172 Z';
    const maj = [[180, 150], [166, 198], [180, 246]], ent = [[200, 178], [194, 200], [204, 226]];
    const cups = [], infund = [];
    pyr.forEach((p, i) => {
      const dx = p.ap[0] - sc[0], dy = p.ap[1] - sc[1], L = Math.hypot(dx, dy), o = [dx / L, dy / L], q = [-o[1], o[0]];
      const at = (k, m) => [p.ap[0] + k * o[0] + m * q[0], p.ap[1] + k * o[1] + m * q[1]];
      cups.push(`M${f(at(3, 9))} Q${f(at(-13, 0))} ${f(at(3, -9))}`);
      const m = maj[i < 3 ? 0 : i < 5 ? 1 : 2];
      infund.push(`M${f(at(-6, 0))} L${m[0]} ${m[1]}`);
    });
    const majors = maj.map((m, i) => `M${m[0]} ${m[1]} L${ent[i][0]} ${ent[i][1]}`);
    for (const d of [...infund, ...majors]) s += tube(d, 6, URE, URED);
    s += `<path d="${pelvis}" fill="${URE}" stroke="${URED}" stroke-width="1"/>`;
    for (const d of [...infund, ...majors]) s += `<path d="${d}" stroke="${URE}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    for (const d of cups) s += `<path d="${d}" stroke="${URED}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${URE}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const ureter = 'M223 262 C224 300 228 340 234 404';
    s += uret(ureter, 9);
    const ra = 'M306 146 C270 148 240 152 212 158', rv = 'M306 182 C276 182 250 184 222 188';
    s += art(ra, 6);
    for (const d of ['M212 158 C200 146 192 132 186 120', 'M212 158 C196 170 182 178 170 182', 'M212 158 C202 186 198 224 194 252']) s += art(d, 2.4);
    s += vein(rv, 9);
    s += txt(10, 396, 'lateral') + txt(300, 396, 'medial', 'end');
    // hotspots
    s += hp('capsula_fibrosa_renis', `${bean(cx, cy, 110, 178, 1, N, W)} ${bean(cx, cy, 101, 169, 1, N, W)}`, 'fill-rule="evenodd"');
    s += hp('cortex_renalis', `${bean(cx, cy, 101, 169, 1, N, W)} ${bean(cx, cy, 82, 150, 1, N, W)}`, 'fill-rule="evenodd"');
    pyr.forEach((p, i) => {
      s += hp('pyramis_renalis', p.d);
      if (i < pyr.length - 1) {
        const n = pyr[i + 1];
        s += hp('columna_renalis', `M${f(p.b2)} L${f(n.b1)} L${f(P(46, 82, n.a - 0.12, sc[0], sc[1]))} L${f(P(46, 82, p.a + 0.12, sc[0], sc[1]))} Z`);
      }
    });
    s += hp('sinus_renalis', sinus);
    for (const d of [...infund, ...majors]) s += hl('calix_renalis_major', d, 8);
    for (const p of pyr) s += `<circle class="hs" data-target="papilla_renalis" cx="${p.ap[0].toFixed(1)}" cy="${p.ap[1].toFixed(1)}" r="5.5"/>`;
    for (const d of cups) s += hl('calix_renalis_minor', d, 8);
    s += hp('pelvis_renalis', pelvis) + hl('ureter', 'M224 284 C225 320 229 360 234 404', 13) + `<ellipse class="hs" data-target="junctio_pelviureterica" cx="223" cy="268" rx="10" ry="9"/>`;
    s += hl('a_renalis', ra, 9) + hl('v_renalis_dextra', rv, 11);
    const pp = pyr[1].ap, mc = pyr[2].ap;
    s += labels([['capsula_fibrosa_renis', [160, 25]], ['cortex_renalis', [118, 36]], ['pyramis_renalis', [96, 80]], ['papilla_renalis', [pp[0], pp[1]]], ['calix_renalis_minor', [mc[0] - 6, mc[1] + 8]],
      ['a_renalis', [282, 147]], ['v_renalis_dextra', [284, 182]], ['calix_renalis_major', [172, 220]], ['pelvis_renalis', [236, 206]], ['sinus_renalis', [142, 200]],
      ['columna_renalis', [70, 250]], ['junctio_pelviureterica', [224, 268]], ['ureter', [230, 352]]], { top: 14, bottom: 390, gap: 25 });
    return s + `</svg>`;
  }

  /* ---------- 4. transverse section at L2, seen from below as on CT ---------- */
  function figRetroAxial() {
    let s = `<svg viewBox="0 0 520 360" class="figsvg" role="img" aria-label="Transverse section at the level of L2, seen from below">`;
    s += `<rect x="0" y="0" width="310" height="360" rx="12" fill="#F7F2EC"/>`;
    const C = [155, 170];
    s += `<ellipse cx="155" cy="170" rx="148" ry="136" fill="#E8B596" stroke="#C48A6A"/>`;
    s += `<ellipse cx="155" cy="170" rx="142" ry="130" fill="url(#pFat)"/>`;
    s += `<ellipse cx="155" cy="170" rx="134" ry="122" fill="#D98B7E"/>`;
    s += `<ellipse cx="155" cy="170" rx="127" ry="115" fill="#F3E9DF" stroke="#4F8FC0" stroke-width="2"/>`;
    const per = 'M30 156 C60 138 110 150 155 160 C200 150 250 138 280 156';
    s += `<path d="${per} C286 104 238 58 155 56 C72 58 24 104 30 156 Z" fill="#EEF3F1"/>`;
    for (const [x, y, r] of [[96, 102, 15], [132, 84, 14], [172, 86, 14], [212, 102, 15], [114, 128, 13], [194, 128, 13], [154, 116, 14], [70, 128, 11], [240, 128, 11]]) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#F0C2AE" stroke="#C98A7A"/>`;
    // posterior pararenal fat and renal fascia compartments
    const ppsR = 'M30 176 C28 230 60 262 108 262 L112 236 C90 230 60 226 48 196 Z';
    const apsR = 'M30 158 C60 142 110 152 152 164 L152 188 C126 180 98 178 70 184 C52 190 38 182 30 158 Z';
    for (const d of [ppsR, mir(ppsR)]) s += `<path d="${d}" fill="#F7EBC2" stroke="#C9B57A" stroke-width=".8"/>`;
    for (const d of [apsR, mir(apsR)]) s += `<path d="${d}" fill="#E4EEF0" stroke="#9DB8BC" stroke-width=".8" stroke-dasharray="3 2"/>`;
    // posterior wall
    s += `<ellipse cx="122" cy="282" rx="26" ry="17" fill="${MUS}" stroke="${MUSD}"/><ellipse cx="188" cy="282" rx="26" ry="17" fill="${MUS}" stroke="${MUSD}"/>`;
    s += `<path d="M140 258 L170 258 L162 296 L148 296 Z" fill="${BONE}" stroke="${BONED}"/><circle cx="155" cy="266" r="9" fill="#FFFFFF" stroke="${BONED}"/>`;
    s += `<circle cx="155" cy="238" r="24" fill="${BONE}" stroke="${BONED}" stroke-width="1.2"/>`;
    s += `<path d="M134 254 L104 262 M176 254 L206 262" stroke="${BONED}" stroke-width="5" stroke-linecap="round"/>`;
    const psR = [117, 234], psL = [193, 234];
    s += `<ellipse cx="${psR[0]}" cy="${psR[1]}" rx="17" ry="21" fill="${MUS}" stroke="${MUSD}"/><ellipse cx="${psL[0]}" cy="${psL[1]}" rx="17" ry="21" fill="${MUS}" stroke="${MUSD}"/>`;
    s += `<ellipse cx="86" cy="262" rx="18" ry="12" fill="#B9524A" stroke="${MUSD}"/><ellipse cx="224" cy="262" rx="18" ry="12" fill="#B9524A" stroke="${MUSD}"/>`;
    const kR = [84, 208], kL = [226, 208];
    for (const [k, r] of [[kR, -32], [kL, 32]]) s += `<ellipse cx="${k[0]}" cy="${k[1]}" rx="38" ry="26" transform="rotate(${r} ${k[0]} ${k[1]})" fill="url(#pFat)" stroke="#8A6A60" stroke-width="2"/>`;
    s += `<path d="M53 192 C44 180 36 170 30 160" stroke="#8A6A60" stroke-width="2" fill="none"/><path d="M257 192 C266 180 274 170 280 160" stroke="#8A6A60" stroke-width="2" fill="none"/>`;
    for (const [k, r] of [[kR, -32], [kL, 32]]) s += `<ellipse cx="${k[0]}" cy="${k[1]}" rx="27" ry="18" transform="rotate(${r} ${k[0]} ${k[1]})" fill="${KID}" stroke="${KIDD}" stroke-width="1.2"/>`;
    s += `<ellipse cx="103" cy="197" rx="6" ry="5" fill="#F2D57A" stroke="${KIDD}" stroke-width=".6"/><ellipse cx="207" cy="197" rx="6" ry="5" fill="#F2D57A" stroke="${KIDD}" stroke-width=".6"/>`;
    // peritoneum, colon, duodenum, pancreas
    s += `<path d="${per}" stroke="${T}" stroke-width="2.5" fill="none"/>`;
    s += `<circle cx="52" cy="168" r="13" fill="#D9A066" stroke="#B07A3C"/><circle cx="258" cy="168" r="13" fill="#D9A066" stroke="#B07A3C"/>`;
    s += `<circle cx="104" cy="172" r="10" fill="#E8A28F" stroke="#B8705E"/>`;
    const panc = 'M122 172 C140 162 180 158 206 162 C214 164 214 172 206 175 C180 177 150 182 126 182 Z';
    s += `<path d="${panc}" fill="#F1C27D" stroke="#C9964B"/>`;
    // vessels: right renal artery behind the IVC; left renal vein between SMA and aorta
    const rra = 'M156 216 C140 220 118 210 104 200', lrv = 'M207 198 C196 195 184 194 170 194 C160 194 150 198 143 203';
    s += art(rra, 3);
    s += `<circle cx="166" cy="213" r="13" fill="${ART}" stroke="${ARTD}" stroke-width="1.5"/>`;
    s += `<ellipse cx="130" cy="206" rx="14" ry="10" fill="${VEN}" stroke="${VEND}" stroke-width="1.5"/>`;
    s += vein(lrv, 5);
    s += `<circle cx="166" cy="185" r="5" fill="${ART}" stroke="${ARTD}"/><circle cx="152" cy="186" r="5" fill="${VEN}" stroke="${VEND}"/>`;
    s += txt(155, 24, 'anterior', 'middle') + txt(155, 352, 'posterior', 'middle') + txt(8, 24, "patient's right") + txt(302, 24, "patient's left", 'end');
    // hotspots
    s += hp('cavitas_peritonealis', `${per} C286 104 238 58 155 56 C72 58 24 104 30 156 Z`);
    for (const d of [apsR, mir(apsR)]) s += hp('spatium_pararenale_anterius', d);
    for (const d of [ppsR, mir(ppsR)]) s += hp('spatium_pararenale_posterius', d);
    for (const [k, r] of [[kR, -32], [kL, 32]]) s += he('spatium_perirenale', k[0], k[1], 36, 24, `transform="rotate(${r} ${k[0]} ${k[1]})"`);
    s += he('m_psoas_major', psR[0], psR[1], 17, 21) + he('m_psoas_major', psL[0], psL[1], 17, 21) + he('m_quadratus_lumborum', 86, 262, 18, 12) + he('m_quadratus_lumborum', 224, 262, 18, 12);
    for (const [k, r] of [[kR, -32], [kL, 32]]) s += `<ellipse class="hs line" data-target="fascia_renalis" cx="${k[0]}" cy="${k[1]}" rx="38" ry="26" transform="rotate(${r} ${k[0]} ${k[1]})" stroke-width="6"/>`;
    s += hl('fascia_renalis', 'M53 192 C44 180 36 170 30 160', 6) + hl('fascia_renalis', 'M257 192 C266 180 274 170 280 160', 6);
    for (const [k, r] of [[kR, -32], [kL, 32]]) s += he('ren', k[0], k[1], 27, 18, `transform="rotate(${r} ${k[0]} ${k[1]})"`);
    s += hl('peritoneum_parietale', per, 7);
    s += `<circle class="hs" data-target="colon_ascendens" cx="52" cy="168" r="13"/><circle class="hs" data-target="colon_descendens" cx="258" cy="168" r="13"/><circle class="hs" data-target="duodenum" cx="104" cy="172" r="10"/>`;
    s += hp('pancreas', panc) + hl('a_renalis', rra, 7);
    s += `<circle class="hs" data-target="aorta_abdominalis" cx="166" cy="213" r="13"/>` + he('v_cava_inferior', 130, 206, 14, 10);
    s += hl('v_renalis_sinistra', lrv, 7) + `<circle class="hs" data-target="a_mesenterica_superior" cx="166" cy="185" r="6"/><circle class="hs" data-target="v_mesenterica_superior" cx="152" cy="186" r="6"/>`;
    s += labels([['cavitas_peritonealis', [226, 84]], ['peritoneum_parietale', [250, 143]], ['colon_descendens', [264, 166]], ['pancreas', [196, 166]], ['a_mesenterica_superior', [169, 183]],
      ['v_mesenterica_superior', [152, 189]], ['spatium_pararenale_anterius', [230, 174]], ['v_renalis_sinistra', [190, 195]], ['aorta_abdominalis', [174, 218]], ['ren', [232, 210]],
      ['spatium_perirenale', [214, 227]], ['fascia_renalis', [258, 228]], ['spatium_pararenale_posterius', [256, 238]], ['m_psoas_major', [198, 242]], ['m_quadratus_lumborum', [228, 266]],
      ['v_cava_inferior', [128, 210]], ['a_renalis', [114, 211]], ['duodenum', [106, 176]], ['colon_ascendens', [50, 172]]], { top: 10, bottom: 354, gap: 18.5 });
    return s + `</svg>`;
  }

  /* ---------- 5. development of the kidneys and suprarenal glands, four stages ---------- */
  function figRetroDev(stage = 1) {
    let s = `<svg viewBox="0 0 520 300" class="figsvg" role="img" aria-label="Development of the kidneys and suprarenal glands, stage ${stage} of 4">`;
    s += `<rect x="0" y="0" width="310" height="300" rx="12" fill="#F7F3EE"/>`;
    const MES = '#E06666', MESL = '#F3B8B6', BUD = '#E6A04A', BUDD = '#B07226', CREST = '#5BB36A', ECTO = '#6FA8DC', ENDO = '#F6C26B';
    if (stage === 1) {
      s += txt(8, 18, 'cranial') + txt(8, 294, 'caudal') + txt(302, 18, 'side view of the nephrogenic cord', 'end');
      const cord = 'M140 20 C122 20 108 32 108 50 L108 236 C108 254 122 266 146 266 L214 266 C236 266 244 250 242 230 C240 208 224 196 200 196 L178 196 L178 50 C178 32 160 20 140 20 Z';
      s += `<path d="${cord}" fill="#FBE3E2" stroke="#EDB5B3" stroke-dasharray="4 3"/>`;
      for (let i = 0; i < 4; i++) { const y = 32 + i * 10; s += `<path d="M126 ${y} C136 ${y - 5} 148 ${y + 5} 160 ${y}" stroke="${MES}" stroke-width="2" fill="none" stroke-dasharray="3 2" opacity=".7"/>`; }
      for (let i = 0; i < 7; i++) { const y = 86 + i * 15; s += `<circle cx="124" cy="${y}" r="4.5" fill="${ART}" opacity=".8"/><path d="M130 ${y} C140 ${y - 7} 152 ${y + 7} 164 ${y} L180 ${y}" stroke="${MES}" stroke-width="2.6" fill="none"/>`; }
      const clo = 'M24 262 C24 240 56 236 96 252 C112 260 114 282 98 290 C66 300 24 290 24 262 Z';
      s += `<path d="${clo}" fill="${ENDO}" stroke="#C99A3C"/>`;
      const duct = 'M180 70 L180 246 C180 268 150 274 104 272';
      s += tube(duct, 4, BUD, BUDD);
      s += `<ellipse cx="210" cy="226" rx="26" ry="22" fill="${MESL}" stroke="${MES}"/>`;
      const bud = 'M180 254 C194 252 204 244 208 232';
      s += tube(bud, 4, BUD, BUDD) + `<circle cx="209" cy="229" r="5.5" fill="${BUD}" stroke="${BUDD}"/>`;
      s += hp('mesoderma_intermedium', cord) + `<rect class="hs" data-target="pronephros" x="114" y="22" width="56" height="48"/><rect class="hs" data-target="mesonephros" x="114" y="74" width="62" height="118"/>`;
      s += hp('cloaca', clo) + he('blastema_metanephricum', 210, 226, 26, 22) + hl('ductus_mesonephricus', duct, 10) + hl('gemma_ureterica', bud, 10) + `<circle class="hs" data-target="gemma_ureterica" cx="209" cy="229" r="7"/>`;
      s += labels([['pronephros', [164, 46]], ['mesoderma_intermedium', [176, 64]], ['mesonephros', [164, 146]], ['ductus_mesonephricus', [181, 180]], ['blastema_metanephricum', [232, 212]], ['gemma_ureterica', [196, 250]], ['cloaca', [80, 282]]], { top: 22, bottom: 290, gap: 24 });
    } else if (stage === 2) {
      s += txt(302, 18, 'close-up of the metanephros', 'end');
      const cloud = 'M30 130 C30 50 100 26 155 26 C220 26 286 50 286 130 C286 180 240 196 200 190 C180 188 170 206 155 206 C140 206 130 188 110 190 C70 196 30 180 30 130 Z';
      s += `<path d="${cloud}" fill="${MESL}" opacity=".7"/>`;
      const tree = ['M155 280 L155 206', 'M155 206 C140 190 120 172 104 156', 'M155 206 C170 190 190 172 206 156', 'M104 156 C92 140 82 122 72 100', 'M104 156 C110 136 118 116 126 92', 'M206 156 C200 136 192 116 184 92', 'M206 156 C218 140 228 122 238 100'];
      const tips = [[72, 100], [126, 92], [184, 92], [238, 100]];
      const duct = 'M40 282 L270 282';
      s += tube(duct, 6, BUD, BUDD);
      tree.forEach((d, i) => s += tube(d, i === 0 ? 9 : i < 3 ? 7 : 5, BUD, BUDD));
      for (const [x, y] of tips) {
        s += `<path d="M${x - 16} ${y - 4} C${x - 16} ${y - 22} ${x + 16} ${y - 22} ${x + 16} ${y - 4}" stroke="${MES}" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/>`;
        s += `<path d="M${x + 5} ${y + 4} C${x + 20} ${y} ${x + 16} ${y + 16} ${x + 26} ${y + 16} C${x + 36} ${y + 16} ${x + 30} ${y + 30} ${x + 22} ${y + 30}" stroke="#B8443F" stroke-width="2.4" fill="none"/>`;
        s += `<circle cx="${x + 18}" cy="${y + 32}" r="4.5" fill="${ART}" stroke="${ARTD}" stroke-width=".7"/><circle cx="${x}" cy="${y}" r="7" fill="${BUD}" stroke="${BUDD}"/>`;
      }
      s += hp('blastema_metanephricum', cloud) + hl('ductus_mesonephricus', duct, 12);
      for (const d of tree) s += hl('gemma_ureterica', d, 12);
      for (const [x, y] of tips) s += `<rect class="hs" data-target="nephronum" x="${x + 9}" y="${y + 4}" width="28" height="34" rx="6"/><circle class="hs" data-target="gemma_ureterica" cx="${x}" cy="${y}" r="8"/>`;
      s += labels([['blastema_metanephricum', [262, 70]], ['nephronum', [210, 108]], ['gemma_ureterica', [157, 246]], ['ductus_mesonephricus', [250, 282]]], { top: 30, bottom: 284, gap: 26 });
    } else if (stage === 3) {
      s += txt(302, 18, 'front view', 'end') + txt(8, 18, "patient's right");
      const aorta = 'M155 20 L155 206', ciR = 'M155 206 C140 232 124 258 108 292', ciL = 'M155 206 C170 232 186 258 202 292';
      const pR = [142, 262], pL = [168, 262];
      for (const [x, y] of [pR, pL]) s += `<ellipse cx="${x}" cy="${y}" rx="11" ry="19" fill="#F1DCD8" stroke="${KIDD}" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="3" fill="${KIDD}"/>`;
      for (const [x1, y1, x2, y2] of [[136, 240, 92, 144], [174, 240, 218, 138]]) {
        const dx = x2 < x1 ? -1 : 1;
        s += `<path d="M${x1} ${y1} C${x1 + dx * 6} ${y1 - 40} ${x2 - dx * 4} ${y2 + 50} ${x2} ${y2 + 8}" stroke="${MUTED}" stroke-width="1.6" fill="none" stroke-dasharray="5 4"/><path d="M${x2 - 5} ${y2 + 16} L${x2} ${y2 + 6} L${x2 + 5} ${y2 + 16}" stroke="${MUTED}" stroke-width="1.6" fill="none"/>`;
      }
      const kR = bean(84, 96, 26, 44, 1), kL = bean(226, 90, 26, 44, -1);
      s += `<path d="${kR}" fill="${KID}" stroke="${KIDD}"/><path d="${kL}" fill="${KID}" stroke="${KIDD}"/>`;
      for (const d of ['M131 252 C136 254 138 258 140 260', 'M179 252 C174 254 172 258 170 260', 'M151 200 C138 196 120 188 104 132', 'M159 196 C172 190 190 182 206 128']) s += `<path d="${d}" stroke="${ART}" stroke-width="2" fill="none" stroke-dasharray="3 3" opacity=".75"/>`;
      s += art(ciR, 7) + art(ciL, 7) + art(aorta, 12);
      const raR = 'M150 96 C130 96 116 96 106 96', raL = 'M160 90 C180 90 194 90 204 90', acc = 'M161 130 C184 132 208 128 220 124';
      s += art(raR, 3.5) + art(raL, 3.5) + art(acc, 2.4);
      const ima = 'M160 168 C172 176 180 188 184 204';
      s += art(ima, 3);
      s += hp('metanephros', kR) + hp('metanephros', kL) + hl('aorta_abdominalis', aorta, 14) + hl('a_renalis', raR, 8) + hl('a_renalis', raL, 8) + hl('a_renalis_accessoria', acc, 8) + hl('a_mesenterica_inferior', ima, 9);
      s += labels([['metanephros', [244, 70]], ['a_renalis', [190, 90]], ['a_renalis_accessoria', [210, 127]], ['aorta_abdominalis', [158, 150]], ['a_mesenterica_inferior', [178, 194]]], { top: 40, bottom: 280, gap: 28 });
    } else {
      s += txt(8, 18, 'dorsal') + txt(8, 294, 'ventral') + txt(302, 294, 'section, weeks 6 to 7', 'end');
      const body = 'M155 10 C230 10 284 60 284 140 C284 220 230 290 155 290 C80 290 26 220 26 140 C26 60 80 10 155 10 Z';
      s += `<path d="${body}" fill="#FBEDEC" stroke="${ECTO}" stroke-width="3"/>`;
      const coel = 'M60 150 C60 230 110 270 155 270 C200 270 250 230 250 150 C250 132 236 122 222 124 C204 128 196 142 184 146 C172 150 166 140 160 132 L150 132 C144 140 138 150 126 146 C114 142 106 128 88 124 C74 122 60 132 60 150 Z';
      s += `<path d="${coel}" fill="#FFFFFF" stroke="${MES}" stroke-width="2"/>`;
      s += `<path d="M150 132 L150 214 M160 132 L160 214" stroke="${MES}" stroke-width="1.6"/><ellipse cx="155" cy="226" rx="20" ry="15" fill="${ENDO}" stroke="#C99A3C"/>`;
      s += `<circle cx="155" cy="44" r="20" fill="${ECTO}" stroke="#3D78B8"/><ellipse cx="155" cy="44" rx="4" ry="11" fill="#FFFFFF"/><circle cx="155" cy="80" r="7" fill="#B04A8F" opacity=".85"/>`;
      s += `<circle cx="155" cy="104" r="9" fill="${ART}" stroke="${ARTD}"/>`;
      const uR = 'M72 140 C70 122 84 112 98 118 C108 124 106 140 96 146 C86 150 74 150 72 140 Z';
      for (const d of [uR, mir(uR)]) s += `<path d="${d}" fill="${MESL}" stroke="${MES}"/>`;
      for (const d of [uR, mir(uR)]) s += `<circle cx="${d === uR ? 88 : 222}" cy="132" r="5" fill="none" stroke="${MES}" stroke-width="1.6"/>`;
      const cR = 'M114 118 C114 104 128 98 138 104 C146 110 144 124 134 128 C124 132 114 128 114 118 Z';
      for (const d of [cR, mir(cR)]) s += `<path d="${d}" fill="#F0A8A4" stroke="${MES}" stroke-width="1.4"/>`;
      const mR = 'M122 116 C122 110 128 106 133 109 C137 112 136 119 131 121 C126 122 122 120 122 116 Z';
      for (const d of [mR, mir(mR)]) s += `<path d="${d}" fill="${CREST}" stroke="#3E8A4C"/>`;
      s += `<path d="M137 36 Q130 46 136 58" stroke="${CREST}" stroke-width="5" fill="none"/><path d="M173 36 Q180 46 174 58" stroke="${CREST}" stroke-width="5" fill="none"/>`;
      for (const [x1, y1, x2, y2] of [[134, 62, 128, 104], [176, 62, 182, 104]]) for (let k = 1; k <= 4; k++) { const t = k / 5; s += `<circle cx="${x1 + (x2 - x1) * t - (x1 < 155 ? 6 : -6) * Math.sin(Math.PI * t)}" cy="${y1 + (y2 - y1) * t}" r="2.6" fill="${CREST}"/>`; }
      s += hp('mesonephros', uR) + hp('mesonephros', mir(uR)) + hp('cortex_suprarenalis', cR) + hp('cortex_suprarenalis', mir(cR)) + hp('medulla_suprarenalis', mR) + hp('medulla_suprarenalis', mir(mR));
      s += `<circle class="hs" data-target="crista_neuralis" cx="136" cy="47" r="9"/><circle class="hs" data-target="crista_neuralis" cx="174" cy="47" r="9"/><circle class="hs" data-target="aorta_abdominalis" cx="155" cy="104" r="10"/>`;
      s += labels([['crista_neuralis', [176, 46]], ['aorta_abdominalis', [162, 104]], ['medulla_suprarenalis', [184, 114]], ['cortex_suprarenalis', [190, 126]], ['mesonephros', [232, 138]]], { top: 30, bottom: 280, gap: 30 });
    }
    return s + `</svg>`;
  }

  /* ---------- 6. horseshoe kidney ---------- */
  function figRetroHorseshoe() {
    let s = `<svg viewBox="0 0 520 290" class="figsvg" role="img" aria-label="Horseshoe kidney seen from the front">`;
    s += `<rect x="0" y="0" width="310" height="290" rx="12" fill="#F4E8E1"/>`;
    const ivc = 'M134 10 L134 250', aorta = 'M168 10 L168 226', ciR = 'M168 226 C156 246 144 262 132 284', ciL = 'M168 226 C180 246 192 262 204 284';
    s += vein(ivc, 20) + art(aorta, 15) + art(ciR, 7) + art(ciL, 7);
    const kR = 'M62 50 C32 58 28 130 50 172 C66 200 96 212 124 200 C110 170 104 140 108 108 C112 76 92 44 62 50 Z';
    const kL = mir(kR);
    const isth = 'M100 170 C130 186 180 186 210 170 L216 200 C180 216 130 216 94 200 Z';
    for (const d of [kR, kL, isth]) s += `<path d="${d}" fill="${KID}" stroke="${KIDD}" stroke-width="2.4"/>`;
    for (const d of [kR, kL, isth]) s += `<path d="${d}" fill="${KID}"/>`;
    for (const d of ['M160 112 C136 112 120 112 108 114', 'M176 108 C190 108 198 110 204 112', 'M168 216 C168 212 166 208 160 202']) s += art(d, 2.4);
    s += `<ellipse cx="82" cy="118" rx="9" ry="14" fill="${URE}" stroke="${URED}"/><ellipse cx="228" cy="118" rx="9" ry="14" fill="${URE}" stroke="${URED}"/>`;
    const urR = 'M84 130 C92 160 100 194 108 284', urL = 'M226 130 C218 160 210 194 202 284';
    s += uret(urR) + uret(urL);
    const ima = 'M170 150 C186 162 192 178 196 206 C198 222 196 238 192 256';
    s += art(ima, 3.4);
    s += txt(8, 282, "patient's right") + txt(302, 282, "patient's left", 'end');
    s += hp('ren_arcuatus', kR) + hp('ren_arcuatus', kL) + hp('ren_arcuatus', isth) + hl('v_cava_inferior', ivc, 20) + hl('aorta_abdominalis', aorta, 16);
    s += hl('ureter', urR, 10) + hl('ureter', urL, 10) + hl('a_mesenterica_inferior', ima, 10);
    s += labels([['v_cava_inferior', [138, 40]], ['aorta_abdominalis', [172, 60]], ['ren_arcuatus', [252, 100]], ['a_mesenterica_inferior', [192, 176]], ['ureter', [206, 246]]], { top: 30, bottom: 270, gap: 30 });
    return s + `</svg>`;
  }

  /* ---------- 7. zones of retroperitoneal haematoma ---------- */
  function figRetroZones() {
    let s = `<svg viewBox="0 0 520 330" class="figsvg" role="img" aria-label="Zones of the retroperitoneum seen from the front">`;
    s += `<rect x="0" y="0" width="310" height="330" rx="12" fill="#F3E3DB"/>`;
    s += `<path d="M10 40 C80 6 230 6 300 40" stroke="#C4554D" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>`;
    const z1 = 'M118 30 L192 30 L196 232 L114 232 Z', z2R = 'M22 52 L112 34 L112 232 L30 236 Z', z3 = 'M40 244 L270 244 C262 290 220 322 155 322 C90 322 48 290 40 244 Z';
    const z2L = mir(z2R);
    s += `<path d="${bean(68, 136, 28, 50, 1)}" fill="${KID}" opacity=".35"/><path d="${bean(242, 124, 28, 50, -1)}" fill="${KID}" opacity=".35"/>`;
    s += `<path d="M138 20 L138 250" stroke="${VEN}" stroke-width="16" opacity=".3"/><path d="M168 30 L168 226 L132 300 M168 226 L204 300" stroke="${ART}" stroke-width="12" fill="none" opacity=".3"/>`;
    s += `<path d="M118 120 C140 112 170 112 192 120" stroke="#F1C27D" stroke-width="16" opacity=".45" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M60 270 C90 250 220 250 250 270 C246 300 210 314 155 314 C100 314 64 300 60 270 Z" fill="none" stroke="${BONED}" stroke-width="6" opacity=".5"/>`;
    s += `<path d="${z1}" fill="rgba(194,67,58,.16)" stroke="#B23A31" stroke-dasharray="5 3"/>`;
    for (const d of [z2R, z2L]) s += `<path d="${d}" fill="rgba(242,207,58,.18)" stroke="#A88A12" stroke-dasharray="5 3"/>`;
    s += `<path d="${z3}" fill="rgba(74,111,196,.14)" stroke="#2B4A8E" stroke-dasharray="5 3"/>`;
    s += txt(8, 324, "patient's right") + txt(302, 324, "patient's left", 'end');
    s += hp('zona_retroperitonealis_iii', z3) + hp('zona_retroperitonealis_ii', z2R) + hp('zona_retroperitonealis_ii', z2L) + hp('zona_retroperitonealis_i', z1);
    s += labels([['zona_retroperitonealis_i', [180, 80]], ['zona_retroperitonealis_ii', [250, 180]], ['zona_retroperitonealis_iii', [230, 290]]], { top: 40, bottom: 300, gap: 40 });
    return s + `</svg>`;
  }

  Object.assign(FIGS, {
    img_retro_wall: [figRetroWall, 'Posterior abdominal wall with the viscera removed, seen from the front'],
    img_retro_vessels: [figRetroVessels, 'Great vessels, kidneys and ureters seen from the front'],
    img_retro_kidney: [figRetroKidney, 'Coronal section of the right kidney, seen from the front'],
    img_retro_axial: [figRetroAxial, 'Transverse section at L2, seen from below as on CT'],
    img_retro_dev: [figRetroDev, 'Development of the kidneys and suprarenal glands'],
    img_retro_horseshoe: [figRetroHorseshoe, 'Horseshoe kidney seen from the front'],
    img_retro_zones: [figRetroZones, 'Zones of the retroperitoneum used in trauma surgery']
  });
  Object.assign(FIGUNIT, { img_retro_wall: 'retro', img_retro_vessels: 'retro', img_retro_kidney: 'retro', img_retro_axial: 'retro', img_retro_dev: 'retro', img_retro_horseshoe: 'retro', img_retro_zones: 'retro' });
})();
