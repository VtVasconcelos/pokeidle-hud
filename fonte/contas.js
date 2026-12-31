const Calc = (() => {
  let D;
  const POT = { 1: 1, 2: 1.05, 3: 1.1, 4: 1.25, 5: 2 };
  const MESMO = { FIRE: .5, WATER: .5, ELECTRIC: .5, GRASS: .5, ICE: .5, POISON: .5, PSYCHIC: .5, DARK: .5, STEEL: .5, GHOST: 2, DRAGON: 2 };
  let pk = null;
  const xpAbate = n => n <= 150 ? Math.floor(.6 * n * n) + 8 : Math.round(13500 * (n / 150) ** 1.25);
  const X = Math.log(6000 / 36) / Math.log(5000);
  const ouroAbate = n => Math.round(36 * n ** X * 1.15);
  const xpTotal = l => 50 / 3 * (l ** 3 - 6 * l * l + 17 * l - 12);
  const efet = (a, ds) => {
    let v = 1;
    for (const d of ds) v *= a === d ? (MESMO[a] ?? 1) : (D.t[a]?.[d] ?? 1);
    return v === 0 || v === 1 ? v : v > 1 ? 1 + (v - 1) * 1.5 : v / 1.5;
  };
  const recarga = (p, vel, iv) => {
    const s = p <= 100 ? 10 + (p - 15) * 20 / 85 : 30 + (p - 100) * 30 / 500;
    const pot = Math.min(7, vel <= 120 ? vel / 20 : 6 + (vel - 120) / 40);
    return Math.round(s * 10) / 10 * (1 - pot * iv / 3200);
  };
  const dano = (n, p, a, d, stab, ef) => ((2 * n / 5 + 2) * p * a / Math.max(1, d) / 50 + 2) * (stab ? 1.5 : 1) * ef * .925;
  const stats = l => pk.b.map((b, i) => Math.round((b + 2 * pk.iv) * l / 100 * pk.q ** (i === 0 || i === 5 ? .95 : .8) * POT[pk.p] * (pk.m || 1)));      // m: shiny vale 3 vezes cada atributo, lendário 4
  const LUTA_MAX = 180;
  function lutar(gs, inv, cdi, gap, hps, morto) {
    const dps = gs.reduce((a, g) => a + g[0] / g[1], inv > 0 ? inv / cdi : 0), topo = gs.reduce((a, g) => a + g[0], Math.max(0, inv));
    if (hps.some(hp => hp - topo > dps * LUTA_MAX)) return Infinity;
    const ok = gs.map(() => 0); let pi = 0, t = 0, luta = 0;
    for (let hp of hps) {
      const ini = t; let ult = t, n = 0;
      while (hp > 0) {
        if (++n > 4000 || t - ini > LUTA_MAX) return Infinity;
        const j = ok.findIndex(o => o <= t);
        if (j >= 0) { hp -= gs[j][0]; ok[j] = t + gs[j][1]; }
        else if (inv > 0 && pi <= t) { hp -= inv; pi = t + cdi; }
        else {
          const prox = Math.min(...ok, inv > 0 ? pi : Infinity);
          if (prox === Infinity) return Infinity;
          t = Math.max(t, prox); continue;
        }
        ult = t; t += gap;
      }
      luta += ult - ini; t = ult + morto;
    }
    return luta / hps.length;
  }
  function preparar(h, l, o) {
    l = o.nv ?? l;
    const [, , n, s, esp] = h, [nome, b, ds, at] = D.s[esp[0][0]], st = stats(l), iv = pk.iv;
    const m = (pk.t.includes(o.dia) ? 2 : 1) / (ds.includes(o.dia) && !o.shield ? 4 : 1) * (o.prey && o.prey[0] === h[0] ? 1 + o.prey[1] / 100 : 1);
    const df = (b[2] + 32) * n / 100, de = (b[4] + 32) * n / 100;
    const gs = pk.g.map(([t, c, p]) => [dano(l, Math.max(15, p), st[c === 'S' ? 3 : 1], c === 'S' ? de : df, pk.t.includes(t), efet(t, ds)) * m, recarga(p, pk.b[5], iv)])
      .filter(x => x[0] > 0).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    const ti = efet(pk.t[0], ds) === 0 ? pk.t[1] : pk.t[0];
    const inv = dano(l, 30, st[1], df, true, efet(ti, ds)) * m;
    const anda = .83 * s / o.bike, pausa = .17 * s, piso = Math.min(anda, 1.41 / o.bike);
    return { h, n, nome, ds, at, b, st, gs, inv, anda, pausa, piso, iv };
  }
  const morto = (x, F) => x.pausa + x.anda - (x.anda - x.piso) * (1 - Math.exp(-F / 2.8));
  function rapido(h, l, o) { // estimativa barata, só para escolher candidatos
    const x = preparar(h, l, o), hp = Math.max(24, (x.b[0] + 33) * x.n / 100 * 12) * 5;
    const dps = x.gs.reduce((a, g) => a + g[0] / g[1], x.inv / 2), topo = x.gs[0]?.[0] || 0;
    const F = hp <= topo ? 0 : hp / Math.max(dps, Math.min(topo, hp) / 1.2 * .4 + dps * .6);
    return xpAbate(x.n) / (morto(x, F) + F);
  }
  function calcular(h, l, o) {
    const x = preparar(h, l, o), gap = .9 - .01 * x.iv, cdi = 2 - .01 * x.iv;
    const hps = Array.from({ length: 32 }, (_, i) => Math.max(24, Math.round((x.b[0] + 2 * (i + 1)) * x.n / 100 * 12)) * 5);
    const luta = mo => lutar(x.gs, x.inv, cdi, gap, hps, mo);
    const alto = morto(x, 0), baixo = morto(x, Infinity), fa = luta(alto);
    if (fa === Infinity) return null;
    let F = fa;
    if (fa > .02 && alto - baixo > .02) {
      const fb = luta(baixo); if (fb === Infinity) return null; const reta = m => fa + (m - alto) * (fb - fa) / (baixo - alto); let lo = baixo, hi = alto;
      for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (morto(x, reta(m)) >= m) lo = m; else hi = m; }
      F = reta((lo + hi) / 2);
    }
    const k = 3600 / (morto(x, F) + F);
    const w = x.b.map(v => (v + 32) * x.n / 100), vida = x.st[0] * 12, golpes = 1 + Math.floor(F / 1.4);
    const md = (x.ds.includes(o.dia) && !o.shield ? 2 : 1) / (pk.t.includes(o.dia) ? 2 : 1);
    const L = x.at.map(([t, c, p]) => dano(x.n, p, w[c === 'S' ? 3 : 1], x.st[c === 'S' ? 4 : 2], x.ds.includes(t), efet(t, pk.t)) * 1.8 * md).sort((a, b) => b - a);
    let leva = 0; for (let i = 0; i < golpes; i++) leva += L[Math.min(i, L.length - 1)] || 0;
    leva *= .8;
    const pocao = leva * k * Math.min(.5, 5000 / vida); // Ultimate (3.000 por 1.500) ou Golden (metade da vida por 2.500)
    return { nome: h[0], regiao: h[1], nivel: x.n, tipos: x.ds, luta: F, abates: k, xp: k * xpAbate(x.n), ouro: k * ouroAbate(x.n), pocao, perde: leva / vida, bom: Math.max(...pk.t.map(t => efet(t, x.ds))) };
  }
  function teto(h, l, o) {
    const x = preparar(h, l, o), gap = .9 - .01 * x.iv, cdi = 2 - .01 * x.iv;
    const maior = Math.max(x.inv, ...x.gs.map(g => g[0])), dps = x.gs.reduce((a, g) => a + g[0] / g[1], x.inv > 0 ? x.inv / cdi : 0), topo = x.gs.reduce((a, g) => a + g[0], Math.max(0, x.inv));
    if (!(maior > 0)) return 0;
    let soma = 0, golpes = 0;
    for (let i = 0; i < 32; i++) { const hp = Math.max(24, Math.round((x.b[0] + 2 * (i + 1)) * x.n / 100 * 12)) * 5; if (hp - topo > dps * LUTA_MAX) return 0; soma += hp; golpes += Math.ceil(hp / maior) - 1; }
    const a = x.anda - x.piso, F = Math.max(golpes * gap / 32, a > 2.8 ? 2.8 * Math.log(a / 2.8) : 0);
    return 1.01 * 3600 / Math.max(morto(x, F) + F, (soma - topo) / dps / 32);
  }
  function fila(l, o, { regioes, por = 'xp' } = {}) {
    const g = por === 'ouro' ? ouroAbate : xpAbate;
    return D.h.filter(h => h[2] <= l && (regioes ? regioes.includes(h[1]) : h[1] !== 'outland')).map(h => [teto(h, l, o) * g(h[2]), h]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]);
  }
  function melhores(l, o, { regioes, por = 'xp', n = 5 } = {}) {
    const v = por === 'ouro' ? r => r.ouro - r.pocao : r => r.xp, R = [];
    for (const [t, h] of fila(l, o, { regioes, por })) {
      if (R.length >= n && t <= v(R[n - 1])) break;
      const r = calcular(h, l, o);
      if (r && r.perde < .6) { R.push(r); R.sort((a, b) => v(b) - v(a)); R.length = Math.min(R.length, n); }
    }
    return R;
  }
  return { usar: (d, p) => { D = d; pk = p; }, rapido, teto, fila, xpAbate, ouroAbate, calcular, melhores, xpTotal, efet, get D() { return D; } };
})();
