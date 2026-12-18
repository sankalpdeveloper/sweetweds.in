/*
  Emerald Jharokha — ornaments
  ----------------------------
  Every decoration on the page is drawn here as fine gold line-art (inline SVG):
  the cusped jharokha arch, lotus, mango leaf, paisley, toran, hanging diya,
  mandala corners, dividers, the event emblems and the tarot-card backs.
  Nothing here depends on content.js. The sprite is added to the page once,
  and markup uses it with <svg><use href="#o-name"/></svg>.
*/
(() => {
  'use strict';
  const f = (n, p = 2) => +n.toFixed(p);
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- the cusped (multifoil) pointed arch ----------
     A box W × H: straight sides up to the spring line, then two circular arcs that
     meet in a point, broken into small lobes (the "bites" of a Rajput jharokha). */
  function arch(W, H, o = {}) {
    const { lobes = 4, r = 0.62, lobeK = 0.56, inset = 0, top = 0, p = 2, open = false } = o;
    const w = W - inset * 2;
    const R = r * w;
    const archH = Math.sqrt(R * R - (w / 2 - R) ** 2);
    const S = top + inset + archH;
    const cx = inset + R;
    const apexAng = Math.atan2(-archH, W / 2 - cx);
    const a0 = Math.PI, a1 = Math.PI * 2 + apexAng;
    const pts = [];
    for (let i = 0; i <= lobes; i++) {
      const a = a0 + (a1 - a0) * (i / lobes);
      pts.push([cx + R * Math.cos(a), S + R * Math.sin(a)]);
    }
    const all = pts.concat(pts.slice(0, -1).reverse().map(([x, y]) => [W - x, y]));
    let d = `M${f(inset, p)} ${f(H, p)}V${f(S, p)}`;
    for (let i = 1; i < all.length; i++) {
      const [x0, y0] = all[i - 1], [x1, y1] = all[i];
      const rr = f(Math.hypot(x1 - x0, y1 - y0) * lobeK, p);
      d += `A${rr} ${rr} 0 0 1 ${f(x1, p)} ${f(y1, p)}`;
    }
    d += `V${f(H, p)}`;
    return { d: open ? d : d + 'Z', spring: S, apex: top + inset, points: all };
  }

  /* ---------- small motifs ---------- */
  const lotus = (s = 1) => `<g transform="scale(${s})">
    <path d="M0 0C-5-5-4.5-12 0-17C4.5-12 5-5 0 0Z"/>
    <path d="M0 0C-6-2-11-7-11.5-13C-6-11.5-2-6 0 0ZM0 0C6-2 11-7 11.5-13C6-11.5 2-6 0 0Z"/>
    <path d="M0 0C-8 0-16-3-20-8C-13-9-6-5 0 0ZM0 0C8 0 16-3 20-8C13-9 6-5 0 0Z"/>
    <path d="M-13 2.2H13"/></g>`;
  const leaf = 'M0 0C6-5.5 18-6.5 30 0C18 5 6 4.5 0 0Z';
  const leafRib = 'M2 0Q15-.6 27 0';
  const bud = 'M0 9C-4.5 4.5-4.5-1.5 0-7C4.5-1.5 4.5 4.5 0 9Z';
  /* a cut diamond (centred, ~10 × 13) with its facets, and a four-point sparkle that twinkles beside it */
  const gemCut = 'M0-6.5L5.2-2.2L0 7L-5.2-2.2Z';
  const gemFacets = 'M-5.2-2.2H5.2M-2.4-2.2L0-6.5L2.4-2.2L0 7M-2.4-2.2L0 7';
  const sparkPath = 'M0-8L1.5-1.5L8 0L1.5 1.5L0 8L-1.5 1.5L-8 0L-1.5-1.5Z';
  let gemN = 0;
  const gem = (x, y, sc = 1, spark = true) => {
    const d = (gemN++ * 0.37) % 2.6;
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})"><path class="gem" d="${gemCut}" fill="url(#g-gem)" stroke-width="1.5" stroke-linejoin="round"/dreamyvibes/><path d="${gemFacets}" stroke-width=".9" stroke-linejoin="round" opacity=".75"/>` +
      (spark ? `<g transform="translate(4.5 -6.5)"><path class="twinkle" d="${sparkPath}" fill="#FFF8DC" stroke="none" style="animation-delay:-${d.toFixed(2)}s"/></g>` : '') + `</g>`;
  };
  const paisley = 'M14 42C5 42 1 34 2.5 26.5C4.5 16.5 13.5 13 18 6.5C20 3.5 23.8 2.6 25.2 5.2C26.4 7.6 24 10.2 21.8 8.6';
  const paisleyIn = 'M14 37C8.5 37 6.5 32 7.5 27C9 20 15 17.5 18.5 13.5';

  /* ---------- divider: hairline vine, mango leaves, lotus bud ---------- */
  const divider = `<symbol id="o-divider" viewBox="0 0 320 32">
    <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" vector-effect="non-scaling-stroke">
      <path d="M12 16H120M200 16H308"/>
      <path d="M12 16c-4 0-7-2.6-5.4-5.2 1.5-2.2 4.8-1.2 4.4 1.2M308 16c4 0 7-2.6 5.4-5.2-1.5-2.2-4.8-1.2-4.4 1.2"/>
      <g transform="translate(150 16) rotate(180)"><path d="${leaf}" transform="rotate(-14)"/dreamyvibes/><path d="${leafRib}" transform="rotate(-14)"/></g>
      <g transform="translate(170 16)"><path d="${leaf}" transform="rotate(14)"/dreamyvibes/><path d="${leafRib}" transform="rotate(14)"/></g>
      <path d="M160 4C154.5 9.5 154.5 18.5 160 26C165.5 18.5 165.5 9.5 160 4Z"/dreamyvibes/><path d="M160 8.5V22"/>
    </g>
    <g fill="currentColor"><circle cx="126" cy="16" r="1.6"/dreamyvibes/><circle cx="194" cy="16" r="1.6"/dreamyvibes/><circle cx="62" cy="16" r="1.1"/dreamyvibes/><circle cx="258" cy="16" r="1.1"/></g>
  </symbol>`;

  /* ---------- mandala quarter rosette for card corners (corner at 0,0) ---------- */
  function cornerRosette() {
    let g = '';
    const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
    g += `<path d="M0 11A11 11 0 0 0 11 0M0 17A17 17 0 0 0 17 0"/>`;
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI / 2) * ((i + 0.5) / n);
      const [x1, y1] = pol(20, a), [x2, y2] = pol(40, a);
      const [lx, ly] = pol(30, a - 0.16), [rx, ry] = pol(30, a + 0.16);
      g += `<path d="M${f(x1)} ${f(y1)}Q${f(lx)} ${f(ly)} ${f(x2)} ${f(y2)}Q${f(rx)} ${f(ry)} ${f(x1)} ${f(y1)}Z"/>`;
      const [dx, dy] = pol(46, a);
      g += `<circle cx="${f(dx)}" cy="${f(dy)}" r="1.3" fill="currentColor" stroke="none"/>`;
    }
    /* scalloped band */
    const lobes = 7; let d = '';
    for (let i = 0; i <= lobes; i++) {
      const [x, y] = pol(54, (Math.PI / 2) * (i / lobes));
      d += i ? `A4.6 4.6 0 0 0 ${f(x)} ${f(y)}` : `M${f(x)} ${f(y)}`;
    }
    g += `<path d="${d}"/>`;
    g += `<path d="M0 62A62 62 0 0 0 62 0"/>`;
    /* rails running away from the corner along both edges */
    g += `<path d="M64 0H118M0 64V118M66 4.5H100M4.5 66V100"/>`;
    g += `<g transform="translate(68 7) rotate(0)"><path d="${leaf}" transform="scale(.5)"/dreamyvibes/></g><g transform="translate(7 68) rotate(90)"><path d="${leaf}" transform="scale(.5) scale(1 -1)"/></g>`;
    return `<symbol id="o-corner" viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">${g}</g></symbol>`;
  }

  /* ---------- a big faint mandala ring (behind the names) ---------- */
  function mandala() {
    let g = '';
    const pol = (r, a) => [f(r * Math.cos(a)), f(r * Math.sin(a))];
    for (const r of [40, 46, 96, 150, 156]) g += `<circle r="${r}"/>`;
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const [x1, y1] = pol(48, a), [x2, y2] = pol(94, a);
      const [lx, ly] = pol(70, a - 0.2), [rx, ry] = pol(70, a + 0.2);
      g += `<path d="M${x1} ${y1}Q${lx} ${ly} ${x2} ${y2}Q${rx} ${ry} ${x1} ${y1}Z"/>`;
      const [ix1, iy1] = pol(56, a), [ix2, iy2] = pol(84, a);
      g += `<path d="M${ix1} ${iy1}L${ix2} ${iy2}"/>`;
      const b = a + Math.PI / n;
      const [p1x, p1y] = pol(98, b), [p2x, p2y] = pol(146, b);
      const [plx, ply] = pol(124, b - 0.12), [prx, pry] = pol(124, b + 0.12);
      g += `<path d="M${p1x} ${p1y}Q${plx} ${ply} ${p2x} ${p2y}Q${prx} ${pry} ${p1x} ${p1y}Z"/>`;
      const [dx, dy] = pol(162, a);
      g += `<circle cx="${dx}" cy="${dy}" r="1.6" fill="currentColor" stroke="none"/>`;
    }
    let d = '';
    const L = 32;
    for (let i = 0; i <= L; i++) {
      const [x, y] = pol(170, (i / L) * Math.PI * 2);
      d += i ? `A9 9 0 0 1 ${x} ${y}` : `M${x} ${y}`;
    }
    g += `<path d="${d}"/>`;
    return `<symbol id="o-mandala" viewBox="-180 -180 360 360"><g fill="none" stroke="currentColor" stroke-width=".8" vector-effect="non-scaling-stroke">${g}</g></symbol>`;
  }

  /* ---------- toran: festoons of mango leaves and buds ---------- */
  function toran(W = 1200) {
    const swags = 4, sw = W / swags, sag = 22, y0 = 4;
    let cord = '', leaves = '', beads = '', tassels = '';
    for (let s = 0; s < swags; s++) {
      const x0 = s * sw;
      cord += `M${x0} ${y0}Q${x0 + sw / 2} ${y0 + sag * 2} ${x0 + sw} ${y0}`;
      const n = 11;
      for (let i = 1; i < n; i++) {
        const t = i / n, x = x0 + sw * t;
        const yy = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
        if (i % 2) {
          const rot = 90 + (t - 0.5) * -36;
          leaves += `<g transform="translate(${f(x)} ${f(yy)}) rotate(${f(rot)}) scale(1.2)"><path class="t-leaf${((i - 1) / 2 + s) % 2 === 0 ? '' : ' t-leaf--gold'}" d="${leaf}" stroke-width="1.5" stroke-linejoin="round"/dreamyvibes/><path d="${leafRib}" stroke-width="1.1" opacity=".8"/></g>`;
        } else {
          beads += gem(x, yy + 7, 1, i % 4 === 2);
        }
      }
      if (s > 0) tassels += `<path d="M${x0} ${y0}V${y0 + 22}"/dreamyvibes/><g transform="translate(${x0} ${y0 + 31}) scale(1.25)"><path d="${bud}"/></g>` + gem(x0, y0 + 3, 1.5);
    }
    tassels += `<path d="M0 ${y0}V${y0 + 18}M${W} ${y0}V${y0 + 18}"/>` + gem(0, y0 + 25, 1.2) + gem(W, y0 + 25, 1.2);
    return `<symbol id="o-toran" viewBox="0 0 ${W} 74"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" vector-effect="non-scaling-stroke"><path d="${cord}"/>${tassels}${leaves}${beads}</g></symbol>`;
  }

  /* ---------- hanging brass diya on three chains (hangs from 0,-400) ---------- */
  const diya = `<symbol id="o-diya" viewBox="-40 -400 80 474" overflow="visible">
    <g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" vector-effect="non-scaling-stroke">
      <circle cx="0" cy="-393" r="4"/>
      <path class="chain" d="M0-389L-19 26M0-389L0 24M0-389L19 26" stroke-dasharray="3.2 2.2"/>
      <path d="M-6-28C-3-32 3-32 6-28C3-25-3-25-6-28Z"/>
      <path class="bowl" d="M-24 28C-22 48-11 57 0 57C11 57 22 48 24 28Z"/>
      <ellipse cx="0" cy="28" rx="24" ry="4.2"/>
      <path d="M-21 37C-8 42 8 42 21 37M-17 46C-6 50 6 50 17 46"/>
      <path d="M0 57C-2.4 61-2.4 64 0 68C2.4 64 2.4 61 0 57Z"/dreamyvibes/><circle cx="0" cy="71" r="1.6"/>
      <path d="M-24 28L-30 25.5C-31 27-29 29.6-26.4 29.4"/dreamyvibes/><path d="M24 28L30 25.5C31 27 29 29.6 26.4 29.4"/>
    </g>
    <g fill="none" stroke="currentColor">${gem(0, -300, .9)}${gem(0, -190, .9, false)}${gem(0, -85, .9)}${gem(-10, 42, .7, false)}${gem(0, 44, .7)}${gem(10, 42, .7, false)}</g>
    <g class="flames">
      <circle class="glow" cx="0" cy="10" r="95" fill="url(#g-flame-glow)"/>
      <circle class="glow glow--in" cx="0" cy="12" r="36" fill="url(#g-flame-glow)"/>
      <path class="flame" d="M0 27C-8 21-8 11 0-6C8 11 8 21 0 27Z" fill="url(#g-flame)" stroke="#E9A93A" stroke-width=".8"/>
      <path class="flame" d="M0 26C-3.4 22.5-3.4 16 0 7C3.4 16 3.4 22.5 0 26Z" fill="#FFFDF0"/>
      <path class="flame flame--s" d="M-28 27C-33 23-33 17-28 8C-23 17-23 23-28 27Z" fill="url(#g-flame)" stroke="#E9A93A" stroke-width=".7"/>
      <path class="flame flame--s" d="M28 27C23 23 23 17 28 8C33 17 33 23 28 27Z" fill="url(#g-flame)" stroke="#E9A93A" stroke-width=".7"/>
    </g>
  </symbol>`;

  /* ---------- event emblems (64 × 64, monoline) ---------- */
  const EMBLEMS = {
    mehendi: `<path d="M20 50L43 27L48.5 32.5L25.5 55.5Q21.5 57 19 55.2Q17.6 53 20 50Z"/dreamyvibes/><path d="M43 27L50 16.5Q53 13.5 55.5 16L56 16.5Q58.5 19 55.5 22L48.5 32.5"/dreamyvibes/><path d="M19.4 55.2L12.5 61"/dreamyvibes/><path d="M28 38c-4-3-8-1.6-8.6 1.6-.5 3 3 4.4 4.6 2.2 1.4-2-1-4-2.6-2.6"/dreamyvibes/><path d="M33 48c3 2.4 2.6 6.4-.4 7.6"/dreamyvibes/><circle cx="12" cy="34" r="1.2"/dreamyvibes/><circle cx="16.5" cy="28" r="1"/dreamyvibes/><circle cx="22.5" cy="24.5" r=".9"/dreamyvibes/><path d="M33 33.8L38.2 39M37 29.8L42.2 35" opacity=".7"/>`,
    haldi: `<path d="M10 36H54C53 47 44 54 32 54C20 54 11 47 10 36Z"/dreamyvibes/><path d="M14 36C16 29 24 26 32 26C40 26 48 29 50 36"/dreamyvibes/><path d="M26 54L24 58H40L38 54"/dreamyvibes/><path d="M15 43C25 46.5 39 46.5 49 43"/dreamyvibes/><g transform="translate(46 22)"><circle r="7"/dreamyvibes/><circle r="3.4"/dreamyvibes/><circle r="1" fill="currentColor"/dreamyvibes/></g><g transform="translate(20 21)"><circle r="5"/dreamyvibes/><circle r="2.2"/dreamyvibes/></g><path d="M30 24C31 18 35 14 40 12C39 17 35 21 30 24Z"/>`,
    sangeet: `<ellipse cx="13" cy="34" rx="5" ry="13"/dreamyvibes/><ellipse cx="51" cy="34" rx="5.5" ry="14.5"/dreamyvibes/><path d="M13 21C25 18 39 18 51 19.5M13 47C25 50 39 50 51 48.5"/dreamyvibes/><path d="M15 23L22 46L29 22L36 46.5L43 21.5L49 46" opacity=".75"/dreamyvibes/><path d="M8 12C14 16 20 17 26 15"/dreamyvibes/><circle cx="10" cy="15.5" r="2.2"/dreamyvibes/><circle cx="16" cy="17.5" r="2.2"/dreamyvibes/><circle cx="22" cy="17" r="2.2"/dreamyvibes/><path d="M38 56l2-3 2 3M45 57l2-3 2 3" opacity=".7"/>`,
    wedding: `<path d="M12 58V26M52 58V26M20 58V30M44 58V30"/dreamyvibes/><path d="M8 26H56M10 22H54"/dreamyvibes/><path d="M14 22C16 12 24 7 32 6C40 7 48 12 50 22"/dreamyvibes/><path d="M32 6V3M29.5 3.4C31 2 33 2 34.5 3.4"/dreamyvibes/><path d="M8 58H56"/dreamyvibes/><path d="M27 58C24.5 53 27 48 30 45C29.5 49 31.5 50 32 47C33.5 50 35.5 51 34 46C37.5 49.5 39.5 53.5 37 58" /><path d="M24 58L27 54H37L40 58"/dreamyvibes/><path d="M14 30C18 33 22 33 26 30M38 30C42 33 46 33 50 30" opacity=".7"/>`,
    reception: `<path d="M32 4V14"/dreamyvibes/><circle cx="32" cy="16" r="2"/dreamyvibes/><path d="M32 18V40"/dreamyvibes/><path d="M14 30C14 38 22 42 32 42C42 42 50 38 50 30"/dreamyvibes/><path d="M20 26C20 32 25 35 32 35C39 35 44 32 44 26"/dreamyvibes/><path d="M14 30V24M50 30V24M20 26V21M44 26V21M32 35V30"/dreamyvibes/><path d="M14 24C12.6 22 12.6 20 14 17.5C15.4 20 15.4 22 14 24ZM50 24C48.6 22 48.6 20 50 17.5C51.4 20 51.4 22 50 24ZM20 21C18.8 19.4 18.8 17.6 20 15.4C21.2 17.6 21.2 19.4 20 21ZM44 21C42.8 19.4 42.8 17.6 44 15.4C45.2 17.6 45.2 19.4 44 21Z"/dreamyvibes/><path d="M26 42L24 50M38 42L40 50M32 42V52" opacity=".7"/dreamyvibes/><circle cx="24" cy="51.5" r="1.4"/dreamyvibes/><circle cx="40" cy="51.5" r="1.4"/dreamyvibes/><path d="M32 52C30.5 54.5 30.5 56.5 32 59C33.5 56.5 33.5 54.5 32 52Z"/>`,
    engagement: `<circle cx="25" cy="38" r="13"/dreamyvibes/><circle cx="25" cy="38" r="10.5"/dreamyvibes/><circle cx="39" cy="38" r="13"/dreamyvibes/><circle cx="39" cy="38" r="10.5"/dreamyvibes/><path d="M34 20L39 15L44 20L39 26Z"/dreamyvibes/><path d="M34 20H44M39 15V26" opacity=".6"/dreamyvibes/><path d="M28 12l-2-3M50 12l2-3M39 8V5" opacity=".7"/>`,
    birthday: `<path d="M14 58H50"/dreamyvibes/><path d="M16 58V42H48V58"/dreamyvibes/><path d="M21 42V31H43V42"/dreamyvibes/><path d="M16 46C20 49 24 49 27 46C30 49 34 49 37 46C40 49 44 49 48 46"/dreamyvibes/><path d="M21 34C24 36.5 27 36.5 29 34C31.5 36.5 34 36.5 36 34C38.5 36.5 41 36.5 43 34"/dreamyvibes/><path d="M32 31V22"/dreamyvibes/><path d="M32 22C29.5 19.5 29.5 16.5 32 12C34.5 16.5 34.5 19.5 32 22Z"/dreamyvibes/><circle cx="22" cy="52" r="1"/dreamyvibes/><circle cx="32" cy="53" r="1"/dreamyvibes/><circle cx="42" cy="52" r="1"/>`,
    puja: `<path d="M14 40H50C49 48 42 52 32 52C22 52 15 48 14 40Z"/dreamyvibes/><path d="M50 40L57 37C58 39.5 55.5 42.5 52 42"/dreamyvibes/><path d="M24 52L22 58H42L40 52"/dreamyvibes/><path d="M57 37C54 33.5 54 29.5 57 24C60 29.5 60 33.5 57 37Z"/dreamyvibes/><circle cx="57" cy="26" r="8" opacity=".35"/dreamyvibes/><path d="M19 45C27 47.5 37 47.5 45 45" opacity=".7"/dreamyvibes/><path d="M26 30L32 22L38 30M29 34L32 30L35 34" opacity=".6"/>`,
    griha: `<path d="M22 54C14 50 12 40 18 34H46C52 40 50 50 42 54Z"/dreamyvibes/><path d="M24 54L23 58H41L40 54"/dreamyvibes/><path d="M20 34L22 30H42L44 34"/dreamyvibes/><ellipse cx="32" cy="22" rx="8" ry="9"/dreamyvibes/><path d="M28 14.5C29.5 12 34.5 12 36 14.5"/dreamyvibes/><path d="M24 30C17 26 12 20 11 13C17 15 22 21 24 30ZM40 30C47 26 52 20 53 13C47 15 42 21 40 30Z"/dreamyvibes/><path d="M27 30C24 24 23 18 24 12M37 30C40 24 41 18 40 12" opacity=".7"/dreamyvibes/><path d="M19 42C27 45 37 45 45 42"/dreamyvibes/><circle cx="32" cy="47" r="2.2"/>`,
    babyshower: `<path d="M44 8C33 9 25 18 25 29C25 40 34 49 45 49C38 45 34 38 34 29C34 19 38 12 44 8Z"/dreamyvibes/><path d="M12 50C18 56 46 56 52 50"/dreamyvibes/><path d="M12 50L16 44H48L52 50"/dreamyvibes/><path d="M20 44V36M44 44V36M20 36H44" opacity=".7"/dreamyvibes/><path d="M14 58L20 50M50 58L44 50"/dreamyvibes/><path d="M50 18l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"/dreamyvibes/><circle cx="16" cy="16" r="1.2"/dreamyvibes/><circle cx="54" cy="34" r="1"/>`,
    dinner: `<circle cx="32" cy="34" r="22"/dreamyvibes/><circle cx="32" cy="34" r="18.5"/dreamyvibes/><circle cx="24" cy="27" r="5.5"/dreamyvibes/><circle cx="40" cy="27" r="5.5"/dreamyvibes/><circle cx="32" cy="42" r="6"/dreamyvibes/><path d="M22 40C25 44 25 48 22 51M42 40C39 44 39 48 42 51" opacity=".6"/dreamyvibes/><path d="M60 14V32M58 14V22C58 24 62 24 62 22V14M60 32V58M6 14V58M6 14C3 18 3 26 6 30" />`,
    music: `<path d="M18 48C10 48 6 42 7 36C8 30 14 27 20 28C26 29 30 34 29 41C28 46 24 48 18 48Z"/dreamyvibes/><path d="M27 33L54 8"/dreamyvibes/><path d="M24 37L51 12" /><path d="M48 10L52 6L57 11L53 15"/dreamyvibes/><path d="M45 15l3 3M41 19l3 3M37 23l3 3"/dreamyvibes/><circle cx="18" cy="38" r="4"/dreamyvibes/><path d="M12 44L22 34" opacity=".6"/dreamyvibes/><path d="M38 44C42 40 46 42 46 46" opacity=".6"/>`
  };
  const emblems = Object.entries(EMBLEMS).map(([k, g]) =>
    `<symbol id="e-${k}" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">${g}</g></symbol>`).join('');

  /* ---------- the back of a tarot card ---------- */
  function tarotBack() {
    const W = 200, H = 320;
    const a = arch(W - 44, H - 92, { lobes: 4, top: 0 });
    let g = `<rect x="7" y="7" width="${W - 14}" height="${H - 14}" rx="6"/dreamyvibes/><rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="4"/>`;
    g += `<g transform="translate(22 46)"><path d="${a.d}"/></g>`;
    g += `<g transform="translate(100 150)"><use href="#o-mandala" x="-62" y="-62" width="124" height="124"/></g>`;
    g += `<g transform="translate(100 150)">${lotus(1.4)}</g>`;
    g += `<g transform="translate(100 32)">${lotus(.8)}</g><g transform="translate(100 296) rotate(180)">${lotus(.8)}</g>`;
    for (const [x, y, r] of [[26, 26, 0], [174, 26, 90], [174, 294, 180], [26, 294, 270]]) {
      g += `<g transform="translate(${x} ${y}) rotate(${r}) scale(.36)"><path d="M0 0C10 0 22 10 22 22" /><circle cx="6" cy="6" r="3"/></g>`;
    }
    let dots = '';
    for (let y = 60; y < 300; y += 26) for (const x of [26, 174]) dots += `<circle cx="${x}" cy="${y}" r="1.1"/>`;
    return `<symbol id="o-tarot-back" viewBox="0 0 ${W} ${H}"><g fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">${g}</g><g fill="currentColor">${dots}</g></symbol>`;
  }

  /* ---------- the little studded door of the invitation card (left half) ---------- */
  function doorLeft(win, x0, y0, w, h) {
    // win: arch path of the whole window in card coordinates
    const cx = x0 + w / 2;
    const innerArch = arch(w - 14, h - 10, { inset: 0, lobes: 4 });
    let g = `<path d="${win}" class="door-fill"/>`;
    g += `<g class="door-line"><path d="${innerArch.d}" transform="translate(${x0 + 7} ${y0 + 7})"/>`;
    // panels on the left leaf
    const lx = x0 + 13, lw = w / 2 - 19;
    g += `<rect x="${f(lx)}" y="${f(y0 + h * 0.5)}" width="${f(lw)}" height="${f(h * 0.2)}" rx="1.5"/>`;
    g += `<rect x="${f(lx)}" y="${f(y0 + h * 0.74)}" width="${f(lw)}" height="${f(h * 0.2)}" rx="1.5"/>`;
    g += `<circle cx="${f(lx + lw / 2)}" cy="${f(y0 + h * 0.37)}" r="${f(lw * 0.36)}"/>`;
    g += `<g transform="translate(${f(lx + lw / 2)} ${f(y0 + h * 0.39)}) scale(${f(lw / 48, 3)})">${lotus(1)}</g>`;
    g += `<path d="M${f(cx - 0.6)} ${f(y0 + 2)}V${f(y0 + h)}"/></g>`;
    let studs = '';
    for (let i = 0; i < 9; i++) studs += `<circle cx="${f(x0 + 9.5)}" cy="${f(y0 + h * 0.36 + i * h * 0.07)}" r=".9"/>`;
    g += `<g class="door-studs">${studs}</g>`;
    g += `<g class="door-ring"><circle cx="${f(cx - 6)}" cy="${f(y0 + h * 0.62)}" r="3.2"/dreamyvibes/><circle cx="${f(cx - 6)}" cy="${f(y0 + h * 0.62 - 3.6)}" r="1.1"/></g>`;
    return g;
  }


  /* ---------- the gold wax seal: an irregular pool of wax with a pressed ring ---------- */
  function seal() {
    let d = '';
    const n = 26;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = 44 + Math.sin(a * 5 + 1.3) * 1.6 + Math.sin(a * 9 + .4) * 1.1 + Math.sin(a * 3) * .9;
      const x = f(r * Math.cos(a)), y = f(r * Math.sin(a));
      d += i ? `L${x} ${y}` : `M${x} ${y}`;
    }
    return `<symbol id="o-seal" viewBox="-50 -50 100 100">
      <path d="${d}Z" fill="url(#g-wax)" stroke="#7A5C2A" stroke-width=".6" stroke-linejoin="round"/>
      <circle r="34" fill="url(#g-wax-in)"/>
      <circle r="34" fill="none" stroke="#6E5226" stroke-width="1.1" opacity=".75"/>
      <circle r="35.4" fill="none" stroke="#F3E2B8" stroke-width=".8" opacity=".55"/>
      <circle r="30" fill="none" stroke="#7A5C2A" stroke-width=".5" stroke-dasharray="1 2.2" opacity=".6"/>
      <ellipse cx="-14" cy="-26" rx="14" ry="5" fill="#FFF3D6" opacity=".35" transform="rotate(-24 -14 -26)"/>
    </symbol>`;
  }

  /* the invitation card is 300 × 420; its window: */
  const CARD = { W: 300, H: 420, wx: 82, wy: 66, ww: 136, wh: 228 };

  /* ---------- the sprite ---------- */
  const sprite = `<svg xmlns="${NS}" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="g-gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/dreamyvibes/><stop offset=".45" stop-color="#CDEBF5"/dreamyvibes/><stop offset="1" stop-color="#8CC4DA"/></linearGradient>
    <radialGradient id="g-flame" cx="50%" cy="70%" r="70%"><stop offset="0" stop-color="#FFF6D8"/dreamyvibes/><stop offset=".45" stop-color="#F3CF7A"/dreamyvibes/><stop offset="1" stop-color="#C98A3A"/></radialGradient>
    <radialGradient id="g-flame-glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".95"/dreamyvibes/><stop offset=".35" stop-color="#F7CF72" stop-opacity=".45"/dreamyvibes/><stop offset="1" stop-color="#F7CF72" stop-opacity="0"/></radialGradient>
    <linearGradient id="g-bowl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9E8"/dreamyvibes/><stop offset=".55" stop-color="#EBD7A4"/dreamyvibes/><stop offset="1" stop-color="#C99B4E"/></linearGradient>
    <clipPath id="clip-arch" clipPathUnits="objectBoundingBox"><path d="${arch(1, 4 / 3, { p: 4 }).d}" transform="scale(1 .75)"/></clipPath>
    <clipPath id="clip-arch-tall" clipPathUnits="objectBoundingBox"><path d="${arch(1, 2, { p: 4 }).d}" transform="scale(1 .5)"/></clipPath>
    <clipPath id="clip-win" clipPathUnits="objectBoundingBox"><path d="${arch(1, CARD.wh / CARD.ww, { p: 4 }).d}" transform="scale(1 ${f(CARD.ww / CARD.wh, 5)})"/></clipPath>
    <radialGradient id="g-wax" cx="38%" cy="32%" r="78%"><stop offset="0" stop-color="#F1DEAE"/dreamyvibes/><stop offset=".45" stop-color="#C9A566"/dreamyvibes/><stop offset="1" stop-color="#8E6C35"/></radialGradient>
    <radialGradient id="g-wax-in" cx="60%" cy="66%" r="80%"><stop offset="0" stop-color="#D9BC80"/dreamyvibes/><stop offset=".6" stop-color="#BE9A5C"/dreamyvibes/><stop offset="1" stop-color="#A27E43"/></radialGradient>
  </defs>${divider}${cornerRosette()}${mandala()}${toran()}${diya}${seal()}${emblems}${tarotBack()}</svg>`;

  window.Ornaments = {
    arch, lotus, leaf, leafRib, bud, paisley, paisleyIn, doorLeft, CARD,
    emblems: Object.keys(EMBLEMS),
    mount() {
      if (document.getElementById('o-divider')) return;
      document.body.insertAdjacentHTML('afterbegin', sprite);
    }
  };
})();
