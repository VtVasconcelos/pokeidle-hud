AMB.__pkp?.desligar?.();
AMB.__pkp = (() => {
  const AV = AMB.__avulso;
  const q = (s, r = document) => r?.querySelector(s) ?? null, // o lugar pode ter fechado antes de um temporizador rodar
    T = e => e?.textContent.replace(/\s+/g, ' ').trim() || '',
    N = s => Number(String(s || '').replace(/[^\d]/g, '')) || 0,
    vis = e => !!e?.getClientRects().length,
    H = document.documentElement;
  const x = s => String(s ?? '').replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[c]);
  const js = f => {
      try {
        return JSON.parse(f());
      } catch {
        return null;
      }
    },
    guarda = (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {}
    },
    le = (k, d) => {
      try {
        return JSON.parse(localStorage.getItem(k)) ?? d;
      } catch {
        return d;
      }
    };
  const pt = n => Math.round(n || 0).toLocaleString('pt-BR'),
    dec = n => n.toLocaleString('pt-BR', {
      maximumFractionDigits: 2
    }),
    lim = (n, a, b) => Math.min(b, Math.max(a, n)),
    r1 = n => Math.round(n * 10) / 10;
  const g = n => {
    const s = n < 0 ? '−' : '';
    n = Math.abs(n);
    return s + (n >= 1e9 ? (n / 1e9).toFixed(2).replace('.', ',') + ' bi' : n >= 1e8 ? Math.round(n / 1e6) + ' mi' : n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' mi' : n >= 1e4 ? Math.round(n / 1e3) + ' mil' : pt(n));
  };
  const nu = n => {
    const [a, b] = g(n).split(' ');
    return `${a}${b ? `<small>${b}</small>` : ''}`;
  };
  const dur = ms => {
    const m = Math.max(0, Math.round(ms / 6e4));
    return m < 1 ? '<1m' : m < 60 ? m + 'm' : m < 2880 ? Math.floor(m / 60) + 'h' + (m % 60 ? ' ' + m % 60 + 'm' : '') : Math.floor(m / 1440) + 'd' + (Math.floor(m % 1440 / 60) ? ' ' + Math.floor(m % 1440 / 60) + 'h' : '');
  };
  const durL = ms => {
    const d = ms / 864e5;
    return d < 1 ? dur(ms) : d < 1.95 ? String(Math.round(d * 10) / 10).replace('.', ',') + ' dia' : d < 60 ? Math.round(d) + ' dias' : Math.round(d / 30.4) + ' meses';
  };
  const FHM = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    }),
    FDS = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit'
    }),
    fdata = (F, d) => isNaN(d) ? 'Invalid Date' : F.format(d);
  const hm = t => fdata(FHM, new Date(t));
  const dia = t => {
    const d = new Date(t),
      h = new Date(),
      n = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(h).setHours(0, 0, 0, 0)) / 864e5);
    return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n === -1 ? 'ontem' : fdata(FDS, d).replace('.', '').replace(',', '');
  };
  const hora = t => dia(t) + ' ' + hm(t);
  const P = {
    copia: '<path d="M5 1h9v10h-3v4H2V5h3zm1.800 1.800V5H11v4.200h1.200V2.800zM3.800 6.800v6.400h5.400V6.800z"/>',
    xis: '<path d="m3.500 2 4.500 4.500L12.500 2 14 3.500 9.500 8l4.500 4.500-1.500 1.500L8 9.500 3.500 14 2 12.500 6.500 8 2 3.500z"/>',
    meta: '<g shape-rendering="crispEdges"><path fill="#2a1520" d="M3 0h1v1h-1zM2 1h1v1h-1zM4 1h8v1h-8zM2 2h1v1h-1zM12 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM13 4h1v1h-1zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM12 8h1v1h-1zM2 9h1v1h-1zM4 9h8v1h-8zM2 10h1v1h-1zM4 10h1v1h-1zM2 11h1v1h-1zM4 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM2 13h1v1h-1zM4 13h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM3 15h1v1h-1z"/><path fill="#ffd166" d="M3 1h1v1h-1z"/><path fill="#c9b8a0" d="M3 2h1v1h-1zM3 3h1v1h-1zM3 4h1v1h-1zM3 5h1v1h-1zM3 6h1v1h-1zM3 7h1v1h-1zM3 8h1v1h-1zM3 9h1v1h-1zM3 10h1v1h-1zM3 11h1v1h-1zM3 12h1v1h-1zM3 13h1v1h-1zM3 14h1v1h-1z"/><path fill="#ff8a7a" d="M4 2h8v1h-8zM4 3h9v1h-9z"/><path fill="#ec4b4b" d="M4 4h9v1h-9zM4 5h9v1h-9zM4 6h9v1h-9z"/><path fill="#b5303a" d="M4 7h9v1h-9zM4 8h8v1h-8z"/></g>',
    escudo: '<path d="M8 .8 2 3v4.600c0 3.600 2.500 6.400 6 7.600 3.500-1.200 6-4 6-7.600V3z"/>',
    raio: '<g shape-rendering="crispEdges"><path fill="#14213d" d="M9 0h2v1h-2zM8 1h1v1h-1zM11 1h1v1h-1zM7 2h1v1h-1zM11 2h1v1h-1zM6 3h1v1h-1zM10 3h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM4 5h1v1h-1zM8 5h2v1h-2zM3 6h1v1h-1zM10 6h1v1h-1zM3 7h1v1h-1zM10 7h1v1h-1zM4 8h2v1h-2zM9 8h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM4 10h1v1h-1zM8 10h1v1h-1zM4 11h1v1h-1zM7 11h1v1h-1zM3 12h1v1h-1zM6 12h1v1h-1zM3 13h1v1h-1zM5 13h1v1h-1zM4 14h1v1h-1z"/><path fill="#bfe6ff" d="M9 1h2v1h-2zM8 2h2v1h-2zM7 3h2v1h-2zM6 4h2v1h-2zM5 5h2v1h-2zM4 6h2v1h-2zM4 7h1v1h-1zM6 8h1v1h-1zM6 9h1v1h-1zM5 10h1v1h-1zM5 11h1v1h-1zM4 12h1v1h-1z"/><path fill="#4fb0ff" d="M10 2h1v1h-1zM9 3h1v1h-1zM8 4h1v1h-1zM7 5h1v1h-1zM6 6h4v1h-4zM5 7h5v1h-5zM7 8h2v1h-2zM7 9h1v1h-1zM6 10h2v1h-2zM6 11h1v1h-1zM5 12h1v1h-1zM4 13h1v1h-1z"/></g>',
    espada: '<g shape-rendering="crispEdges"><path fill="#1b2233" d="M2 1h2v1h-2zM12 1h2v1h-2zM1 2h1v1h-1zM4 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM2 3h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM3 4h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM4 5h1v1h-1zM7 5h2v1h-2zM11 5h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM6 7h1v1h-1zM9 7h1v1h-1zM3 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM2 9h1v1h-1zM4 9h1v1h-1zM7 9h2v1h-2zM11 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM12 10h1v1h-1zM3 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM4 12h2v1h-2zM7 12h2v1h-2zM10 12h2v1h-2zM13 12h1v1h-1zM1 13h1v1h-1zM3 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM2 14h1v1h-1zM13 14h1v1h-1z"/><path fill="#ffffff" d="M2 2h2v1h-2zM12 2h2v1h-2zM4 3h1v1h-1zM11 3h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM7 6h2v1h-2zM7 7h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1z"/><path fill="#a9b9cf" d="M3 3h1v1h-1zM12 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM8 7h1v1h-1zM7 8h2v1h-2zM6 9h1v1h-1zM9 9h1v1h-1zM5 10h1v1h-1zM10 10h1v1h-1z"/><path fill="#f0b429" d="M3 9h1v1h-1zM12 9h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM4 11h2v1h-2zM10 11h2v1h-2zM6 12h1v1h-1zM9 12h1v1h-1z"/><path fill="#a8612e" d="M3 12h1v1h-1zM12 12h1v1h-1zM2 13h1v1h-1zM13 13h1v1h-1z"/></g>',
    alvo: '<path d="M7 0h2v2.100A6 6 0 0 1 13.900 7H16v2h-2.100A6 6 0 0 1 9 13.900V16H7v-2.100A6 6 0 0 1 2.100 9H0V7h2.100A6 6 0 0 1 7 2.100zM8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2.200a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600z"/>',
    tempo: '<g shape-rendering="crispEdges"><path fill="#2b2030" d="M7 0h2v1h-2zM4 1h3v1h-3zM9 1h3v1h-3zM3 2h1v1h-1zM12 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM0 7h1v1h-1zM15 7h1v1h-1zM0 8h1v1h-1zM15 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM14 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h1v1h-1zM12 13h1v1h-1zM4 14h3v1h-3zM9 14h3v1h-3zM7 15h2v1h-2z"/><path fill="#ffd166" d="M7 1h2v1h-2zM4 2h8v1h-8zM3 3h2v1h-2zM11 3h2v1h-2zM2 4h2v1h-2zM12 4h2v1h-2zM2 5h1v1h-1zM2 6h1v1h-1zM1 7h2v1h-2zM1 8h2v1h-2zM2 9h1v1h-1zM2 10h1v1h-1zM2 11h2v1h-2zM3 12h2v1h-2zM4 13h1v1h-1z"/><path fill="#fff8e6" d="M5 3h6v1h-6zM4 4h3v1h-3zM8 4h4v1h-4zM3 5h4v1h-4zM8 5h5v1h-5zM3 6h4v1h-4zM8 6h5v1h-5zM3 7h4v1h-4zM9 7h4v1h-4zM3 8h5v1h-5zM11 8h2v1h-2zM3 9h10v1h-10zM3 10h10v1h-10zM4 11h8v1h-8zM5 12h6v1h-6z"/><path fill="#3a2d4a" d="M7 4h1v1h-1zM7 5h1v1h-1zM7 6h1v1h-1zM7 7h2v1h-2zM8 8h3v1h-3z"/><path fill="#d99a2b" d="M13 5h1v1h-1zM13 6h1v1h-1zM13 7h2v1h-2zM13 8h2v1h-2zM13 9h1v1h-1zM13 10h1v1h-1zM12 11h2v1h-2zM11 12h2v1h-2zM5 13h7v1h-7zM7 14h2v1h-2z"/></g>',
    venda: '<path d="M1.500 1.500h6L15 9l-6 6-7.500-7.500zm3.300 1.800a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3"/>',
    estrela: '<image href="/img/itens/prey-estrela.png" width="16" height="16"/>',
    rota: '<path d="M3.500 1A2.500 2.500 0 0 0 1 3.500c0 1.900 2.500 4.500 2.500 4.500S6 5.400 6 3.500A2.500 2.500 0 0 0 3.500 1m9 6A2.500 2.500 0 0 0 10 9.500c0 1.900 2.500 4.500 2.500 4.500S15 11.400 15 9.500A2.500 2.500 0 0 0 12.500 7M3 10v2.500A2.500 2.500 0 0 0 5.500 15H9v-1.600H5.500a.9.9 0 0 1-.9-.9V10z"/>',
    aviso: '<path d="M8 1 .6 14.500h14.800zM7.200 6h1.600v4.200H7.200zm0 5.300h1.600v1.600H7.200z" fill-rule="evenodd"/>',
    sono: '<path d="M1 7.500h7v1.500L3.600 13.200H8V15H1v-1.500L5.400 9.300H1zM9.500 1H15v1.300L11.800 6H15v1.600H9.300V6.300l3.200-3.700h-3z"/>',
    lua: '<g shape-rendering="crispEdges"><path fill="#26305a" d="M5 1h2v1h-2zM4 2h1v1h-1zM7 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM2 4h1v1h-1zM6 4h1v1h-1zM1 5h1v1h-1zM6 5h1v1h-1zM0 6h1v1h-1zM6 6h1v1h-1zM0 7h1v1h-1zM6 7h1v1h-1zM0 8h1v1h-1zM7 8h1v1h-1zM0 9h1v1h-1zM7 9h2v1h-2zM13 9h1v1h-1zM0 10h1v1h-1zM9 10h4v1h-4zM14 10h1v1h-1zM1 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM12 12h1v1h-1zM3 13h1v1h-1zM11 13h1v1h-1zM4 14h1v1h-1zM10 14h1v1h-1zM5 15h5v1h-5z"/><path fill="#f4f1ff" d="M5 2h2v1h-2zM4 3h3v1h-3zM3 4h3v1h-3zM2 5h4v1h-4zM2 6h4v1h-4zM2 7h4v1h-4zM2 8h5v1h-5zM2 9h4v1h-4zM2 10h3v1h-3zM2 11h2v1h-2z"/><path fill="#b9c0f0" d="M1 6h1v1h-1zM1 7h1v1h-1zM1 8h1v1h-1zM1 9h1v1h-1zM6 9h1v1h-1zM1 10h1v1h-1zM5 10h4v1h-4zM13 10h1v1h-1zM4 11h9v1h-9zM3 12h9v1h-9zM4 13h7v1h-7zM5 14h5v1h-5z"/></g>',
    sol: '<g shape-rendering="crispEdges"><path fill="#7a4a10" d="M7 0h2v1h-2zM6 1h1v1h-1zM9 1h1v1h-1zM3 2h1v1h-1zM7 2h2v1h-2zM12 2h1v1h-1zM2 3h1v1h-1zM4 3h1v1h-1zM6 3h4v1h-4zM11 3h1v1h-1zM13 3h1v1h-1zM3 4h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM4 5h1v1h-1zM11 5h1v1h-1zM1 6h1v1h-1zM3 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM0 7h1v1h-1zM2 7h2v1h-2zM12 7h2v1h-2zM15 7h1v1h-1zM0 8h1v1h-1zM2 8h2v1h-2zM12 8h2v1h-2zM15 8h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM10 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM6 12h4v1h-4zM11 12h1v1h-1zM13 12h1v1h-1zM3 13h1v1h-1zM7 13h2v1h-2zM12 13h1v1h-1zM6 14h1v1h-1zM9 14h1v1h-1zM7 15h2v1h-2z"/><path fill="#ffb52e" d="M7 1h2v1h-2zM3 3h1v1h-1zM12 3h1v1h-1zM8 4h2v1h-2zM7 5h4v1h-4zM10 6h2v1h-2zM1 7h1v1h-1zM5 7h1v1h-1zM10 7h2v1h-2zM14 7h1v1h-1zM1 8h1v1h-1zM4 8h2v1h-2zM10 8h2v1h-2zM14 8h1v1h-1zM4 9h2v1h-2zM10 9h2v1h-2zM5 10h6v1h-6zM6 11h4v1h-4zM3 12h1v1h-1zM12 12h1v1h-1zM7 14h2v1h-2z"/><path fill="#ffe680" d="M6 4h2v1h-2zM5 5h2v1h-2zM4 6h6v1h-6zM4 7h1v1h-1zM6 7h4v1h-4zM6 8h4v1h-4zM6 9h4v1h-4z"/></g>',
    tinta: '<path d="M8 1a7 7 0 1 0 0 14c1.2 0 1.7-.8 1.7-1.6 0-1.2-1-1.4-1-2.3 0-.7.6-1.1 1.4-1.1h1.7A3.2 3.2 0 0 0 15 6.8C15 3.500 11.900 1 8 1zM4 9a1.200 1.200 0 1 1 0-2.400A1.200 1.200 0 0 1 4 9zm2.200-3.300a1.200 1.200 0 1 1 0-2.400 1.200 1.200 0 0 1 0 2.400zm4 0a1.200 1.200 0 1 1 0-2.400 1.200 1.200 0 0 1 0 2.400z"/>',
    joia: '<image href="/img/moeda-diamante.png" width="16" height="16"/>',
    painel: '<path d="M1 1.500h14v5H1zM1 8h6v6.500H1zm7.500 0H15v6.500H8.500z"/>',
    bola: '<image href="/assets/site/assets/ui/ball-poke.png" width="16" height="16"/>',
    girar: '<path d="M8 2a6 6 0 0 1 4.700 2.300L14.500 2.500v5h-5l1.900-1.900A4.200 4.200 0 0 0 3.900 7H2.100A6 6 0 0 1 8 2M1.500 8.500h5l-1.900 1.900A4.200 4.200 0 0 0 12.100 9h1.800a6 6 0 0 1-10.600 2.700l-1.800 1.800z"/>',
    ficha: '<path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1m0 2.900 1.200 2.700 2.900.3-2.200 2 .6 2.900L8 10.300l-2.500 1.500.6-2.900-2.200-2 2.900-.3z" fill-rule="evenodd"/>',
    osso: '<image href="/img/itens/rare-bone.png" width="16" height="16"/>',
    teste: '<path d="M5.500 1h5v1.600h-.9v3.600l4 6.800A1.300 1.300 0 0 1 12.500 15h-9a1.300 1.300 0 0 1-1.100-2l4-6.800V2.600h-.9zm2.500 6L6 10.500h4z" fill-rule="evenodd"/>',
    agenda: '<g shape-rendering="crispEdges"><path fill="#2a1f2e" d="M5 0h1v1h-1zM10 0h1v1h-1zM3 1h2v1h-2zM6 1h4v1h-4zM11 1h2v1h-2zM2 2h1v1h-1zM13 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM13 4h1v1h-1zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h10v1h-10z"/><path fill="#cfd8e6" d="M5 1h1v1h-1zM10 1h1v1h-1zM5 2h1v1h-1zM10 2h1v1h-1z"/><path fill="#ec4b4b" d="M3 2h2v1h-2zM6 2h4v1h-4zM11 2h2v1h-2zM3 3h10v1h-10zM3 4h10v1h-10zM3 5h10v1h-10zM4 7h1v1h-1zM7 7h1v1h-1zM10 7h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM10 9h1v1h-1z"/><path fill="#fff8ee" d="M3 6h10v1h-10zM3 7h1v1h-1zM5 7h2v1h-2zM8 7h2v1h-2zM11 7h2v1h-2zM3 8h10v1h-10zM3 9h1v1h-1zM5 9h2v1h-2zM8 9h2v1h-2zM11 9h2v1h-2zM3 10h10v1h-10zM3 11h10v1h-10z"/><path fill="#d8cbb8" d="M3 12h10v1h-10z"/></g>',
    boss: '<image href="/img/boss-cabeca-20.png" width="16" height="16"/>',
    moeda: '<image href="/assets/site/assets/ui/moeda-ouro.png" width="16" height="16"/>',
    caveira: '<path d="M8 1C4.400 1 1.800 3.500 1.800 6.800c0 2 1 3.500 2.500 4.500V15h7.400v-3.700c1.500-1 2.500-2.500 2.500-4.500C14.200 3.500 11.600 1 8 1M5.400 5.500a1.600 1.600 0 1 1 0 3.200 1.600 1.600 0 0 1 0-3.200m5.200 0a1.600 1.600 0 1 1 0 3.200 1.600 1.600 0 0 1 0-3.200M8 9l1 2H7z" fill-rule="evenodd"/>',
    bolsa: '<image href="/img/itens/mochila.png" width="16" height="16"/>',
    pocao: '<image href="/img/itens/golden-potion.png" width="16" height="16"/>',
    cadeado: '<path d="M8 1a4 4 0 0 0-4 4v2H2.500v8h11V7H12V5a4 4 0 0 0-4-4m0 1.700A2.300 2.300 0 0 1 10.300 5v2H5.700V5A2.300 2.300 0 0 1 8 2.700"/>',
    livro: '<path d="M1 2.500c2.600-.8 4.900-.5 6.300.7v10.600C5.800 12.700 3.500 12.500 1 13.200zM15 2.500c-2.600-.8-4.900-.5-6.300.7v10.600c1.500-1.100 3.800-1.300 6.300-.6z"/>',
    mapa: '<image href="/img/itens/melhor-hunt.png" width="16" height="16"/>',
    portal: '<path d="M8 .8C4.700.8 2.500 4 2.500 8s2.200 7.200 5.500 7.200 5.500-3.200 5.500-7.200S11.300.8 8 .8m0 2c1.900 0 3.500 2.200 3.500 5.200S9.900 13.200 8 13.200 4.500 11 4.500 8 6.100 2.800 8 2.800m0 2.400c-1 0-1.700 1.200-1.700 2.800S7 10.800 8 10.800 9.700 9.600 9.700 8 9 5.200 8 5.200"/>',
    toca: '<path d="M3.500 1.500v13L14 8z"/>',
    pausa: '<path d="M3 1.500h3.600v13H3zm6.400 0H13v13H9.400z"/>',
    seta: '<path d="M7 2h2v7.500l2.700-2.700L13 8.200l-5 5-5-5 1.300-1.400L7 9.500z"/>',
    lado: '<path d="M1 2h14v12H1zm1.600 1.600v8.800h7V3.600z" fill-rule="evenodd"/>',
    lapis: '<path d="M11.300 1.700a1.400 1.400 0 0 1 2 0l1 1a1.400 1.400 0 0 1 0 2L13 6 10 3zM9 4l3 3-6.500 6.500L1.500 14.500l1-4z"/>',
    engre: '<image href="/img/icone-config.png" width="16" height="16"/>',
    balao: '<path d="M1 2h14v9.500H7L3.500 15v-3.500H1zm3 3v1.500h8V5zm0 3v1.500h5V8z" fill-rule="evenodd"/>',
    pessoa: '<path d="M8 1a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M1.500 15c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6z"/>',
    certo: '<path d="M6.200 13L1.500 8.300l1.600-1.600 3.100 3.100 6.700-6.700 1.600 1.600z"/>',
    forte: '<path d="M8 2l6 7h-3.500v5h-5V9H2z"/>',
    medio: '<path d="M2 4h12v3H2zm0 5h12v3H2z"/>',
    fraco: '<path d="M8 14L2 7h3.500V2h5v5H14z"/>',
    lupa: '<path d="M6.800 1a5.800 5.800 0 1 0 3.400 10.500l3.400 3.400 1.300-1.300-3.400-3.400A5.800 5.800 0 0 0 6.800 1m0 1.800a4 4 0 1 1 0 8 4 4 0 0 1 0-8" fill-rule="evenodd"/>'
  };
  let lpV = null,
    lpT = -1e9;
  const lerP = () => {
    const t = performance.now();
    if (!lpV || t - lpT > 250) {
      lpV = AMB.__lerPainel();
      lpT = t;
    }
    return lpV;
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">${P[n] || P.estrela}</svg>`;
  const UIB = '/assets/site/assets/ui/';
  // O jogo encolhe a própria página, e aí innerWidth vem maior que a janela. Quem decide o desenho é a medida do CSS.
  const mqE = matchMedia('(max-width:1100px)'), estreita = () => mqE.matches;
  const SP = new Map();
  let folhas = null,
    avisa = 0;
  // O refino vem grudado no nome ("Dragonite+1"): não faz parte da espécie.
  const semRef = s => String(s).replace(/\s*\+\d+\s*$/, '');
  const chN = s => semRef(s).toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  // Falhou ao carregar o desenho: tenta de novo, cinco vezes seguidas e depois uma por minuto.
  // O carregador do jogo guarda a imagem que falhou e nunca a pede de novo: cada nova tentativa usa uma cópia nova dele.
  let folhaV = 0, folhaT = 0;
  const TENT = new Map(), denovo = (M, k, nome) => {
    const c = k + nome, n = (TENT.get(c) || 0) + 1;
    TENT.set(c, n);
    if (n <= 30) setTimeout(() => {
      if (Date.now() - folhaT > 2500) {
        folhaT = Date.now();
        folhaV++;
        folhas = null;
      }
      if (!M.get(nome)) M.delete(nome);
      ant.h = '';
      passo();
    }, n <= 5 ? 3e3 * n : 6e4);
  };
  // Janela estreita: o painel fica embaixo do menu e a janelinha abriria com os botões fora da tela. A página rola até o painel.
  const trazP = () => {
    if (!estreita() || !host) return;
    const y = host.getBoundingClientRect();
    if (y.top > 60 && y.top + 480 > innerHeight) scrollBy({ top: y.top - 58, behavior: modoP() ? 'auto' : 'smooth' });
  };
  const indice = () => folhas ??= (async () => {
    const m = await import(location.origin+'/sprites.mjs'+(folhaV?'?tentativa='+folhaV:'')),
      i = await m.carregarIndice(),
      n = new Map();
    for (const [id, e] of Object.entries(i)) {
      const k = chN(e.name);
      (n.get(k) || n.set(k, []).get(k)).push([+id, e.name]);
    }
    return {
      m,
      n
    };
  })().catch(e => {
    folhas = null;
    throw e;
  });
  const folha = (n, nome) => {
    for (let p = ({ nidoranfe: 'nidoran_female', nidoranma: 'nidoran_male' }[chN(nome)] || chN(nome)).replace(/^(mega_.*)_y$/, (a, b) => n.has(a) ? a : b); p; p = p.includes('_') ? p.slice(p.indexOf('_') + 1) : '') {
      const c = n.get(p);
      if (c) return (c.find(a => a[0] < 10000 && /^[A-Z]/.test(a[1])) || c.find(a => a[0] >= 6e4 && a[0] < 9e4) || c[0])[0];
    }
  };
  const busca = async nome => {
    try {
      const {
          m,
          n
        } = await indice(),
        id = folha(n, nome);
      if (!id) return;
      const s = await m.carregarOutfit(id),
        f = s && m.quadrosDe(s, 3)[0],
        im = f && s.imagens[f.pagina];
      if (!im) return denovo(SP, 's', nome);
      const c = document.createElement('canvas');
      c.width = f.w;
      c.height = f.h;
      const k = c.getContext('2d', {
        willReadFrequently: true
      });
      k.drawImage(im, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
      const d = k.getImageData(0, 0, f.w, f.h).data;
      let a = f.w,
        b = f.h,
        e = -1,
        o = -1;
      for (let j = 0; j < f.h; j++) for (let i = 0; i < f.w; i++) if (d[(j * f.w + i) * 4 + 3] > 8) {
        a = Math.min(a, i);
        e = Math.max(e, i);
        b = Math.min(b, j);
        o = Math.max(o, j);
      }
      if (e < a) return;
      const w = e - a + 1,
        h = o - b + 1,
        z = document.createElement('canvas');
      z.width = w;
      z.height = h;
      z.getContext('2d').drawImage(c, a, b, w, h, 0, 0, w, h);
      SP.set(nome, {
        u: z.toDataURL(),
        cv: z,
        w,
        h
      });
      clearTimeout(avisa);
      avisa = setTimeout(() => {
        passo();
        lista(1);
        listaB(1);
        pinta();
      }, 80);
    } catch {
      denovo(SP, 's', nome);
    }
  };
  const TIR = new Map();
  const modoP = () => {
    try {
      return localStorage.getItem('cfg-otimizado') === '1';
    } catch {
      return false;
    }
  };
  let ani = !modoP();
  const veAni = () => {
    const a = !modoP();
    H.toggleAttribute('data-pkp-par', !a);
    if (a === ani) return;
    ani = a;
    const m = q('#pkp-mov');
    if (m) m.disabled = !a;
    ant.h = '';
    anima();
  };
  let rolA = 0,
    vivos = [],
    relA = 0,
    tq = 0,
    tiraN = 0,
    filaT = Promise.resolve();
  const tira = nome => {
    filaT = filaT.then(() => montaT(nome)).then(() => new Promise(r => setTimeout(r, 12)));
  };
  let SHN = null;
  const temSh = n => {
    if (!SHN) {
      SHN = 1;
      indice().then(i => {
        SHN = i.n;
        ant.h = '';
        passo();
      }).catch(() => {});
    }
    return !!SHN.has?.('shiny_' + chN(n));
  };
  const montaT = async nome => {
    try {
      const {
          m,
          n
        } = await indice(),
        id = folha(n, nome),
        s = id && (await m.carregarOutfit(id)),
        Q = s ? m.quadrosDe(s, 3).filter(f => s.imagens[f.pagina]).slice(0, 18) : [];
      if (!Q.length) return id && denovo(TIR, 't', nome);
      let U = null,
        B = null;
      const L = Math.max(...Q.map(f => f.w)),
        A = Math.max(...Q.map(f => f.h)),
        c = document.createElement('canvas');
      c.width = L * Q.length;
      c.height = A;
      const k = c.getContext('2d', {
        willReadFrequently: true
      });
      Q.forEach((f, i) => {
        k.drawImage(s.imagens[f.pagina], f.x, f.y, f.w, f.h, i * L, 0, f.w, f.h);
        const d = k.getImageData(i * L, 0, L, A).data;
        let a = L,
          b = A,
          e = -1,
          o = -1;
        for (let j = 0; j < A; j++) for (let x = 0; x < L; x++) if (d[(j * L + x) * 4 + 3] > 8) {
          a = Math.min(a, x);
          e = Math.max(e, x);
          b = Math.min(b, j);
          o = Math.max(o, j);
        }
        if (e < a) return;
        if (!i) B = [a, b, e, o];
        U = U ? [Math.min(U[0], a), Math.min(U[1], b), Math.max(U[2], e), Math.max(U[3], o)] : [a, b, e, o];
      });
      if (!B) return;
      const w = U[2] - U[0] + 1,
        h = U[3] - U[1] + 1,
        z = document.createElement('canvas');
      z.width = w * Q.length;
      z.height = h;
      const g2 = z.getContext('2d');
      Q.forEach((f, i) => g2.drawImage(c, i * L + U[0], U[1], w, h, i * w, 0, w, h));
      const no = tiraN++;
      TIR.set(nome, {
        no,
        cv: z,
        n: Q.length,
        w,
        h,
        m: [B[1] - U[1], U[2] - B[2], U[3] - B[3], B[0] - U[0]]
      });
      clearTimeout(avisa);
      avisa = setTimeout(() => {
        passo();
        lista(1);
        listaB(1);
        pinta();
      }, 80);
    } catch {
      denovo(TIR, 't', nome);
    }
  };
  const pinT = v => {
    const a = v.a,
      k = a.n > 1 ? tq % a.n : 0;
    if (k === v.e._q && v.e._a === a) return;
    v.e._q = k;
    v.e._a = a;
    const c = v.e._c ??= v.e.getContext('2d');
    c.clearRect(0, 0, a.w, a.h);
    c.drawImage(a.cv, k * a.w, 0, a.w, a.h, 0, 0, a.w, a.h);
  };
  const bate = () => {
    if (document.hidden) return;
    tq++;
    vivos.forEach(pinT);
  };
  const anima = () => {
    if (document.hidden) return;
    const on = ani && true && true && !q('.modal:not(.hidden)'),
      L = [],
      R = host?.getBoundingClientRect(),
      ve = (e, R) => {
        const r = e.getBoundingClientRect();
        return r.width && r.bottom > R.top && r.top < R.bottom;
      };
    if (host) for (const e of host.querySelectorAll('.tira')) {
      const a = TIR.get(e.dataset.n);
      if (!a) continue;
      const v = {
        e,
        a
      };
      if (e._a !== a) pinT(v);
      if (on && a.n > 1 && ve(e, R)) L.push(v);
    }
    vivos = L;
    L.forEach(pinT);
    if (L.length && !relA) relA = setInterval(bate, 220);else if (!L.length && relA) {
      clearInterval(relA);
      relA = 0;
    }
  };
  const pk = (nome, px, c = '', pede = 1) => {
    if (pede && !SP.has(nome)) {
      SP.set(nome, null);
      busca(nome);
    }
    const s = SP.get(nome),
      e = s ? Math.min(px / s.w, px / s.h, px > 110 ? 3 : px > 70 ? 2 : px > 40 ? 1.6 : 1.3) : 0;
    if (c === 'vivo' && ani) {
      if (!TIR.has(nome)) {
        TIR.set(nome, null);
        tira(nome);
      }
      const a = s && TIR.get(nome);
      if (a) {
        const w = Math.round(a.w * e),
          h = Math.round(a.h * e);
        return `<span class="pk" style="width:${px}px;height:${px}px"><canvas class="tira" width="${a.w}" height="${a.h}" data-k="t${a.no}-${w}" data-n="${x(nome)}" style="width:${w}px;height:${h}px;margin:${a.m.map(v => -r1(v * e) + 'px').join(' ')}"></canvas></span>`;
      }
    }
    return `<span class="pk ${c}" style="width:${px}px;height:${px}px">${s ? `<img src="${s.u}" alt="" width="${Math.round(s.w * e)}" height="${Math.round(s.h * e)}">` : ic('bola', 'vago')}</span>`;
  };
  // Rosto: recorte da parte de cima do desenho, centrado onde há mais pokémon ali. Ocupa a largura do cartão inteira.
  const lerCopia = c => {
    const b = document.createElement('canvas');
    b.width = c.width;
    b.height = c.height;
    const g = b.getContext('2d', { willReadFrequently: true });
    g.drawImage(c, 0, 0);
    return g;
  };
  const ROS=new Map,cara=(nome,s)=>{let r=ROS.get(nome);if(r)return r;const im=s.cv,w=s.w,h=s.h,d=lerCopia(im).getImageData(0,0,w,h).data,al=Math.max(1,Math.round(h*.42)),C=new Array(w).fill(0);let t=0;
      for(let j=0;j<al;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>8){C[i]++;t++}let a=0,m=w/2;for(let i=0;i<w;i++){a+=C[i];if(a>=t/2){m=i+.5;break}}const c=Math.min(Math.max(h*FZ,w*.56,17),Math.max(w,h));r={m,c};ROS.set(nome,r);return r},FZ=.57,
    // Os números vão para o CSS, que escolhe pelo tamanho real do cartão: rosto (só onde cabe sem estourar o pixel) ou o pokémon inteiro.
    pkR=(nome,M)=>{const v=pk(nome,64,'vivo'),s=SP.get(nome);if(!s?.cv)return`<span class="ros rvz">${v}</span>`;const{m,c}=cara(nome,s),a=ani&&TIR.get(nome),[W,H,X,Y]=a?[a.w,a.h,a.m[3],a.m[0]]:[s.w,s.h,0,0],st=`--w:${W};--h:${H};--l:${r1(X+m)};--t:${Y};--c:${r1(c)};--x:${X+s.w/2};--b:${Y+s.h};--mw:${M[0]};--mh:${M[1]};--dpr:${window.devicePixelRatio||1}`;
      return`<span class="ros"><span class="pk">${a?`<canvas class="tira" width="${W}" height="${H}" data-k="r${a.no}" data-n="${x(nome)}" style="${st}"></canvas>`:`<img src="${s.u}" alt="" style="${st}">`}</span></span>`};
  const NT = {
    NORMAL: 'Normal',
    FIRE: 'Fogo',
    WATER: 'Água',
    GRASS: 'Planta',
    ELECTRIC: 'Elétrico',
    ICE: 'Gelo',
    FIGHTING: 'Lutador',
    POISON: 'Veneno',
    GROUND: 'Terra',
    FLYING: 'Voador',
    PSYCHIC: 'Psíquico',
    BUG: 'Inseto',
    ROCK: 'Pedra',
    GHOST: 'Fantasma',
    DRAGON: 'Dragão',
    DARK: 'Sombrio',
    STEEL: 'Aço',
    FAIRY: 'Fada'
  };
  const CT = {
    NORMAL: '#6b6b52',
    FIRE: '#b8430f',
    WATER: '#2a62b8',
    GRASS: '#37752a',
    ELECTRIC: '#806200',
    ICE: '#1f7276',
    FIGHTING: '#9c2a26',
    POISON: '#823a86',
    GROUND: '#86612a',
    FLYING: '#5a62a8',
    PSYCHIC: '#b8305f',
    BUG: '#5f6e12',
    ROCK: '#6f6130',
    GHOST: '#584a7e',
    DRAGON: '#5230c0',
    DARK: '#5f4a3a',
    STEEL: '#56637a',
    FAIRY: '#a3407c'
  };
  const RG = {
    kanto: 'Kanto',
    johto: 'Johto',
    hoenn: 'Hoenn',
    sinnoh: 'Sinnoh',
    unova: 'Unova',
    kalos: 'Kalos',
    alola: 'Alola',
    galar: 'Galar',
    paldea: 'Paldea',
    outland: 'Outland'
  };
  const tps = n => {
    const a = TP[n] || TP[n.replace(/^\S+ /, '')];
    if (a?.length) return a;
    const h = CA?.L?.find(l => l[0] === n);
    return h ? h[5].map(i => CA.tp[i]) : [];
  };
  const selos = (t, nome) => t.length ? `<span class="tps">${t.map(a => `<i style="background:${CT[a] || '#556'}"><img src="/img/tipos/${x(a.toLowerCase())}.svg" alt="${nome ? '' : x(NT[a] || a)}" width="11" height="11">${nome ? x(NT[a] || a) : ''}</i>`).join('')}</span>` : '';
  const corT = t => t[0] ? `var(--t-${t[0]})` : 'var(--p-linha)';
  let ACORD = Date.now(),
    UT = ACORD;
  const pulso = () => {
    const ag = Date.now();
    if (ag - UT > 3e5) ACORD = ag;
    UT = ag;
    if (document.hidden) try {
      const p = js(() => lerP());
      if (p?.conta) ritmoAgora(p, null);
    } catch {}
  }; // buraco de mais de 5 min sem relógio = o PC dormiu (aba escondida segue batendo)
  clearInterval(AMB.__pkpPulso);
  AMB.__pkpPulso = setInterval(pulso, 3e4);
  const velho = (t, prazo, car) => {
      const ag = Date.now(),
        s = (ag - t) / 1e3;
      return t > 0 && ag - t > prazo && ag - ACORD >= car ? `de ${s < 5400 ? `${Math.round(s / 60)} min` : s < 172800 ? `${Math.round(s / 3600)} h` : `${Math.round(s / 86400)} dias`} atrás` : '';
    },
    lidoT = d => 0,
    vLido = d => velho(lidoT(d), 12e5, 12e5),
    chipV = d => vLido(d) ? `<span class="vh">${vLido(d)}</span>` : '',
    dcL = d => lidoT(d) ? dc(`Lido do jogo\n${hora(lidoT(d))}${vLido(d) ? '\nDado velho: as datas podem estar erradas' : ''}`) : '';
  let D = le('pkp-dados', null),
    CA = le('pkp-cacas', null),
    TP = le('pkp-tipos', {}),
    ROT = le('pkp-rotulos', {}),
    HI = le('pkp-hist', {}),
    host = null,
    barra = null,
    dica = null,
    alvoDica = null,
    rel = 0,
    aba = le('pkp-aba', le('pkp-cofre', false) ? 'jogo' : 'geral'),
    tema = (t => t === 'dia' || t === 'jogo' ? t : 'noite')(le('pkp-tema', 'noite')),
    ro = null,
    roT = 0,
    obs = null,
    obsT = 0,
    ach = le('pkp-achados', []),
    MF = {
      o: 'xp',
      r: '',
      f: false,
      ...le('pkp-mapas', {})
    },
    busq = '',
    ant = {},
    nivelAg = 0,
    cacaAg = '';
  const K = 'html[data-pkp-on][data-pkp-tema]:not(.mobile)';
  const css = `
/* Três temas, uma estrutura só: tudo abaixo usa estas cores. noite = Escuro (o que abre para quem nunca escolheu); dia = Claro; jogo = Padrão, com o vinho, o roxo e o dourado do próprio jogo. */
html[data-pkp-tema=noite]{--p-tela:#090e1a;--p-fundo:#10182b;--p-card:#17213a;--p-alto:#223050;--p-linha:#2c3c60;--p-fio:#22304f;--p-poco:#0f1829;--p-item:#1f2b48;--p-ativo:#1d2b4a;--p-ativof:#3c5486;--p-sel:#2c3c60;--p-selt:#eef3ff;--p-txt:#eef3ff;--p-txt2:#dbe4fa;--p-dim:#a7b6d6;--p-xp:#6cc6ff;--p-ok:#6fe0a2;--p-ouro:#ffd268;--p-roxo:#bda6ff;--p-ruim:#ff9088;--p-av:#ffbd5e;--p-avf:#3a2a12;--p-avt:#ffe7c2;--p-tri:#0b1122;--p-tri2:#0005;--p-ceu:#0c1428;--p-som:none;--p-bot:var(--p-card);--p-both:var(--p-alto);--p-bott:var(--p-txt2);--p-botf:var(--p-linha);--p-mold:inset 0 0 0 1px var(--p-fio)}
html[data-pkp-tema=jogo]{--p-tela:#1c2557;--p-fundo:#5b2e3a;--p-card:#3a1f2a;--p-alto:#54303e;--p-linha:#80505a;--p-fio:#6d3d49;--p-poco:#2b161f;--p-item:#4a2936;--p-ativo:#5d3a2a;--p-ativof:#e2a93f;--p-sel:#ffd166;--p-selt:#33101a;--p-txt:#fff6ef;--p-txt2:#ffe9dc;--p-dim:#e2c0b4;--p-xp:#7ccbff;--p-ok:#7fe3a5;--p-ouro:#ffd166;--p-roxo:#dcaeff;--p-ruim:#ffa498;--p-av:#ffbd5e;--p-avf:#4b2b14;--p-avt:#ffe7c2;--p-tri:#1f0f17;--p-tri2:#0005;--p-ceu:#2c2a5e;--p-som:none;--p-bot:linear-gradient(#8a4ea6,#733a90);--p-both:linear-gradient(#9c5cb8,#84479f);--p-bott:#fff;--p-botf:#c98ad0;--p-mold:inset 0 0 0 1px #2a0a12,inset 0 0 0 3px #e0a070}
html[data-pkp-tema=dia]{--p-tela:#b9cfee;--p-fundo:#eaf0f9;--p-card:#ffffff;--p-alto:#e9eff9;--p-linha:#cbd6e8;--p-fio:#d3ddec;--p-poco:#eef3fa;--p-item:#f1f5fb;--p-ativo:#fff8dc;--p-ativof:#e3b21c;--p-sel:#ffd84d;--p-selt:#1b2338;--p-txt:#1b2338;--p-txt2:#2a3550;--p-dim:#52607e;--p-xp:#1a6fc4;--p-ok:#136d3c;--p-ouro:#8a5b00;--p-roxo:#6a45c4;--p-ruim:#bf352b;--p-av:#a35400;--p-avf:#fff3d6;--p-avt:#5c3500;--p-tri:#d6dfec;--p-tri2:#1b23381f;--p-ceu:#f3f8ff;--p-sx:#fff;--p-som:0 1px 2px #1b233814,0 2px 8px #1b23380f;--p-bot:var(--p-card);--p-both:var(--p-alto);--p-bott:var(--p-txt2);--p-botf:var(--p-linha);--p-mold:inset 0 0 0 1px #fff,0 2px 10px #1b23381f}
#pkp,#pkp-barra,#pkp-dica{font-family:Barlow,"Segoe UI",system-ui,sans-serif;font-weight:500;color:var(--p-txt);text-shadow:none;letter-spacing:0}
html[data-pkp-on][data-pkp-tema]:not(.mobile){color-scheme:dark;--xadrez-esc:#080c17;--xadrez-clr:#0c1221;--mad-linha:#060a14;--mad-luz:#3a4c78;--mad-luz2:#2b3a5e;--mad:#17213a;--mad-esc:#111a2f;--mad-quente:#1d2947;--mad-base:#090e1b;
 --rx-luz:#9db1f2;--rx-esc:#27346f;--rx:#3a4c9b;--rx-clr:#4b60b8;--rx-rosa:#8fb0ff;--vao:#0d1426;--vao2:#141d34;--vao-luz:#22304f;--sobre-mad:#e9effc;--sobre-mad-dim:#abb9d8;--vao-dim:#8d9dc0;--barra-vazia:#070b16;--verde:#5fd693;--vermelho:#d8574a;--laranja:#f0a03c}
html[data-pkp-on][data-pkp-tema=dia]:not(.mobile){--xadrez-esc:#b2c9ea;--xadrez-clr:#bcd2f0}
html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile){--xadrez-esc:#1c2557;--xadrez-clr:#202a61;--mad-linha:#2a0a12;--mad-luz:#e0a070;--mad-luz2:#b97a52;--mad:#5b2e3a;--mad-esc:#48222d;--mad-quente:#743f38;--mad-base:#2e101a;--rx-luz:#e9c2ef;--rx-esc:#55266f;--rx:#7d4298;--rx-clr:#9654b0;--rx-rosa:#d98ac0;--vao:#2b161f;--vao2:#3a1f2a;--vao-luz:#54303e;--sobre-mad:#fff6ef;--sobre-mad-dim:#e8cabd;--vao-dim:#cfaeae;--barra-vazia:#1a0c12;--ouro-luz:#ffd166}
html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.app,.idiomas){color-scheme:light;--mad-linha:#cbd6e8;--mad-luz:#fff;--mad-luz2:#dfe7f3;--mad:#fff;--mad-esc:#eaf0f9;--mad-quente:#eaf0f9;--mad-base:transparent;--rx-luz:#3b4f9e;--rx-esc:#dfe6fb;--rx:#5a70c8;--rx-clr:#6f84d6;--rx-rosa:#3f5bb5;--vao:#fff;--vao2:#f1f5fb;--vao-luz:#e3eaf5;--sobre-mad:#1b2338;--sobre-mad-dim:#52607e;--vao-dim:#52607e;--barra-vazia:#d6dfec;--verde:#2f9e60;--vermelho:#c9392e;--laranja:#b86a00;--xp:#1a6fc4;--xp-luz:#1a6fc4;--ouro-luz:#8a5b00}
html[data-pkp-aberto] :is(#eco-placar .eco-kpis,#eco-achados,#eco-dia),html[data-pkp-aberto=tudo] :is(#eco-capturas,#eco-cofre){visibility:hidden}:is(html[data-pkp-aberto=tudo] #eco-capturas,html[data-pkp-esc]) .capturas-linhas{content-visibility:hidden}
/* cofre: selo desenhado em cima do item ou pokémon (Vender, Guardar, Parado); não recebe clique */
html[data-pkp-aberto] #eco-cofre :is(.eco-item,.eco-pk){position:relative}html[data-pkp-aberto] #eco-cofre :is(.eco-item,.eco-pk)[data-pkp-v]::before{content:attr(data-pkp-v);position:absolute;left:1px;top:1px;z-index:2;pointer-events:none;white-space:nowrap;font:700 9px/12px Barlow,"Segoe UI",sans-serif;padding:0 4px;border-radius:4px;background:#4a5670;color:#fff;text-shadow:none}
html[data-pkp-aberto] #eco-cofre :is(.eco-item,.eco-pk)[data-pkp-v=Vender]::before{background-color:#1f8f55}html[data-pkp-aberto] #eco-cofre :is(.eco-item,.eco-pk)[data-pkp-v=Parado]::before{background-color:#f2b430;color:#201800}
html[data-pkp-aberto] #eco-cofre :is(.eco-item,.eco-pk)[data-pkp-p]::before{content:attr(data-pkp-v) " " attr(data-pkp-p);padding:0 11px 0 3px;background-image:url(/img/moeda-gema.png);background-position:right 2px center;background-size:9px;background-repeat:no-repeat}
#pkp .c.achado.tem-par{display:flex;flex-direction:column}#pkp .c.achado.tem-par>.acd{flex:none}#pkp .cofp{flex:none;display:flex;align-items:center;gap:6px;flex-wrap:nowrap;height:26px;overflow:hidden;margin-top:4px;font-size:12px;font-weight:600}#pkp .cofp>b{color:var(--p-av)}#pkp .cofp>span{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}#pkp .cofp img{width:13px;height:13px;object-fit:contain}#pkp .cofp>span>:first-child{width:22px;height:22px}
/* coluna direita recolhida: sai da vista mas continua montada e atualizando */
/* Automações e Chat do jogo: botões no menu de cima; a coluna da direita sai e o chat abre em janela no centro */
@media (min-width:1101px){html[data-pkp-jan]:not(.mobile,.modo-imersivo) .app{--col-dir:0px;grid-template-columns:calc(288px*var(--pkp-zl,1)) minmax(0,1fr);transition:none}html[data-pkp-jan]:not(.mobile,.modo-imersivo) .col.dir{position:fixed;left:0;top:0;width:0;height:0;padding:0;overflow:visible}html[data-pkp-jan]:not(.mobile,.modo-imersivo) .palco-moldura{margin-right:0!important}html[data-pkp-jan] .menu-topo>#p-auto#p-auto{all:unset;position:relative;flex:1 1 auto;min-width:0;max-width:190px;height:62px;display:flex;cursor:pointer}html[data-pkp-jan] .menu-topo>#p-auto#p-auto::before,html[data-pkp-jan] .menu-topo>#p-auto#p-auto::after,html[data-pkp-jan] .menu-topo>#p-auto#p-auto>#auto-corpo,html[data-pkp-jan] .menu-topo #btn-auto-toggle,html[data-pkp-jan] .menu-topo>#p-auto#p-auto h3>span:first-child{display:none!important}html[data-pkp-jan] .menu-topo>#p-auto#p-auto .painel-cab{all:unset;display:flex;flex:1;min-width:0}html[data-pkp-jan] .menu-topo>#p-auto#p-auto h3{all:unset;pointer-events:none}html[data-pkp-jan] .menu-topo #btn-auto-abrir{display:flex!important;flex:1 1 auto;width:auto;max-width:none;margin:0}html[data-pkp-jan] .menu-topo :is(#btn-auto-abrir,#pkp-bchat) svg{flex:none;width:20px;height:20px}html[data-pkp-jan] .menu-topo #btn-auto-abrir::after{content:"Automações"}html[data-pkp-jan] .menu-topo #pkp-bchat{position:relative}html[data-pkp-jan] .menu-topo #auto-cnt,#pkp-bchat i{position:absolute;z-index:2;right:5px;top:4px;padding:1px 5px;border-radius:9px;font:700 10.5px/14px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);background:var(--p-alto);text-shadow:none}#pkp-bchat i:empty{display:none}#pkp-bchat i{background:#7a4fb5;color:#fff}html[data-pkp-jan] .menu-topo>#p-auto#p-auto[data-pkp-al] #auto-cnt{background:var(--p-av);color:#1c1300}html[data-pkp-jan] .col.dir>#p-chat{display:none}html[data-pkp-jan=chat] .col.dir>#p-chat{display:flex!important;position:fixed;z-index:39;left:50%;top:50%;transform:translate(-50%,-50%);width:min(620px,calc(100% - 40px));height:min(720px,calc(100% - 60px));margin:0;box-sizing:border-box;box-shadow:0 24px 70px #000c}html[data-pkp-jan=chat] .col.dir{z-index:39!important}html[data-pkp-jan=chat] #chat-ignorados-btn{font-size:0!important}html[data-pkp-jan=chat] #chat-ignorados-btn>*{display:none}html[data-pkp-jan=chat] #chat-ignorados-btn::before{content:"🚫";font-size:12px}#pkp-jan{display:none}html[data-pkp-jan=chat] #pkp-jan{display:block;position:fixed;inset:0;z-index:38;background:#0009}html[data-pkp-jan=chat] #btn-chat-toggle{display:grid;place-items:center;border-radius:6px}html[data-pkp-jan=chat] #btn-chat-toggle>*{display:none!important}html[data-pkp-jan=chat] #btn-chat-toggle::after{content:"×";font:700 20px/1 Barlow,"Segoe UI",sans-serif}}
/* Menu de cima: baixo e só com ícones; com o mouse ou o teclado cresce por cima do painel até o tamanho do jogo, e o nome do botão aparece.
   A caixa dele nunca muda de altura: o jogo observa essa altura e recalcularia a página a cada quadro. Só o fundo (::after) e o recorte dos botões animam. Vale mesmo com os efeitos do Windows desligados: pedido do usuário. */
@media (min-width:1101px) and (hover:hover){html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo{z-index:6;box-sizing:border-box;height:52px;padding:5px 8px;align-items:flex-start;background:none!important;box-shadow:none!important;overflow:visible}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo::after{content:"";position:absolute;z-index:-1;left:0;right:0;top:0;height:52px;border-radius:12px;background:var(--p-fundo);box-shadow:var(--p-mold);transition:height .3s cubic-bezier(.22,.8,.3,1)!important;pointer-events:none}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo:is(:hover,[data-pkp-fv])::after{height:82px}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo>button,html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo>#p-auto#p-auto{flex:1 1 0!important;height:67px}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo>#p-auto#p-auto{flex-basis:6px!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo #btn-auto-abrir{height:100%;background:var(--p-bot)!important;color:var(--p-bott)!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button:not(#btn-auto-toggle){clip-path:inset(0 0 25px 0 round 9px);transition:clip-path .3s cubic-bezier(.22,.8,.3,1),background-color .2s!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo:is(:hover,[data-pkp-fv]) button:not(#btn-auto-toggle){clip-path:inset(0 0 0 0 round 9px)}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo #btn-auto-abrir:hover{background:var(--p-both)!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button:not(#btn-auto-toggle){flex-direction:column;justify-content:flex-start;gap:7px;padding:9px 3px 0;font-size:12px}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button:not(#btn-auto-toggle)>:first-child{width:24px!important;height:24px!important;margin:0}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button:not(#btn-auto-toggle)>:first-child>img{width:100%!important;height:100%!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button:not(#btn-auto-toggle)>:first-child{transform:none;transition:transform .3s cubic-bezier(.22,.8,.3,1)!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo:is(:hover,[data-pkp-fv]) button:not(#btn-auto-toggle)>:first-child{transform:translateY(2px)}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button>span,html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo #btn-auto-abrir::after{opacity:0;transform:translateY(8px);transition:opacity .24s ease,transform .3s cubic-bezier(.22,.8,.3,1)!important}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo button:not(#btn-auto-toggle):is(:hover,:focus-visible)>:first-child{transform:translateY(2px) scale(1.25)}html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo:is(:hover,[data-pkp-fv]) button>span,html[data-pkp-jan][data-pkp-on]:not(.mobile) .menu-topo:is(:hover,[data-pkp-fv]) #btn-auto-abrir::after{opacity:1;transform:translateY(2px)}}
@media (min-width:1101px) and (max-width:1640px){html[data-pkp-jan] .menu-topo #btn-auto-abrir::after{content:"Auto"}}
/* coluna esquerda: sem o quadro Em campo (os dois botões dele passam para o cabeçalho da Equipe), Equipe inteira e só o Sair no rodapé */
html[data-pkp-on]:not(.mobile) .col.esq{gap:10px;padding-bottom:38px}
html[data-pkp-on]:not(.mobile) #p-ativo{position:relative;z-index:2;box-sizing:border-box;height:49px;min-height:0;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;padding:49px 15px 0;margin:0 0 -59px;pointer-events:none;background:none;box-shadow:none;overflow:visible}html[data-pkp-on]:not(.mobile) #p-ativo :is(h3,#ativo-card){display:none}html[data-pkp-on]:not(.mobile) #p-ativo .painel-cab{position:absolute;top:13px;right:49px;margin:0;gap:6px}html[data-pkp-on]:not(.mobile) #p-ativo .painel-cab button{width:28px;height:28px}
/* o que o jogo põe no quadro Em campo só em certas contas (Evoluir, Mega Evoluir, casas em uso): linha própria, abaixo do cabeçalho da Equipe */
html[data-pkp-on]:not(.mobile) #p-ativo>*{pointer-events:auto}html[data-pkp-on]:not(.mobile) #p-ativo>.eq-casas{flex:0 0 100%;margin:0}html[data-pkp-on]:not(.mobile) .painel-cab-equipe{margin-bottom:var(--pkp-ev,0px)}html[data-pkp-on]:not(.mobile) #p-ativo>.btn-evoluir{--cor:var(--p-roxo);flex:1 1 0;min-width:0;width:auto;height:30px;margin:0;padding:0 8px;border-radius:8px;background:color-mix(in srgb,var(--cor) 16%,var(--p-card));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--cor) 60%,transparent);color:var(--p-txt);text-shadow:none;font:700 13px/1 Barlow,"Segoe UI",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html[data-pkp-on]:not(.mobile) #p-ativo>.btn-evoluir.hidden{display:none}html[data-pkp-on]:not(.mobile) #p-ativo>.btn-mega{--cor:var(--p-ouro)}html[data-pkp-on]:not(.mobile) #p-ativo>.btn-evoluir:hover{filter:none;background:color-mix(in srgb,var(--cor) 30%,var(--p-card))}html[data-pkp-on]:not(.mobile) #p-ativo>.btn-evoluir:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}
html[data-pkp-on]:not(.mobile) :is(.tr-quadro,.tr-guild,.tr-retrato){height:43px}html[data-pkp-on]:not(.mobile) .tr-ativo{padding-top:2px;padding-bottom:2px}html[data-pkp-on]:not(.mobile) #time .eq-linha{padding-top:3px;padding-bottom:3px}
html[data-pkp-on]:not(.mobile) #time .eq-linha.ativo::after{content:"em campo";position:absolute;right:8px;top:-6px;left:auto;bottom:auto;width:auto;height:auto;padding:1px 6px;border-radius:7px;background:#26804e;color:#fff;font-size:11px;font-weight:700}
html[data-pkp-on]:not(.mobile) #time .ativo :is(.mini-hp,.mini-xp){position:relative;height:14px;border-radius:4px;margin-top:3px}html[data-pkp-on]:not(.mobile) #time .ativo :is(.mini-hp,.mini-xp)::after{position:absolute;inset:0;display:grid;place-items:center;font:700 11px/1 Barlow,"Segoe UI",sans-serif;color:#fff;text-shadow:0 1px 2px #000;font-variant-numeric:tabular-nums}html[data-pkp-on]:not(.mobile) #time .ativo .mini-hp::after{content:var(--pkp-hp,"")}html[data-pkp-on]:not(.mobile) #time .ativo .mini-xp::after{content:var(--pkp-xp,"")}html[data-pkp-on]:not(.mobile) #time .ativo .mini-hp i{background:#26804e}html[data-pkp-on]:not(.mobile) #time .ativo .mini-hp.baixo i{background:#b03f35}html[data-pkp-on]:not(.mobile) #time .ativo .mini-xp i{background:#2a6ba5}
html[data-pkp-on]:not(.mobile) #app:not(.hidden)~.idiomas{width:auto;padding:0;background:none;box-shadow:none}html[data-pkp-on]:not(.mobile) #app:not(.hidden)~.idiomas>:not(#btn-sair){display:none}html[data-pkp-on]:not(.mobile) #app:not(.hidden)~#btn-sair{width:auto;padding:0 8px;display:flex;align-items:center;gap:6px}html[data-pkp-on]:not(.mobile) #btn-sair:is(:hover,:focus-visible)::after{content:"Sair";font:600 12px Barlow,"Segoe UI",sans-serif}
/* As peças do jogo no mesmo desenho do painel (chapado, uma linha fina, Barlow), nos dois temas e com a cena ligada ou não. A cor vem só das paletas acima. */
${K} :is(.app,.idiomas) :not(.barra *,svg,svg *){font-family:Barlow,"Segoe UI",system-ui,sans-serif;letter-spacing:0;text-shadow:none}
#pkp-cls{cursor:help}#pkp-cls:focus-visible{outline:2px solid #6cc6ff;outline-offset:4px;border-radius:6px}
#pkp-cls-b{position:fixed;z-index:99999;width:316px;box-sizing:border-box;padding:14px;border-radius:12px;background:var(--p-card,#17213a);color:var(--p-txt,#eef3ff);box-shadow:0 0 0 1px var(--p-linha,#2c3c60),0 12px 32px #000b;font:500 13px/1.35 Barlow,"Segoe UI",sans-serif;letter-spacing:0;text-shadow:none;text-align:left;pointer-events:none;--ok:var(--p-ok,#6fe0a2);--av:var(--p-av,#ffbd5e);--ru:var(--p-ruim,#ff9088)}#pkp-cls-b *{box-sizing:border-box}#pkp-cls-b p{margin:0}#pkp-cls-b b{font-weight:700}#pkp-cls-b em{font-style:normal}
#pkp-cls-b .t{display:flex;align-items:center;gap:11px}#pkp-cls-b .pk{display:grid;place-items:center;flex:none}#pkp-cls-b .pk *{image-rendering:pixelated}#pkp-cls-b .t>div{min-width:0;flex:1;display:flex;align-items:center;justify-content:space-between;gap:8px}#pkp-cls-b .t>div>b{font-size:17px;line-height:1.15}#pkp-cls-b .s{display:inline-flex;align-items:center;gap:5px;flex:none;padding:4px 10px 4px 8px;border-radius:7px;color:#1b1206;background:#f0b849}#pkp-cls-b .s.ok{background:#5fd39a}#pkp-cls-b .s.ruim{background:#f0837c}#pkp-cls-b .s svg{width:11px;height:11px}#pkp-cls-b .s b::first-letter{text-transform:uppercase}
#pkp-cls-b .q{font-size:15px;margin-top:10px}#pkp-cls-b .q .ok{color:var(--ok)}#pkp-cls-b .q .av1{color:var(--av)}#pkp-cls-b .q .ruim{color:var(--ru)}#pkp-cls-b .f{margin-top:3px;color:var(--p-dim,#a7b6d6)}#pkp-cls-b .f b{color:var(--p-txt,#eef3ff)}
#pkp-cls-b .l{display:grid;gap:11px;margin-top:13px}#pkp-cls-b .l>div{--c:var(--av)}#pkp-cls-b .l>.ok{--c:var(--ok)}#pkp-cls-b .l>.ruim{--c:var(--ru)}#pkp-cls-b .l p,#pkp-cls-b .w p{display:flex;align-items:center;gap:7px}#pkp-cls-b .l em{margin-left:auto;font-weight:700;color:var(--c)}#pkp-cls-b .im{padding:1px 7px;border-radius:8px;font-size:11.5px;font-weight:600;color:var(--p-txt,#eef3ff);background:var(--p-linha,#2c3c60)}#pkp-cls-b i{position:relative;display:block;height:7px;margin-top:5px;border-radius:4px;background:var(--p-tri,#0b1122)}#pkp-cls-b u{display:block;height:100%;border-radius:4px;background:var(--c);text-decoration:none}#pkp-cls-b i s{position:absolute;left:50%;top:-3px;bottom:-3px}#pkp-cls-b s{width:2px;height:13px;border-radius:1px;background:var(--p-txt,#eef3ff);text-decoration:none}#pkp-cls-b i s{height:auto}#pkp-cls-b .l .g{gap:6px;margin-top:-4px;font-size:12px;color:var(--p-dim,#a7b6d6)}
#pkp-cls-b .pfx{margin-top:13px;padding:10px 11px;border-radius:9px;background:var(--p-avf,#3a2a12);color:var(--p-avt,#ffe7c2);--c:var(--av)}#pkp-cls-b .pfx .h{color:var(--av)}#pkp-cls-b .w{margin-top:7px}#pkp-cls-b .w em{margin-left:auto;font-weight:700;white-space:nowrap}#pkp-cls-b .w small{font-size:12px;font-weight:500}#pkp-cls-b .w .r{margin-top:5px;font-size:12.5px}#pkp-cls-b .mt{margin-top:13px;--c:var(--ru)}#pkp-cls-b .mt>div{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-top:7px}#pkp-cls-b .mt>div>span{display:flex;flex-wrap:wrap;gap:5px}#pkp-cls-b .ti{display:inline-flex;align-items:center;gap:4px;height:21px;padding:0 8px 0 6px;border-radius:6px;font-size:12.5px;font-weight:600;color:#fff;text-shadow:0 1px 1px #0008}#pkp-cls-b .ti img{display:block}#pkp-cls-b .mt em{flex:none;font-weight:700;line-height:21px}#pkp-cls-b .mt .mx em{color:var(--ru)}#pkp-cls-b .mt small{font-size:12px;font-weight:500}#pkp-cls-b .n{margin-top:12px;font-size:12px;color:var(--p-dim,#a7b6d6)}
#pkp-cls .fu,#pkp-cls .pf{flex:1 0 100%}#pkp-cls .fu{opacity:.85}#pkp-cls .pf{color:#f0b849}html[data-pkp-tema=dia] #pkp-cls .pf{color:#8a5a00}#pkp-cls{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:8px 0 2px;font:500 12.5px/1.2 Barlow,"Segoe UI",sans-serif}#pkp-cls .s{display:inline-flex;align-items:center;gap:5px;padding:4px 10px 4px 8px;border-radius:7px;color:#1b1206;background:var(--c)}#pkp-cls .s b{font-weight:700;font-size:13px}#pkp-cls .s b::first-letter{text-transform:uppercase}#pkp-cls svg{width:11px;height:11px}#pkp-cls .b{display:grid;grid-template-columns:auto auto;gap:3px 8px;align-items:baseline;min-width:104px}#pkp-cls small{font-size:12px;opacity:.85}#pkp-cls .b b{justify-self:end;font-weight:700;color:var(--c)}#pkp-cls i{grid-row:2;grid-column:1/-1;height:4px;border-radius:2px;background:#0006;overflow:hidden}#pkp-cls u{display:block;height:100%;border-radius:2px;background:var(--c)}#pkp-cls .ok{--c:#5fd39a}#pkp-cls .av1{--c:#f0b849}#pkp-cls .ruim{--c:#f0837c}html[data-pkp-tema=dia] #pkp-cls .b.ok{--c:#1d7a4b}html[data-pkp-tema=dia] #pkp-cls .b.av1{--c:#8a5a00}html[data-pkp-tema=dia] #pkp-cls .b.ruim{--c:#b3362e}html[data-pkp-tema=dia] #pkp-cls i{background:#0002}#pkp-cls{gap:7px 10px}#pkp-cls .fu{order:1;flex:1 1 calc(100% - 118px);min-width:0}#pkp-cls .b{order:2;flex:1 1 auto;min-width:0;gap:3px 6px}#pkp-cls .pf{order:3}
#pkp-menu{position:fixed;z-index:2147483000;min-width:252px;padding:5px;border-radius:10px;background:var(--p-card,#1d1524);color:var(--p-txt,#f3ecf7);box-shadow:0 0 0 1px color-mix(in srgb,var(--p-txt,#fff) 22%,transparent),0 14px 34px #000a;font:500 13.5px/1.25 Barlow,"Segoe UI",sans-serif}#pkp-menu p{display:flex;justify-content:space-between;gap:14px;margin:0;padding:5px 9px 7px;font-size:12.5px;color:var(--p-dim,#cdbfd9)}#pkp-menu p b{color:var(--p-txt,#f3ecf7);font-weight:700}#pkp-menu button{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:9px;padding:8px 9px;border-radius:7px;cursor:pointer}#pkp-menu button:is(:hover,:focus-visible){background:color-mix(in srgb,var(--p-txt,#fff) 11%,transparent)}#pkp-menu button:disabled{cursor:default;opacity:.6;background:none}#pkp-menu button svg{flex:none;width:15px;height:15px}#pkp-menu small{margin-left:auto;padding-left:12px;font-size:12px;color:var(--p-dim,#cdbfd9)}#pkp-menu button.ok{color:var(--p-ok,#5fd39a)}
/* Automações na Config e Chat abaixo de Amigos: saem do menu de cima */
@media (min-width:1101px){html[data-pkp-jan] .menu-topo>#p-auto#p-auto{display:none!important}.tr-coluna-retrato #pkp-bchat{position:relative}.tr-coluna-retrato #pkp-bchat>span{display:none}.tr-coluna-retrato #pkp-bchat>svg{width:20px;height:20px}.tr-coluna-retrato #pkp-bchat i{right:-3px;top:-3px;font-style:normal}#btn-config[data-pkp-al]{position:relative}#btn-config[data-pkp-al]::after{content:"";position:absolute;right:2px;top:2px;width:9px;height:9px;border-radius:50%;background:var(--p-av)}#pkp-cfau{cursor:pointer;user-select:none}html[data-pkp-on]:not(.mobile) .modal-caixa[data-modal="configuracoes"]{height:min(600px,calc(100vh - 40px));max-height:calc(100vh - 40px)}html[data-pkp-on]:not(.mobile) .cfg-layout{min-height:0}html[data-pkp-on]:not(.mobile) .cfg-cats{min-height:0;overflow-y:auto;scrollbar-width:thin}@container cfg (min-width:520px) and (max-width:599px){html[data-pkp-on]:not(.mobile) .cfg-cats{grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:repeat(4,minmax(0,1fr))}}#pkp-cfrs .sw{margin-left:auto;flex:none;width:30px;height:16px;border-radius:9px;background:#0006;position:relative;transition:background .15s}#pkp-cfrs .sw::after{content:"";position:absolute;left:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .15s}#pkp-cfrs[aria-pressed=true] .sw{background:#3fbf7f}#pkp-cfrs[aria-pressed=true] .sw::after{transform:translateX(14px)}html[data-pkp-on]:not(.mobile) #btn-afiliados{display:none!important}html[data-pkp-on]:not(.mobile) #tr-gold-box{grid-column:1/-1}html[data-pkp-rs] #modal :is(.cm-preco.orb,#cm-gemas)[data-pkp-r]::after{content:attr(data-pkp-r);margin-left:5px;font-weight:600;font-size:.85em;white-space:nowrap;color:#5fd38d}html[data-pkp-rs] #tr-gemas-box[data-pkp-r] #tr-gemas{font-size:0}html[data-pkp-rs] #tr-gemas-box[data-pkp-r]::after{content:attr(data-pkp-r);font-weight:700;font-size:12px;white-space:nowrap;color:var(--p-ok)}html[data-pkp-on]:not(.mobile) .tr-guild{overflow:hidden}html[data-pkp-on]:not(.mobile) .tr-guild .gd-brasao{width:30px;height:30px}html[data-pkp-on]:not(.mobile) .tr-guild.tem-boost::before{right:3px;bottom:3px;left:auto;top:auto;width:16px;height:16px;background-size:contain}#pkp-cfau .n{margin-left:auto;padding:1px 6px;border-radius:9px;font-size:11.5px;background:#0005}#pkp-cfau .n.al{background:var(--p-av);color:#1c1300}
html[data-pkp-lado][data-pkp-jan=chat] #pkp-jan{display:none}html[data-pkp-lado][data-pkp-jan=chat] .col.dir{z-index:41!important}html[data-pkp-lado][data-pkp-jan=chat] #modal{box-sizing:border-box;padding-right:434px}html[data-pkp-lado][data-pkp-jan=chat] .col.dir>#p-chat{z-index:41;left:var(--pkp-lx,60%);top:var(--pkp-ly,60px);height:var(--pkp-lh,740px);width:420px;transform:none}}
${K} body{background:var(--p-tela)}
/* tema claro: onde o jogo escreve em branco fixo, a letra vira escura; sombra leve no lugar do contorno; a neve da festa ganha sombra para aparecer */
html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.tr-nick,.tr-lv b,.tr-moeda b,.tr-afiliado span,.tr-info b,.eco-tempo,.painel-ico-selo,.btn-painel-toggle:hover,.chat-min-btn:hover){color:var(--p-txt)}html[data-pkp-on][data-pkp-tema=dia].festa:not(.mobile) :is(.menu-topo,.palco-moldura,.menu-topo button)::before{filter:contrast(.18) brightness(1.7) sepia(.3) hue-rotate(178deg)}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.menu-topo button,.eq-linha:not(.ativo),.tr-quadro,.tr-guild,.tr-retrato,.tr-moeda,.tr-info,.tr-ativo,.bxp,.eco-relogio){box-shadow:var(--p-som)}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .tr-afiliado span{animation:none}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) #tr-diamantes{color:#1473b8}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .pl-colecao-marca{color:#b07a00}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .pl-ficha{color:var(--p-txt)}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .painel-ico-selo.selo-novas{color:#fff;background:#3b52a8}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.rodape-fan,.versao),html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .rodape-fan :is(a,span){color:#33415f;text-shadow:none;opacity:1}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.barra,#time .ativo :is(.mini-hp,.mini-xp)){background:#5f6e8e}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.cap-nome,.capturas-conta){color:var(--p-txt)}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) :is(.cap-nv,.cap-hora){color:var(--p-dim)}${K} :is(.cap-ordem.on,.eco-aba.on){color:var(--p-selt)}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .eco-aba.on .eco-aba-n{color:#fff;background:#3b52a8}html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile) .eco-aba.on .eco-aba-n{color:#fff;background:#733a90}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .eco-cat-mais{color:#12351a}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .cap-tag-vendido{background:#8a5b00;color:#fff}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .cap-novo{color:#3a2c00}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) #palco :is(.caido-quem,.caidos-titulo,.sessao-painel b,.sessao-painel h3,.golpe-dica-nome){color:var(--p-txt);text-shadow:none}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) #palco :is(.boss-vida-nome,.boss-vida-txt){text-shadow:none}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) #palco .caido-teto{color:var(--p-ok)}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .modal:not(.evo-cena){background-color:#0a1226b8}html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .cap-card.fora{opacity:.78}html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile) .cap-card.fora{opacity:.78}html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile) .pl-ficha{color:var(--p-dim)}html[data-pkp-on]:not(.mobile) .palco-moldura{margin-bottom:12px}html[data-pkp-on]:not(.mobile) .col.esq{padding-bottom:12px}html[data-pkp-on]:not(.mobile) .col.esq>#p-equipe{flex:1 0 auto}html[data-pkp-on]:not(.mobile) :is(.rodape-fan-jogo,.versao){bottom:3px}html[data-pkp-on]:not(.mobile) .tr-coluna-retrato #btn-sair{display:grid;place-items:center;width:54px;padding:0;margin:0}html[data-pkp-on]:not(.mobile) .tr-coluna-retrato>button{height:37px;min-height:0}html[data-pkp-on]:not(.mobile) .tr-coluna-retrato #btn-sair svg{width:22px;height:22px}html[data-pkp-on]:not(.mobile) .idiomas:not(:has(#btn-sair)){display:none}html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile) .rodape-fan{opacity:.8}html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile) .rodape-fan a{color:#e7b3e6}html[data-pkp-on][data-pkp-tema=jogo]:not(.mobile) .painel-ico-selo.selo-novas{background:#733a90}#pkp .c{box-shadow:var(--p-som)}
${K} :is(.painel,.menu-topo,.palco-moldura){background:var(--p-fundo);border-radius:12px;box-shadow:var(--p-mold)}${K} .palco{background:none;box-shadow:none}${K} .eco-painel{background:none;box-shadow:none;padding:6px}
${K} .painel h3{font-size:14px;text-transform:none;color:var(--p-txt)}
${K} .menu-topo button{background:var(--p-bot);box-shadow:none;border-radius:9px;font-size:13.5px;font-weight:600;color:var(--p-bott)}${K} .menu-topo button:hover{background:var(--p-both);filter:none}${K} .menu-topo button:active{transform:none;box-shadow:none}${K} .menu-topo button>:first-child{background:none;box-shadow:none}
${K} :is(.tr-quadro,.tr-guild,.tr-retrato,.tr-moeda,.tr-info,.eq-linha,.auto-chip,.btn-painel-toggle,.btn-compartilhar-pk,.chat-canais button,.pl-ficha){background:var(--p-card);box-shadow:none;border-radius:8px}${K} :is(.tr-quadro,.tr-guild,.auto-chip,.btn-painel-toggle,.btn-compartilhar-pk,.pl-ficha):hover{background:var(--p-alto);filter:none}${K} .auto-chip.on{box-shadow:inset 0 0 0 1px var(--p-xp)}
${K} .eq-linha.ativo{background:var(--p-ativo);box-shadow:inset 0 0 0 1px var(--p-ativof)}${K} .eq-linha:hover{background:var(--p-alto)}${K} .poke-linha .pl-nome{font-size:13px;color:var(--p-txt)}${K} .poke-linha .pl-lv{font-size:12px;color:var(--p-dim)}${K} .pl-vaga b{background:var(--p-alto);box-shadow:none;font-size:11px}${K} .pk-selos>*{font-size:11px}
/* Equipe: quem luta em cima, grande; os outros em quadros com a barra de vida. Ao arrastar, volta a lista do jogo, que é onde ele calcula a troca. */
${K}:not(.arrastando-equipe) #time{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;align-content:start;overflow:visible}${K}:not(.arrastando-equipe) #time .eq-linha{--t:#66708c;position:static;display:grid;grid-template:minmax(0,1fr) 5px 3px/minmax(0,1fr);gap:2px;aspect-ratio:1/1.08;min-width:0;height:auto;margin:0;padding:3px 4px 5px;border-radius:9px;background:linear-gradient(160deg,color-mix(in srgb,var(--t) 62%,var(--p-card)),color-mix(in srgb,var(--t) 26%,var(--p-card)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--t) 70%,transparent);transition:box-shadow .18s,filter .18s}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· FIRE"],[data-pkp-t*="· FIRE"]){--t:#c4532f}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· WATER"],[data-pkp-t*="· WATER"]){--t:#3f74c8}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· GRASS"],[data-pkp-t*="· GRASS"]){--t:#4a9446}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· ELECTRIC"],[data-pkp-t*="· ELECTRIC"]){--t:#c79a1e}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· ICE"],[data-pkp-t*="· ICE"]){--t:#4ba3b3}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· FIGHTING"],[data-pkp-t*="· FIGHTING"]){--t:#a8453f}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· POISON"],[data-pkp-t*="· POISON"]){--t:#8a4aa0}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· GROUND"],[data-pkp-t*="· GROUND"]){--t:#a5813f}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· FLYING"],[data-pkp-t*="· FLYING"]){--t:#6f82c4}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· PSYCHIC"],[data-pkp-t*="· PSYCHIC"]){--t:#bf4f7f}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· BUG"],[data-pkp-t*="· BUG"]){--t:#7f9330}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· ROCK"],[data-pkp-t*="· ROCK"]){--t:#8f7c45}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· GHOST"],[data-pkp-t*="· GHOST"]){--t:#64528f}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· DRAGON"],[data-pkp-t*="· DRAGON"]){--t:#5b4bc0}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· DARK"],[data-pkp-t*="· DARK"]){--t:#5a4a45}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· STEEL"],[data-pkp-t*="· STEEL"]){--t:#75809a}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· FAIRY"],[data-pkp-t*="· FAIRY"]){--t:#c4719f}${K}:not(.arrastando-equipe) #time .eq-linha:is([title*="· NORMAL"],[data-pkp-t*="· NORMAL"]){--t:#83816c}${K}:not(.arrastando-equipe) #time .eq-linha:is(:hover,:focus-visible){box-shadow:inset 0 0 0 2px var(--p-xp)}${K}:not(.arrastando-equipe) #time .eq-linha.pl-caido>canvas{filter:grayscale(1) brightness(.7)}${K}:not(.arrastando-equipe) #time .eq-linha>canvas{grid-area:1/1;width:100%!important;height:100%!important;min-height:0;object-fit:contain;margin:0}${K}:not(.arrastando-equipe) #time .eq-linha .pl-info,${K}:not(.arrastando-equipe) #time .eq-linha .pl-cabeca{display:contents}${K}:not(.arrastando-equipe) #time .pl-vaga{grid-area:1/1;place-self:start;z-index:1;width:auto;height:auto;margin:0;padding:0}${K}:not(.arrastando-equipe) #time .pl-vaga b{width:15px;height:15px;line-height:15px;display:grid;place-items:center;font-size:10px;background:#0007;color:#fff;border-radius:5px}${K}:not(.arrastando-equipe) #time .pl-grip{display:none}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) .mini-hp{grid-area:2/1;height:5px;margin:0}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) .mini-xp{grid-area:3/1;height:3px;margin:0}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) .pl-acoes{grid-area:1/1;place-self:start end;z-index:1;margin:0;opacity:0;transition:opacity .18s}${K}:not(.arrastando-equipe) #time .eq-linha:is(:hover,:focus-within) .pl-acoes{opacity:1}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) .pl-ficha{width:18px;height:18px;font-size:11px}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) :is(.pl-nome,.pk-selos){position:absolute;left:2px;right:2px;top:calc(100% + 8px);opacity:0;pointer-events:none;transform:translateY(-4px);transition:opacity .2s,transform .2s;white-space:nowrap}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) .pk-selos{top:calc(100% + 29px)}${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo):is(:hover,:focus-within) :is(.pl-nome,.pk-selos){opacity:1;transform:none}${K}:not(.arrastando-equipe) #time .eq-linha.ativo{order:-1;opacity:1;grid-column:1/-1;position:relative;aspect-ratio:auto;grid-template:22px 13px 16px 13px 16px 24px/84px minmax(0,1fr);gap:0 11px;padding:9px 10px 9px 9px;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha);filter:none}${K}:not(.arrastando-equipe) #time .ativo>canvas{grid-area:1/1/6/2;padding:6px;box-sizing:border-box;border-radius:10px;background:linear-gradient(160deg,color-mix(in srgb,var(--t) 62%,var(--p-card)),color-mix(in srgb,var(--t) 22%,var(--p-card)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--t) 75%,transparent)}${K}:not(.arrastando-equipe) #time .ativo .pl-vaga{grid-area:1/1/6/2;place-self:end start;margin:0 0 4px 4px}${K}:not(.arrastando-equipe) #time .ativo .pl-nome{grid-area:1/2;display:block;position:relative;min-width:0;padding-right:54px;font-size:15px;line-height:20px;font-weight:700;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}${K}:not(.arrastando-equipe) #time .ativo .pl-lv{position:absolute;right:0;top:1px;padding:1px 6px;border-radius:7px;background:var(--p-alto);color:var(--p-xp);font-size:12px;line-height:16px;font-weight:700}${K}:not(.arrastando-equipe) #time .ativo .pl-colecao-marca{display:none}${K}:not(.arrastando-equipe) #time .ativo :is(.mini-hp,.mini-xp){position:relative;overflow:visible;align-self:center;height:8px;margin:0 0 0 24px;border-radius:5px}${K}:not(.arrastando-equipe) #time .ativo :is(.mini-hp,.mini-xp) i{border-radius:5px}${K}:not(.arrastando-equipe) #time .ativo .mini-hp{grid-area:2/2}${K}:not(.arrastando-equipe) #time .ativo .mini-xp{grid-area:4/2}${K}:not(.arrastando-equipe) #time .ativo .mini-hp i{background:var(--p-ok)}${K}:not(.arrastando-equipe) #time .ativo .mini-hp.baixo i{background:var(--p-ruim)}${K}:not(.arrastando-equipe) #time .ativo .mini-xp i{background:var(--p-xp)}${K}:not(.arrastando-equipe) #time .ativo :is(.mini-hp,.mini-xp)::before{position:absolute;inset:auto;left:-24px;top:-3px;width:auto;height:auto;background:none;font:700 12px/14px Barlow,"Segoe UI",sans-serif}${K}:not(.arrastando-equipe) #time .ativo .mini-hp::before{content:"HP";color:var(--p-ok)}${K}:not(.arrastando-equipe) #time .ativo .mini-xp::before{content:"XP";color:var(--p-xp)}${K}:not(.arrastando-equipe) #time .ativo.ativo :is(.mini-hp,.mini-xp)::after{inset:11px 0 auto auto;display:block;color:var(--p-txt);text-shadow:none;font-size:12px;line-height:14px;white-space:nowrap}${K}:not(.arrastando-equipe) #time .ativo.ativo .mini-xp::after{color:var(--p-xp)}${K}:not(.arrastando-equipe) #time .eq-linha.ativo::after{content:none}${K}:not(.arrastando-equipe) #time .ativo .pk-selos{grid-area:6/1/7/3;align-self:end;display:flex;gap:4px;margin:0}${K}:not(.arrastando-equipe) #time .ativo .pl-acoes{grid-area:6/2;place-self:end;margin:0}${K}:not(.arrastando-equipe) #time .ativo .pl-ficha{width:20px;height:19px;font-size:12px}${K}:not(.arrastando-equipe) #time .ativo .cm-pot{position:absolute;left:4px;top:4px;box-shadow:0 0 0 2px var(--p-card)}
/* Jogo v1.595: o ativo é o próprio #ativo-card dentro da lista, na vaga dele. Aqui vai para o topo, no mesmo desenho do .eq-linha.ativo de antes. */
${K}:not(.arrastando-equipe) #time>#ativo-card{order:-1;grid-column:1/-1;position:relative;aspect-ratio:auto;width:auto;grid-template:22px 13px 16px 13px 16px 24px/84px minmax(0,1fr);gap:0 11px;padding:9px 10px 9px 9px;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha);filter:none}
${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.FIRE){--t:#c4532f}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.WATER){--t:#3f74c8}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.GRASS){--t:#4a9446}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.ELECTRIC){--t:#c79a1e}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.ICE){--t:#4ba3b3}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.FIGHTING){--t:#a8453f}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.POISON){--t:#8a4aa0}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.GROUND){--t:#a5813f}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.FLYING){--t:#6f82c4}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.PSYCHIC){--t:#bf4f7f}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.BUG){--t:#7f9330}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.ROCK){--t:#8f7c45}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.GHOST){--t:#64528f}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.DRAGON){--t:#5b4bc0}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.DARK){--t:#5a4a45}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.STEEL){--t:#75809a}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.FAIRY){--t:#c4719f}${K}:not(.arrastando-equipe) #time>#ativo-card:has(.tipo.NORMAL){--t:#83816c}
${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-lado{grid-area:1/1/6/2;position:relative;align-self:stretch;display:block;min-width:0;min-height:0;width:auto;height:auto;margin:0;padding:0;border-radius:10px;background:linear-gradient(160deg,color-mix(in srgb,var(--t) 62%,var(--p-card)),color-mix(in srgb,var(--t) 22%,var(--p-card)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--t) 75%,transparent)}
${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-arte{position:absolute;inset:0;box-sizing:border-box;width:auto;height:auto;min-height:0;margin:0;padding:6px;border:0;background:none;box-shadow:none}${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-arte::before,${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-arte::after{content:none}${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-arte canvas{display:block;width:100%!important;height:100%!important;object-fit:contain;margin:0}
${K}:not(.arrastando-equipe) #time>#ativo-card :is(.ativo-setas,.ativo-sub,.pl-colecao-marca,.barra>span,.btn-mega){display:none!important}${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-info{display:contents}
${K}:not(.arrastando-equipe) #time>#ativo-card .pl-vaga{grid-area:1/1/6/2;place-self:end start;margin:0 0 4px 4px}
${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-nome{grid-area:1/2;display:block;position:relative;min-width:0;margin:0;padding-right:58px;font-size:var(--pkp-nf,15px);line-height:20px;font-weight:700;color:var(--p-txt);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:left}${K}:not(.arrastando-equipe) #time>#ativo-card .ativo-nv{display:contents}
${K}:not(.arrastando-equipe) #time>#ativo-card .pl-lv{position:absolute;right:0;top:1px;padding:1px 6px;border-radius:7px;background:var(--p-alto);color:var(--p-xp);font-size:12px;line-height:16px;font-weight:700}
${K}:not(.arrastando-equipe) #time>#ativo-card :is(.barra.hp,.barra.xp){position:relative;overflow:visible;align-self:center;height:8px;min-height:0;margin:0 0 0 24px;border:0;border-radius:5px}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.hp{grid-area:2/2}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.xp{grid-area:4/2}
${K}:not(.arrastando-equipe) #time>#ativo-card .barra .fill{height:100%;border-radius:5px;background:var(--p-xp)}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.hp .fill{background:var(--p-ok)}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.hp.baixo .fill{background:var(--p-ruim)}
${K}:not(.arrastando-equipe) #time>#ativo-card :is(.barra.hp,.barra.xp)::before{position:absolute;left:-24px;top:-3px;font:700 12px/14px Barlow,"Segoe UI",sans-serif}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.hp::before{content:"HP";color:var(--p-ok)}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.xp::before{content:"XP";color:var(--p-xp)}
${K}:not(.arrastando-equipe) #time>#ativo-card :is(.barra.hp,.barra.xp)::after{position:absolute;inset:11px 0 auto auto;font:700 12px/14px Barlow,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--p-txt)}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.hp::after{content:var(--pkp-hp,"")}${K}:not(.arrastando-equipe) #time>#ativo-card .barra.xp::after{content:var(--pkp-xp,"");color:var(--p-xp)}
${K}:not(.arrastando-equipe) #time>#ativo-card .pk-selos{position:static;grid-area:6/1/7/3;align-self:end;display:flex;gap:4px;margin:0;opacity:1;transform:none;pointer-events:auto}${K}:not(.arrastando-equipe) #time>#ativo-card .cm-pot{position:absolute;left:4px;top:4px;box-shadow:0 0 0 2px var(--p-card)}
${K}:not(.arrastando-equipe) #time>#ativo-card .btn-evoluir:not(.btn-mega,.hidden){grid-area:7/1/8/3;height:28px;margin:7px 0 0;padding:0 8px}${K}:not(.arrastando-equipe) #time>#ativo-card[data-pkp-ini]{cursor:pointer}
#pkp-ese{box-sizing:border-box;width:100%;flex:none;grid-column:1/-1;margin:10px 0;padding:11px 13px;border-radius:11px;background:var(--p-alto);color:var(--p-txt);box-shadow:0 0 0 1px var(--p-linha);font:500 13px/1.35 Barlow,"Segoe UI",sans-serif;text-align:left}#pkp-ese h4{margin:0;font-size:14px}#pkp-ese p{margin:7px 0 0}#pkp-ese .v{font-size:18px;font-weight:700}#pkp-ese .v.nao{color:#ffb454}#pkp-ese .v.sim{color:#5fd38d}#pkp-ese .d{font-size:12px;color:var(--p-dim)}#pkp-ese .ls{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:8px}#pkp-ese .l{display:flex;align-items:center;gap:8px}#pkp-ese small{display:block;color:var(--p-dim);font-size:12px}#pkp-ese .l b{font-size:18px}#pkp-ese i{font-style:normal;font-size:12px;font-weight:500;color:var(--p-dim)}#pkp-ese .pk{display:inline-flex;align-items:center;justify-content:center}#pkp-ini{position:fixed;z-index:60;box-sizing:border-box;width:330px;padding:12px 14px 14px;border-radius:12px;background:var(--p-alto);color:var(--p-txt);box-shadow:0 0 0 1px var(--p-linha),0 14px 34px #000a;font:500 13px/1.35 Barlow,"Segoe UI",sans-serif;animation:pkp-ini .18s ease-out}@keyframes pkp-ini{from{opacity:0;transform:translateX(-8px)}}#pkp-ini h4{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:15px;font-weight:700}#pkp-ini h4 span{flex:1}#pkp-ini .fx{width:26px;height:26px;border:0;border-radius:7px;background:none;color:var(--p-dim);font-size:18px;line-height:1;cursor:pointer}#pkp-ini .fx:hover{background:var(--p-card);color:var(--p-txt)}#pkp-ini .hb{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:3px 10px;align-items:center;margin-top:9px;padding:9px 10px;border-radius:9px;background:var(--p-card)}#pkp-ini .hb>img{grid-row:1/3;width:32px;height:32px;object-fit:contain;image-rendering:pixelated}#pkp-ini .hb b{font-size:14px}#pkp-ini .hb .d{grid-column:2/4;color:var(--p-dim);font-size:12.5px;line-height:1.25}#pkp-ini .hb .n{font-size:13px;font-weight:700;white-space:nowrap}#pkp-ini .hb .bar{grid-column:1/4;height:7px;margin-top:4px;border-radius:4px;background:var(--p-tri);overflow:hidden}#pkp-ini .hb .bar i{display:block;height:100%;border-radius:4px;background:var(--p-xp)}#pkp-ini .hb .q{grid-column:1/4;display:flex;justify-content:space-between;font-size:12.5px}#pkp-ini .ok{color:var(--p-ok)}#pkp-ini .btn-mega{display:block;width:100%;height:36px;margin:11px 0 0;border:0;border-radius:9px;background:color-mix(in srgb,var(--p-ouro) 20%,var(--p-card));box-shadow:inset 0 0 0 1.5px var(--p-ouro);color:var(--p-txt);text-shadow:none;font:700 14px/1 Barlow,"Segoe UI",sans-serif;cursor:pointer}#pkp-ini .btn-mega:hover{filter:none;background:color-mix(in srgb,var(--p-ouro) 34%,var(--p-card))}#pkp-ini .btn-mega.hidden{display:none}
/* Configuração > Tema */#cfg-painel-pjtema{--p-item:var(--vao2);--p-alto:var(--vao-luz);--p-linha:var(--mad-luz2);--p-fio:var(--vao-luz);--p-poco:var(--vao);--p-card:var(--mad-esc);--p-txt:var(--sobre-mad);--p-dim:var(--sobre-mad-dim);--p-ok:#6fe0a2;--p-xp:#6cc6ff;--p-ativo:color-mix(in srgb,var(--p-sel) 18%,var(--vao2));--p-ativof:var(--p-sel)}#cfg-painel-pjtema .cfg-linhas{padding-right:6px}#cfg-aba-pjtema .ic,#cfg-painel-pjtema .cfg-cab .ic{width:20px;height:20px}.tm-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:6px}.tm-g>button{all:unset;box-sizing:border-box;min-width:0;padding:5px 5px 4px;border-radius:9px;cursor:pointer;background:var(--p-item);box-shadow:inset 0 0 0 1px var(--p-linha);font:600 13px/20px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);text-align:center;text-shadow:none}.tm-g>button:hover{background:var(--p-alto)}.tm-g>button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--p-ativof);background:var(--p-ativo)}.tm-g>button[aria-pressed=true]>span::before{content:"✓ ";color:var(--p-ok)}.tm-g .mi{display:grid;grid-template-columns:26% 1fr;gap:4px;height:46px;padding:5px;box-sizing:border-box;border-radius:6px}.tm-g .mi>i{border-radius:4px;display:block}.tm-g .mi>i+i{display:grid;grid-template-columns:auto auto;align-content:center;justify-content:start;gap:5px 5px;padding:0 6px}.tm-g .mi u{display:block;height:5px;width:22px;border-radius:3px}.tm-g .mi u:first-child{height:8px;width:26px}.tm-g .mi u:nth-child(2){align-self:center}
:where(html[data-pkp-on]:not(.mobile)) :is(:where(.menu-topo,.palco-moldura,.menu-topo button)){position:relative}html:not([data-pkp-on]) #pkp-vip{display:none}#pkp-vip{all:unset;box-sizing:border-box;display:block;width:100%;height:28px;margin-top:4px;border-radius:8px;text-align:center;cursor:pointer;font:600 13px/28px Barlow,"Segoe UI",sans-serif;color:var(--p-bott);background:var(--p-bot)}#pkp-vip:hover{filter:brightness(1.1)}#pkp-vip:focus-visible,:is(#pkp-vipj,#pkp-fora) button:focus-visible{outline:2px solid var(--p-xp);outline-offset:2px}:is(#pkp-vipj,#pkp-fora){position:fixed;inset:0;z-index:9990;display:grid;place-items:center;padding:16px;background:#0009;font:500 14.5px/20px Barlow,"Segoe UI",sans-serif;color:var(--p-txt)}:is(#pkp-vipj,#pkp-fora)>section{box-sizing:border-box;width:min(560px,100%);max-height:100%;overflow:auto;padding:18px 20px;border-radius:12px;background:var(--p-fundo);box-shadow:var(--p-mold);outline:0}:is(#pkp-vipj,#pkp-fora) header{display:flex;align-items:center;justify-content:space-between}:is(#pkp-vipj,#pkp-fora) h3{margin:0;font:700 20px/26px Barlow,"Segoe UI",sans-serif;color:var(--p-txt)}:is(#pkp-vipj,#pkp-fora) p{margin:0;color:var(--p-txt2)}:is(#pkp-vipj,#pkp-fora) .r{margin:6px 0 12px}:is(#pkp-vipj,#pkp-fora) b{color:var(--p-txt);font-weight:700}:is(#pkp-vipj,#pkp-fora) ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}:is(#pkp-vipj,#pkp-fora) li{display:grid;grid-template-columns:28px 1fr auto;gap:12px;padding:12px;border-radius:9px;background:var(--p-card)}:is(#pkp-vipj,#pkp-fora) i{box-shadow:inset 0 0 0 1px var(--p-txt2);width:28px;height:28px;border-radius:50%;text-align:center;font:700 15px/28px Barlow,"Segoe UI",sans-serif;background:var(--p-bot);color:var(--p-bott)}:is(#pkp-vipj,#pkp-fora) em{font:700 16px/28px Barlow,"Segoe UI",sans-serif;white-space:nowrap;color:var(--p-txt)}:is(#pkp-vipj,#pkp-fora) .ou{margin-top:6px}:is(#pkp-vipj,#pkp-fora) button{all:unset;box-sizing:border-box;cursor:pointer}:is(#pkp-vipj,#pkp-fora) .x{width:32px;height:32px;border-radius:8px;text-align:center;font:500 22px/30px Barlow,sans-serif}:is(#pkp-vipj,#pkp-fora) .x:hover{background:var(--p-alto)}:is(#pkp-vipj,#pkp-fora) .o{box-shadow:inset 0 0 0 1px var(--p-txt2);height:30px;margin-top:8px;padding:0 12px;border-radius:8px;font:600 13.5px/30px Barlow,"Segoe UI",sans-serif;background:var(--p-bot);color:var(--p-bott)}#pkp-fora .fh{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0 14px}#pkp-fora label{margin-right:6px;font-weight:600}#pkp-fora input{all:unset;box-sizing:border-box;width:58px;height:36px;margin-right:4px;border-radius:8px;text-align:center;font:700 20px/36px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);background:var(--p-poco);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp-fora input:focus-visible{outline:2px solid var(--p-xp)}#pkp-fora .hb{height:32px;padding:0 13px;border-radius:8px;font:600 14px/32px Barlow,"Segoe UI",sans-serif;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp-fora .hb[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--p-ok);color:var(--p-ok)}#pkp .aj{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:6px;cursor:pointer;font-weight:600;font-size:11.5px;color:var(--p-txt);background:var(--p-alto);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp .aj svg{width:13px;height:13px}#pkp .aj:focus-visible{outline:2px solid var(--p-xp)}#pkp-fora table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}#pkp-fora :is(th,td){padding:7px 8px;text-align:right;border-bottom:1px solid var(--p-linha)}#pkp-fora :is(th,td):first-child{text-align:left}#pkp-fora th{font:600 12.5px/16px Barlow,"Segoe UI",sans-serif;color:var(--p-txt2)}#pkp-fora td{font-weight:600;color:var(--p-txt)}#pkp-fora td img{width:22px;height:22px;object-fit:contain;vertical-align:middle;margin-right:7px;image-rendering:pixelated}#pkp-fora .fa{color:var(--p-av)}#pkp-fora .ok{color:var(--p-ok)}#pkp-fora .ft{display:flex;justify-content:space-between;align-items:center;margin:12px 0 4px;font-size:16px}#pkp-fora .ft b{font-size:20px}#pkp-fora .ft img{width:18px;height:18px;margin-left:5px;vertical-align:-3px}#pkp-fora .fn{margin-top:8px;font-size:13px;line-height:18px}#pkp-fora .fn.av{color:var(--p-av)}#tm-busca{all:unset;box-sizing:border-box;width:190px;min-width:0;height:32px;margin-left:auto;padding:0 11px;border-radius:8px;background:var(--p-poco);box-shadow:inset 0 0 0 1px var(--p-linha);font:500 13.5px/32px Barlow,"Segoe UI",sans-serif;letter-spacing:0;text-transform:none;text-shadow:none;color:var(--p-txt);cursor:text}#tm-busca::placeholder{color:var(--p-dim);opacity:1}#tm-busca:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}.tm-nada{margin:6px 2px 14px;font:500 14px/20px Barlow,"Segoe UI",sans-serif;color:var(--p-txt)}.tm-mais{all:unset;box-sizing:border-box;display:block;width:100%;height:32px;margin:0 0 8px;border-radius:8px;text-align:center;cursor:pointer;font:600 13.5px/32px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);box-shadow:inset 0 0 0 1px var(--p-linha)}.tm-mais:hover{background:var(--p-alto)}.tm-mais:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}.tm-cp button{color:var(--p-txt)}.tm-cl{display:flex;gap:8px;padding:0 2px 6px}.tm-cl input{all:unset;box-sizing:border-box;flex:1;min-width:0;height:34px;padding:0 11px;border-radius:8px;background:var(--p-poco);box-shadow:inset 0 0 0 1px var(--p-linha);font:500 13.5px/34px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);cursor:text}.tm-cl input::placeholder{color:var(--p-dim);opacity:1}.tm-cl button,#tm-av button{all:unset;padding:0 14px;height:34px;border-radius:8px;cursor:pointer;background:var(--p-sel);color:var(--p-selt);font:600 13.5px/34px Barlow,"Segoe UI",sans-serif}#tm-av button{height:22px;font-size:12.5px;line-height:22px;margin-left:6px;padding:0 9px;border-radius:6px}:is(.tm-cl,#tm-av,.tm-cp) :is(button,input):focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}.tm-l{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:5px 2px;border-top:1px solid var(--p-fio);font-family:Barlow,"Segoe UI",sans-serif;color:var(--p-txt);text-shadow:none}.tm-l>span:first-child{min-width:0}.tm-l b{display:block;font-size:14.5px;line-height:19px;font-weight:600}.tm-l small{display:block;font-size:12.5px;line-height:16px;font-weight:500;color:var(--p-dim)}.tm-op{flex:none;display:inline-flex;gap:2px;padding:2px;border-radius:8px;background:var(--p-poco);box-shadow:inset 0 0 0 1px var(--p-linha)}.tm-op button{all:unset;padding:5px 10px;border-radius:6px;cursor:pointer;font:600 13px/18px Barlow,"Segoe UI",sans-serif;color:var(--p-dim);white-space:nowrap}.tm-op button:hover{color:var(--p-txt)}.tm-op button[aria-pressed=true]{background:var(--p-sel);color:var(--p-selt)}.tm-c{flex:none;display:flex;align-items:center;gap:6px}.tm-c button{all:unset;box-sizing:border-box;width:24px;height:24px;border-radius:50%;cursor:pointer;background:var(--c);display:grid;place-items:center;font:700 12px/1 Barlow,sans-serif;color:#10131a}.tm-c button:first-child{width:auto;padding:0 10px;border-radius:12px}.tm-c button[aria-pressed=true]{box-shadow:0 0 0 2px var(--p-card),0 0 0 4px var(--p-txt)}:is(.tm-g,.tm-op,.tm-c,.tm-f) button:focus-visible{outline:2px solid var(--p-xp);outline-offset:2px}.tm-m{flex:none;display:flex;align-items:center;gap:10px}.tm-m input{appearance:none;width:170px;height:12px;margin:0;border-radius:6px;cursor:pointer;background:linear-gradient(90deg,#ff9191,#e0b03c,#85cf6b,#33d6bd,#5fbfff,#b5a4ff,#ff8fce,#ff9191)}.tm-m input::-webkit-slider-thumb{appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid #10131a}.tm-h{display:flex;justify-content:flex-end;gap:16px;padding:2px 2px 8px}.tm-h label{display:flex;align-items:center;gap:8px;font:600 13.5px/18px Barlow,"Segoe UI",sans-serif;color:var(--p-txt)}.tm-h select{font:600 13.5px/18px Barlow,"Segoe UI",sans-serif;padding:5px 8px;border-radius:7px;border:1px solid var(--p-linha);background:var(--p-item);color:var(--p-txt)}.tm-f{border-top:1px solid var(--p-fio);padding:10px 2px 4px}.tm-f button{all:unset;cursor:pointer;padding:7px 12px;border-radius:8px;font:600 13px/18px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);box-shadow:inset 0 0 0 1px var(--p-linha)}.tm-f button:hover{background:var(--p-alto)}
/* Neve e tremor em Desempenho */.pkp-cfl .cfg-rot{display:block}.pkp-cfl small{display:block;margin-top:2px;font-size:12px;font-weight:500;line-height:1.35;opacity:.8}
/* Selo do Top Catch no menu: letra sempre legível nos 3 temas */html[data-pkp-on]:not(.mobile) .menu-topo .tc-selo.tc-selo{color:#fff!important;background:#8a4b00!important;text-shadow:none;font-weight:700}
/* Desempenho ligado: nada se mexe, menos os avisos de carregando */html[data-pkp-par] :is(#pkp,#pkp-barra,#time,#palco,.menu-topo,.modal,.trainer-corpo,.painel) :not(.gir,.lnh,#pkp-carr>i),html[data-pkp-par] .modal{animation:none!important;transition:none!important}
/* Nível acima do que o treinador pode usar: cadeado em cima da foto */${K}:not(.arrastando-equipe) #time .eq-linha.pl-bloqueado{opacity:1}${K}:not(.arrastando-equipe) #time .eq-linha.pl-bloqueado>canvas{filter:grayscale(.8) brightness(.75);opacity:.85}${K}:not(.arrastando-equipe) #time .eq-linha.pl-bloqueado::after{content:"";grid-area:1/1;place-self:end;z-index:1;position:static;width:22px;height:22px;border-radius:50%;background:#000b url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='white' d='M4 7V5a4 4 0 0 1 8 0v2h.5A1.500 1.500 0 0 1 14 8.500v5a1.500 1.500 0 0 1-1.500 1.500h-9A1.500 1.500 0 0 1 2 13.500v-5A1.500 1.500 0 0 1 3.500 7zm2 0h4V5a2 2 0 0 0-4 0z'/%3E%3C/svg%3E") center/12px no-repeat;box-shadow:0 0 0 1.5px #fff8;pointer-events:none}${K}:not(.arrastando-equipe) #time .eq-linha.pl-bloqueado.ativo::after{grid-area:1/1/6/2}
${K} .tr-ativo:is(*,.vip,.boost,.boost-xp,.boost-pokexp){background:var(--p-card);box-shadow:none;font-size:12px;border-radius:7px;color:var(--p-txt2)}${K} .tr-ativo::before{display:none}${K} .tr-ativo :is(.tr-ativo-nome,.tr-ativo-tempo,b){color:inherit;font-weight:600}${K} .tr-ativo .tr-ativo-tempo{color:var(--p-dim)}${K} :is(.tr-info,.tr-moeda){font-size:12px}${K} .barra{box-shadow:none;border-radius:5px;overflow:hidden}
${K} :is(.eco-selo,.eco-placar-topo h3){font-size:12.5px;font-weight:700;text-transform:none;color:var(--p-dim);min-width:92px}${K} .eco-topo{gap:6px}${K} .eco-corpo{gap:8px}${K} .eco-painel{gap:8px}
${K} .eco-lugar{position:relative;justify-content:flex-end}${K} .eco-onde{visibility:hidden;position:absolute;left:0;top:0;width:1px;height:1px;min-width:0;padding:0;overflow:hidden}
html[data-pkp-lin] .eco-selo,html[data-pkp-lin] .eco-placar-topo h3{display:none}html[data-pkp-lin] .eco-topo{position:relative;z-index:1;height:30px;pointer-events:none}html[data-pkp-lin] .eco-topo button{pointer-events:auto}html[data-pkp-lin] .eco-corpo{margin-top:-38px}html[data-pkp-lin] .eco-placar-topo{height:30px;padding-right:var(--pkp-ac,480px)}
${K} :is(.eco-saida-bt,.eco-sair,.eco-pip){height:28px;background:var(--p-bot);box-shadow:inset 0 0 0 1px var(--p-botf);border-radius:8px;font-size:12.5px;font-weight:600;text-transform:none;color:var(--p-bott)}${K} .eco-pip{width:28px}${K} .eco-pip svg{filter:none}${K} :is(.eco-saida-bt,.eco-sair,.eco-pip):hover:not(:disabled){background:var(--p-both);filter:none}${K} :is(.eco-desistir,.eco-abandonar){background:none;color:var(--p-dim)}
${K} .sessao-reset{height:22px;background:none;box-shadow:inset 0 0 0 1px var(--p-linha);border-radius:7px;font-size:11.5px;font-weight:600;text-transform:none;color:var(--p-dim)}${K} .sessao-reset:hover{background:var(--p-alto)}
${K} :is(.bxp,.eco-relogio){background:var(--p-card);box-shadow:none;height:22px;min-height:22px}
${K} :is(.eco-capturas,.eco-cofre,#capturas-painel){background:var(--p-card);box-shadow:none;border-radius:8px}${K} :is(.eco-capturas,.eco-cofre) *{text-transform:none}${K} :is(.eco-capturas,.eco-cofre) :is(h3,.eco-aba,.cap-ordens button){font-size:13px}${K} :is(.cap-ordens,.eco-abas,.eco-grade,.eco-sel){background:var(--p-poco);box-shadow:none;border-radius:8px}${K} :is(.cap-manopla,.eco-abas-manopla){background:var(--p-sel);box-shadow:none;border-radius:7px}${K} :is(.eco-cat,.cap-limpar,.eco-item){background:var(--p-item);box-shadow:none;border-radius:8px;font-size:12px}${K} :is(.eco-cat,.cap-limpar,.eco-item):hover{background:var(--p-linha);filter:none}${K} .eco-cat.on{background:var(--p-sel);color:var(--p-selt)}${K} :is(.eco-aba-n,.eco-cat em){font-size:11px;box-shadow:none}${K} .eco-abas{container:pkpab/inline-size}${K} .eco-aba .eco-aba-n{position:static;flex:none;white-space:nowrap;background:var(--p-alto);color:var(--p-txt)}@container pkpab (max-width:470px){${K} .eco-aba .eco-aba-ico{display:none}}@container pkpab (max-width:360px){${K} .eco-aba .eco-aba-n{font-size:10px;padding:0 3px}}${K} .eco-item.on{box-shadow:inset 0 0 0 2px var(--p-xp)}${K} .eco-sel{font-size:12px;color:var(--p-dim)}
${K} .chat-canais button.on{background:var(--p-alto);color:var(--p-txt)}
#pkp{position:absolute;z-index:5;overflow:auto;box-sizing:border-box;padding:8px;border-radius:8px;background:var(--p-fundo);font-size:12.5px;line-height:1.25;display:flex;flex-direction:column;gap:8px;scrollbar-width:thin;scrollbar-color:var(--p-linha) transparent;container:pkp/inline-size}
#pkp *,#pkp-barra *,#pkp-dica *{box-sizing:border-box}:is(#pkp,#pkp-dica) :is(h4,p){margin:0;font-weight:inherit}:is(#pkp,#pkp-barra,#pkp-dica) .ic{width:13px;height:13px;flex:none;display:block}
#pkp .g{display:grid;gap:8px;grid-template-columns:var(--cols);grid-template-rows:minmax(0,1fr);flex:none}#pkp .g0{flex:1 1 140px}#pkp .g0 .c{padding-top:7px;padding-bottom:7px}#pkp .g0 .nvs{margin-top:5px}#pkp .g0 .mn{margin-top:4px;padding-top:4px}#pkp .g0 .ri-n{gap:3px}#pkp .g0 .ri-n .n{font-size:28px}#pkp .g1{flex:1 0 172px}#pkp .g2{flex:1.35 0 236px}#pkp .g3{flex:.3 0 124px}#pkp.aperta .g1{flex-basis:142px}#pkp.aperta .g2{flex-basis:200px}#pkp.aperta .g3{flex-basis:104px}#pkp.aperta{gap:6px;padding:6px 8px}#pkp.aperta .c{padding-top:7px;padding-bottom:7px}#pkp.aperta .av{padding:4px 12px}#pkp.aperta .me-n{font-size:28px}#pkp.aperta .meta .bar{margin:5px 0 3px}#pkp.aperta .me-c .n{font-size:25px}#pkp.aperta .fx{margin:6px 0 3px}#pkp .g4{height:186px}#pkp .g5{flex:1 1 200px;min-height:200px}
#pkp .c{position:relative;min-width:0;min-height:0;border-radius:8px;background:var(--p-card);padding:9px 11px;display:flex;flex-direction:column;overflow:hidden}
#pkp h4{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--p-dim);white-space:nowrap;flex:none}#pkp h4>span{margin-left:auto;font-weight:500;font-size:11px;display:flex;align-items:center;gap:4px}
#pkp .vh{color:var(--p-av);font-weight:700;font-size:11px;white-space:nowrap}
#pkp h4>.vh+span{margin-left:8px}
#pkp .me-ot{display:flex;align-items:center;gap:5px;margin-top:4px;font-size:11px;line-height:14px;color:var(--p-dim);white-space:nowrap}
#pkp .me-ot>:first-child{flex:none}
#pkp .me-ot b{color:var(--p-txt)}#pkp h4 .ic{color:var(--cor,var(--p-dim))}
:is(#pkp,#pkp-dica) b{font-weight:700}#pkp .n{font-weight:700;font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap}#pkp small{font-size:max(11px,.58em);font-weight:600;margin-left:.22em;color:var(--p-dim)}#pkp .d{color:var(--p-dim)}:is(#pkp,#pkp-dica) .e{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#pkp .bar{display:block;height:5px;border-radius:3px;background:var(--p-tri);overflow:hidden}#pkp .bar i{display:block;height:100%;border-radius:3px;background:var(--cor,var(--p-xp))}
:is(#pkp,#pkp-dica) .pk{display:grid;place-items:center;flex:none}:is(#pkp,#pkp-dica) .pk img{image-rendering:pixelated;display:block}:is(#pkp,#pkp-dica) .tira{display:block;flex:none;image-rendering:pixelated;transform-origin:50% 100%}@keyframes pjpulo{0%,48%,100%{transform:none}24%{transform:translateY(-9px)}70%{transform:translateY(-4px)}}#pkp .tm>div:hover{box-shadow:inset 0 0 0 1.5px var(--tp)}:is(#pkp,#pkp-dica) .vago{width:46%!important;height:46%!important;color:var(--p-dim);opacity:.55}
:is(#pkp,#pkp-dica) .tps{display:inline-flex;gap:3px;flex:none}:is(#pkp,#pkp-dica) .tps i{min-width:15px;height:15px;padding:0 2px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;gap:3px;font:600 11px/1 Barlow,"Segoe UI",sans-serif;color:#fff}#pkp .tps.no i,#pkp .nomes i{padding:0 6px 0 4px;height:17px}:is(#pkp,#pkp-dica) .tps img{display:block}
#pkp :is([data-dica]){cursor:help;outline:0}#pkp :is([data-dica],.rol):focus-visible{box-shadow:0 0 0 2px var(--p-card),0 0 0 4px var(--p-xp);border-radius:6px;outline:0}
#pkp .est{padding:1px 6px;border-radius:7px;background:var(--p-alto);color:var(--p-dim);font-size:11px}
/* aviso */
#pkp .av{flex:none;display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:8px;background:var(--p-avf);color:var(--p-avt);font-weight:600;font-size:13px;box-shadow:inset 0 0 0 1.5px var(--p-av)}#pkp .av .ic{width:18px;height:18px;color:var(--p-av)}#pkp .av span+span::before{content:"";display:inline-block;width:4px;height:4px;border-radius:50%;background:var(--p-av);margin:0 10px 3px 0}
/* meta: a subida */
#pkp .meta{background:linear-gradient(var(--p-ceu),transparent 80%),var(--p-card);display:grid;grid-template-columns:176px minmax(0,1fr) 132px;gap:14px;padding:9px 13px;--cor:var(--p-ok)}
#pkp .meta>div{min-width:0;display:flex;flex-direction:column}#pkp .me-t{font-size:14.5px;font-weight:700;margin-top:2px;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#pkp .me-n{font-size:38px;margin-top:auto}#pkp .me-tr{margin:auto 0 0;font-size:12.5px;font-weight:600;color:var(--p-txt);white-space:nowrap}#pkp .meta .me-tr+.me-n{margin-top:0;padding-top:0}#pkp .me-n small{font-size:14px}#pkp .meta .bar{margin:7px 0 4px}
#pkp .meta{grid-template-rows:minmax(0,1fr) auto}#pkp .meta>.me-p{grid-column:1/-1}#pkp .me-p,#pkp .meta>.me-p{display:flex;flex-direction:row;align-items:center;gap:8px;min-width:0;font-size:12.5px;border-top:1px solid var(--p-linha);padding-top:5px;margin-top:-6px}#pkp .me-p .pk{flex:none}#pkp .me-pn{display:flex;align-items:baseline;gap:8px;min-width:0}#pkp .me-pn .e{font-weight:600}#pkp .me-pn .n{font-size:18px;line-height:1}#pkp .meta .me-p .bar{flex:1 1 40px;min-width:24px;margin:0}#pkp .me-pq{margin-left:auto;white-space:nowrap;font-size:14px}#pkp .me-l .me-p{flex:1 1 100%;margin-top:0}#pkp .me-p.ed{flex-wrap:wrap;row-gap:4px}#pkp .me-p.ed label{display:flex;align-items:center;gap:6px;color:var(--p-dim)}#pkp .me-p.ed input{width:76px;height:26px;font-weight:700}#pkp .me-p.ed .bt{height:26px}#pkp .me-p.ed .bt small{display:inline;margin:0 0 0 6px}#pkp .me-pf{margin-left:auto}#pkp .me-g{position:relative}#pkp .me-g svg.cv{position:absolute;inset:0;width:100%;height:100%;overflow:visible}#pkp .me-g text{font:600 11px Barlow,"Segoe UI",sans-serif;fill:var(--p-dim)}#pkp .me-g .eu{position:absolute;transform:translate(-50%,-100%);filter:drop-shadow(0 2px 0 #0006)}#pkp .me-g .eu .pk{align-items:end}
#pkp .me-c{text-align:right;align-items:flex-end}#pkp .me-c h4{justify-content:flex-end}#pkp .me-c .n{font-size:32px;margin-top:3px;color:var(--p-ok)}#pkp .me-c .dd{font-size:14.5px;font-weight:700;margin-top:auto;white-space:nowrap}
#pkp .fx{width:100%;height:5px;border-radius:3px;background:linear-gradient(90deg,transparent,var(--p-ok) var(--m),transparent);position:relative;margin:8px 0 4px}#pkp .fx::after{content:"";position:absolute;left:var(--m);top:-3px;width:3px;height:11px;margin-left:-1.5px;border-radius:2px;background:var(--p-txt)}#pkp .fxl{display:flex;justify-content:space-between;width:100%;font-size:11.5px;color:var(--p-dim);font-variant-numeric:tabular-nums}
/* ritmo */
#pkp .ritmo{--cor:var(--p-xp)}#pkp .ri{display:flex;gap:12px;flex:1;min-height:0;align-items:stretch}#pkp .ri-n{display:flex;flex-direction:column;justify-content:center;gap:6px;flex:none}#pkp .ri-n .n{font-size:34px}#pkp .ri-n p{font-size:12px;color:var(--p-dim)}#pkp .ri-n p b{color:var(--p-txt);font-size:14px}
#pkp .sel{display:inline-flex;align-items:center;gap:3px;font-size:11.5px;font-weight:700;padding:2px 7px;border-radius:9px;background:var(--p-alto);white-space:nowrap;width:max-content}#pkp .ok{color:var(--p-ok)}#pkp .ruim{color:var(--p-ruim)}
#pkp .ri-g{position:relative;flex:1;min-width:0;margin-top:2px}#pkp .ri-g>span{position:absolute;bottom:0;display:flex;align-items:flex-end;gap:1px;height:100%}#pkp .ri-g>span>i{display:block;background:var(--p-xp);opacity:.42;border-radius:2px 2px 0 0;min-width:1px}#pkp .ri-g>span:last-child>i{opacity:.95}#pkp .ri-g>span:is(:hover,:focus-visible)>i{opacity:1}
#pkp .ri-g .pk{position:absolute;left:50%;transform:translateX(-50%)}#pkp .ri-vz{display:grid;place-items:center;height:100%;text-align:center;font-size:11.5px;color:var(--p-dim);border-bottom:1px dashed var(--p-linha)}
#pkp .mn{display:flex;gap:18px;margin-top:6px;padding-top:6px;border-top:1px solid var(--p-linha);flex:none}#pkp .mn span{display:flex;align-items:center;gap:5px;white-space:nowrap;font-size:12px}#pkp .mn b{font-size:13.5px;font-variant-numeric:tabular-nums}#pkp .mn small{margin:0;font-size:11.5px;font-weight:500}#pkp .mn .ic{color:var(--p-dim)}#pkp .mn .ruim .ic{color:inherit}
#pkp .nvs{display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:none;margin-top:8px}#pkp .nvs>div{display:grid;grid-template-columns:24px minmax(0,1fr);gap:8px;align-items:center}#pkp .nvs .ic{width:18px;height:18px;margin:auto;color:var(--p-dim)}#pkp .nvs p{display:flex;justify-content:space-between;gap:6px;font-size:12px;color:var(--p-dim);margin-bottom:4px;white-space:nowrap}#pkp .nvs p b{color:var(--p-txt)}
/* tipagem do dia: botão que abre a tela do próprio jogo */
#pkp .dia{all:unset;box-sizing:border-box;--cor:var(--p-av);position:relative;min-width:0;border-radius:8px;padding:9px 11px;display:flex;flex-direction:column;overflow:hidden;cursor:pointer;background:linear-gradient(120deg,transparent 35%,color-mix(in srgb,var(--tp) 34%,transparent)),var(--p-card)}#pkp .dia:hover{filter:brightness(1.1)}#pkp .dia:focus-visible{box-shadow:0 0 0 2px var(--p-xp)}#pkp .dia.al{box-shadow:inset 0 0 0 2px var(--p-ruim)}#pkp .dia .co{flex:1;display:flex;align-items:center;gap:10px;min-width:0}#pkp .dia .co>img{width:44px;height:44px;flex:none}#pkp .dia .n{font-size:19px}#pkp .dia .t{font-weight:700;font-size:14px;display:block;margin-bottom:4px}#pkp .dia .d{font-size:11.5px;display:block;margin-top:3px}
#pkp .tm{flex:1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;min-height:0;margin-top:6px}#pkp .tm>div{border-radius:7px;background:linear-gradient(transparent 25%,color-mix(in srgb,var(--tp) 36%,transparent)),var(--p-alto);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:4px 2px 0;min-width:0;text-align:center;overflow:hidden}
#pkp .tm .pk{flex:1 1 auto;min-height:0;align-items:end}#pkp .tm .e{position:relative;max-width:100%;font-size:11.5px;font-weight:600;line-height:1.2}#pkp .tm .n{font-size:16px;margin:1px 0 4px}#pkp .tm .n small{font-size:11px;margin-left:1px;color:inherit}#pkp .tm .bar{width:calc(100% + 4px);height:4px;border-radius:0;flex:none;--cor:var(--p-roxo);background:var(--p-tri2)}
/* lucro da caça */
#pkp .lucro{--cor:var(--p-ouro)}#pkp .lu-n{display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;gap:10px}#pkp .lu-n .n{font-size:30px;color:var(--p-ouro)}#pkp .lu-n>div:last-child{text-align:right}#pkp .lu-n>div:last-child .n{font-size:21px;color:var(--p-ok)}#pkp .lu-n .neg.neg.neg{color:var(--p-ruim)}#pkp .lu-n p b{color:var(--p-txt)}#pkp .lu-n p{font-size:11.5px;color:var(--p-dim);margin-top:3px}
#pkp .pil{display:flex;flex-direction:column;gap:3px;margin:auto 0 0}#pkp .pil>span{display:flex;gap:2px;height:11px}#pkp .pil>span+span{height:6px}#pkp .pil i{display:block;border-radius:2px;min-width:2px;background:var(--k)}
#pkp{overflow-x:hidden!important}#pkp .lucro:not(:has(.og)) .lu-c p{line-height:1.24}#pkp .lucro:not(:has(.og)) .lu-c{margin-top:3px}#pkp .lucro:not(:has(.og)) .lu-t{margin-bottom:0}#pkp .lu-t{display:block;margin:0 0 3px;font-size:12px;font-weight:600;color:var(--p-dim)}#pkp .lucro .lu-n>p{text-align:right;font-size:12px;line-height:1.25}#pkp .lucro .lu-n>div:last-of-type{text-align:left}#pkp .lucro .lu-n>div:last-of-type .n{font-size:30px;color:var(--p-ouro)}#pkp .lu-b{height:9px;margin-top:auto;border-radius:3px;background:var(--p-ruim);overflow:hidden}#pkp .lu-b i{display:block;height:100%;background:var(--p-ok);border-right:2px solid var(--p-card)}#pkp .lu-c{display:grid;grid-template-columns:1.35fr 1fr;gap:0 22px;margin-top:5px}#pkp .lu-c p{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;line-height:1.36;white-space:nowrap;font-variant-numeric:tabular-nums}#pkp .lu-c p>span:first-child{color:var(--p-dim)}#pkp .lu-c s{text-decoration:none}#pkp .lu-c .ga b{color:var(--p-ok)}#pkp .lu-c .gs b{color:var(--p-ruim)}#pkp .lu-c p:first-child{font-size:13.5px}@container lcx (max-width:440px){#pkp .lu-c s{display:none}#pkp .lu-c{gap:0 14px}#pkp .lu-c span:first-letter{text-transform:uppercase}}
#pkp .lu-m{display:flex;justify-content:space-between;gap:8px;margin-top:auto;padding-top:6px;border-top:1px solid var(--p-linha);font-size:11.5px;color:var(--p-dim);white-space:nowrap}#pkp .lu-m b{color:var(--p-txt);font-size:13.5px}
/* caças */
#pkp :is(.cacas,.agora,.mapas){--cor:var(--p-xp)}#pkp .lc{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;min-height:0;min-width:0;margin-top:3px}#pkp .lc>div{display:grid;grid-template-columns:30px minmax(0,1fr) auto;column-gap:8px;align-items:center;padding:2px 6px 2px 2px;border-radius:6px}#pkp .lc .nm{display:flex;align-items:center;gap:5px;min-width:0;font-weight:600;margin-bottom:3px}#pkp .lc .nm small{font-size:11px;margin:0;font-weight:500;white-space:nowrap}#pkp .lc .n{font-size:15px;text-align:right}#pkp .lc .bar{height:4px;opacity:.75}
#pkp .cacas:not(.lg){container:ccx/inline-size}@container ccx (max-width:245px){#pkp .lc>div:not(.eu){grid-template-columns:30px minmax(0,1fr);row-gap:1px}#pkp .lc>.eu{grid-template-columns:36px minmax(0,1fr);row-gap:1px}#pkp .lc>div>:first-child{grid-row:1/3}#pkp .lc>div>.n{grid-column:2;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:flex-start;column-gap:3px;text-align:left}#pkp .lc>div>.n>.sb{margin-left:auto}#pkp .lc .nm{margin-bottom:2px}}
#pkp .aq{background:var(--p-alto)}#pkp .aq .bar{opacity:1;--cor:var(--p-ok)}#pkp .aqui{color:var(--p-ok);display:inline-flex;align-items:center;gap:2px;font-size:11px;font-weight:700;flex:none}#pkp .aqui .ic{width:11px;height:11px;color:inherit}
#pkp .pod{flex:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:7px;min-height:0}#pkp .pod>div{border-radius:7px;padding:6px 8px 8px;display:flex;flex-direction:column;align-items:center;min-width:0;background:linear-gradient(transparent 30%,color-mix(in srgb,var(--tp) 30%,transparent)),var(--p-alto);text-align:center}#pkp .pod>.aq{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .pod .pk{flex:1 1 auto;min-height:0}#pkp .pod .nm{display:flex;gap:5px;align-items:center;max-width:100%;font-weight:600}#pkp .pod .n{font-size:18px;margin:4px 0 6px}#pkp .pod .n small{font-size:12px}#pkp .pod .bar{width:100%;background:var(--p-tri2)}#pkp .pod .tp{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:15px}
/* duração */
#pkp .dura{--cor:var(--p-xp)}#pkp .ld{flex:1;display:flex;align-items:center;justify-content:space-around;gap:8px;min-height:0;margin-top:2px}#pkp .ld>div{display:flex;align-items:center;gap:8px;min-width:0}#pkp .anel{position:relative;width:46px;height:46px;flex:none;display:grid;place-items:center}#pkp .anel svg.cv{width:100%;height:100%;position:absolute;inset:0;transform:rotate(-90deg)}#pkp .anel img{max-width:22px;max-height:22px;image-rendering:pixelated;position:relative}#pkp .anel .ic{width:18px;height:18px}#pkp .ld .n{font-size:16px;display:block;margin-bottom:3px}#pkp .ld .q b{color:var(--p-txt)}#pkp .ld .q{white-space:nowrap;font-size:12px;color:var(--p-dim);display:block;font-variant-numeric:tabular-nums}
/* metas no cartão, bola, automações e perguntas */
#pkp .med{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:4px;cursor:pointer;padding:2px 6px;margin-left:-2px;border-radius:7px;color:var(--p-txt)}#pkp .med:hover{background:var(--p-alto)}#pkp .med .ic{width:11px;height:11px;color:var(--p-ok)}#pkp :is(.med,.me-s button,.qz-i,.cam-tb):focus-visible{box-shadow:0 0 0 2px var(--p-xp);outline:0}
#pkp .meta>.me-e{grid-column:2/4;justify-content:center;gap:7px}#pkp .meta .me-t .me-por{display:block;white-space:normal;overflow:visible;line-height:1.2}#pkp .me-s{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}#pkp .me-s button{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;padding:5px 9px;border-radius:8px;background:var(--p-alto);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp .me-s button:hover{background:var(--p-linha)}#pkp .me-s button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .me-s b{display:block;font-size:14px;white-space:nowrap}#pkp .me-s small{display:block;margin:0;font-weight:500;overflow:hidden;text-overflow:ellipsis}
#pkp .me-f{display:flex;gap:10px;align-items:center}#pkp .me-f label{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--p-dim)}#pkp .me-f input{width:84px;height:28px;font-size:14px;font-weight:700}#pkp .me-f .me-nm{flex:1;max-width:340px}#pkp .me-f .me-nm input{flex:1;min-width:0;font-weight:600}#pkp .me-f .bt{height:28px;padding:0 16px}#pkp .me-e>p{min-height:15px;font-size:12px;line-height:15px}#pkp .me-r{display:flex;gap:8px}#pkp .me-r .bt:last-child{margin-left:auto}#pkp .bt.pri[data-p=metaOk],#pkp .qz-r .bt.pri{background:var(--p-ok);color:var(--p-sx,#0c1a14)}
#pkp .meta>div:first-child .bt[data-p=perg]{align-self:flex-start;margin-top:5px;height:22px}
#pkp .bo2{flex:none;display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px 8px;border-radius:8px;background:var(--p-alto);font-size:12.5px;white-space:nowrap;min-width:0}#pkp .bo2>img{width:20px;height:20px;image-rendering:pixelated;object-fit:contain;flex:none}#pkp .bo2.off>img{filter:grayscale(1);opacity:.55}#pkp .bo2 select{height:22px;min-width:0;max-width:112px;font-size:12.5px;font-weight:600;padding:0 4px;background:none;border-color:transparent;cursor:pointer}#pkp .bo2 select:hover{border-color:var(--p-linha)}#pkp .bo2>span{margin-left:auto;overflow:hidden;text-overflow:ellipsis}#pkp .bo2>.av1{margin-left:auto}#pkp .bo2 small{font-weight:500;margin-left:8px}#pkp .dura h4>span{gap:6px}
#pkp h4>.eco-placar-acoes{display:flex;gap:5px;margin:-4px 0 -4px 4px}#pkp h4>span~.eco-placar-acoes{margin-left:4px}html[data-pkp-aberto] .eco-placar-topo>.eco-placar-acoes{display:none}
#pkp .rcp.qzj{width:min(620px,100%)}#pkp .qz-b{flex:none;height:4px;margin:0 18px;border-radius:2px;background:var(--p-tri)}#pkp .qz-b i{display:block;height:100%;border-radius:2px;background:var(--p-ok)}#pkp .qz{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 18px 6px;scrollbar-width:thin}#pkp .qz h3{margin:0 0 12px;font-size:21px;font-weight:700;line-height:1.15;outline:0}
#pkp .qz-o{display:grid;grid-template-columns:1fr 1fr;gap:9px}#pkp .qz-o:is(.nivel,.reserva,.tema){grid-template-columns:repeat(3,minmax(0,1fr))}#pkp .qz-o.auto{grid-template-columns:1fr;gap:7px}#pkp .qz-i{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:11px;min-width:0;min-height:58px;padding:8px 13px;border-radius:10px;cursor:pointer;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp .qz-o.auto .qz-i{min-height:50px}#pkp .qz-i:hover{background:var(--p-alto)}#pkp .qz-i[aria-pressed=true],#pkp .qz-i[aria-checked=true]{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .qz-i>.ic{width:19px;height:19px;color:var(--p-xp);flex:none}#pkp .qz-i b{display:block;font-size:15px}#pkp .qz-i span{min-width:0}#pkp .qz-i small{display:block;margin:1px 0 0;font-size:12px;font-weight:500;line-height:1.25}
#pkp .qz-l{display:flex;align-items:center;gap:9px;margin-top:11px;font-size:13px;color:var(--p-dim)}#pkp .qz-l input{width:150px;height:32px;font-size:15px;font-weight:700}#pkp .qz .rcp-e{min-height:16px;margin-top:8px}
#pkp .qz-r{flex:none;display:flex;gap:9px;padding:10px 18px 16px}#pkp .qz-r .bt{height:36px;padding:0 16px;font-size:13.5px}#pkp .qz-r .bt.pri{margin-left:auto;padding:0 24px}#pkp .qz-s{display:grid;grid-template-columns:auto minmax(0,1fr);gap:9px 18px;font-size:14px;padding-bottom:8px}#pkp .qz-s span{color:var(--p-dim)}#pkp .qz.bv p{display:flex;gap:11px;align-items:flex-start;font-size:14.5px;line-height:1.35;margin:0 0 11px}#pkp .qz.bv .ic{width:17px;height:17px;margin-top:1px;flex:none}
#pkp .fd{padding-bottom:16px}#pkp .fd p{margin:2px 0 0;font-size:13px}#pkp .fd h5{margin:0 0 6px;font-size:13px;font-weight:700}#pkp .fd-t{display:flex;align-items:center;gap:16px;padding:12px 16px;border-radius:12px;background:linear-gradient(100deg,color-mix(in srgb,var(--tp) 34%,var(--p-tri)),var(--p-tri) 70%)}#pkp .fd-p{flex:none;width:112px;display:grid;place-items:center}#pkp .fd-t>div{flex:1;min-width:0}#pkp .fd-t>.fd-a{flex:0 0 auto;display:grid;gap:6px;justify-items:center;max-width:150px;text-align:center}#pkp .fd-a .bt{min-width:104px;height:38px;font-size:15px;font-weight:700;border-radius:9px;background:color-mix(in srgb,var(--p-roxo) 26%,var(--p-card));color:var(--p-txt);box-shadow:inset 0 0 0 1.5px var(--p-roxo)}#pkp .fd-a .bt:hover:not(:disabled){background:color-mix(in srgb,var(--p-roxo) 42%,var(--p-card))}#pkp .fd h5 small{font-weight:500;color:var(--p-dim)}#pkp .fd-h{display:flex;align-items:center;gap:10px;margin-top:10px;padding:8px 10px;border-radius:10px;background:var(--p-tri)}#pkp .fd-h .n{font-weight:700}#pkp .fd-e .ic{width:26px;height:26px;color:var(--p-dim)}#pkp .fd-s{display:flex;gap:8px;align-items:center}#pkp .fd-n{display:flex;gap:26px;margin-top:6px}#pkp .fd-n .n{font-size:22px;font-weight:700}#pkp .fd-n small{margin-left:4px}#pkp .fd p.fd-c{display:flex;align-items:center;gap:6px;color:var(--p-av)}@media (max-height:800px){#pkp .fd .fd-t{padding-top:5px;padding-bottom:5px}}#pkp .fd-v{display:flex;align-items:center;gap:12px;margin-top:10px;padding:7px 16px;border-radius:10px;background:var(--p-tri)}#pkp .fd-v>div{flex:1;min-width:0}#pkp .fd-v .d{display:block;margin:0;font-size:12px}#pkp .fd-v>div>b{font-size:16px}#pkp .fd-x{padding:2px 9px;border-radius:9px;background:var(--p-card);color:var(--p-dim);font-size:12px}#pkp .fd-m{display:flex;flex-wrap:wrap;gap:5px 12px}#pkp .fd-m>span{display:inline-flex;align-items:center;gap:5px;font-size:12.5px}#pkp .fd-m b.f4{color:var(--p-ruim)}#pkp .fd-m b.ok{color:var(--p-ok)}#pkp .fd-c .ic{width:12px;height:12px}#pkp .fd-g{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:14px}#pkp .fd-g>div{min-width:0}#pkp .fd-b{display:grid;grid-template-columns:52px 1fr 30px;align-items:center;gap:8px;font-size:12.5px;line-height:21px}#pkp .fd-b b,#pkp .fd-i b{text-align:right}#pkp .fd-i{display:flex;justify-content:space-between;gap:10px;font-size:13px;line-height:21px}#pkp .fd-i small{color:var(--p-dim)}#pkp .fd-w{display:grid;gap:7px;margin-top:14px;padding-top:12px;border-top:1px solid var(--p-linha)}#pkp .fd-l{display:flex;align-items:flex-start;gap:10px;font-size:12.5px}#pkp .fd-l>.d{flex:0 0 118px}#pkp .fd-l .tps{flex-wrap:wrap}
#pkp .dia .dia-m{display:flex;align-items:center;gap:10px;flex:1.4;min-width:0;padding-left:14px;border-left:1px solid var(--p-linha)}#pkp .dia .dia-m>span:last-child{min-width:0;display:block}#pkp .dia .dia-m .d,#pkp .dia .dia-m .t{display:block;margin:0}#pkp .dia .dia-m b.ok{display:block;font-size:17px;line-height:1.2;color:var(--p-ok)}
/* achados: o shiny da caça em destaque e os raros em ícones */
#pkp .acd{flex:1;display:grid;grid-template-columns:minmax(max-content,1fr) minmax(0,132px);gap:12px;min-height:0;align-items:center;margin-top:2px}#pkp .sh{display:flex;align-items:center;gap:10px;min-width:0}#pkp .sh-p{position:relative;flex:none;width:66px;height:66px;border-radius:12px;display:grid;place-items:center;background:var(--p-alto)}#pkp .sh-p .pk{filter:grayscale(1) brightness(.75);opacity:.55}#pkp .sh-p>.ic{width:26px;height:26px;color:var(--p-dim);opacity:.6}#pkp .sh.on .sh-p{background:radial-gradient(circle,color-mix(in srgb,var(--p-ouro) 45%,transparent),transparent 72%),var(--p-alto);box-shadow:inset 0 0 0 1.5px var(--p-ouro)}#pkp .sh.on .sh-p .pk{filter:none;opacity:1}#pkp .sh.on .sh-p>.ic{color:var(--p-ouro);opacity:1}
#pkp .sh>div{min-width:0}#pkp .sh>div>b{display:block;font-size:14px}#pkp .sh p{font-size:12px;color:var(--p-dim);white-space:nowrap}#pkp .sh p b{font-size:15px;color:var(--p-txt)}#pkp .sh p b+b,#pkp .sh p b:nth-of-type(2){margin-left:5px}#pkp .sh.on p b{color:var(--p-ouro)}#pkp .sh .d .est{font-style:normal;margin-left:5px}#pkp h4 i.est{font-style:normal}
#pkp .rr{min-width:0;display:flex;flex-direction:column;gap:6px}#pkp .rr-i{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 6px}#pkp .rr-i span{display:flex;align-items:center;gap:4px;font-size:12.5px}#pkp .rr-i img{width:20px;height:20px;object-fit:contain;image-rendering:pixelated}#pkp .achado .so-r .rr-i{grid-template-columns:repeat(5,minmax(0,1fr))}#pkp .rr-v{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 8px;margin:0;font-size:12.5px}#pkp .rr-v b{display:inline-flex;align-items:center;gap:4px;font-size:16px;color:var(--p-ok)}#pkp .rr-v b img{width:15px;height:15px}#pkp .rr-v i{font-style:normal;font-size:13px;color:var(--p-txt);margin-left:6px}#pkp .rr-i .z{opacity:.42}#pkp .rr-i .z img{filter:grayscale(1)}#pkp .rr-u p{display:flex;gap:6px;font-size:12px;line-height:1.35;border-radius:5px;padding:0 4px;margin:0 -4px}#pkp .rr-u span{color:var(--p-dim);font-variant-numeric:tabular-nums}#pkp .rr-u .nv{background:color-mix(in srgb,var(--p-ouro) 22%,transparent)}#pkp .acd.so-s,#pkp .acd.so-r{grid-template-columns:minmax(0,1fr)}#pkp .so-s .sh{gap:16px}#pkp .so-s .sh-p{width:78px;height:78px}#pkp .so-s .sh p{margin-top:4px;white-space:normal}#pkp .so-r .rr{gap:10px}#pkp .so-r .rr-i{gap:8px 12px}#pkp .so-r .rr-i span{font-size:14px;gap:7px}#pkp .so-r .rr-i img{width:26px;height:26px}
#pkp .cpc .cp-l{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:8px;margin-top:4px}#pkp .cpc .cp{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--p-alto);border-radius:9px;padding:7px 10px}#pkp .cpc.cp-t{display:flex;flex-direction:column;min-height:0}#pkp .cp-t .cp-l{flex:1;min-height:0;align-content:start;overflow:auto;padding-right:4px}#pkp .cpc h4>span{display:inline-flex;align-items:center;gap:8px}#pkp .cp-o{display:inline-flex;border:1px solid var(--p-linha);border-radius:7px;overflow:hidden}#pkp .cp-o button{border:0;background:none;color:var(--p-dim);font:inherit;font-size:12px;padding:3px 9px;cursor:pointer}#pkp .cp-o button[aria-pressed=true]{background:color-mix(in srgb,var(--p-roxo) 30%,transparent);color:var(--p-txt)}#pkp .cp-v{white-space:nowrap}#pkp .cp-m{grid-column:1/-1;justify-self:center;padding:6px 18px}#pkp .cp-i{font-size:12px;display:inline-flex;align-items:center;gap:5px}#pkp .cp-n{display:flex;flex-wrap:wrap;gap:2px 10px;margin-top:5px}#pkp .cp-n span{display:flex;flex-direction:column;line-height:1.15}#pkp .cp-n small{font-size:10.5px;margin:0;color:var(--p-dim)}#pkp .cp-n b{font-size:12px;color:var(--p-txt);display:inline!important}#pkp .cpc .cp b.e{display:block;font-size:14px}#pkp .cpc .cp p{font-size:12px;color:var(--p-dim)}#pkp .cpc .cp .cp-g{display:block;color:var(--p-ok);font-weight:700;font-size:15px}
#pkp .cpc .cp .cp-g.v-av{color:var(--p-av)}
#pkp .cpc .cp .cp-g.v-ruim{color:var(--p-ruim)}
#pkp .cpc .cp-w p{color:var(--p-txt);margin:0;font-size:12.5px;line-height:1.35}
#pkp .cpc .cp-w p.d{color:var(--p-dim)}#pkp .cpc .cp-w .av1{color:var(--p-av)}
#pkp .cpc .cp-w b.ok{color:var(--p-ok)}
#pkp .cpc .cp-w span{white-space:nowrap}
#pkp .cpc .cp-leg b{color:var(--p-txt)}
#pkp .cpc .cp-t1{display:flex;align-items:baseline;gap:2px 10px;flex-wrap:wrap}
#pkp .cpc .cp .cp-n small.cp-r{align-self:center;line-height:1.15}#pkp .cpc .cp .pr{display:flex;align-items:center;gap:4px;justify-content:flex-end;font-weight:700;margin-bottom:4px}#pkp .cpc .cp .pr img{width:16px;height:16px}
#pkp .rr-0{font-size:12px;color:var(--p-dim)}
#pkp-barra [data-fo]{position:relative}#pkp-barra [data-fo].tem::after{content:"";position:absolute;right:3px;top:1px;width:6px;height:6px;border-radius:50%;background:var(--p-av)}#pkp .rcp.qzj.foj{width:min(720px,100%)}#pkp .fo{flex:1 1 auto;min-height:0;overflow:auto;scrollbar-width:thin;padding:2px 18px 16px;display:grid;gap:12px;align-content:start;font-size:13.5px}#pkp .fo p{margin:0}#pkp .fo h5{margin:0;font-size:13px;font-weight:600;color:var(--p-dim)}#pkp .fo h5 small{font-size:12px;font-weight:500}#pkp .fo .d{color:var(--p-dim)}#pkp .fo-e{display:flex;align-items:center;gap:10px;padding:9px 13px;border-radius:10px;background:var(--p-alto)}#pkp .fo-e>.ic{width:22px;height:22px}#pkp .fo-e b{display:block;font-size:17px;line-height:1.2}#pkp .fo-e small{font-size:13px;color:var(--p-dim)}#pkp .fo-e.ok :is(b,.ic){color:var(--p-ok)}#pkp .fo-e.av{background:var(--p-avf)}#pkp .fo-e.av :is(b,.ic){color:var(--p-av)}#pkp .fo-e.ruim :is(b,.ic){color:var(--p-ruim)}#pkp .fo-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pkp .fo-b{display:flex;align-items:center;gap:12px;min-width:0;padding:9px 13px;border-radius:10px;background:var(--p-alto)}#pkp .fo-b>:first-child{flex:none;width:44px;height:44px;object-fit:contain}#pkp .fo-b>.ic{padding:7px;color:var(--p-dim)}#pkp .fo-b>.fo-m{padding:5px;image-rendering:pixelated}#pkp .fo-b>div{min-width:0}#pkp .fo-n{font-size:21px;font-weight:700;line-height:1.2}#pkp .fo-n small{font-size:13px;font-weight:600;color:var(--p-dim)}#pkp .fo section{display:grid;gap:6px}#pkp .fo-c{display:flex;flex-wrap:wrap;gap:8px}#pkp .fo-c>span{display:grid;justify-items:center;align-content:end;gap:1px;min-width:92px;padding:7px 8px;border-radius:9px;background:var(--p-alto);text-align:center;font-size:13px}#pkp .fo-c img{width:30px;height:30px;object-fit:contain}#pkp .fo-c .ic{width:24px;height:24px;color:var(--p-av)}#pkp .fo-c small{font-size:12px;color:var(--p-dim)}#pkp .fo-c small.av1{color:var(--p-av)}#pkp .fo-l{display:flex;align-items:center;gap:8px}#pkp .fo-l>.ic{width:15px;height:15px;color:var(--p-av)}#pkp .fo-2{display:flex;gap:14px;align-items:flex-start}#pkp .fo-2>section{flex:1 1 0;min-width:0;align-content:start}#pkp .fo-2:empty{display:none}
#pkp .noi{flex:none;display:flex;align-items:center;gap:8px;min-width:0;margin-top:4px;padding:4px 9px;border-radius:8px;background:var(--p-alto);line-height:1.25}#pkp .noi>img{flex:none;width:24px;height:24px;object-fit:contain;image-rendering:pixelated}#pkp .noi>.ic{flex:none;width:20px;height:20px;color:var(--p-dim)}#pkp .noi>span{min-width:0;flex:1}#pkp .noi b{display:block;font-size:14px;color:var(--p-txt)}#pkp .noi small{display:block;font-size:12px;color:var(--p-dim)}#pkp .noi small i{font-style:normal;font-weight:700;color:var(--p-txt);white-space:nowrap}#pkp .noi small img{width:13px;height:13px;vertical-align:-2px;margin-left:3px}#pkp .noi.n-ok b,#pkp .noi.n-ok>.ic{color:var(--p-ok)}#pkp .noi.n-av{background:var(--p-avf)}#pkp .noi.n-av b,#pkp .noi.n-av>.ic{color:var(--p-av)}#pkp .dura .noi~.ld{margin-top:0}#pkp .dura .noi~.ld .anel{width:38px;height:38px}#pkp .dura .noi~.ld .anel svg{width:100%;height:100%}#pkp .dura .noi~.ld .n{margin-bottom:0}#pkp .dura .noi~.bo2{margin-top:4px;padding-top:3px;padding-bottom:3px}#pkp .noi small .ni{width:15px;height:15px;object-fit:contain;image-rendering:pixelated;vertical-align:-3px;margin:0}
#pkp button.so-o{width:100%;border:0;color:inherit;font-family:inherit;text-align:left;cursor:pointer}#pkp button.so-o:hover{background:color-mix(in srgb,var(--p-txt) 12%,var(--p-alto))}#pkp .di-ab{flex:none;padding:1px 8px;border:0;border-radius:7px;background:var(--p-alto);color:var(--p-txt);font:inherit;font-size:12px;font-weight:600;line-height:18px;cursor:pointer}#pkp .di-ab:hover{background:color-mix(in srgb,var(--p-txt) 14%,var(--p-alto))}#pkp .fo .di-c{display:grid;grid-template-columns:repeat(5,1fr)}#pkp .fo .di-c>span{min-width:0}#pkp .fo .di-c .z>:is(img,.ic){opacity:.35;filter:grayscale(1)}#pkp .fo .di-c .z>*{color:var(--p-dim)}#pkp .di-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}#pkp .di-l li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:9px;background:var(--p-alto)}#pkp .di-l li>.ic{flex:none;width:26px;height:26px;margin:0 6px;color:var(--p-dim)}#pkp .di-a{flex:1;min-width:0}#pkp .di-l b{display:block;line-height:1.25}#pkp .di-l small{font-size:12.5px;color:var(--p-dim)}#pkp .di-i{display:flex;flex:none;gap:6px}#pkp .di-i span{display:flex;align-items:center;gap:2px}#pkp .di-i img{width:26px;height:26px;object-fit:contain;image-rendering:pixelated}#pkp .di-r{flex:none;width:188px;text-align:right}#pkp .so-o{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:9px;background:var(--p-alto);font-size:12.5px;line-height:1.3}#pkp .so-o>img{flex:none;width:26px;height:26px;object-fit:contain;image-rendering:pixelated}#pkp .so-o>.ic{flex:none;width:22px;height:22px;color:var(--p-ouro)}#pkp .so-o>span{min-width:0}#pkp .so-n,#pkp .so-t{display:block}#pkp .so-n b{font-size:15px}#pkp .so-t{font-size:12px;color:var(--p-dim)}#pkp .so-t b{color:var(--p-txt)}
#pkp .prx{--cor:var(--p-xp)}#pkp .px{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;margin-top:4px}#pkp .px-a{flex:1 1 auto;min-height:84px;display:flex;align-items:center;gap:14px;padding:6px 12px;border-radius:11px;background:linear-gradient(100deg,color-mix(in srgb,var(--tp,var(--p-xp)) 30%,var(--p-alto)),var(--p-alto) 70%)}#pkp .px-s{flex:none;width:76px;height:76px;display:grid;place-items:center}#pkp .px-a b{display:block;font-size:16px}#pkp .px-a .n{font-size:22px}#pkp .px-a p{font-size:12px;color:var(--p-dim)}#pkp .px-r{flex:1 1 auto;display:flex;gap:8px;min-height:0}#pkp .px-r>div{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 4px;border-radius:11px;background:var(--p-alto);text-align:center}#pkp .px-r b{max-width:100%;font-size:13px}#pkp .px-r .n{font-size:14px}#pkp .px-r small{max-width:100%;font-size:11.5px;color:var(--p-dim)}#pkp .so .px-r>div{gap:5px}#pkp .so .px-r b{font-size:13px}#pkp .px-n{white-space:nowrap}#pkp .so .px-r .px-n{padding:1px 6px}#pkp .so .px-r .n{font-size:16px}#pkp .px-n{font-size:11.5px;font-weight:700;padding:1px 9px;border-radius:9px;background:var(--p-fundo,#0003)}#pkp .prx .nm+small{display:block;margin:0;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#pkp .rcp.qzj.jmj{width:min(780px,100%)}#pkp .din{flex:1;display:flex;flex-direction:column;justify-content:center;gap:6px;min-width:0}@media(max-width:1500px){#pkp .din .n{font-size:20px!important}#pkp .din{gap:3px!important}#pkp .din p{font-size:12px!important;line-height:1.25!important}}#pkp .din .n{font-size:24px;line-height:1.1;white-space:nowrap}#pkp .din p{margin:0;font-size:12.5px;line-height:1.35;color:var(--p-txt2)}#pkp .din p b{color:var(--p-txt)}#pkp .din .ok{color:var(--p-ok)}
#pkp .jm-res{flex:none;background:var(--p-alto);border-radius:10px;padding:8px 12px;margin:0 0 8px}#pkp .jm-res p{display:grid;grid-template-columns:116px minmax(0,1fr);gap:0 12px;margin:0;padding:2px 0;font-size:14px;line-height:1.35}#pkp .jm-res p>b{font-weight:700}#pkp .jm-res small{margin:0}#pkp .jm-res p>small{grid-column:2;font-size:12px;color:var(--p-dim)}#pkp .jm-res em{font-style:normal;font-weight:700;color:var(--p-xp)}#pkp .jm-res em.ok{color:var(--p-ok)}#pkp .jm-antes{display:flex;align-items:center;gap:10px;margin-top:6px;padding-top:7px;border-top:1px solid var(--p-linha);font-size:13px;line-height:1.3}#pkp .jm-antes>.ic{flex:none;width:16px;height:16px;color:var(--p-ok)}#pkp .jm-antes>span{flex:1;min-width:0;display:flex;flex-direction:column}#pkp .jm-antes small{font-size:12px;color:var(--p-dim)}#pkp .jm{display:flex;flex-direction:column;overflow:auto}#pkp .jm-l{display:grid;grid-template-columns:128px minmax(0,1fr);gap:6px 12px;padding:9px 0;border-top:1px solid var(--p-linha)}#pkp .jm-l:first-child{border-top:0;padding-top:2px}#pkp .jm-l h3{margin:0;display:flex;align-items:center;gap:7px;height:32px;font-size:13.5px;font-weight:600;color:var(--p-txt)}#pkp .jm-l h3 .ic{width:15px;height:15px;color:var(--p-xp)}#pkp .jm-o{display:flex;flex-wrap:wrap;gap:6px}#pkp .jm-l p{margin:5px 0 0;font-size:12px;display:flex;align-items:center;gap:8px}#pkp .jm-b{all:unset;box-sizing:border-box;cursor:pointer;min-height:32px;padding:3px 13px;border-radius:8px;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha);display:flex;flex-direction:column;justify-content:center;font-size:13.5px}#pkp .jm-b b{font-weight:600}#pkp .jm-b small{margin:0;font-size:11.5px;font-weight:500;color:var(--p-dim)}#pkp .jm-b:hover{background:var(--p-alto)}#pkp .jm-b[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--p-ok);background:var(--p-alto)}#pkp .jm-b:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}#pkp .jm-i{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--p-dim);margin-left:4px}#pkp .jm-i input{width:104px;height:32px;font-size:13.5px;font-weight:600}#pkp .med{margin-left:4px;background:var(--p-alto);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp .med:hover{box-shadow:inset 0 0 0 1px var(--p-ok)}
/* agenda curta */
#pkp .ax.po{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px}#pkp .ax.po .ax-h{gap:4px}#pkp .ax.po .tt{max-width:100%}#pkp .ax.po .n{font-size:27px}#pkp .ax.po .ef{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#pkp .outm{--cor:var(--p-roxo)}#pkp .om{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:6px;min-height:0}#pkp .om>div{display:flex;align-items:center;gap:11px;padding:7px 10px;border-radius:9px;background:var(--p-alto)}#pkp .om>.at{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .om .no{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:17px;font-weight:700;background:var(--p-card)}#pkp .om small{display:block;margin:0;font-weight:500}
@container pkp (max-width:1300px){#pkp .g.g3{display:flex;flex-wrap:wrap;flex:none!important;height:auto!important}#pkp .g3>*{flex:1 1 150px;min-height:112px}#pkp .g3>:is(.dura,.eqp){flex:2 1 290px}#pkp .g3>.achado{flex:2 1 318px}#pkp .g3>.venda{flex:1 1 200px}#pkp .g3>.passos{order:-1;flex:1 0 100%}#pkp .acd{gap:8px}#pkp .sh-p{width:54px;height:54px}#pkp .bo2 small{display:none}#pkp .g3 .ax.po .n{font-size:22px}}
@container pkp (max-width:780px){#pkp .meta>.me-e{grid-column:1/-1}#pkp .me-s{grid-template-columns:repeat(3,minmax(0,1fr))}#pkp .me-f{flex-wrap:wrap}#pkp .me-f .me-nm{max-width:none;flex:1 1 180px}#pkp .qz-o,#pkp .qz-o:is(.nivel,.reserva,.tema){grid-template-columns:1fr 1fr}#pkp .jm-l{grid-template-columns:minmax(0,1fr)}#pkp .jm-l h3{height:auto}#pkp .rcp.qzj{height:auto;max-height:min(100%,100vh);margin:0 auto auto}}
@container pkp (max-width:460px){#pkp .qz-o{grid-template-columns:1fr}}
/* próximos passos */
#pkp .passos{--cor:var(--p-xp)}#pkp .tl{flex:1;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin-top:4px;min-height:0}#pkp .tl>div{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0;padding:0 4px}#pkp .tl>div::before{content:"";position:absolute;top:11px;left:-50%;width:100%;height:2px;background:var(--p-linha)}#pkp .tl>div:first-child::before{display:none}
#pkp .tl .bl{position:relative;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--p-alto);color:var(--p-dim);flex:none}#pkp .tl .n{font-size:14px;margin:4px 0 1px}#pkp .tl p{font-size:11.5px;line-height:1.1;color:var(--p-dim);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#pkp .tl>.pr .bl{background:var(--p-xp);color:var(--p-sx,#08131f)}#pkp .tl>.pr p{color:var(--p-txt)}
/* agenda */
#pkp .ax{flex:1;min-height:0;display:grid;grid-template-columns:178px minmax(0,1fr);gap:14px;margin-top:4px}#pkp .ax.so{grid-template-columns:1fr}
#pkp .ax-h{min-width:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:3px;padding:6px 10px;border-radius:8px;background:var(--p-alto)}
#pkp .ax-h .tt{display:flex;align-items:center;gap:7px;font-size:14px;line-height:1.15}#pkp .ax-h .bl{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--p-xp);color:var(--p-sx,#08131f)}
#pkp .ax-h .n{font-size:26px;line-height:1.05}#pkp .ax-h .qd{font-size:12px;color:var(--p-dim)}
#pkp .ax .ef{font-size:12px;line-height:1.2;color:var(--p-dim)}#pkp .ax .ef i{font-style:normal;font-size:9px;margin-right:4px;vertical-align:1px}#pkp .ax .pe{color:var(--p-ruim)}#pkp .ax .ga{color:var(--p-ok)}
#pkp .ax .fz{padding:1px 7px;border-radius:7px;font-size:11px;font-weight:600;line-height:1.45;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;color:var(--p-ouro);border:1px solid color-mix(in srgb,var(--p-ouro) 45%,transparent)}
#pkp .ax-l{min-width:0;min-height:0;display:grid;grid-template-columns:auto 42px 14px auto minmax(0,1fr) auto;grid-auto-rows:minmax(20px,1fr);column-gap:8px}#pkp .ax-l .ef{padding-left:6px}
#pkp .ax-l>div{grid-column:1/-1;display:grid;grid-template-columns:subgrid;align-items:center;font-size:12.5px;border-top:1px solid transparent}
#pkp .ax-l>.nd{border-top-color:var(--p-linha)}#pkp .ax-l .dl{font-size:12px;white-space:nowrap}#pkp .ax-l .hr{font-variant-numeric:tabular-nums;color:var(--p-dim)}#pkp .ax-l .ic{width:14px;height:14px;color:var(--p-dim)}#pkp .ax-l .ti{font-weight:600}#pkp .ax-l .ef{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#pkp .ax-l .hr i{font-style:normal}#pkp .ax-l .hr .ap{display:none}#pkp .g3.tem-agd>.achado .rr-u b{white-space:normal;line-height:1.2}#pkp .ax-h.ur{background:var(--p-avf);box-shadow:inset 0 0 0 2px var(--p-av)}#pkp .ax-h.ur .bl{background:var(--p-av)}#pkp .ax .ur :is(.n,.hr){color:var(--p-av);font-weight:700}
@container pkp (min-width:1041px) and (max-width:1300px){#pkp .g.g3{grid-template-columns:var(--cols2)}#pkp .g.g3>.passos{order:0}#pkp .g3 .ld{flex-direction:column;align-items:flex-start;justify-content:space-evenly;gap:4px}#pkp .g3 .ld>div{gap:7px}#pkp .g3 .anel{width:36px;height:36px}#pkp .g3 .anel svg.cv{width:100%;height:100%}#pkp .g3 .ld>div:nth-last-child(n+3):first-child .q+.q,#pkp .g3 .ld>div:nth-last-child(n+3):first-child~div .q+.q{display:none}#pkp .g3 .dia .co img{width:32px;height:32px}#pkp .g3 .dia .n{font-size:16px}#pkp .g3 .c,#pkp .g3 .dia{padding-left:9px;padding-right:9px}}
@container pkp (max-width:1300px){#pkp .ax{grid-template-columns:150px minmax(0,1fr);gap:10px}#pkp .ax-l{column-gap:6px}}
@container pkp (max-width:560px){#pkp .ax{grid-template-columns:1fr}#pkp .ax-l{grid-template-columns:auto 42px 14px minmax(0,1fr) auto;grid-auto-rows:auto}#pkp .ax-l .ef{padding-left:0}#pkp .ax-l>div{padding:4px 0}#pkp .ax-l .ef{grid-row:2;grid-column:4/-1;white-space:normal}#pkp .ax-l .ef+*{grid-row:1;grid-column:5}}
#pkp .agd{container:agx/inline-size}
@container agx (min-width:521px) and (max-width:680px){#pkp .ax:not(.po,.so){grid-template-columns:150px minmax(0,1fr);gap:9px}#pkp .ax:not(.po,.so) .ax-h{padding-left:7px;padding-right:5px}#pkp .ax:not(.po,.so) .ax-h .tt{gap:5px;font-size:13px}#pkp .ax:not(.po,.so) .ax-h .bl{width:20px;height:20px}#pkp .ax-l{column-gap:6px}#pkp .ax-l .ef{white-space:normal;line-height:1.1}#pkp .ax-l .fz{display:none}#pkp .ax-l .ef.sz{grid-column:5/-1;padding-left:0;text-align:right}}
@container agx (max-width:520px){#pkp .ax:not(.po,.so){grid-template-columns:150px minmax(0,1fr);gap:9px}#pkp .ax-l{grid-template-columns:auto auto minmax(0,1fr);column-gap:6px}#pkp .ax-l .hr .ap{display:block;font-size:10.5px;line-height:1}#pkp .ax-l .hr{line-height:1.05}#pkp .ax-l .hr .ex{display:none}#pkp .ax-l :is(.ic,.ef,.est,.fz){display:none}#pkp .ax-l>div>span:empty{display:none}#pkp .ax-l .ti{white-space:normal;line-height:1.15}#pkp .ax-l .hr:empty{display:block!important}}
#pkp small.sb{display:block;margin:0;font-size:11.5px;line-height:1.2;font-weight:500;color:var(--p-dim);white-space:nowrap}#pkp small.sb b{display:inline;font-size:inherit;font-weight:700;color:var(--p-txt);opacity:.85}#pkp .lc .eu .n .ph{display:inline!important;margin-left:3px!important}#pkp .lc .eu .sb b{display:block}#pkp .pod .nm{flex-wrap:wrap;justify-content:center;row-gap:0}#pkp .meta:has(.me-ok){grid-template-columns:auto minmax(0,1fr)!important;gap:18px}#pkp .me-ok .me-s{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px}#pkp .me-ok .me-s button{padding-top:3px!important;padding-bottom:3px!important}
#pkp .me-ok{container-type:inline-size}#pkp .me-ok.m3{gap:4px}#pkp .me-ok.m3 .me-s{grid-template-columns:repeat(var(--n),minmax(0,1fr))!important}@container (max-width:470px){#pkp .me-ok.m3 .me-s{grid-template-columns:minmax(0,1fr)!important}}#pkp .m3 .me-okt .bt{height:22px;padding:0 8px;font-size:11.5px;font-weight:600;white-space:nowrap}#pkp .m3 .me-okt .bt:first-of-type{margin-left:auto}#pkp .m3 .me-s .c3{display:flex;flex-direction:column;padding:2px 7px 3px!important;font-size:12px;line-height:14px;white-space:nowrap;font-variant-numeric:tabular-nums}#pkp .m3 .me-s .c3.rec{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .m3 .h3{display:flex;align-items:center;gap:5px;min-width:0}#pkp .m3 .h3>*:first-child{flex:none}#pkp .m3 .h3 b{font-size:12.5px;line-height:21px;overflow:hidden;text-overflow:ellipsis}#pkp .m3 .c3 b{display:inline;font-size:12.5px}#pkp .m3 .h3 b{display:block}#pkp .m3 .g{display:flex;align-items:center;gap:4px}#pkp .m3 .g img{width:13px;height:13px}#pkp .m3 .c3 .m{color:var(--p-dim)}#pkp .m3 .q{font-weight:600}#pkp .m3 .p3{margin:0;font-size:11.5px;line-height:13px}#pkp .m3 .p3 b{color:var(--p-ok)}@container (max-width:520px){#pkp .me-ok .me-s{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
#pkp .me-ok .me-s button.op{display:flex;align-items:center;gap:6px;padding-left:6px!important;padding-right:4px!important}
#pkp .me-s .op>*{flex:none}#pkp .me-s .op>.tx{flex:1;min-width:0}#pkp .me-s .op .qd{color:var(--p-txt);white-space:nowrap}#pkp .me-ok{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:7px}#pkp .me-okt{display:flex;align-items:center;gap:6px;font-size:14.5px;font-weight:700;color:var(--p-ok)}#pkp .me-okt .ic{width:15px;height:15px}#pkp .g0 .mo-a .xm{display:none}#pkp .g0 .mo-a .bt{min-width:0}@container pkp (max-width:1040px){#pkp .g0 .lucro h4>span{display:none}#pkp .g0 .mo-a .bt{padding:0 7px;font-size:11.5px}}#pkp .lucro:has(.og){container:lcx/inline-size}#pkp .lucro:has(.og) .lu-n{margin-top:2px}#pkp .lucro:has(.og) .lu-b{margin-top:7px}#pkp .og{flex:1 1 auto;min-height:0;margin:7px -11px -9px;padding:6px 12px 7px;border-radius:0 0 9px 9px;background:color-mix(in srgb,var(--p-txt) 4%,transparent);box-shadow:inset 0 1px 0 var(--p-linha);display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 16px}#pkp .og-n,#pkp .og-e{display:flex;flex-direction:column;justify-content:center;gap:4px}#pkp .lucro:has(.og-e)>:is(.lu-b,.lu-c){display:none}#pkp .og p{margin:0}#pkp .og .og-t{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:var(--p-dim);min-width:0}#pkp .og-t .ic{width:13px;height:13px;color:var(--p-ouro);flex:none}#pkp .og-n .og-t{color:var(--p-txt);font-size:13.5px}#pkp .og .me-s{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}#pkp .og .og-d{font-size:14px;font-weight:700;margin:auto 0 0}#pkp .og .og-d+.n{margin-bottom:auto}#pkp .og .me-s b{color:var(--p-ouro)}#pkp .og .me-s button{padding:2px 8px 3px;line-height:1.12}#pkp .og .me-s small{line-height:1.15}#pkp .og .me-s{gap:4px}#pkp .og-n .me-s{flex:1 1 auto;max-height:128px;grid-auto-rows:minmax(0,1fr)}#pkp .og-e .mo{margin:0;padding:0;border:0}#pkp .og-a,#pkp .og-c{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;min-width:0;max-width:170px}#pkp .og-c{align-items:flex-end;text-align:right}#pkp .og-v{font-size:27px;color:var(--p-ouro);line-height:1.05}#pkp .og-c .n{font-size:25px;color:var(--p-ok);line-height:1.05;white-space:nowrap}#pkp .og-c .n.ruim{color:var(--p-ruim);font-size:19px}#pkp .og-c .d b{color:var(--p-txt)}#pkp .og .d{font-size:12px;white-space:nowrap}#pkp .og .med{margin:0;font-size:13px}#pkp .og-g{display:flex;flex-direction:column;min-width:0;min-height:48px}#pkp .og-g>div{position:relative;flex:1;min-height:34px;margin:6px 8px 0 5px}#pkp .og-g svg:not(.ic){position:absolute;inset:0;width:100%;height:100%;overflow:visible}#pkp .og-g path.t{stroke:var(--p-ok);stroke-dasharray:2 4;opacity:.55;vector-effect:non-scaling-stroke;fill:none}#pkp .og-g path.f{fill:var(--p-ouro);opacity:.16}#pkp .og-g path.l{stroke:var(--p-ouro);stroke-width:2;stroke-dasharray:5 4;vector-effect:non-scaling-stroke;fill:none}#pkp .og-g i{position:absolute;left:-5px;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:var(--p-txt)}#pkp .og-g>div>.ic{position:absolute;right:-9px;top:-9px;width:16px;height:16px;color:var(--p-ok)}#pkp .og-g>p{display:flex;justify-content:space-between;font-size:11px;color:var(--p-dim);padding-top:3px;white-space:nowrap}@container lcx (max-width:440px){#pkp .og{column-gap:9px}#pkp .og-v{font-size:23px}#pkp .og-c .n{font-size:21px}}@container lcx (max-width:318px){#pkp .og{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(48px,1fr);gap:4px 12px}#pkp .og-g{grid-column:1/-1;grid-row:2}#pkp .og-a,#pkp .og-c{gap:2px}}@container pkp (max-width:1040px){#pkp .g .lucro:has(.og){min-height:252px}#pkp .og{margin-bottom:-7px}}#pkp .px{gap:6px}#pkp .px-a{min-height:64px;padding:4px 12px}#pkp .px-s{height:60px}#pkp .px-r{gap:6px}#pkp .px-r>div{gap:0;padding:4px}#pkp .ax.po .ax-h{gap:2px;padding:4px 10px}#pkp .mo-g2{display:none}#pkp .g0 .mo-g1{display:none}#pkp .g0 .mo-g2{display:inline}#pkp .g0 .lucro{position:relative}#pkp .g0 .mo-v{position:absolute;top:4px;left:122px;margin:0;padding:0;border:0}#pkp .g0 .mo-v .bt{height:20px;padding:0 8px;font-size:11.5px}#pkp .g0 .lucro:has(.med) .lu-m,#pkp .g0 .mo .mo-b,#pkp .g0 .mo .mo-b+.mo-l{display:none}#pkp .g0 .mo:not(.mo-e){margin-top:auto;padding-top:4px}#pkp .g0 .mo-v{padding:0!important;margin:0!important}#pkp .g0 .lucro:has(.mo-e)>:is(.lu-n,.lu-b,.lu-c,.lu-m){display:none}#pkp .g0 .mo-e{margin:auto 0;padding:0;border:0}#pkp .ri-n .sb{font-size:12.5px;margin-top:-3px}#pkp .pod .sb{margin:-4px 0 6px;max-width:100%}#pkp .pod .sb b{display:block;font-size:12.5px}#pkp .px-r .n small{font-size:11px}#pkp .mr .sb{text-align:right}#pkp .ag-i .sb{margin-top:2px}
@container pkp (max-width:1040px){#pkp .g .lucro:has(.mo){min-height:236px}}/* Cofre largo (1920): com o selo da média ou o XP do pokémon, a coluna do XP usa o lado em vez de ganhar linhas. */
@container pkp (min-width:1301px){#pkp .g.g0 .ri-n.ri-c{display:grid;grid-template-columns:auto 1fr;align-content:center;align-items:baseline;gap:3px 8px}#pkp .g.g0 .ri-n.ri-c>*{grid-column:1/-1}#pkp .g.g0 .ri-n.ri-c>.n{grid-column:1}#pkp .g.g0 .ri-n.ri-c>.sel{grid-column:2;grid-row:1;justify-self:start}#pkp .g.g0 .ri-c .ri-pk br{display:none}#pkp .g.g0 .ri-c .ri-pk{margin-left:8px}}
/* Cofre em tela baixa (1366x768, 1280x720): os três cartões cabem inteiros sem tirar espaço das Capturas. O XP em duas linhas e a contagem de capturas no balão. */
@container pkp (min-width:781px) and (max-width:1300px){#pkp .g.g0 .ri-n{display:grid;grid-template-columns:auto auto;justify-content:start;align-content:center;align-items:baseline;gap:2px 8px}#pkp .g.g0 .ri-n>.n{grid-column:1}#pkp .g.g0 .ri-n>.sel{grid-column:2;grid-row:1;justify-self:start}#pkp .g.g0 .ri-n>.sb{grid-column:1;margin:0}#pkp .g.g0 .ri-n>p{grid-column:2}#pkp .g.g0 .nvs{margin-top:2px}#pkp .g.g0 .mn{margin-top:2px;padding-top:2px}#pkp .g.g0 .ri-pk,#pkp .g.g0 .lu-cp{display:none}}
#pkp .g0>.lucro{container:lu0/inline-size}@container lu0 (max-width:345px){#pkp .g0 .lu-c{grid-template-columns:auto auto;justify-content:space-between;gap:0 10px}#pkp .g0 .lu-c s{display:none}#pkp .g0 .lu-c span:first-letter{text-transform:uppercase}#pkp .g0 .lu-m{flex-wrap:wrap;column-gap:8px;row-gap:0;padding-top:2px;line-height:1.15;font-size:11px}#pkp .g0 .lu-m b{font-size:12px}}@media (max-height:800px){@container lu0 (max-width:345px){#pkp .g0 .lu-n{margin-top:0;align-items:center}#pkp .g0 .lu-t{display:inline;margin:0 6px 0 0}#pkp .g0 .lu-n .n,#pkp .g0 .lucro .lu-n>div:last-of-type .n{font-size:21px}#pkp .g0 .lu-b{display:none}#pkp .g0>.lucro{padding-top:4px;padding-bottom:3px}#pkp .g0 .lucro .lu-n>p{line-height:1.08;margin:0;font-size:11.5px}#pkp .g0 .lu-c{margin-top:2px}#pkp .g0 .lu-c p{line-height:1.13;font-size:12px}#pkp .g0 .lu-c p:first-child{font-size:13px}#pkp .g0 .mo:not(.mo-e){padding-top:2px;margin-top:4px}#pkp .g0 .lu-m{margin-top:3px}}}#pkp .mo .med .mo-v2{flex:none;white-space:nowrap}
/* vendas e achados */
#pkp .venda{--cor:var(--p-ouro);container:vdx/inline-size}@container vdx (max-width:175px){#pkp .ve>div{gap:6px}#pkp .ve .t.e{white-space:normal;line-height:1.1;overflow-wrap:anywhere}}#pkp .achado{--cor:var(--p-roxo)}#pkp .li{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;min-height:0;margin-top:2px}#pkp .li>div{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:8px;align-items:center;min-width:0}#pkp .li .t{font-weight:600;display:block}#pkp .li .s{font-size:11.5px;color:var(--p-dim);display:block}#pkp .li.ve>div{padding:3px 8px;margin:0 -8px;border-radius:7px}#pkp .li.ve .n{font-size:15px}#pkp .li.ve .vd{background:color-mix(in srgb,var(--p-ok) 15%,transparent)}#pkp .li.ve .vd :is(.s b,.n){color:var(--p-ok)}#pkp .achado .vz{flex-direction:column;align-items:flex-start;justify-content:center;gap:5px;line-height:1.3}#pkp .achado .vz p{color:var(--p-txt)}#pkp .li .n{font-size:16px;display:flex;align-items:center;gap:4px}#pkp .li .n img{width:20px;height:20px}#pkp .li .bi{width:30px;height:30px;border-radius:7px;background:var(--p-alto);display:grid;place-items:center;color:var(--p-roxo)}#pkp .li .bi.ruim{color:var(--p-ruim)}
#pkp .vz{flex:1;display:flex;align-items:center;gap:9px;color:var(--p-dim)}#pkp .vz .ic{width:22px;height:22px;opacity:.5}
/* selo de força e aba Time */
:is(#pkp,#pkp-dica) .slf{display:inline-flex;align-items:center;gap:3px;height:16px;padding:0 6px 0 4px;border-radius:8px;font:700 11px/16px Barlow,"Segoe UI",sans-serif;white-space:nowrap;color:var(--p-dim);background:var(--p-tri)}
#pkp .tm>div{position:relative}#pkp .tm .slf{position:absolute;top:4px;left:50%;transform:translateX(-50%);z-index:1;height:auto;line-height:12px;padding:2px 5px;gap:2px;text-align:center}#pkp .tm .pk{padding-top:30px}#pkp .slf .ic{width:9px;height:9px;color:inherit}#pkp .slf.ok{color:var(--p-ok);background:color-mix(in srgb,var(--p-ok) 17%,var(--p-card))}#pkp .slf.av1{color:var(--p-av);background:color-mix(in srgb,var(--p-av) 17%,var(--p-card))}#pkp .slf.ruim{color:var(--p-ruim);background:color-mix(in srgb,var(--p-ruim) 17%,var(--p-card))}#pkp .eqp{--cor:var(--p-roxo)}#pkp .eqp .tm{margin-top:4px}#pkp .eqp .tm{gap:3px}#pkp .eqp .tm>div{container:pkptc/size;min-height:92px;cursor:pointer}#pkp .eqp .tm>div:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}#pkp .eqp .tm .e{flex:none;line-height:13px}#pkp .tm .ros{--fw:100cqw;--fh:calc(100cqh - 37px);position:relative;flex:none;width:var(--fw);height:var(--fh);margin:0 -2px 1px}#pkp .tm .ros .pk{position:absolute;inset:0;padding:0;display:block;width:auto!important;height:auto!important}#pkp .tm .ros .pk>*{--f:min(var(--fw)/var(--mw),var(--fh)/var(--mh));--pd:calc(1px/var(--dpr));--u:max(round(down,var(--f),var(--pd)),round(down,var(--f),1px),min(var(--f),.99px));position:absolute;width:calc(var(--w)*var(--u));height:calc(var(--h)*var(--u));left:round(calc(var(--fw)/2 - var(--x)*var(--u)),var(--pd));top:round(calc(var(--fh) - var(--b)*var(--u) - max(0px,(var(--fh) - var(--mh)*var(--u))/2)),var(--pd));max-width:none;max-height:none;object-fit:fill;image-rendering:pixelated}#pkp .tm .ros.rvz .pk>*{width:26px;height:26px;inset:0;margin:auto}#pkp .eqp .tm .slf{display:none}#pkp .eqp .tm .n{flex:none;display:flex;align-items:center;justify-content:center;gap:3px;height:14px;max-width:100%}#pkp .tm .ncl{display:inline-flex;align-items:center;gap:2px;margin-left:2px;font-size:11px}#pkp .tm .ncl .ic{width:10px;height:10px}#pkp .tm .ncl.vf{display:none;color:var(--p-dim);font-weight:600}
@container pkptc (max-width:95.9px){#pkp .tm .ros{--fh:calc(100cqh - 51px)}#pkp .eqp .tm>div .n{display:block;height:28px;line-height:14px;text-align:center;white-space:nowrap}#pkp .eqp .tm .ncl{display:flex;justify-content:center;align-items:center;height:14px;margin:0}}@container pkptc (max-width:64px){#pkp .eqp .tm>div .n{font-size:12.5px;letter-spacing:-.3px}#pkp .eqp .tm>div .n small{font-size:10px}}@container pkptc (min-width:80px) and (max-width:95.9px) and (max-height:111.9px){#pkp .tm .ros{--fh:calc(100cqh - 37px)}#pkp .eqp .tm>div .n{display:flex;height:14px;font-size:12.5px}#pkp .eqp .tm .ncl{flex:none;font-size:10.5px}#pkp .eqp .tm .ncl .ic,#pkp .eqp .tm .ncl.vf{display:none}}
@media (min-resolution:1dppx){@container pkptc (min-width:85px) and (max-width:105px) and (min-height:96px){#pkp .tm .ros{--fh:calc(100cqh - 41px);margin:-4px -2px 0}#pkp .tm .ros .pk{overflow:hidden;-webkit-mask:linear-gradient(#000 72%,transparent);mask:linear-gradient(#000 72%,transparent)}#pkp .tm .ros:not(.rvz) .pk>*{--u:max(1px,min(2px,(var(--fw) + 12px)/var(--w)));left:calc(var(--fw)/2 - var(--l)*var(--u));top:calc(max(4px,(var(--fh) - (var(--b) - var(--t))*var(--u))/2) - var(--t)*var(--u))}#pkp .eqp .tm .slf{display:inline-flex;flex:none;position:static;transform:none;margin:-9px 0 2px;z-index:1;height:16px;line-height:16px;padding:0 6px 0 4px;box-shadow:0 0 0 2px var(--p-card)}#pkp .eqp .tm>div .n{display:flex;height:14px;font-size:14px}#pkp .eqp .tm .n .ncl{display:none}}}
@media (min-resolution:1dppx){@container pkptc (min-width:94px) and (max-width:105px) and (min-height:96px) and (max-height:124px){#pkp .eqp:not(.eqv) .tm .ros:not(.rvz) .pk>*{--u:calc(min(1cqw,.6px)*100/var(--c));left:calc(50cqw - var(--l)*var(--u));top:calc(4px - var(--t)*var(--u))}}}
@container pkp (max-width:1040px){#pkp .eqp .tm{flex:none;height:92px}#pkp .eqv .tm{height:110px}#pkp .eqv{grid-template-rows:auto auto}}
#pkp .eqp .tm .slf br{display:none}#pkp .eqp .tm .e{letter-spacing:-.3px}#pkp .eqp:not(.eqv) .tm .e{font-size:10.5px}@container pkp (max-width:1040px){#pkp .eqv .tm .e{font-size:10.5px}#pkp .eqv p{font-size:11px;letter-spacing:-.2px}#pkp .g.tem-eqv.tem-ritmo>.eqv{grid-column:1/-1}#pkp .g.tem-eqv.tem-ritmo>.ritmo{grid-column:auto}}#pkp .eqp .n small{margin:0}#pkp .eqp .tm .n{font-size:14px}#pkp .eqv{display:grid;grid-template-columns:122px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:0 12px}#pkp .eqv h4{grid-column:1}#pkp .eq-a{grid-column:1;grid-row:2;min-height:0;display:flex;flex-direction:column}#pkp .eq-b{grid-column:2;grid-row:1/3;min-width:0;min-height:0;display:flex;flex-direction:column}#pkp .eq-r{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}#pkp .eq-r img{height:52px;width:auto}#pkp .eq-r .n{font-size:26px}#pkp .eq-r .n small{margin-left:3px}#pkp .eq-v .t{font-size:12px;color:var(--p-dim)}#pkp .eq-v p{display:flex;align-items:center;justify-content:space-between;margin:2px 0 4px;font-size:11px;line-height:1.2;text-align:right;color:var(--p-dim)}#pkp .eq-v .n{font-size:22px}#pkp .eqv .bar{display:block;height:6px}#pkp .eq-h{display:flex;justify-content:space-between;margin:0;font-size:12px;color:var(--p-dim)}#pkp .eq-m{margin-top:7px;font-size:12px}#pkp .eq-m p{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 8px;margin:0 0 4px;color:var(--p-dim);white-space:nowrap}#pkp .eq-m b{color:var(--p-txt)}#pkp .eq-m b.o{color:var(--p-ouro)}#pkp .eq-b>.d{margin-top:7px}#pkp .eq-u u{width:22px;height:1px;background:currentColor;opacity:.6;align-self:center}#pkp .eq-u{margin-top:5px;font-size:11px;color:var(--p-dim)}#pkp .eq-u p{display:flex;gap:7px;margin:0 0 3px}#pkp .eq-u p b{color:var(--p-txt);margin-right:auto}#pkp .eq-u>div{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px}#pkp .eq-u i{font:700 10.5px/18px Barlow,"Segoe UI",sans-serif;text-align:center;border-radius:4px;background:color-mix(in srgb,var(--p-ok) 24%,var(--p-card));color:var(--p-ok)}#pkp .eq-u i.d{background:color-mix(in srgb,var(--p-ruim) 24%,var(--p-card));color:var(--p-ruim)}
#pkp .g3>.dura{container:pkpdu/inline-size}@container pkpdu (min-width:320px){#pkp .g3 .dura .noi~.ld{flex-direction:row;align-items:center;justify-content:space-between;gap:4px 8px}#pkp .g3 .dura .noi~.ld>div{gap:6px}#pkp .g3 .dura .noi~.ld .anel{width:32px;height:32px}#pkp .g3 .dura .noi~.ld .n{font-size:15px}#pkp .g3 .dura .noi~.ld .q{font-size:11.5px;letter-spacing:-.2px}}@container pkpdu (min-width:220px) and (max-width:319.9px){#pkp .g3 .dura .noi~.ld{flex-direction:row;align-items:center;justify-content:space-evenly;gap:4px}#pkp .g3 .dura .noi~.ld>div{flex:1 1 0;flex-direction:column;gap:2px;text-align:center}#pkp .g3 .dura .noi~.ld .anel{width:30px;height:30px}#pkp .g3 .dura .noi~.ld .n{font-size:14px;line-height:15px}#pkp .g3 .dura .noi~.ld .q{font-size:11px;line-height:13px;letter-spacing:-.2px}}@media (max-height:900px){@container pkp (min-width:1041px) and (max-width:1330px){#pkp .g>.c{padding-top:6px;padding-bottom:6px}#pkp .g.g3 .agd .ax.ax:not(.po,.so) .ax-l{grid-auto-rows:minmax(18px,max-content)}#pkp .g.g3 .agd .ax.ax:not(.po,.so) .ax-l>div{padding:1px 0}#pkp .g.g3 .agd .ax.ax:not(.po,.so) .ax-l .ti{padding:0}}}#pkp .eqv.eqp .tm .ros:not(.rvz) .pk>*{--f:min(2px,(var(--fw) - 2px)/var(--w),(var(--fh) - 2px)/(var(--b) - var(--t)));--u:max(min(var(--f),1px),round(down,var(--f),.25px));left:calc(var(--fw)/2 - var(--x)*var(--u));top:calc(max(2px,(var(--fh) - (var(--b) - var(--t))*var(--u))/2) - var(--t)*var(--u))}@media (max-height:900px) and (min-width:1381px) and (max-width:1500px){#pkp{gap:5px;padding-top:4px;padding-bottom:4px}}#pkp .eqv{container:pkpev/inline-size}@container pkp (min-width:1041px) and (max-width:1330px){#pkp .g.tem-eqv.tem-lucro>.ritmo :is(h4 .oq,.nvs p .e){display:none}}@container pkpev (max-width:600px){#pkp .eqv .eq-a{grid-column:2;grid-row:1;flex-direction:row;align-items:center;justify-content:space-between;gap:12px}#pkp .eqv .eq-b{grid-column:1/-1;grid-row:2}#pkp .eqv .eq-r{flex:none;display:grid;grid-template-columns:auto auto;gap:0 8px;justify-items:start}#pkp .eqv .eq-r img{grid-row:1/3;height:30px}#pkp .eqv .eq-r .n{font-size:18px;line-height:18px}#pkp .eqv .eq-r .d{font-size:11.5px;line-height:13px}#pkp .eqv .eq-v{display:grid;grid-template-columns:auto auto;gap:0 8px;align-items:center}#pkp .eqv .eq-v .t{grid-column:1/-1;display:none}#pkp .eqv .eq-v p{grid-column:1/-1;margin:0 0 3px;gap:8px}#pkp .eqv .eq-v .n{font-size:18px}#pkp .eqv .eq-v .bar{grid-column:1/-1;height:4px}#pkp .eqv h4{align-self:center;margin:0}}@container pkp (min-width:1041px){#pkp .g.g3 .agd .ax.ax:not(.po,.so) .ax-l .hr{text-align:right}}#pkp .agd .ax-l .hr{white-space:nowrap}#pkp.nm2 .pod .nm{flex-direction:column;flex-wrap:nowrap;gap:0;line-height:1.2}#pkp.justa{padding-bottom:2px}#pkp.justa .og{grid-template-rows:auto minmax(30px,1fr);row-gap:2px}#pkp.justa .og-g{min-height:0}#pkp.justa .og-g>div{min-height:14px;margin-top:8px}
#pkp .ge1,#pkp .ge4{flex:0 0 auto}#pkp .ge4 h4 .tri{margin-left:auto}#pkp .ge2{flex:1.12 0 240px}#pkp .ge3{flex:1.2 0 238px}
#pkp .oqs{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:4px;margin-top:6px}#pkp .oqs>div{flex:1;display:flex;align-items:center;gap:10px;min-width:0;min-height:36px;padding:2px 8px;border-radius:9px;background:var(--p-alto)}#pkp .num{flex:none;width:19px;height:19px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--p-linha);color:var(--p-txt)}#pkp .oqs .tr{display:flex;gap:2px}#pkp .nmo{flex:1;font-size:14px}#pkp .oqs .n{font-size:17px;white-space:nowrap;margin-left:8px}#pkp .oqs .n small{margin:0 0 0 3px;font-size:11px}#pkp .oqs .tod{background:color-mix(in srgb,var(--p-ok) 13%,var(--p-card))}
#pkp .cam{flex:1;display:flex;flex-direction:column;gap:7px;margin-top:5px;min-height:0}#pkp .cam small{margin:0}#pkp .cam b.av1{color:var(--p-av)}
#pkp .tre .bt{flex:none}#pkp .tre-s{display:flex;align-items:center;gap:3px}#pkp .tre-s .vai{width:11px;height:11px}#pkp .tre-p{border-radius:7px;padding:2px;line-height:0}#pkp .tre-p.ja{opacity:.4}#pkp .tre-p.ag{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .tre-a{min-width:0;flex:1}
#pkp .opv{width:28px;height:25px;padding:0;justify-content:center;flex:none}
#pkp .nvz{flex:1;display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;overflow:hidden}#pkp .nvb{all:unset;cursor:pointer;display:flex;align-items:center;gap:4px;padding:0 7px 0 3px;border-radius:7px;font-size:13.5px;font-variant-numeric:tabular-nums}#pkp .nvb:hover{background:var(--p-card)}#pkp .nvb:focus-visible{outline:2px solid var(--p-xp)}
#pkp .ops{display:flex;align-items:center;gap:7px;min-width:0}#pkp .ops>small{margin:0}#pkp .opb{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:7px;height:30px;padding:0 9px;border-radius:8px;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha);font-size:13px;min-width:0;white-space:nowrap}#pkp .opb:hover{box-shadow:inset 0 0 0 1px var(--p-xp)}#pkp .opb:focus-visible{outline:2px solid var(--p-xp)}#pkp .opb small{margin:0;font-size:12px}#pkp .opb .ic{width:11px;height:11px}#pkp .opb>.ic:last-child{color:var(--p-roxo)}#pkp .opb .ok,#pkp .ac .ok{font-weight:700}
#pkp .oq0{display:flex;align-items:center;gap:12px;min-height:44px;margin-top:4px}#pkp .oq0 .ic{width:26px;height:26px}#pkp .oq0 .ic.ok{color:var(--p-ok)}#pkp .oq0 b{display:block;font-size:17px}#pkp .oq0 small{margin:0;font-size:12.5px;font-weight:500}
#pkp .rea{display:flex;flex-direction:column;justify-content:center;gap:3px;padding-right:18px;border-right:1px solid var(--p-linha)}#pkp .rea .n{font-size:32px;line-height:1}#pkp .rea p{margin:0;font-size:12.5px;color:var(--p-dim);white-space:nowrap}#pkp .rea p b:not(.ok,.ruim){color:var(--p-txt)}
@container pkp (max-width:1040px){#pkp .nvz{flex:1 0 calc(100% - 40px);gap:2px}#pkp .nvb{padding-right:4px}#pkp .ac small,#pkp .ops .opb>.ic:last-child,#pkp .opb small{display:none}}
#pkp .eq>div{padding:8px 10px;gap:6px}#pkp .rg{position:relative;height:9px;flex:none}#pkp .rg>i{position:absolute;top:-2px;width:5px;height:13px;margin-left:-2.500px;border-radius:3px;background:var(--p-txt);box-shadow:0 0 0 2px var(--p-card)}
#pkp .nvr{white-space:nowrap}#pkp .nvr i{font-style:normal;margin-left:4px}#pkp .nvr i.ruim{color:var(--p-ruim);font-weight:600}#pkp-dica .fc-q{margin-top:9px;padding-top:9px;border-top:1px solid var(--p-linha);font-size:12.5px;line-height:1.35}#pkp-dica .fc-q p{margin:4px 0 0}#pkp .dois{display:grid;justify-items:start;grid-template-columns:auto auto;justify-content:start;align-items:center;gap:2px 7px}#pkp .dois>small{margin:0;font-size:11.5px;white-space:nowrap}#pkp-dica .fc-h{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px}#pkp-dica .fc-h .slf{margin-left:auto}
#pkp .ac{display:flex;align-items:center;gap:6px;min-width:0;height:24px;padding:0 9px;border-radius:7px;font-size:12.5px;--c:var(--p-dim);background:color-mix(in srgb,var(--c) 15%,var(--p-card));color:var(--c)}#pkp .ac .ic{width:12px;height:12px;color:inherit;flex:none}#pkp .ac b{flex:1}#pkp .ac small{margin:0;font-size:11.5px;color:var(--p-dim)}#pkp .ac.xp{--c:var(--p-xp)}#pkp .ac.ruim{--c:var(--p-ruim)}#pkp .ac.pv{--c:var(--p-roxo)}
#pkp .fi.eq>div{container:fic/inline-size}
@container fic (max-width:250px){#pkp .fi.eq .ac{flex:1 0 auto;height:auto;min-height:38px;flex-wrap:wrap;align-content:center;gap:1px 6px;padding:3px 6px;font-size:12px;line-height:15px}#pkp .fi.eq .ac b{flex:1 0 calc(100% - 18px);white-space:normal;overflow:visible}#pkp .fi.eq .ac .ok{margin-left:18px}#pkp .fi.eq .ac small{display:block;margin-left:auto}}
@container fic (min-width:251px) and (max-width:300px){#pkp .fi.eq .ac{gap:4px;padding:0 6px;font-size:12px}#pkp .fi.eq .ac>.ic{display:none}#pkp .fi.eq .ac small{font-size:11px}}
#pkp .mais{display:none}
@media (max-height:1000px){@container pkp (min-width:1400px){
#pkp .cam{flex-direction:row;flex-wrap:wrap;align-content:flex-start;column-gap:28px}
#pkp .cam>*{flex:1 0 100%}
#pkp .cu .mais,#pkp>:is(.av,.ge4)~.g .mais{display:inline}#pkp .cu .mais::after,#pkp>:is(.av,.ge4)~.g .mais::after{content:"ver todos"}
#pkp .ge3.tem-cu,#pkp>:is(.av,.ge4)~.g.ge3{flex-basis:140px}
}}
/* "O que falta no time": uma linha; "Ver tudo" abre o detalhe, que em tela estreita passa para uma coluna */
/* área do jogo com 859 px (Deck desde 29/12): na Outland a Visão geral passava 5 px da tela */
@media (max-height:868px){@container pkp (min-width:1400px){#pkp .g.g4c>.c{padding-top:5px;padding-bottom:5px}}}
#pkp .ult{min-height:0;overflow-y:auto}#pkp .ult>div{display:grid;grid-template-columns:26px minmax(0,1fr) auto 78px;gap:8px;align-items:center;padding:3px 4px 3px 0;border-bottom:1px solid var(--p-linha)}#pkp .ult .e b{font-size:12.5px}#pkp .ult small{display:block;margin:0;font-size:11px;font-weight:500}#pkp .ult .bt{padding:0 7px;font-size:11.5px;height:22px}#pkp .ult .bt .ic{width:9px;height:9px}
/* ficha ao clicar */
#pkp [data-poke]{cursor:pointer}#pkp .lc>[data-poke]:hover,#pkp .mr[data-poke]:hover{background:var(--p-alto)}#pkp [data-poke]:focus-visible{outline:2px solid var(--p-xp);outline-offset:-2px}
#pkp .cna{display:block;margin:0!important;font-size:11px!important;font-weight:700!important;line-height:1.1;color:var(--p-ok)}#pkp .lc>.eu{grid-template-columns:36px minmax(0,1fr) auto;padding:6px 8px 6px 4px}#pkp .lc .eu .nm{font-size:14.5px}#pkp .lc .eu .n{font-size:18px;line-height:1.05}#pkp .lc .eu .n .ph{display:block;margin:0;font-size:11px}#pkp .pod .tp .est{font-size:10.5px;padding:0 5px}
/* aba caças */
#pkp .ag-i{gap:6px}#pkp .ag-v{margin:7px 0 0;padding:5px 9px;border-radius:7px;background:var(--p-alto);line-height:1.3}
#pkp .ag-v.v-fica b{color:var(--p-ok)}
#pkp .ag-v.v-troca b{color:var(--p-av)}
#pkp .ag .lc .nm small.gn{display:inline;color:var(--p-ok);font-weight:700}
#pkp .ro-nt{margin-right:8px;font-weight:400;color:var(--p-dim)}
#pkp .ag{flex:1;display:grid;grid-template-columns:108px minmax(0,1fr) minmax(0,1.2fr);gap:12px;min-height:0;margin-top:7px}#pkp .ag-p{border-radius:8px;display:grid;place-items:center;background:linear-gradient(transparent 20%,color-mix(in srgb,var(--tp) 40%,transparent)),var(--p-alto)}#pkp .ag-i{display:flex;flex-direction:column;min-width:0;justify-content:space-between}#pkp .ag-i .t{font-size:18px;font-weight:700;line-height:1.1}#pkp .ag-i .n{font-size:24px}#pkp .ag-i .n+.n{font-size:16px;color:var(--p-ouro)}#pkp .ag .lc{margin:0}
#pkp .rota{--cor:var(--p-ok)}#pkp .rol{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--p-linha) transparent}#pkp .ro{flex:1;display:flex;gap:0;margin-top:7px;min-height:0;padding-bottom:3px}#pkp .ro>div{flex:1 0 118px;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;padding:0 8px}#pkp .ro>div+div::before{content:"";position:absolute;left:-13px;top:52%;width:18px;height:2px;background:var(--p-dim)}#pkp .ro>div+div::after{content:"";position:absolute;left:-1px;top:calc(52% - 3px);border:4px solid transparent;border-left:6px solid var(--p-dim);border-right:0}#pkp .ro .nv{font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:10px;background:var(--p-alto);font-variant-numeric:tabular-nums;white-space:nowrap}#pkp .ro .lg .pk{opacity:.6}#pkp .ro .lg :is(b,.n){color:var(--p-dim)}#pkp .ro .pk{flex:1 1 auto;min-height:0}#pkp .ro .e{max-width:100%}#pkp .ro .n{font-size:15px;margin:3px 0 2px}#pkp .ro .sz .nv{background:var(--p-xp);color:var(--p-card)}#pkp .ro .nv .ic{display:inline-block;width:11px;height:11px;margin-right:5px;vertical-align:-1px;color:inherit}#pkp .g.g4c{flex:0 0 auto;height:auto}#pkp .g.oul:is(.g4c,.gs2,.g3){flex-grow:1}#pkp .g.g4c.oul{flex-grow:.5}@container pkp (min-width:1041px){#pkp .g.oul.gs2{max-height:360px}}
@container pkp (max-width:1300px){#pkp .g.g0 .ri-jt{display:none}#pkp .g.g0 .so-t{white-space:nowrap;font-size:11px}#pkp .g.g0 .so-t i{display:none}#pkp .g.g0 .so-o{gap:5px;padding-left:6px;padding-right:6px}#pkp .g.g0 .so-o>img{width:20px;height:20px}}
#pkp .g4c .ro{min-height:134px}#pkp .ac-l{flex:none;display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap;margin-top:5px;padding:7px 10px;border-radius:9px;background:var(--p-alto);font-size:13.5px}#pkp .ac-t{display:flex;align-items:center;gap:4px 10px;flex-wrap:wrap;margin-left:auto}#pkp .ac-t small{margin:0;font-size:12.5px}#pkp .ac-t span{color:var(--p-dim)}#pkp .ac-t span b:not(.ok,.ruim){color:var(--p-txt)}#pkp .ro .pr .nv{background:var(--p-ok);color:var(--p-sx,#0b2416)}
#pkp .out{--cor:var(--p-roxo)}#pkp .ol{flex:1;min-height:0;margin-top:6px;display:flex;flex-direction:column;gap:3px}#pkp .ol>div{display:grid;grid-template-columns:30px minmax(0,1fr) 70px 96px 98px;gap:8px;align-items:center;padding:3px 9px 3px 4px;border-radius:6px;flex:none;white-space:nowrap;color:var(--p-dim)}#pkp .ol .no{width:26px;height:22px;border-radius:5px;display:grid;place-items:center;font-weight:700;background:var(--p-alto);color:var(--p-dim)}#pkp .ol .ab{color:var(--p-txt)}#pkp .ol .ab .no{color:var(--p-roxo)}#pkp .ol .at{background:var(--p-alto)}#pkp .ol .at .no{background:var(--p-roxo);color:var(--p-sx,#1b1238)}#pkp .ol b{color:inherit;font-variant-numeric:tabular-nums}#pkp .ol>div>span:nth-child(n+3){text-align:right}#pkp .ol>div>span:nth-child(n+2){font-size:13px;line-height:18px}#pkp .ol .ot-t b{color:var(--p-txt)}#pkp .ol .ab span:nth-child(4){color:var(--p-ok);font-weight:600}
#pkp .out{container:outc/inline-size}
@container pkp (max-width:1040px){#pkp .g .out{grid-column:1/-1}}
@container pkp (min-width:1041px) and (max-width:1540px){#pkp .ag{grid-template-columns:72px minmax(0,1fr) minmax(0,1.5fr)}#pkp .ag-p>*{zoom:.7}#pkp .ag .lc .nm small{display:none}}
@container outc (max-width:440px){#pkp .ol>div{grid-template-columns:26px minmax(0,1fr) auto;column-gap:8px}#pkp .ol .no{grid-row:1/3}#pkp .ol>div>span:nth-child(2){grid-area:1/2}#pkp .ol>div>span:nth-child(3){grid-area:2/2;font-size:11.5px}#pkp .ol>div>span:nth-child(3){text-align:left}#pkp .ol>div>span:nth-child(4){grid-area:1/3}#pkp .ol>div>span.ot-t{font-size:11.5px;grid-area:2/3}}
#pkp .mf{display:flex;align-items:center;gap:6px;margin-left:auto}#pkp .mf :is(input,select,button){font:600 12px Barlow,"Segoe UI",sans-serif;height:23px;border-radius:6px;border:1px solid var(--p-linha);background:var(--p-tri);color:var(--p-txt);padding:0 8px;margin:0;outline:0}#pkp .mf select option{background:var(--p-card);color:var(--p-txt)}#pkp .mf input{width:128px;padding-left:24px}#pkp .mf input::placeholder{color:var(--p-dim)}#pkp .mf label{position:relative;display:block}#pkp .mf label .ic{position:absolute;left:7px;top:5px;color:var(--p-dim)}#pkp .mf button{cursor:pointer;color:var(--p-dim)}#pkp .mf button[aria-pressed=true]{background:var(--p-xp);border-color:transparent;color:var(--p-sx,#08131f)}#pkp .mapas :is(input,select,button):focus-visible{box-shadow:0 0 0 2px var(--p-xp)}
#pkp .bst{flex:1;min-height:0;--cor:var(--p-xp)}#pkp .bst h4{flex-wrap:wrap;gap:6px 8px}#pkp .bst .bq{font-weight:600;font-size:12px}#pkp .bst .mf{flex-wrap:wrap;justify-content:flex-end}#pkp .bst .mf :is(input,select,button){height:26px}#pkp .bst .mf label .ic{top:7px}#pkp .bst .mf :is(input,select,button):focus-visible{box-shadow:0 0 0 2px var(--p-xp)}
#pkp .bs{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px;margin-top:7px;padding:6px 10px;border-radius:8px;background:var(--p-alto);font-size:13px;line-height:20px}#pkp .bs>span{display:inline-flex;align-items:center;gap:5px}#pkp .bs b{font-variant-numeric:tabular-nums}#pkp .bs .bu{margin-left:auto}#pkp .bs .bv{flex:1 1 260px;align-items:flex-start}#pkp .bs .bv .ic{margin-top:4px;color:var(--p-av)}#pkp .bs .ic{flex:none}
@container pkp (max-width:780px){#pkp .bst h4{gap:6px}#pkp .bst .mf{margin-left:0;flex:1 1 100%;flex-wrap:nowrap}#pkp .bst .mf label{flex:1 1 90px;min-width:0}#pkp .bst .mf input{width:100%}#pkp .bst .mf select{flex:1 1 110px;width:0;min-width:0;text-overflow:ellipsis}#pkp .bst .mf button{flex:none}#pkp .bs{gap:0 12px;font-size:12.5px;padding:4px 10px}#pkp .bs .bu{margin-left:0}}
#pkp .bl{flex:1;min-height:0;position:relative;margin-top:8px;border-radius:8px}#pkp .bh{position:relative}#pkp .bk{position:absolute;box-sizing:border-box;padding:8px 10px;border-radius:9px;background:var(--p-alto);box-shadow:inset 3px 0 0 var(--tp);overflow:hidden}#pkp .bk:hover{background:var(--p-linha)}#pkp .bk.aq{box-shadow:inset 3px 0 0 var(--tp),inset 0 0 0 2px var(--p-ok)}
#pkp .bt1{display:grid;grid-template-columns:56px minmax(0,1fr);gap:10px;align-items:center;height:60px}#pkp .bt1>div{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0}#pkp .bt1 .e{max-width:100%}#pkp .bt1 b{font-size:14px;line-height:18px}#pkp .bt1 .d{font-size:12.5px;line-height:16px}#pkp .bt1 .d .ic{display:inline-block;width:11px;height:11px;margin-right:4px;vertical-align:-1px}#pkp .bk.fe .pk{filter:grayscale(1) opacity(.55)}#pkp .bk.fe b.e{color:var(--p-dim)}
#pkp .bp{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;line-height:18px;margin-top:2px;white-space:nowrap}#pkp .bc{display:inline-flex;align-items:center;gap:4px;font-weight:600}#pkp .bc .ic{width:12px;height:12px}#pkp .bb{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;height:16px}#pkp .bb small{margin:0;font-size:11.5px;color:var(--p-dim)}#pkp .bm{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:4px;white-space:nowrap}#pkp .bm>span{display:grid;line-height:15px}#pkp .bm small{margin:0;font-size:11px;color:var(--p-dim)}#pkp .bm b{font-size:12.5px;font-weight:600}#pkp .bm .ok b{color:var(--p-ok)}
#pkp .mt,#pkp .mr{display:grid;grid-template-columns:28px minmax(90px,1.25fr) 40px 62px 62px minmax(210px,1.7fr) 76px;gap:10px;align-items:center;padding:0 8px 0 4px}#pkp .mt{margin-top:7px;padding-right:16px;font-size:11.5px;color:var(--p-dim);height:18px}#pkp .mt button{all:unset;cursor:pointer;display:flex;align-items:center;gap:3px;border-radius:4px}#pkp .mt button:hover,#pkp .mt button[aria-pressed=true]{color:var(--p-txt);font-weight:700}#pkp .mt button .ic{width:10px;height:10px;visibility:hidden}#pkp .mt button[aria-pressed=true] .ic{visibility:visible;color:var(--p-xp)}#pkp .mt .up .ic{transform:rotate(180deg)}#pkp .mt :is(button,span):nth-child(7){justify-self:end}
#pkp .ml{flex:1;min-height:0;position:relative;margin-top:2px;border-radius:6px}#pkp .mr{position:absolute;left:0;right:0;height:30px;border-radius:6px}#pkp .mr:nth-child(even){background:color-mix(in srgb,var(--p-alto) 38%,transparent)}#pkp .mr.aq{background:var(--p-alto)}#pkp .mr .nm{display:flex;gap:6px;align-items:center;min-width:0;font-weight:600}#pkp .mr .xp{display:grid;grid-template-columns:minmax(0,1fr) 58px 104px;gap:8px;align-items:center}#pkp .mr .n{font-size:13.5px;text-align:right}#pkp .mr .n small{font-size:11px;font-weight:500}#pkp .mr.fe{color:var(--p-dim)}#pkp .mr.fe .pk{filter:grayscale(1) opacity(.55)}#pkp .mr.fe .tps{opacity:.6}#pkp .mr .fc{grid-column:6/8;display:flex;align-items:center;justify-content:flex-end;gap:5px;font-size:12px}
#pkp .nav{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}#pkp .nav .tri button{height:22px;padding:0 9px}#pkp .nav>div{display:flex;gap:2px;flex-wrap:wrap;padding:3px;border-radius:10px;background:var(--p-card)}#pkp .nav button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:6px;height:26px;padding:0 13px;border-radius:7px;cursor:pointer;font-weight:600;font-size:13px;color:var(--p-dim)}#pkp .nav button:hover{color:var(--p-txt)}#pkp .nav>div{isolation:isolate}#pkp .nav button[aria-selected=true]{color:var(--p-txt)}#pkp .nav button[aria-selected=true] .ic{color:var(--p-roxo)}
#pkp .rcp.qzj.qstj{width:min(1240px,100%)}
#pkp :is(.bt,.lg-b){all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:5px;height:24px;padding:0 10px;border-radius:7px;cursor:pointer;font:600 12px Barlow,"Segoe UI",sans-serif;color:var(--p-txt);background:var(--p-alto);box-shadow:inset 0 0 0 1px var(--p-linha);white-space:nowrap;flex:none}#pkp .bt:hover:not(:disabled){background:var(--p-linha)}#pkp .bt .ic{color:inherit}#pkp .bt.pri{background:var(--p-roxo);color:var(--p-sx,#1b1238);box-shadow:none;font-weight:700}#pkp .bt.pri:hover:not(:disabled){filter:brightness(1.1);background:var(--p-roxo)}#pkp .bt:disabled{opacity:.45;cursor:default}
#pkp .tri{display:inline-flex;gap:2px;padding:2px;border-radius:8px;background:var(--p-tri);margin:0}#pkp .tri button{all:unset;box-sizing:border-box;height:21px;padding:0 10px;border-radius:6px;cursor:pointer;font:600 12px/21px Barlow,"Segoe UI",sans-serif;color:var(--p-dim)}#pkp .tri button[aria-pressed=true]{background:var(--p-linha);color:var(--p-txt)}#pkp .tri small{font-size:11px}
#pkp :is(.nav,.tri,.qs,.ulr) button:focus-visible,#pkp :is(.bt,.lg-b,.ca):focus-visible,#pkp [data-in]:focus-visible{box-shadow:0 0 0 2px var(--p-xp);outline:0}
#pkp [data-in]{font:600 12.5px Barlow,"Segoe UI",sans-serif;height:25px;border-radius:6px;border:1px solid var(--p-linha);background:var(--p-tri);color:var(--p-txt);padding:0 8px;margin:0;outline:0;min-width:0;letter-spacing:0;text-transform:none}#pkp select[data-in] option{background:var(--p-card);color:var(--p-txt)}#pkp [data-in]::placeholder{color:var(--p-dim);opacity:.75}#pkp .c3{width:58px}#pkp input[list]::-webkit-calendar-picker-indicator{display:none!important}
#pkp .an{display:flex;align-items:center;gap:9px;flex:none;padding:7px 10px;border-radius:8px;background:var(--p-alto);font-size:12.5px}#pkp .an .bar{flex:1;max-width:260px;--cor:var(--p-roxo);height:7px}#pkp .an.esp .bar{max-width:none}#pkp .an.esp .bar i{transition:width 2.2s linear!important}#pkp .an.esp>:is(b,.d){white-space:nowrap}#pkp .an.ruim{background:color-mix(in srgb,var(--p-ruim) 16%,var(--p-card))}#pkp .an.ruim .ic{width:15px;height:15px}#pkp .an .bt{margin-left:auto}
#pkp :is(.gp1,.gp2,.gu,.gt){--cor:var(--p-roxo)}#pkp .gp1{flex:1 0 176px}#pkp .gp2{flex:1.7 0 280px}#pkp :is(.gu,.gt){flex:1 1 0;min-height:430px}
#pkp .ver{padding:3px 11px;border-radius:9px;font-weight:700;font-size:13.5px;white-space:nowrap;background:var(--p-alto)}#pkp .ver.ok{background:color-mix(in srgb,var(--p-ok) 20%,var(--p-card))}#pkp .ver.ruim{background:color-mix(in srgb,var(--p-ruim) 20%,var(--p-card))}#pkp .ver.av1{color:var(--p-av);background:color-mix(in srgb,var(--p-av) 18%,var(--p-card))}
#pkp .ms{grid-column:2;grid-row:3;display:block!important;min-width:0;font-size:12.5px;line-height:1.35;cursor:default}#pkp .ms p{display:flex;justify-content:space-between;gap:10px;margin:0;white-space:nowrap}#pkp .ms p>span{min-width:0;overflow:hidden;text-overflow:ellipsis}#pkp .ms p>:last-child{flex:none;color:var(--p-dim)}#pkp .ms p>:last-child.ok{color:var(--p-ok)}#pkp .ms p>:last-child.ruim{color:var(--p-ruim)}#pkp .ms p>:last-child.av1{color:var(--p-av)}#pkp .jm-res em.ruim{color:var(--p-ruim)}#pkp .jm-res em.av1{color:var(--p-av)}
#pkp .col{flex:1;min-height:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px;margin-top:8px}#pkp .col>div{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;min-height:0}#pkp .col b{font-size:12.5px;font-variant-numeric:tabular-nums}#pkp .col .cb{flex:1;min-height:0;width:100%;max-width:42px;display:flex;align-items:flex-end;border-radius:5px;background:var(--p-tri)}#pkp .col .cb i{display:block;width:100%;border-radius:5px}#pkp .col small{margin:0;font-size:11px;line-height:1.1}
#pkp .dias{flex:1;min-height:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;margin-top:8px}#pkp .dias>div{display:flex;flex-direction:column;align-items:center;min-height:0;min-width:0}#pkp .dias>.fim{border-right:1px dashed var(--p-linha);padding-right:8px}#pkp .dias .db{position:relative;flex:1;width:100%;max-width:64px;min-height:0;margin-bottom:5px;border-bottom:1px solid var(--p-linha)}#pkp .db i{position:absolute;left:0;right:0}#pkp .db .pv{bottom:0;border:1.5px dashed var(--p-dim);border-bottom:0;border-radius:6px 6px 0 0;opacity:.75}#pkp .db .re{bottom:0;left:7px;right:7px;background:var(--p-roxo);border-radius:4px 4px 0 0}#pkp .db b{position:absolute;left:-10px;right:-10px;text-align:center;font-variant-numeric:tabular-nums}#pkp .db .pn{font-size:12.5px;color:var(--p-dim);margin-bottom:2px}#pkp .dias>div>b{font-size:12.5px}#pkp .dias small{margin:0;font-size:11px}#pkp .dias .hj>b{color:var(--p-roxo)}
#pkp .mu{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;min-height:0;gap:4px}#pkp .mu>div{display:grid;grid-template-columns:auto minmax(60px,1fr) minmax(0,1.6fr) 74px;gap:10px;align-items:center}#pkp .mu .tr{display:flex;align-items:center;gap:2px}#pkp .mu .sai{opacity:.5}#pkp .vai{transform:rotate(-90deg);color:var(--p-dim)!important}#pkp .mi{min-width:0}#pkp .mi b{display:block;font-size:13px}#pkp .mi small,#pkp .ab small{margin:0;font-size:11.5px;font-weight:500;white-space:nowrap}#pkp .ab{display:flex;flex-direction:column;gap:5px}#pkp .ab>div{display:grid;grid-template-columns:minmax(0,1fr) 34px 54px;gap:7px;align-items:center;color:var(--p-dim)}#pkp .ab .dp{color:var(--p-txt)}#pkp .ab b{text-align:right;font-variant-numeric:tabular-nums}#pkp .ab .bar{height:7px}#pkp .mu .n{font-size:21px;text-align:right}#pkp .mu .n small{display:block;margin:3px 0 0;font-size:11px;font-weight:500}
#pkp .tk{display:flex;align-items:center;gap:9px;padding-top:7px;border-top:1px solid var(--p-linha);font-size:12px;line-height:1.35}
#pkp .fr{flex:none;display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:600;color:var(--p-ruim);margin:6px 0}#pkp .fr::before,#pkp .fr::after{content:"";flex:1;height:2px;border-radius:1px;background:linear-gradient(90deg,transparent,var(--p-ruim));opacity:.6}#pkp .fr::after{transform:scaleX(-1)}#pkp .fr.fu{color:var(--p-dim);font-weight:500;margin:6px 0 0}#pkp .fr.fu::before,#pkp .fr.fu::after{display:none}#pkp .fr.fu span{margin:auto}
#pkp .tb{flex:1;min-height:0;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(5,minmax(0,1fr));gap:4px}#pkp .ca{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;min-height:0;border-radius:8px;background:var(--p-tri);box-shadow:inset 0 0 0 1px var(--p-linha);text-align:center;user-select:none}#pkp .ca.tem{touch-action:none}#pkp .ca>small{margin:0;font-size:12px;opacity:.7}#pkp .ca.tem{cursor:grab;background:linear-gradient(transparent 10%,color-mix(in srgb,var(--tp) 42%,transparent)),var(--p-alto)}#pkp .ca.tem>small{position:absolute;left:5px;top:3px;font-size:11px}#pkp .ca .e{max-width:100%;font-size:11px;font-weight:600;padding:0 2px}/* casa baixa (1366/1280) ou estreita (1600): o nome do pokémon tem de continuar legível */
#pkp .tb .ca{container:ca/size}
@container ca (max-height:66px) and (min-width:80px){#pkp .ca .pk{position:absolute;left:3px;top:50%;margin-top:-18px;width:36px!important;height:36px!important}#pkp .ca .pk :is(img,canvas){max-width:36px;max-height:36px;object-fit:contain}#pkp .ca .e,#pkp .ca .nvc{align-self:stretch;padding:0 3px 0 40px}#pkp .ca .e{white-space:normal;line-height:1.1}}
@container ca (max-height:66px) and (min-width:80px) and (max-width:115px){#pkp .ca.lg .e{font-family:\'Bahnschrift\',\'Arial Narrow\',sans-serif;font-stretch:condensed;padding:0 0 0 38px}}@container ca (max-width:58px){#pkp .ca .pk{width:30px!important;height:30px!important}#pkp .ca .pk :is(img,canvas){max-width:30px;max-height:30px;object-fit:contain}#pkp .ca .e{flex:none;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;white-space:normal;overflow-wrap:anywhere;font-family:'Bahnschrift','Arial Narrow',sans-serif;font-stretch:condensed;font-size:10px;line-height:1;letter-spacing:0;padding:0}}
@container ca (max-width:58px){#pkp .ca.lg .e{letter-spacing:-.5px;font-weight:500}}
@container ca (max-width:58px) and (max-height:71px){#pkp .ca.lg .pk{width:24px!important;height:24px!important}#pkp .ca.lg .pk :is(img,canvas){max-width:24px;max-height:24px}}
/* casa média (1920): nome comprido desce para a segunda linha; o curto fica como era */
@container ca (min-width:59px) and (max-width:79px) and (min-height:67px){#pkp .ca .e{flex:none;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow-wrap:anywhere;line-height:1.1;padding:0 1px}}
@container ca (min-width:59px) and (max-width:79px) and (min-height:67px) and (max-height:81px){#pkp .ca .pk{width:38px!important;height:38px!important}#pkp .ca .pk :is(img,canvas){max-width:38px;max-height:38px;object-fit:contain}}
@container ca (min-width:59px) and (max-width:79px) and (min-height:67px){#pkp .ca.lg .e{-webkit-line-clamp:3;font-family:'Bahnschrift','Arial Narrow',sans-serif;font-stretch:condensed;line-height:1;padding:0}#pkp .ca.lg .pk{width:34px!important;height:34px!important}#pkp .ca.lg .pk :is(img,canvas){max-width:34px;max-height:34px;object-fit:contain}}
#pkp .ca.nova{box-shadow:inset 0 0 0 2px var(--p-roxo)}#pkp .ca.pega{box-shadow:inset 0 0 0 2px var(--p-xp)}#pkp .ca.alvo{background-color:var(--p-linha);box-shadow:inset 0 0 0 2px var(--p-xp)}#pkp .ca.arr{z-index:3;cursor:grabbing;filter:drop-shadow(0 6px 10px #0008);pointer-events:none}#pkp .tst{background:var(--p-roxo);color:var(--p-sx,#1b1238);font-weight:700}#pkp h4 .bt{height:20px;font-size:11.5px;margin:-3px 0}
/* fichas */
#pkp .fi{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin-top:7px}#pkp .fi>div{min-width:0;min-height:0;display:flex;flex-direction:column;justify-content:space-between;gap:5px;padding:7px 9px;border-radius:8px;background:linear-gradient(160deg,color-mix(in srgb,var(--tp) 26%,transparent),transparent 55%),var(--p-alto)}#pkp .fi>.saiu{opacity:.45}#pkp .se{display:flex;gap:3px;flex-wrap:wrap;margin-top:2px}#pkp .se>i{font:600 11px/15px Barlow,"Segoe UI",sans-serif;padding:0 5px;border-radius:4px;background:var(--p-tri)}
#pkp .sm{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:18px;margin-top:4px}#pkp .sf{display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-width:0}#pkp .rt{font-size:12px;font-weight:600;color:var(--p-dim)}
#pkp :is(.en,.filt) label{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--p-dim)}
#pkp .gs .c{min-width:0;overflow:hidden}#pkp .gs h4{min-height:22px}#pkp .gs h4>span{display:flex;gap:6px;align-items:center}#pkp .ca .nvc{font-size:10.5px;font-weight:600;color:var(--p-dim);line-height:1.1;font-variant-numeric:tabular-nums}
#pkp.leva{cursor:grabbing}#pkp.leva *{cursor:grabbing!important}#pkp.leva .ca:not(.levado){box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--p-xp) 45%,transparent)}#pkp.leva .ca.alvo{box-shadow:inset 0 0 0 3px var(--p-xp);background-color:var(--p-linha)}#pkp-leva{position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;filter:drop-shadow(0 8px 10px #000a)}
#pkp .gr1{display:flex;flex-direction:column;gap:4px;flex:none}
#pkp .gr1>p{display:flex;align-items:center;justify-content:space-between;min-height:26px;font-size:12.5px;font-weight:700;color:var(--p-dim)}#pkp .gsg{display:flex;align-items:center;gap:6px;font-weight:500}#pkp .gsg label{display:flex;align-items:center;gap:4px;font-size:12px}#pkp .gsg .nk1{width:138px}#pkp .gsg img{width:14px;height:14px}
#pkp .rz{position:relative;border-radius:9px;background:linear-gradient(90deg,color-mix(in srgb,var(--tp) 30%,transparent),transparent 45%),var(--p-alto);touch-action:none;user-select:none}#pkp .rz:hover{box-shadow:inset 0 0 0 1.5px var(--p-linha)}#pkp .rz.pega{box-shadow:inset 0 0 0 2px var(--p-xp)}#pkp .rz.ja{opacity:.5}#pkp .rz small{margin:0;font-size:11.5px;font-weight:500}#pkp .rz .gx{top:50%;transform:translateY(-50%);right:6px}#pkp .rz .se{margin:0}#pkp .rz .se:has(.slf){display:grid;justify-items:end;gap:3px}
#pkp .velha{opacity:.45}#pkp .gs .velha{transition:opacity .2s}
#pkp .c4{width:58px}
#pkp .con{display:flex;gap:8px;align-items:stretch;margin-top:7px;flex:none;flex-wrap:wrap}#pkp .nkx{display:flex;flex:1 1 170px;gap:5px;align-items:center;padding:3px;border-radius:9px}#pkp .nkx.at{box-shadow:inset 0 0 0 1.5px var(--p-roxo)}#pkp .nkx input{flex:1;min-width:0;height:28px}#pkp .nkx .bt{height:28px}
@keyframes pjlnh{from{transform:translateX(-100%)}to{transform:translateX(290%)}}
#pkp .nbs{display:flex;align-items:flex-end;gap:12px}#pkp .nbs>.ic{width:15px;height:15px;color:var(--p-dim);margin-bottom:16px;flex:none}#pkp .nbx{flex:1;min-width:0}#pkp .nbx small{margin:0;font-size:12px;font-weight:500}#pkp .nbx .n{display:block;font-size:40px;line-height:1.05}#pkp .nbx.men{flex:.62}#pkp .nbx.men .n{font-size:27px}#pkp .nbx .bar{display:block;height:6px;margin-top:4px}#pkp .gn1{flex:none;min-width:82px;text-align:center;padding:5px 9px;border-radius:10px;background:color-mix(in srgb,currentColor 15%,transparent)}#pkp .gn1 .n{display:block;font-size:25px;line-height:1.1;color:inherit}#pkp .gn1 b{font-size:12px}
#pkp .nco{margin:6px 0 1px;font-size:12.5px;font-weight:600;color:var(--p-dim)}#pkp .nco small{margin-left:5px;font-weight:500}#pkp :is(.hml,.hsl){display:flex;flex-direction:column;gap:5px;overflow:auto;flex:1;min-height:0}#pkp .hm{display:grid;grid-template-columns:104px minmax(0,1fr) 84px 72px 164px 140px;gap:14px;align-items:center;padding:8px 10px;border-radius:9px;background:var(--p-alto)}@container pkp (max-width:1040px){#pkp .hm{grid-template-columns:104px minmax(0,1fr) 86px 64px 150px 128px;gap:8px}#pkp .hcab{font-size:12px;white-space:nowrap}}
#pkp .hm .tr,#pkp .hs .tr{display:flex;align-items:center;gap:2px}#pkp :is(.hm,.hs) .sai{opacity:.5}#pkp .hm .mi small{display:block}#pkp .hb{display:flex;flex-direction:column;gap:5px}#pkp .hb>div{display:grid;grid-template-columns:68px minmax(0,1fr) 38px;gap:7px;align-items:center}#pkp .hb small{margin:0;font-size:12px}#pkp .hb b{text-align:right;font-size:12.5px;font-variant-numeric:tabular-nums}#pkp .hb .re b{font-size:15px}#pkp .hb .bar{height:7px}#pkp .hv{text-align:right;font-size:14px}#pkp .hv small{display:block;margin:0;font-weight:500;font-size:12px}#pkp .hn{text-align:right}#pkp .hn b{font-size:19px;font-variant-numeric:tabular-nums}#pkp .hn small{display:block;margin:0}#pkp .hm .mi .e{font-size:14.5px}#pkp .hcab{background:none;padding-block:0 4px;font-size:12.5px;color:var(--p-dim)}#pkp .hcab .hv{font-size:12.5px;font-weight:500}#pkp .hs{display:grid;grid-template-columns:78px minmax(0,1fr) auto 42px 38px 66px;gap:7px;align-items:center;min-height:34px;padding:2px 8px;border-radius:8px;background:var(--p-alto);font-size:13px}#pkp .hs small{margin:0;font-size:12px}#pkp .hs>.ok{text-align:right}#pkp .hc{text-align:right;font-size:12px;font-weight:600}#pkp .ab{display:flex;flex-direction:column;gap:3px}#pkp .ab i{height:6px;border-radius:3px;background:var(--p-dim)}#pkp .ab i+i{background:var(--p-ok)}
@container pkp (max-width:1040px){#pkp .gs :is(.rsv,.rst){height:auto!important;max-height:620px}}
#pkp .abr{border-color:var(--p-ouro)!important}#pkp .rz .abr{position:absolute;right:28px;top:50%;transform:translateY(-50%)}
/* partidas */
#pkp .pl{flex:1;min-height:0;position:relative;border-radius:6px}#pkp :is(.pr2,.ulr)>*>i{font:700 11.5px/20px Barlow,"Segoe UI",sans-serif;text-align:center;border-radius:5px;background:color-mix(in srgb,var(--p-ok) 24%,var(--p-card));color:var(--p-ok);font-variant-numeric:tabular-nums}#pkp .ulr button>i.d{background:var(--p-ruim);color:var(--p-sx,#2a0d0b)}#pkp .nk{min-width:0;line-height:1.15}#pkp .nk b{display:block}#pkp :is(.nk,.pr2) small{margin:0;font-size:11px;font-weight:500}#pkp .ts{display:flex;gap:1px;justify-content:flex-end}#pkp .vit{opacity:.38}
/* tela estreita: "quem derrubou quem" deitado, para os cartões do time caberem inteiros */
#pkp .fz{font-size:12.5px}#pkp .caiu .pk{opacity:.4}#pkp .caiu b{color:var(--p-dim)}
/* ameaças */
#pkp .am{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-evenly}#pkp .am>div{display:grid;grid-template-columns:34px minmax(110px,1.3fr) minmax(0,1fr) 34px 74px 76px;gap:10px;align-items:center}#pkp .am.di>div{grid-template-columns:34px minmax(110px,1.3fr) minmax(0,1fr) 44px 58px}#pkp .am .n{font-size:16px;text-align:right}#pkp .am small{margin:0;font-size:11.5px;font-weight:500;white-space:nowrap}#pkp .am .bar{height:7px}
#pkp .am .res{display:flex;align-items:center;gap:7px;min-width:0}#pkp .am .res b{font-size:13px;color:var(--p-ok)}#pkp .am .pk{height:30px!important}
#pkp .tpg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 20px;margin-top:5px;align-content:space-evenly}#pkp .tpg small{white-space:nowrap}#pkp .tpg>div{display:grid;grid-template-columns:78px minmax(0,1fr) 36px 50px;gap:8px;align-items:center}#pkp .tpg .bar{height:6px}#pkp .tpg b{text-align:right;font-variant-numeric:tabular-nums}#pkp .tpg small{margin:0;font-size:11px;font-weight:500;text-align:right}
#pkp .ulr{flex:1;min-height:0;display:flex;flex-direction:column;gap:2px}#pkp .ulr button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:9px;align-items:center;padding:4px 8px 4px 4px;border-radius:7px;font-weight:600;font-size:12.5px;flex:none}#pkp .ulr button>i{font:700 11.5px/20px Barlow,"Segoe UI",sans-serif;text-align:center;border-radius:5px;background:color-mix(in srgb,var(--p-ok) 24%,var(--p-card));color:var(--p-ok)}#pkp .ulr button:hover,#pkp .ulr .at{background:var(--p-alto)}#pkp .ulr small{margin:0;font-size:11.5px;font-weight:500}
#pkp .nk1{width:150px}#pkp .gus{display:flex;height:44px;scrollbar-width:thin;gap:5px;overflow-x:auto;overflow-y:hidden;min-height:44px;align-items:center}#pkp .gpk{position:relative;flex:none;border-radius:8px;background:var(--p-alto)}#pkp .gpk.at{box-shadow:inset 0 0 0 2px var(--p-roxo)}#pkp .gpk>button:first-child{all:unset;cursor:pointer;display:flex;align-items:center;gap:5px;padding:4px 20px 4px 6px;border-radius:8px}#pkp .gpk small{margin:0;font-size:12px;font-weight:600;display:flex;align-items:center;gap:3px}#pkp .gpk>button:focus-visible{outline:2px solid var(--p-xp)}#pkp .gx{all:unset;cursor:pointer;position:absolute;right:2px;top:1px;width:16px;height:16px;line-height:15px;text-align:center;border-radius:5px;color:var(--p-dim);font-size:14px}#pkp .gx:hover{color:var(--p-ruim);background:var(--p-card)}#pkp .bt .ic{width:12px;height:12px}#pkp .gpk img[alt=gemas]{width:15px;height:15px;object-fit:contain}#pkp .ch1{display:flex;align-items:baseline;gap:9px}#pkp .ch1 small{margin:0;font-size:12.5px;font-weight:500}#pkp .ch1 .n{font-size:34px}#pkp h4 .est .ic{width:10px;height:10px;display:inline-block;margin-right:3px;color:inherit}
/* meta e mercado */
#pkp .lst{flex:1;min-height:0;display:flex;flex-direction:column}#pkp .lst.velha{opacity:.45}#pkp :is(.fl-t,.fl-s){display:flex;gap:7px;align-items:center;min-width:0}#pkp .gir{width:12px;height:12px;border-radius:50%;border:2px solid var(--p-tri);border-top-color:var(--p-roxo);animation:pkp-gira .8s linear infinite}#pkp-carr{position:absolute;z-index:6;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:8px 16px 8px 12px;border-radius:12px;background:var(--p-fundo);color:var(--p-txt);border:1px solid #8886;box-shadow:0 6px 22px #0007;font-size:14px;line-height:1.25;white-space:nowrap;pointer-events:none}#pkp-carr small{display:block;font-size:12px;opacity:.8}#pkp-carr>i{width:22px;height:22px;box-sizing:border-box;border-radius:50%;border:3px solid #8885;border-top-color:currentColor;animation:pkp-gira .9s linear infinite!important}#pkp.pkp-rfz:not(.pkp-rfg)>.g,#pkp.pkp-rfg .cacas,#pkp.pkp-rfg .prx{opacity:.28}@keyframes pkp-gira{to{transform:rotate(1turn)}}#pkp :is(.mtl,.mcl){display:grid;gap:9px;align-items:center;padding:3px 8px 3px 4px;flex:none}#pkp .lst>div:nth-child(even){background:color-mix(in srgb,var(--p-alto) 38%,transparent)}#pkp .lst>div{border-radius:6px}#pkp .lst b{font-variant-numeric:tabular-nums}#pkp .ti1{width:26px;height:20px;border-radius:5px;display:grid;place-items:center;font-size:11.5px;background:color-mix(in srgb,var(--k) 22%,var(--p-card));color:var(--k)}#pkp .us{display:grid;grid-template-columns:minmax(0,1fr) 40px;gap:7px;align-items:center}#pkp .lst .bt{height:22px;padding:0 9px}#pkp .tg{font-size:11px;font-weight:600;padding:0 6px;border-radius:7px;background:var(--p-avf);color:var(--p-av);white-space:nowrap}#pkp .tg.no1{background:var(--p-alto);color:var(--p-dim)}
/* janela estreita */
@container pkp (max-width:1040px){#pkp .ax-l{grid-auto-rows:minmax(27px,1fr)}#pkp .g{grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));height:auto!important;flex:none!important}#pkp .g .c{min-height:104px}#pkp .g :is(.meta,.ritmo,.passos,.lg,.rota,.mapas,.agora){grid-column:1/-1}#pkp .g.g1{grid-template-columns:var(--cols);height:178px!important}#pkp .g.g1 :is(.meta,.ritmo){grid-column:auto}#pkp .g.g2{grid-template-columns:1fr 1fr}#pkp .g.g3{display:flex;flex-wrap:wrap}#pkp .g3>*{flex:1 1 150px}#pkp .g3>:is(.dura,.eqp){flex:2 1 290px}#pkp .g3>.achado{flex:2 1 318px}#pkp .g3>.venda{flex:1 1 215px}#pkp .g3>.passos{order:-1;flex:1 0 100%}#pkp .g .dia{min-height:104px}#pkp .anel{width:38px;height:38px}#pkp .ld{gap:4px}#pkp .ld>div{gap:6px}#pkp .g.g0{grid-template-columns:var(--cols);flex:1 1 140px!important}#pkp .g.g0 .c{grid-column:auto;min-height:0}#pkp .g :is(.lucro,.cacas){min-height:178px}#pkp .g :is(.agora,.rota){min-height:170px}#pkp .g .mapas{height:330px}}
@container pkp (min-width:781px) and (max-width:1300px){#pkp .g.g0.tem-ritmo.tem-lucro{grid-template-columns:calc(50% - 4px) minmax(0,1.3fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);margin-bottom:-5px}#pkp .g.g0.tem-ritmo.tem-lucro>:is(.ritmo,.lucro){grid-row:1/3}#pkp .g.g0.tem-ritmo.tem-lucro>.dia{grid-column:3;grid-row:1;padding:5px 9px;min-height:0}#pkp .g.g0.tem-ritmo.tem-lucro>.c.achado{grid-column:3;grid-row:2;padding-top:5px;padding-bottom:5px}#pkp .g.g0.tem-ritmo.tem-lucro:not(.tem-achado)>.dia{grid-row:1/3}#pkp .g.g0.tem-ritmo.tem-lucro:not(.tem-dia)>.c.achado{grid-row:1/3}#pkp .g.g0.tem-ritmo.tem-lucro>.dia .co{gap:8px}#pkp .g.g0.tem-ritmo.tem-lucro>.dia .co>img{width:30px;height:30px}#pkp .g.g0.tem-ritmo.tem-lucro>.dia .co>span{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:5px}#pkp .g.g0.tem-ritmo.tem-lucro>.dia .t{width:100%;margin:0}#pkp .g.g0.tem-ritmo.tem-lucro>.dia .d{margin:0}#pkp .g.g0.tem-ritmo.tem-lucro>.dia .n{font-size:15px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .so-s .sh{gap:9px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .so-s .sh-p{width:44px;height:44px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .sh p{margin-top:0}#pkp .g.g0.tem-ritmo.tem-lucro>.achado h4{margin-bottom:2px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .so-r .rr{gap:1px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .so-r .rr-i{gap:1px 6px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .so-r .rr-i span{font-size:12.5px;gap:4px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .so-r .rr-i img{width:16px;height:16px}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .rr-u p{line-height:1.2}#pkp .g.g0.tem-ritmo.tem-lucro>.achado .acd{margin-top:0}}
html[data-pkp-larga]:not(.mobile,.modo-imersivo) :is(.col.esq,.menu-topo,.eco-painel){zoom:var(--pkp-zl)}
@media (min-width:1101px){html[data-pkp-larga]:not(.mobile,.modo-imersivo,[data-pkp-jan]) .app{grid-template-columns:calc(288px*var(--pkp-zl)) minmax(0,1fr) var(--col-dir,54px)}}
:is(html[data-pkp-quadra],html[data-pkp-larga]) #pkp .ol>div{flex:1 0 auto;max-height:66px}html[data-pkp-quadra] .eco-saida-longo{display:none!important}html[data-pkp-quadra] .eco-saida-curto{display:inline!important}
html[data-pkp-quadra] #pkp .g2:has(>:nth-child(3):last-child){grid-template-rows:minmax(0,1.1fr) minmax(0,1fr);flex:2.3 1 480px}html[data-pkp-quadra] #pkp .g2:has(>:nth-child(3):last-child)>:first-child{grid-column:1/-1}html[data-pkp-quadra] #pkp .g2:has(>:nth-child(3):last-child)>:nth-child(3){grid-column:2/4}
#pkp.alta .g.g3:not(.tem-venda):has(>.dia):has(>.dura):has(>.achado){grid-template-columns:repeat(6,minmax(0,1fr))!important}#pkp.alta .g.g3:not(.tem-venda):has(>.dia):has(>.dura):has(>.achado)>*{grid-column:1/-1!important}#pkp.alta .g.g3:not(.tem-venda):has(>.dia):has(>.dura):has(>.achado)>:is(.dia,.dura,.achado){grid-column:span 2!important}
html[data-pkp-alta][data-pkp-aberto=topo] #eco-placar .eco-kpis{min-height:232px}
#pkp.alta .g{flex:none}#pkp.alta .g.g1{grid-template-columns:1fr;grid-template-rows:none;grid-auto-rows:minmax(200px,1fr);height:auto!important;flex:2 1 420px!important;max-height:640px}#pkp.alta .g.g2{flex:2 1 500px!important;max-height:760px;grid-template-rows:none;grid-auto-rows:minmax(220px,1fr)}#pkp.alta .g.g3{flex:1 1 300px!important;max-height:460px}#pkp.alta .g.g4c{flex:none!important}#pkp.alta .g5{flex:1 1 auto!important;grid-template-rows:minmax(330px,1fr) auto}#pkp.alta .g .mapas{height:auto}#pkp.alta .eqp .tm{flex:1;height:auto;min-height:130px}
#pkp .mt.m2{display:none}#pkp .duas .ml{overflow-x:hidden}#pkp .duas>.mt:not(.m2){margin-right:calc(50% + 12px);padding-right:8px}#pkp .duas>.mt.m2{display:grid;margin:-18px 0 0 calc(50% + 3px);padding-right:16px}#pkp .duas .mr:nth-child(even){background:none}#pkp .duas .mr:is(:nth-child(4n+3),:nth-child(4n+4)){background:color-mix(in srgb,var(--p-alto) 38%,transparent)}#pkp .duas .mr.aq{background:var(--p-alto)}
@container pkp (max-width:780px){#pkp .g.g1{grid-template-columns:1fr;height:auto!important}#pkp .g.g1 .c{min-height:172px}#pkp .g0 .ri-g{display:none}#pkp .meta{grid-template-columns:172px minmax(0,1fr) 120px;gap:10px}}
@container pkp (max-width:560px){#pkp .g.g0{grid-template-columns:1fr 1fr;flex:none!important}#pkp .g.g0 :is(.ritmo,.lucro){grid-column:1/-1}#pkp .g.g0 .ritmo{min-height:128px}#pkp .g.g0 .lucro{min-height:112px}#pkp .g.g0 .dia{min-height:88px}#pkp .g.g2{grid-template-columns:1fr}#pkp .meta{grid-template-columns:1fr auto}#pkp .me-g{grid-column:1/-1;grid-row:2;height:104px}#pkp .tl{grid-auto-flow:row;grid-template-columns:repeat(3,1fr);row-gap:10px}#pkp .tl>div::before{display:none}#pkp .pod{grid-template-columns:1fr 1fr}#pkp .pod>div{min-height:124px}#pkp .ag{grid-template-columns:80px minmax(0,1fr)}#pkp .ag .lc{grid-column:1/-1}#pkp :is(.mt,.mr){grid-template-columns:28px minmax(80px,1fr) 40px 50px 110px}#pkp :is(.mt,.mr)>:is(:nth-child(4),:nth-child(7)):not(.fc){display:none}#pkp .mr .fc{grid-column:5}#pkp .mr .xp{grid-template-columns:minmax(0,1fr) 58px}#pkp .mr .sb{display:none}#pkp .mapas h4{flex-wrap:wrap}#pkp .mf input{width:96px}}
@container pkp (max-width:1300px){#pkp .nav button{padding:0 9px}#pkp .fi{gap:5px}#pkp .fi>div{padding:6px}#pkp .sm{gap:10px}#pkp .am>div{grid-template-columns:34px minmax(90px,1.3fr) minmax(0,1fr) 30px 70px}}
@container pkp (max-width:1040px){#pkp .g:is(.gu,.gt,.gp1,.gp2){grid-template-columns:minmax(0,1fr);grid-template-rows:none;grid-auto-rows:auto;min-height:0}#pkp .g:is(.gp1,.gp2,.gu,.gt) .c{grid-column:1/-1;min-height:180px}#pkp .g .tab{height:430px}#pkp .g :is(.sem,.riv){height:330px}#pkp .g :is(.pal,.mta,.mcd,.buk){height:380px}}
@container pkp (max-width:780px){#pkp .nav button span{display:none}#pkp .nav button[aria-selected=true] span{display:inline}#pkp .fi{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}#pkp .sm{grid-template-columns:minmax(0,1fr)}#pkp .tpg{grid-template-columns:1fr 1fr}#pkp .mu>div{grid-template-columns:auto minmax(0,1fr) 70px}#pkp .mu .mi{display:none}}
#pkp>.luta{position:absolute;inset:0;z-index:7;box-sizing:border-box;padding:8px 10px 10px;background:var(--p-fundo);border-radius:8px;display:flex;flex-direction:column;gap:8px;outline:0;contain:strict}
@keyframes lufim{from{opacity:0}}
#pkp .bt[data-p^=exemplo] .ic{width:10px;height:10px}
/* recompra: janela por cima da Visão geral */
#pkp :is(.aj,.rcp-lg,.rcp-ib,.rcp-pr):focus-visible{box-shadow:0 0 0 2px var(--p-xp);outline:0}#pkp .ld.so .n{margin:0 0 2px}#pkp .ld-av{margin:0;text-align:center;font-size:13px;line-height:1.4;color:var(--p-dim)}#pkp .ld>div:only-child{gap:12px;justify-content:center}#pkp .g3 .ld>div:only-child{align-self:center}#pkp .ld>div:only-child .anel{zoom:1.3}#pkp .ld>div:only-child .n{font-size:21px}
/* na aba Cofre o painel é uma faixa baixa: com janela aberta ele cresce por cima dos itens */
#pkp.rcp-on{overflow:hidden;min-height:calc(100% - 50px)}#pkp.aperta.rcp-on .rcp-v{background:var(--p-fundo)}#pkp .rcp-v{position:absolute;inset:0;z-index:7;display:flex;padding:12px;background:color-mix(in srgb,var(--p-fundo) 78%,transparent)}#pkp .rcp-v[hidden]{display:none}#pkp .rcp{margin:auto;width:min(1040px,100%);max-height:100%;display:flex;flex-direction:column;border-radius:12px;background:var(--p-fundo);box-shadow:0 0 0 1px var(--p-linha),0 18px 50px #000a;outline:0;overflow:hidden}
#pkp .oi{flex:1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:7px;min-height:0}#pkp .oi>div{display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;gap:2px;padding:6px 4px;border-radius:8px;background:var(--p-alto);text-align:center;min-width:0}#pkp .oi>.on{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .oi .e{max-width:100%;font-size:13px;white-space:normal;line-height:1.15}#pkp .oi-f{position:relative;display:grid;place-items:center;width:40px;height:36px}#pkp .oi-f img{max-width:36px;max-height:36px;image-rendering:pixelated}#pkp .oi-f i{position:absolute;right:-8px;top:-3px;min-width:18px;padding:0 4px;border-radius:9px;background:var(--p-ok);color:var(--p-sx,#0b2416);font:700 12px/18px inherit;font-style:normal;text-align:center}#pkp .oi-c{font-size:12px;line-height:1.2;color:var(--p-dim)}#pkp .oi-c b{font-size:15px;color:var(--p-txt)}#pkp .oi-v{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 4px}#pkp .oi-v img{width:14px;height:14px}#pkp .oi-v small{margin:0;color:var(--p-dim)}#pkp .oi-p{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:8px;align-items:center;margin-top:8px}#pkp .oi-p>div{min-width:0}#pkp .oi-p .so-o{width:100%;margin:0}#pkp .oi-p .xo-f{margin:0}#pkp .oi-x{display:flex;align-items:center;gap:6px;margin:4px 0 0;font-size:12.5px;color:var(--p-dim)}#pkp .oi-x>span:last-child{min-width:0}#pkp .oa-t{align-self:flex-start;height:26px;padding:0 12px;margin:0}#pkp .xo-f{flex:none;display:flex;align-items:center;gap:8px;margin-top:6px;padding:5px 9px;border-radius:7px;background:var(--p-tri);font-size:13px;white-space:nowrap}#pkp .xo-f img{width:15px;height:15px}#pkp .xo-f span{flex:1;min-width:0;white-space:normal;line-height:1.15}#pkp .xo-f .bt{height:24px;padding:0 10px;font-size:12.5px;margin:0;flex:none}
#pkp .rcp.qzj.xoj{width:min(860px,100%)}#pkp .xo{flex:1 1 auto;min-height:0;overflow:auto;scrollbar-width:thin;padding:2px 18px 16px;display:grid;gap:12px;align-content:start}#pkp .xo p{margin:0}#pkp .xo-d{display:flex;flex-wrap:wrap;align-items:center;gap:7px;font-size:14px}#pkp .xo-d small{margin:0;font-size:13px;color:var(--p-dim)}#pkp .xo-d button{all:unset;box-sizing:border-box;cursor:pointer;height:28px;line-height:28px;padding:0 12px;border-radius:7px;font-size:13.5px;font-weight:600;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp .xo-d button:hover{background:var(--p-alto)}#pkp .xo-d button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .xo-d button:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}
#pkp .xo-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#pkp .xo-2 section{display:flex;align-items:center;gap:13px;min-width:0;padding:12px 14px;border-radius:10px;background:var(--p-card);border-top:3px solid var(--c)}#pkp .xo-2 section>div{min-width:0;flex:1;display:grid;gap:3px}#pkp .xo h5{margin:0;font-size:14.5px;font-weight:600;color:var(--p-txt)}#pkp .xo-2 p{font-size:13.5px;color:var(--p-dim)}#pkp .xo-2 p b{color:var(--p-txt)}#pkp .xo-2 .xo-n{display:flex;align-items:center;gap:6px;font-size:25px;font-weight:700;line-height:1.15;color:var(--c);white-space:nowrap;font-variant-numeric:tabular-nums}#pkp .xo-n small{margin:0;font-size:13px;font-weight:500;color:var(--p-dim)}#pkp .xo-n img{width:20px;height:20px}
#pkp .xo .xo-v{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:9px;background:var(--p-alto);font-size:14px;line-height:1.35}#pkp .xo-v .ic{width:19px;height:19px;flex:none;color:var(--p-ok)}#pkp .xo-v.esp .ic{color:var(--p-av)}#pkp .xo-t{display:grid;gap:4px;font-size:14px}#pkp .xo-t>div{display:grid;grid-template-columns:minmax(0,1fr) 150px 150px;gap:10px;align-items:center;min-height:42px;box-sizing:border-box;padding:4px 14px;border-radius:8px;background:var(--p-card);font-variant-numeric:tabular-nums}#pkp .xo-t>div:first-child{min-height:0;padding:0 14px;background:none;font-size:12.5px;color:var(--p-dim)}#pkp .xo-t .at{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp .xo-t span:nth-child(n+2){text-align:right}#pkp .xo-t small{display:block;margin:0;font-size:12.5px;color:var(--p-dim)}#pkp .xo-t img{width:14px;height:14px;margin-right:4px;vertical-align:-2px}#pkp .xo .xo-s{font-size:12.5px;color:var(--p-dim)}
@container pkp (max-width:640px){#pkp .xo-2{grid-template-columns:minmax(0,1fr)}#pkp .xo-t>div{grid-template-columns:minmax(0,1fr) 92px 92px}}
#pkp .ol .bt{height:22px;padding:0 10px;font-size:12px;justify-self:end;margin:0}
#pkp .rcp.ouj{width:min(860px,100%)}#pkp .ou-r{font-size:13px;font-weight:500;color:var(--p-dim)}#pkp .ou-r b{color:var(--p-roxo)}#pkp .ou-x{flex:none;padding:0 18px 10px;font-size:13.5px;color:var(--p-dim);display:grid;gap:7px}#pkp .ou-x p{margin:0}#pkp .ou-x b{color:var(--p-txt)}#pkp .ou-av{display:flex;gap:7px;align-items:center;color:var(--p-av)}#pkp .ou-av .ic{width:14px;height:14px;flex:none}
#pkp .ou-l{flex:1 1 auto;min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--p-linha) transparent;display:grid;grid-template-columns:repeat(auto-fill,minmax(236px,1fr));gap:8px;padding:2px 18px 12px}
#pkp .ou-i{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--p-card);cursor:pointer;min-width:0;box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp .ou-i:hover:not(:disabled){background:var(--p-alto)}#pkp .ou-i:focus-visible{outline:2px solid var(--p-xp);outline-offset:1px}#pkp .ou-i[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--p-roxo);background:color-mix(in srgb,var(--p-roxo) 16%,var(--p-card))}#pkp .ou-i:disabled{opacity:.5;cursor:default}
#pkp .ou-t{flex:1;min-width:0;display:grid;gap:3px}#pkp .ou-t>b{font-size:13.5px}#pkp .ou-t small{margin:0;font-size:12px;color:var(--p-dim)}#pkp .ou-t small b{color:var(--p-txt)}#pkp .ou-t .bar{margin:0}#pkp .ou-s{display:flex;align-items:center;gap:5px;min-height:18px}#pkp .ou-m{font-size:11px;font-weight:700;color:var(--p-ok)}
#pkp .ou-p{flex:none;display:flex;align-items:center;gap:10px;padding:10px 18px 14px;border-top:1px solid var(--p-linha)}#pkp .ou-p>div{flex:1;min-width:0;display:grid}#pkp .ou-p small{margin:0;font-size:12.5px;color:var(--p-dim)}#pkp .ou-p .bt{height:36px;min-width:124px;font-size:14.5px;font-weight:700}
#pkp .rcp-c{flex:none;display:flex;align-items:center;gap:9px;padding:12px 12px 10px 18px;font-size:17px;font-weight:700}#pkp .rcp-c>.ic{width:16px;height:16px;color:var(--p-xp)}#pkp .rcp-ib{all:unset;box-sizing:border-box;width:26px;height:26px;display:grid;place-items:center;border-radius:7px;cursor:pointer;color:var(--p-dim);font-size:19px;line-height:1;flex:none}#pkp .rcp-ib:hover{background:var(--p-alto);color:var(--p-txt)}#pkp .rcp-c .rcp-ib{margin-left:auto}
#pkp :is(.rcp-n,.rcp-p) label{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--p-dim);white-space:nowrap}#pkp :is(.rcp-n,.rcp-p) input{width:92px;height:29px;font-size:14px;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}#pkp .rcp [aria-invalid=true]{border-color:var(--p-ruim);box-shadow:0 0 0 1px var(--p-ruim)}#pkp .rcp-e{margin:0;color:var(--p-ruim);font-size:12px;font-weight:600}
@container pkp (max-width:780px){#pkp .rcp-v{padding:0}#pkp .rcp{border-radius:8px;height:100%}}
/* ---------- cena ligada: o cabeçalho do Modo Economia por cima do campo. Só estilo nos botões do jogo; nenhum desfoque nem animação sobre o desenho. ---------- */
${K} .eco-sair{width:108px;padding:0;text-align:center}${K}:not(.modo-imersivo) .palco{border-radius:8px}
#pkp-faixa{position:absolute;z-index:1;left:0;right:0;top:0;height:42px;background:color-mix(in srgb,var(--p-fundo) 93%,transparent);box-shadow:0 1px 0 var(--p-fio);pointer-events:none;font:500 13px Barlow,"Segoe UI",system-ui,sans-serif;color:var(--p-txt)}#pkp-faixa *{box-sizing:border-box}.hud-hunt.hidden~#pkp-faixa{display:none}
#pkp-faixa>div{position:absolute;top:0;height:42px;display:flex;align-items:center;gap:20px;white-space:nowrap}#pkp-faixa .sc{display:none}#pkp-faixa.b{height:70px}#pkp-faixa.b>div{top:38px;height:28px;left:12px!important}#pkp-faixa>.tms{left:auto;right:calc(100% - var(--pkp-nm,60%));gap:2px;pointer-events:auto}#pkp-faixa.b>.tms{left:auto!important;right:10px}html.mobile #pkp-faixa.b>div:not(.tms){left:58px!important}@media (max-width:1100px){html[data-pkp-on].modo-economia:not(.mobile,.modo-imersivo) .palco-moldura{height:max(calc(94*var(--vh,1vh)),520px)}#pkp#pkp .rcp{margin:0 auto auto}html[data-pkp-on]:not(.mobile) .rodape-fan.rodape-fan{left:0;right:0;bottom:0;transform:none;width:auto;max-width:none;padding:4px 80px 5px;background:var(--p-fundo);color:var(--p-dim);opacity:1;text-align:center}}#pkp-faixa .tms button{all:unset;box-sizing:border-box;width:26px;height:24px;display:grid;place-items:center;border-radius:7px;cursor:pointer;color:var(--p-dim)}#pkp-faixa .tms button:hover{color:var(--p-txt)}#pkp-faixa .tms button[aria-pressed=true]{background:var(--p-sel);color:var(--p-selt)}#pkp-faixa .tms button:focus-visible{box-shadow:0 0 0 2px var(--p-xp)}#pkp-faixa .tms .ic{color:inherit}#pkp-faixa span{display:flex;align-items:center;gap:6px}#pkp-faixa b{font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}#pkp-faixa i{font-style:normal;color:var(--p-dim)}#pkp-faixa .ic{width:14px;height:14px;flex:none;color:var(--cor,var(--p-dim))}#pkp-faixa img{width:20px;height:20px;object-fit:contain;image-rendering:pixelated}#pkp-faixa .ruim b{color:var(--p-ruim)}#pkp-faixa .av b{color:var(--p-av)}
html[data-pkp-on]{--fx:50px}html[data-pkp-fx~=b]{--fx:78px}${K} #palco .fst-varal{top:calc(var(--fx) - 8px)}
${K} #palco .hud-hunt{top:0;left:0;height:42px;z-index:2;display:flex;align-items:center;gap:8px;padding:0 6px 0 12px;max-width:var(--pkp-nm,60%);background:none;box-shadow:none;border-radius:8px;font-size:18px;font-weight:700;color:var(--p-txt);white-space:nowrap;overflow:hidden}${K} #palco .hud-hunt.hud-clicavel:not(.hud-torre,.hud-safari)::before{content:"Caçando";flex:none;font-size:13px;font-weight:600;color:var(--p-dim);line-height:28px;padding-right:36px;background:var(--pkp-caca,none) right center/28px 28px no-repeat;image-rendering:pixelated}${K} #palco .hud-hunt.hud-clicavel:hover{color:var(--p-xp);filter:none}
${K} #palco :is(.hunt-saida,.arena-saida){top:7px;right:6px;gap:6px;align-items:center;max-width:none}${K} #palco .hunt-saida-acoes{order:0;flex-direction:row;gap:6px;margin-right:16px}${K} #palco .escape-rope{order:1}${K} #palco :is(.hunt-imersivo,.boss-sair){order:2}${K} #palco .hunt-popup{order:3}${K} #palco .hunt-eco{order:9}
${K} #palco :is(.ir-centro,.desistir-combate,.escape-rope,.hunt-imersivo,.hunt-popup,.hunt-eco,.arena-sair,.casa-btn-cena,.centro-curar,.centro-tm,.centro-depot,.centro-sala-btn){height:28px;background:var(--p-bot);box-shadow:inset 0 0 0 1px var(--p-botf);border-radius:8px;font-size:12.5px;font-weight:600;text-transform:none;color:var(--p-bott);filter:none}${K} #palco :is(.ir-centro,.desistir-combate,.escape-rope,.hunt-imersivo,.hunt-popup,.hunt-eco,.arena-sair,.casa-btn-cena,.centro-curar,.centro-tm,.centro-depot,.centro-sala-btn):hover:not(:disabled){background:var(--p-both)}
${K} #palco .ir-centro{padding:0 11px;min-width:0}${K} :is(#eco-ir-centro,#ir-centro){position:relative;padding:0 34px 0 11px}${K} :is(#eco-ir-centro-conta,#ir-centro-conta){position:absolute;right:7px;top:0;height:100%;width:26px;min-width:0;display:flex;align-items:center;justify-content:flex-end;margin:0;font-variant-numeric:tabular-nums}${K} #palco .ir-centro .ir-centro-conta{min-width:0;font-size:11.5px;color:var(--p-dim)}${K} #palco .desistir-combate{width:auto;padding:0 11px;background:none;box-shadow:none;color:var(--p-dim)}${K} #palco .desistir-combate:hover:not(:disabled){background:none;color:var(--p-ruim);box-shadow:inset 0 0 0 1px var(--p-ruim)}
${K} #palco :is(.hunt-imersivo,.hunt-popup){width:28px}${K} #palco :is(.hunt-imersivo,.hunt-popup) svg{width:15px;height:15px;filter:none}${K} #palco .escape-rope{padding:0 8px 0 5px;gap:3px}${K} #palco .escape-rope .er-qtd{font-size:12px;color:var(--p-dim)}${K} #palco .hunt-eco{width:108px;display:grid}${K} #palco .hunt-eco.hidden{display:none}${K} #palco .hunt-eco svg{display:none}${K} #palco .hunt-eco::after{content:"Desligar cena";white-space:nowrap}
${K} #palco .hud-zoom :is(.sessao-btn,.hud-zoom-par button){width:34px;height:34px;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha);border-radius:8px;color:var(--p-txt2);filter:none}${K} #palco .hud-zoom :is(.sessao-btn,.hud-zoom-par button):hover:not(:disabled){background:var(--p-alto)}${K} #palco .hud-zoom :is(.sessao-btn,.hud-zoom-par button).on{background:var(--p-sel);color:var(--p-selt)}${K} #palco .hud-zoom button svg{filter:none}${K} #palco .dia-escudo-selo svg{filter:none}
${K} #palco .evento-faixa{top:var(--fx);left:0;right:0;gap:9px;padding:5px 6px 5px 11px;border-radius:9px;background:var(--p-fundo);box-shadow:inset 0 0 0 1px var(--p-av);color:var(--p-txt);font-size:12.5px;font-weight:600;animation:none}${K} #palco .evento-faixa::after{display:none}${K} #palco .evento-faixa .ef-tempo{background:var(--p-avf);color:var(--p-av);font-weight:700;border-radius:6px}
${K} #palco .boss-vida{top:var(--fx)}${K} #palco :is(.evento-faixa):not(.hidden)~.boss-vida{top:calc(var(--fx) + 37px)}
${K}[data-pkp-fx~=n] #palco :is(.ir-centro-txt-longo,.desistir-txt-longo){display:none}${K}[data-pkp-fx~=n] #palco :is(.ir-centro-txt-curto,.desistir-txt-curto){display:inline}${K}[data-pkp-fx~=n] #palco .ir-centro.ir-centro{min-width:0}${K}[data-pkp-fx~=n] #palco .escape-rope:disabled{display:none}
${K} #palco .golpes-painel{top:50px;box-sizing:border-box;padding-top:calc(var(--fx) - 44px)}${K} #palco .golpe-ico{background:var(--p-card);box-shadow:0 0 0 2px var(--p-fundo)}${K} #palco .golpe-ico.pronto{box-shadow:0 0 0 2px var(--p-fundo),0 0 0 3px var(--p-ok)}${K} #palco .golpes-lista{padding:4px}
${K} #palco .hud-log{left:8px;bottom:8px;max-height:100px}${K} #palco .hud-log div{padding:3px 9px;border-radius:7px;background:color-mix(in srgb,var(--p-fundo) 90%,transparent);box-shadow:none;font-size:12px;line-height:16px;font-weight:500;color:var(--p-dim)}${K} #palco .hud-log div:first-child{color:var(--p-txt);font-weight:600}${K} #palco .caidos:not(.hidden)~.hud-log{left:256px}
${K} #palco :is(.sessao-painel,.capturas-painel,.trr-tipos-painel,.caidos,.boss-vida:not(.mistico),.golpe-dica,.centro-barra){background:var(--p-fundo);box-shadow:0 0 0 1px var(--p-linha),0 8px 22px #0006;border-radius:10px;color:var(--p-txt)}${K} #palco :is(.sessao-painel,.capturas-painel,.trr-tipos-painel) h3,${K} #palco .caidos-titulo{font-size:13px;text-transform:none;color:var(--p-txt)}${K} #palco :is(.golpe-dica-nome,.boss-vida:not(.mistico) .boss-vida-nome){color:var(--p-txt);font-size:13px}${K} #palco .golpe-dica-linha{font-size:12px}${K} #palco :is(.caido,.caidos-bola){background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha)}${K} #palco .caidos-bola.on{box-shadow:inset 0 0 0 2px var(--p-xp)}${K} #palco .caido:hover{background:var(--p-alto)}
${K} #palco .imersivo-sair{background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha);color:var(--p-txt2);border-radius:9px}${K} #palco .imersivo-sair svg{filter:none}
/* janela Sessão (com a cena ligada): tempo e shiny em cima, números curtos em colunas alinhadas */
${K} #palco .sessao-painel{width:min(400px,calc(100vw - 24px));padding:10px 12px 12px}
${K} #palco .sessao-painel .ss-grade{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 8px;align-items:stretch}${K} #palco .sessao-painel .ss-col{display:contents}${K} #palco .sessao-painel .ss-sec{display:flex;flex-direction:column;order:4}${K} #palco .sessao-painel .ss-sec-tempo{order:1}${K} #palco .sessao-painel .ss-sec-shiny{order:2}${K} #palco .sessao-painel .ss-sec-drops{order:3}${K} #palco .sessao-painel .ss-custos{order:5}${K} #palco .sessao-painel :is(.ss-treinador,.ss-custos,.ss-sec-drops){grid-column:1/-1}
${K} #palco .sessao-painel .ss-sec h4{margin:0 0 3px 2px;line-height:15px;font-family:inherit;font-size:12.5px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--p-dim);text-shadow:none}${K} #palco .sessao-painel .ss-lugar{color:inherit;font-weight:500}${K} #palco .sessao-painel .ss-vivo{background:var(--p-ok);box-shadow:none}
${K} #palco .sessao-painel :is(.ss-linhas,.ss-caixa,.ss-tempo,.ss-shiny,.ss-slot){background:var(--p-card);box-shadow:var(--p-som,none);border-radius:8px}${K} #palco .sessao-painel :is(b,.ss-tempo b,.ss-shiny b,.ss-slot b){color:var(--p-txt);text-shadow:none}
${K} #palco .sessao-painel .ss-tempo{flex:1;gap:8px;padding:6px 10px}${K} #palco .sessao-painel .ss-tempo b{font-size:24px;font-weight:700}${K} #palco .sessao-painel .ss-shinies{flex:1}${K} #palco .sessao-painel .ss-shiny{justify-content:center;padding:5px 4px;font-size:12px;font-weight:500;color:var(--p-dim)}${K} #palco .sessao-painel .ss-shiny-ico{display:none}${K} #palco .sessao-painel .ss-shiny b{font-size:18px}${K} #palco .sessao-painel .ss-shiny.tem{box-shadow:inset 0 0 0 2px var(--p-av)}
${K} #palco .sessao-painel .ss-linhas{gap:0;padding:3px 10px}${K} #palco .sessao-painel .ss-linha{grid-template-columns:18px minmax(0,1fr) 76px 92px;column-gap:7px;min-height:24px;font-size:13px;font-weight:500;color:var(--p-txt2)}${K} #palco .sessao-painel .ss-linha+.ss-linha{border-top:1px solid var(--p-fio)}${K} #palco .sessao-painel .ss-linha b{grid-column:3;justify-self:end;font-size:13.5px;font-weight:700}${K} #palco .sessao-painel .ss-linha .ss-hora{grid-column:4;grid-row:1;margin:0;font-size:13px;font-weight:500;color:var(--p-dim)}${K} #palco .sessao-painel :is(.ss-ico,.ss-tempo-ico){color:var(--p-xp)}
${K} #palco .sessao-painel .ss-linha[data-sb]::after{content:attr(data-sb);grid-column:2/-1;grid-row:2;justify-self:end;margin:-5px 0 4px;font-size:12px;color:var(--p-dim)}
${K} #palco .sessao-painel [data-cu]{font-size:0!important}${K} #palco .sessao-painel [data-cu]::before{content:attr(data-cu);font-size:13.5px}${K} #palco .sessao-painel .ss-hora [data-cu]::before{font-size:13px}
${K} #palco .sessao-painel .ss-caixa{flex-flow:row wrap;gap:6px 16px;padding:7px 10px 2px}${K} #palco .sessao-painel .ss-caixa>.ss-totais{flex:1 0 100%}${K} #palco .sessao-painel .ss-gasto{display:flex;gap:7px}${K} #palco .sessao-painel .ss-gasto-rot{font-size:13px;font-weight:500;color:var(--p-txt2)}${K} #palco .sessao-painel .ss-chip{padding:2px 8px 2px 4px;background:var(--p-item);box-shadow:none}${K} #palco .sessao-painel .ss-chip b{font-size:12.5px;color:var(--p-txt)}${K} #palco .sessao-painel .ss-chip [data-cu]::before{font-size:12.5px}${K} #palco .sessao-painel .ss-chip.sem-preco{opacity:1}${K} #palco .sessao-painel .ss-vazio{font-size:12px;font-weight:500;color:var(--p-dim)}
${K} #palco .sessao-painel .ss-caixa .ss-totais{padding:0;border-top:1px solid var(--p-fio);border-radius:0;background:none;box-shadow:none}${K} #palco .sessao-painel .ss-linha:is(.gasto,.lucro.negativo) b{color:var(--p-ruim)}${K} #palco .sessao-painel .ss-linha.lucro b{color:var(--p-ok)}
${K} #palco .sessao-painel .ss-slot b{font-size:13px}${K} #palco .sessao-painel .ss-slot small{font-size:12px;font-weight:500;color:var(--p-dim)}${K} #palco .sessao-painel .ss-slot:not(.tem) b{color:var(--p-dim)}
/* modo avulso: Automações */
#pkp .av-b{height:21px!important;font-size:11.5px!important}
/* botões na linha SESSÃO */
#pkp-barra{position:absolute;z-index:6;display:flex;gap:6px;height:22px;font-size:11.5px;font-weight:600}#pkp-barra>div{display:flex;padding:2px;border-radius:7px;background:var(--p-card);box-shadow:inset 0 0 0 1px var(--p-linha)}#pkp-barra button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:5px;height:18px;padding:0 9px;border-radius:5px;cursor:pointer;color:var(--p-dim);white-space:nowrap;font:600 11.5px Barlow,"Segoe UI",sans-serif}#pkp-barra button[hidden]{display:none}#pkp-barra button:hover{color:var(--p-txt)}#pkp-barra button[aria-pressed=true]{color:var(--p-selt)}#pkp-barra>div{isolation:isolate}#pkp-barra button,#pkp .nav button{position:relative}#pkp-barra button[aria-pressed=true]::before,#pkp .nav button[aria-selected=true]::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--p-sel);transform-origin:0 0}#pkp .nav button[aria-selected=true]::before{background:var(--p-alto)}#pkp-barra button:focus-visible{box-shadow:0 0 0 2px var(--p-xp)}#pkp-barra.mini button:not(.mts) span{display:none}#pkp-barra:is(.curta,.mini) .hr:not(.velho){display:none}#pkp-barra .so{padding:0 6px}
#pkp-barra>.hr{display:flex;align-items:center;gap:4px;padding:0 8px;color:var(--p-dim);font-weight:500;cursor:help;outline:0}#pkp-barra>.hr:focus-visible{box-shadow:0 0 0 2px var(--p-xp)}#pkp-barra .hr.velho{color:var(--p-av)}#pkp-barra .hr .ic{width:11px;height:11px}#pkp-barra.mini .hr,#pkp-barra .hr[hidden]{display:none}
::view-transition{pointer-events:none}::view-transition-group(root){animation-duration:.2s}
/* dica */
#pkp-dica{position:absolute;z-index:2147483000;max-width:340px;padding:7px 10px;border-radius:8px;background:var(--p-alto);color:var(--p-txt);box-shadow:0 0 0 1px var(--p-linha),0 8px 22px #000a;font-size:12.5px;line-height:1.35;white-space:pre-line;pointer-events:none}#pkp-dica .dk-t{display:block;font-size:13.5px;margin-bottom:4px}#pkp-dica .dk{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 14px;white-space:normal}#pkp-dica .dk>span{color:var(--p-dim)}#pkp-dica .dk>b{font-weight:600;text-align:right;font-variant-numeric:tabular-nums}#pkp-dica .dk>p{grid-column:1/-1;color:var(--p-txt);opacity:.86}#pkp-dica .dk-c{display:flex;align-items:center;gap:8px;margin-bottom:5px}#pkp-dica .dk-c .dk-t{margin:0}#pkp-dica .dk-c>*{flex:none}#pkp-dica .dk-c>.dk-t{flex:0 1 auto}#pkp-dica .dk-c .tps i{padding:4px}#pkp-dica .dk-c .tps img{width:20px;height:20px}#pkp-dica.rico{width:340px;max-width:none;padding:12px 14px}#pkp-dica.rico .dk{gap:8px 14px}#pkp-dica.lg{width:330px;padding:12px 14px}#pkp-dica.lg .dk{gap:7px 14px}#pkp-dica.lg .dk-t{font-size:14.5px;line-height:1.3}#pkp-dica.lg .dk-c{margin-bottom:8px}#pkp-dica .dk-n{color:var(--p-dim)}#pkp-dica.lg .dk>.dk-h{margin-top:4px;padding-top:8px;border-top:1px solid var(--p-linha);font-weight:700;opacity:1}#pkp-dica.lg .dk>.dk-d{color:var(--p-dim);opacity:1}#pkp-dica.lg .dk>.dk-e{color:var(--p-ok);font-weight:700}#pkp-dica .dk-r{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:7px;background:color-mix(in srgb,var(--p-txt) 9%,transparent);font-size:14px}#pkp-dica .dk-r.sim{color:var(--p-ok)}#pkp-dica .dk-v{grid-column:1/-1;display:grid;grid-template-columns:38px minmax(0,1fr);gap:4px 10px;align-items:center}#pkp-dica .dk-v p{display:flex;justify-content:space-between;gap:8px;white-space:nowrap}#pkp-dica .dk-v p span{color:var(--p-dim);font-variant-numeric:tabular-nums}#pkp-dica .dk-v i{display:block;height:6px;margin-top:4px;border-radius:3px;background:var(--p-tri);overflow:hidden}#pkp-dica .dk-v u{display:block;height:100%;border-radius:3px;background:var(--p-dim)}#pkp-dica .dk-v u.pri{background:var(--p-ok)}#pkp-dica .dk-g{margin-top:7px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--p-txt) 16%,transparent);font-size:12px;color:var(--p-dim);white-space:normal}#pkp-dica .dk-g b{color:var(--p-txt)}
#pkp-dica.fc{width:300px;max-width:none;padding:12px 14px;white-space:normal}#pkp-dica .fc-t{display:flex;align-items:center;gap:8px;font-size:15px}#pkp-dica .fc-t b{font-size:16px}#pkp-dica .fc-t .slf{margin-left:auto}#pkp-dica .fc-c{font-size:13.5px;font-weight:600;margin:5px 0 11px}#pkp-dica .fc-b{display:grid;grid-template-columns:auto minmax(0,1fr);gap:11px 12px;align-items:center;font-size:12.5px}#pkp-dica .fc-b .tr{position:relative;height:7px;border-radius:4px;background:var(--p-tri)}#pkp-dica .fc-b .tr>i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--cor)}#pkp-dica .fc-b .tr>u{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:var(--p-txt)}#pkp-dica .fc-b .tr>em{position:absolute;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:var(--cor);box-shadow:0 0 0 2.5px var(--p-alto)}#pkp-dica .fc-b small{grid-column:2;margin-top:-8px;font-size:12px;color:var(--p-dim)}#pkp-dica .fc-b small b{color:var(--p-txt)}
#pkp-dica .fc-l{display:flex;align-items:center;gap:5px;margin-top:11px;font-size:11.5px;color:var(--p-dim)}#pkp-dica .fc-l i{width:9px;height:9px;border-radius:50%;background:var(--p-dim)}#pkp-dica .fc-l u{width:2px;height:11px;background:var(--p-txt);margin-left:8px}#pkp-dica .fc-x{display:block;font-size:11.5px;color:var(--p-dim);margin-top:2px}#pkp-dica .fc-r{margin-top:9px;padding-top:9px;border-top:1px solid var(--p-linha);display:flex;flex-direction:column;gap:3px;font-size:13px}#pkp-dica .fc-r .ok{color:var(--p-ok)}
#pkp-dica.lt{max-width:none;padding:11px 13px;white-space:normal}
#pkp-dica .h1{font-size:17px;font-weight:700;line-height:1.15}#pkp-dica .h1.ok{color:var(--p-ok)}#pkp-dica .h1.ruim{color:var(--p-ruim)}#pkp-dica .ch{display:flex;gap:5px;margin-top:6px}#pkp-dica .ch span{padding:2px 8px;border-radius:9px;background:var(--p-card);font-size:12px;font-weight:600}#pkp-dica .pe{color:var(--p-dim);font-size:12px;margin-top:8px;white-space:nowrap}#pkp-dica .pe b{color:var(--p-txt)}
#pkp-dica .mts{display:flex;gap:5px;margin-top:9px}#pkp-dica .mts>div{width:84px;border-radius:7px;background:var(--p-card);padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;font-size:11px}#pkp-dica .mts .e{max-width:80px}#pkp-dica .mts .vi .pk{opacity:.5}#pkp-dica .mts .vi{display:flex;flex-direction:column;align-items:center;color:var(--p-dim)}#pkp-dica .mts .st{display:flex;align-items:center;gap:4px;color:var(--p-ruim)}#pkp-dica .mts .tt{font-weight:700;font-size:12px;color:var(--p-dim)}
#pkp-veu{position:fixed;inset:0;z-index:39;background:#0a0d18cc;opacity:0;pointer-events:none}.modal:not(.hidden,[style*="visibility: hidden"])~#pkp-veu{opacity:.75;visibility:hidden}
#pkp :is(.bar>i,.pil i){transform-origin:0 50%}#pkp :is(.cb>i,.db>i,.ri-g>span>i){transform-origin:50% 100%}
/* movimentos: mesma curva em tudo. As janelas do jogo só ganham a entrada e o véu que se apaga na saída; abrir e fechar de verdade segue imediato. */
/* CONTRASTE DOS TEXTOS (29/12): medido por leitura/testes/contraste.mjs. Só cor, contorno e opacidade; nada muda de lugar. */
/* claro: os tons de sempre, um pouco mais escuros, para passar de 4,5 sobre cartão colorido */
html[data-pkp-tema=dia]{--p-dim:#47536f;--p-xp:#1560ad;--p-ok:#0f5c31;--p-ruim:#ab2a22;--p-av:#8c4700}
/* cartões do próprio jogo (Modo Economia antes de o painel entrar): número branco em cartão claro */
html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) #eco-painel :is(.eco-kpi:not([data-kpi=lucro]) .eco-kpi-v,.eco-dia-nome>b,.eco-gasto b){color:var(--p-txt);text-shadow:none}
${K} #eco-painel .eco-slot small{color:var(--p-txt2)}${K} #eco-painel .eco-slot:not(.tem)>small{opacity:.85}
/* letra branca sobre cor clara (tipos e selo VIP): contorno escuro no lugar de trocar a cor */
${K} :is(.tipo,.selo-vip){text-shadow:-1px 0 #000b,1px 0 #000b,0 -1px #000b,0 1px #000b}
/* capturas */
${K} .cap-card.fora{opacity:.96}${K} :is(.cap-nv,.cap-hora){color:var(--p-txt2)}
${K} .capturas-painel .cap-ordem.on:not(#eco-painel *){color:var(--p-txt)}${K} .cap-ordem:hover:not(.on){color:var(--p-txt);background:var(--p-alto)}
${K} .cap-tag-vendido{background:var(--p-alto);color:var(--p-txt);box-shadow:inset 0 0 0 1px var(--p-linha)}
${K} .cap-recorde .cap-recorde-n{color:#3a1c04}${K} .gh-palco .gh-pos{color:#3a1c04}
html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .tr-ativo.kick .tr-ativo-valor{color:color-mix(in srgb,var(--kick) 35%,var(--p-txt))}
html[data-pkp-on][data-pkp-tema=dia]:not(.mobile) .tr-ativo.twitch .tr-ativo-valor{color:var(--p-roxo)}
${K} #palco :is(.escape-rope .er-qtd,.ir-centro-conta,.ir-centro span,.eco-saida-conta,.eco-saida-bt span){color:var(--p-txt2)}
${K} #palco :is(.escape-rope,.ir-centro,.eco-saida-bt):disabled{opacity:.8}
${K} #palco :is(.eco-desistir,.desistir-combate) span{color:var(--p-ruim)}${K} #palco :is(.eco-desistir,.desistir-combate):hover:not(:disabled) span{color:var(--p-sx,#1b0806)}
/* janelas do jogo de fundo escuro: clarear a letra apagada, sem cor nova */
${K} .pry-c .pry-val{color:var(--sobre-mad,#e9effc)}
${K} .gwr-tab-pk.gwr-caido{opacity:.75}${K} .gwr-tab-pk.na-bola :is(.gwr-tab-pk-info,.gwr-tab-pk-alc){opacity:.85}
${K} .gwr-tab-pk :is(.gwr-tab-pk-nome,.gwr-tab-pk-alc){color:var(--sobre-mad,#e9effc)}
${K} .gwr-tab-lado-eu{color:#fff;text-shadow:-1px 0 #000b,1px 0 #000b,0 -1px #000b,0 1px #000b}
/* botões desligados do painel continuam legíveis */
${K} #pkp .bt:disabled{opacity:.75}
/* o que tinha regra mais forte: tipo do dia, VIP, número na barra do time, menu do botão direito, ficha (fundo escuro também no claro) */
${K} #eco-painel .eco-dia-nome>.tipo,${K} .tr-ativo.vip>.selo-vip{text-shadow:-1px 0 #000b,1px 0 #000b,0 -1px #000b,0 1px #000b}
html[data-pkp-on]:is([data-pkp-tema=noite],[data-pkp-tema=jogo]):not(.mobile) #eco-painel :is(.eco-dia-rot,.eco-dia-regra){color:var(--p-txt)}
${K} #pkp-menu :disabled{opacity:.8}${K} #pkp .ca small{opacity:1;color:var(--p-txt2)}${K} #pkp :is(.fxs small.d,.tri small,.nvc){color:var(--p-txt2)}
html[data-pkp-tema=dia] #ficha #pkp-cls .b.ok{--c:#6fe0a2}html[data-pkp-tema=dia] #ficha #pkp-cls .b.av1{--c:#ffbd5e}
${K} .rodape-fan-jogo a{color:var(--p-dim)}
/* nome e selos do time que aparecem no mouse, sobre a cena escura: fundo do cartão atrás */
${K}:not(.arrastando-equipe) #time .eq-linha:not(.ativo) :is(.pl-nome,.pk-selos){background:var(--p-card);box-shadow:0 0 0 3px var(--p-card);border-radius:4px}
`;
  const cssM = `@keyframes pjnv{from{background:var(--p-ouro)}}#pkp .rr-u .nv{animation:pjnv 1.6s ease-out}#pkp :is(.tm>div,.fi>div,.me-g):hover .tira{animation:pjpulo .55s ease-out}
:where(#pkp,#pkp-barra,#pkp-faixa) :is(button,.ca.tem){transition:scale .12s cubic-bezier(.2,.8,.2,1)}:where(html[data-pkp-on]:not(.mobile)) :where(.app,.modal) :where(button:not(:disabled)){transition:scale .12s cubic-bezier(.2,.8,.2,1)}:where(html[data-pkp-on]:not(.mobile)) :is(#pkp,#pkp-barra,#pkp-faixa,.app,.modal) button:not(:disabled):active{scale:.96;transition-duration:.05s}
/* Ações de cada quadro: sempre embaixo, grandes, a principal cheia */
${K} .col.esq{scrollbar-width:none}
/* Cor só onde importa: verde cheio = faz no jogo; vermelho = perde ou interrompe algo; âmbar = aviso. O resto é neutro. */
#pkp .bt.pri:is([data-p=aceita],[data-p=aceitaS],[data-p=aceitaP],[data-p=aceitaC],[data-p=acDnv],[data-p=metaOk],[data-p=rcSalva],[data-p=qzOk]),#pkp .bt.pri:is([data-p=aceita],[data-p=aceitaS],[data-p=aceitaP],[data-p=aceitaC],[data-p=acDnv],[data-p=metaOk],[data-p=rcSalva],[data-p=qzOk]):hover:not(:disabled){background:var(--p-ok);color:var(--p-sx,#06180e)}
#pkp .bt:disabled{filter:grayscale(.7)}
#pkp .bt:is([data-p=tiraS],[data-p=avTudo],[data-p=avSai],[data-p=para]){color:var(--p-ruim)}
#pkp .bt:is([data-p=tiraS],[data-p=avTudo],[data-p=avSai],[data-p=para]):hover:not(:disabled),#pkp :is(.gx[data-p=tiraG],.rcp-ib[data-p=rcTira]):hover{color:var(--p-sx,#1b0806);background:var(--p-ruim);box-shadow:none}
#pkp .av>.ic{box-sizing:content-box;padding:4px;border-radius:7px;background:var(--p-av);color:var(--p-sx,#241502)}
${K} :is(.eco-desistir,.eco-abandonar,#palco .desistir-combate,#palco .arena-sair){background:none;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--p-ruim) 40%,transparent);color:var(--p-ruim)}
${K} :is(.eco-desistir,.eco-abandonar,#palco .desistir-combate,#palco .arena-sair):hover:not(:disabled){background:var(--p-ruim);box-shadow:none;color:var(--p-sx,#1b0806)}
#pkp .anel circle{transition:stroke-dashoffset .5s}#pkp .rcp .fe{animation:pjfe .32s cubic-bezier(.2,.8,.2,1)}@keyframes pjfe{from{opacity:0;transform:scale(.6)}60%{opacity:1;transform:scale(1.12)}}
#pkp-dica{transition:opacity .12s,translate .16s cubic-bezier(.2,.8,.2,1),display .12s allow-discrete}#pkp-dica[hidden]{opacity:0;translate:0 3px;transition:none}@starting-style{#pkp-dica{opacity:0;translate:0 3px}}
#pkp-veu{transition:opacity .12s ease-out}.modal:not(.hidden,[style*="visibility: hidden"])~#pkp-veu{transition:none}
html[data-pkp-on]:not(.mobile) .modal:not(.hidden,.evo-cena){animation:pjveu .14s ease-out}html[data-pkp-on]:not(.mobile) .modal:not(.hidden,.evo-cena)>.modal-caixa{animation:pjabre .18s cubic-bezier(.2,.8,.2,1)}@keyframes pjveu{from{opacity:0}}@keyframes pjabre{from{scale:.96;translate:0 8px}}`;
  const MV = 'cubic-bezier(.2,.8,.2,1)',
    mexe = () => ani && !document.hidden,
    an = (e, k, o) => {
      try {
        return e.animate(k, {
          easing: MV,
          ...o
        });
      } catch {
        return null;
      }
    };
  let toque = null,
    entram = [],
    sai = null;
  const ja = new Set(),
    tocou = e => {
      toque = {
        x: e.clientX,
        y: e.clientY,
        t: Date.now()
      };
    };
  const surge = (v, e, de) => {
    if (!mexe()) return;
    const r = e.getBoundingClientRect(),
      z = r.width / e.offsetWidth || 1;
    if (!r.width) return;
    let k = {
        opacity: 0,
        transform: 'scale(.96)'
      },
      og = '50% 50%',
      d = 180;
    if (sai && sai.c === e.className) {
      const c = getComputedStyle(sai.e);
      k = {
        opacity: c.opacity,
        transform: c.transform
      };
      og = c.transformOrigin;
      sai.f();
    } else if (de?.width) {
      k = {
        opacity: 0,
        transform: `translate(${(de.left - r.left) / z}px,${(de.top - r.top) / z}px) scale(${lim(de.width / r.width, .3, 1)},${lim(de.height / r.height, .3, 1)})`
      };
      og = '0 0';
      d = 220;
    } else if (toque && Date.now() - toque.t < 900) og = `${(toque.x - r.left) / z}px ${(toque.y - r.top) / z}px`;
    e.style.transformOrigin = og;
    an(e, [k, {
      opacity: 1,
      transform: 'none'
    }], {
      duration: d
    });
    if (v !== e) an(v, [{
      backgroundColor: 'transparent'
    }, {}], {
      duration: 120
    });
  };
  const parte = (v, e, dy = 0) => {
    if (!mexe() || !v.isConnected) {
      v.remove();
      return;
    }
    sai?.f();
    v.inert = true;
    v.style.pointerEvents = 'none';
    if (dy) v.style.translate = `0 ${dy}px`;
    const f = () => {
        v.remove();
        if (sai?.v === v) sai = null;
      },
      c = getComputedStyle(e),
      k = {
        opacity: c.opacity,
        transform: c.transform
      };
    sai = {
      v,
      e,
      c: e.className,
      f
    };
    if (v !== e) an(v, [{}, {
      backgroundColor: 'transparent'
    }], {
      duration: 120,
      fill: 'forwards'
    });
    const a = an(e, [k, {
      opacity: 0,
      transform: 'scale(.97)'
    }], {
      duration: 120,
      fill: 'forwards'
    });
    a ? a.finished.then(f, f) : f();
  };
  const entra = (d, de) => {
    for (const a of entram) a?.cancel();
    entram = [];
    if (!mexe() || !host) return;
    const R = host.getBoundingClientRect(),
      k = abaR() + "",
      ve = e => {
        const r = e.getBoundingClientRect();
        return r.width && r.top < R.bottom + 4 && r.bottom > R.top;
      };
    const L = [...host.querySelectorAll('.c,.dia')].filter(ve).slice(0, 14);
    if (abaR() === 'jogo') L.push(...[q('#eco-capturas'), q('#eco-cofre')].filter(Boolean));
    const pas = Math.min(24, 80 / (L.length || 1));
    if (de?.width) {
      const z = R.width / host.offsetWidth || 1;
      host.style.transformOrigin = '0 0';
      entram.push(an(host, [{
        opacity: .2,
        transform: `translate(${(de.left - R.left) / z}px,${(de.top - R.top) / z}px) scale(${lim(de.width / R.width, .4, 1)},${lim(de.height / R.height, .4, 1)})`
      }, {
        opacity: 1,
        transform: 'none'
      }], {
        duration: 220
      }));
    } else L.forEach((e, i) => entram.push(an(e, [{
      opacity: 0,
      transform: d ? `translateX(${d * 18}px)` : 'translateY(6px)'
    }, {
      opacity: 1,
      transform: 'none'
    }], {
      duration: 160,
      delay: i * pas,
      fill: 'backwards'
    })));
    if (ja.has(k)) return;
    ja.add(k);
    const g = (s, x) => [...host.querySelectorAll(s)].slice(0, 48).filter(ve).forEach((e, i) => an(e, [{
      transform: x
    }, {
      transform: 'none'
    }], {
      duration: 380,
      delay: 60 + Math.min(i * 6, 140),
      fill: 'backwards'
    }));
    g('.bar>i,.pil i', 'scaleX(0)');
    g('.cb>i,.db>i,.ri-g>span>i', 'scaleY(0)');
  };
  let mk = null;
  const desliza = (o, n) => {
    if (!o || !n || o === n || !mexe()) return;
    const p = mk?.n === o && mk.a?.playState === 'running' ? mk.a.effect.getComputedTiming().progress ?? 1 : 1,
      a = o.getBoundingClientRect(),
      r = n.getBoundingClientRect(),
      z = r.width / n.offsetWidth || 1;
    if (!a.width || !r.width) return;
    const l = p < 1 ? mk.l + (a.left - mk.l) * p : a.left,
      w = p < 1 ? mk.w + (a.width - mk.w) * p : a.width;
    mk = {
      n,
      l,
      w,
      a: an(n, [{
        transform: `translateX(${(l - r.left) / z}px) scaleX(${w / r.width})`
      }, {
        transform: 'none'
      }], {
        duration: 200,
        pseudoElement: '::before'
      })
    };
  };
  let vez = 0;
  const depoisM = (a, f) => {
      const n = ++vez;
      if (document.hidden) return f();
      requestAnimationFrame(() => {
        a();
        setTimeout(() => {
          if (n === vez) f();
        });
      });
    },
    marca = (b, at) => {
      for (const z of b.parentNode.children) if (z.hasAttribute(at)) z.setAttribute(at, z === b);
    };
  const leN = s => {
      const m = /^(\D*?)([−-]?[\d.]+(?:,\d+)?)(\D*)$/.exec(s);
      return m && {
        a: m[1],
        n: +m[2].replace(/\./g, '').replace(',', '.').replace('−', '-'),
        c: (m[2].split(',')[1] || '').length,
        z: m[3]
      };
    },
    conta = (o, v) => {
      if (o._ct === v) return;
      clearInterval(o._cr);
      const A = leN(o.data),
        B = leN(v);
      if (!A || !B || A.n === B.n || !mexe()) {
        o._ct = null;
        o.data = v;
        return;
      }
      o._ct = v;
      let i = 0;
      o._cr = setInterval(() => {
        if (++i > 9 || !o.isConnected || document.hidden) {
          clearInterval(o._cr);
          o._ct = null;
          o.data = v;
          return;
        }
        o.data = B.a + (A.n + (B.n - A.n) * (1 - (1 - i / 10) ** 3)).toLocaleString('pt-BR', {
          minimumFractionDigits: B.c,
          maximumFractionDigits: B.c
        }) + B.z;
      }, 40);
    };
  const morfa = (a, b) => {
    const m = [...a.childNodes].filter(e => !e._livre),
      n = [...b.childNodes];
    n.forEach((y, i) => {
      const o = m[i];
      if (!o) a.append(y);else if (o.nodeName !== y.nodeName || o.dataset?.k !== y.dataset?.k) o.replaceWith(y);else if (o.nodeType === 3) {
        if (o.data !== y.data) {
          if (a.dataset?.ct !== undefined) conta(o, y.data);else o.data = y.data;
        }
      } else if (o.dataset?.fixo === undefined) {
        for (const t of [...o.attributes]) if (!y.hasAttribute(t.name)) o.removeAttribute(t.name);
        for (const t of y.attributes) if (o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value);
        morfa(o, y);
      }
    });
    for (let i = n.length; i < m.length; i++) m[i].remove();
  };
  const dc = (t, r = 'img') => `tabindex="0" role="${r}" aria-label="${x(t.replace(/\n/g, '. '))}" data-dica="${x(t)}"`;
  const oqT = s => /^Prey/i.test(s) ? `<b class="com">${x(s)}<small class="oq">bônus numa caça</small></b>` : `<b>${x(s)}</b>`; // o que é, sob o nome do jogo
  const card = (k, p, i, t, sub, m, c = '') => ({
    p,
    h: `<section class="c ${k} ${c}" data-k="${k}"><h4>${ic(i)}${x(t)}${sub ? `<span>${sub}</span>` : ''}</h4>${m}</section>`
  });
  let bxC = null,
    bxE = -1e9;
  const semB = () => {
      const t = performance.now();
      if (!bxC || t - bxE > 5e3) {
        const r = js(() => lerP()) || {},
          N = {
            vip: 'VIP',
            guildBoost: 'Boost da Guild',
            boostXp: 'XP Boost',
            boostPokexp: 'XP Boost Pokemon',
            sacrificio: 'Boost do Sacrifício',
            raid: 'Raid',
            evento: 'Evento'
          },
          L = Object.entries(r.fins || {}).filter(([f]) => N[f]).map(([f, v]) => ({
            f,
            t: `${N[f]}: +${String(v[1]).replace('.', ',')}% — valendo`
          }));
        for (const [f, c, n] of [['guild', 'guild-boss', 'Guild no ranking'], ['twitch', 'twitch', 'Bônus Twitch'], ['kick', 'kick', 'Bônus na Kick']]) {
          const e = q('.tr-ativo.' + c),
            p = f === 'guild' ? 5 : 15;
          if (e && !/conectar|aovivo|assista|offline/.test(e.className)) L.push({
            f,
            t: `${n}: +${p}% — valendo`
          });
        }
        bxC = {
          total: r.total || 1,
          L
        };
        bxE = t;
      }
      return bxC;
    },
    bxL = () => q('.bxp') ? [...document.querySelectorAll('.bxp .bxp-f.on')].map(e => ({
      f: e.dataset.f,
      t: e.title
    })) : semB().L;
  const bxT = () => {
      if (!q('.bxp')) return Math.max(0, semB().total - 1);
      const m = /\+([\d.]+(?:,\d+)?)%/.exec(T(q('.bxp-total')));
      return m ? +m[1].replace(/\./g, '').replace(',', '.') / 100 : 0;
    },
    SBn = v => {
      const k = bxT();
      return k > .005 && v > 0 ? g(v / (1 + k)) : '';
    },
    SB = (v, t = 'sem bônus') => {
      const a = SBn(v);
      return a ? `<small class="sb">${t} <b>${a}</b></small>` : '';
    },
    SBt = v => {
      const a = SBn(v);
      return a ? `\nSem bônus: ${a}` : '';
    };
  const LMIN = {
    lucro: 11.5,
    ritmo: 13,
    cacas: 8.5,
    cacasg: 12,
    prx: 10.5,
    agd: 11,
    dura: 9.5,
    venda: 8.5,
    achado: 8.7,
    dia: 5.7,
    pss: 18,
    meta: 14,
    eqp: 10.2,
    eqv: 17
  };
  const grade = h => {
    const F = [...h.matchAll(/--cols:((?:minmax\(0,[\d.]+fr\) ?)+);--ks:([\w ]*)/g)].map(m => ({
        w: [...m[1].matchAll(/,([\d.]+)fr/g)].map(a => +a[1]),
        k: m[2].split(' ')
      })),
      K = [];
    F.forEach(({
      w
    }, i) => {
      const t = w.reduce((a, b) => a + b, 0);
      let s = 0;
      w.slice(0, -1).forEach((v, j) => {
        s += v;
        K.push({
          i,
          j,
          v: s / t * 48
        });
      });
    });
    let G = K.map(k => [k]);
    const Mi = F.map(({
      w,
      k
    }) => {
      const m = w.map((_, j) => LMIN[k[j]] || 6),
        t = m.reduce((a, b) => a + b, 0);
      return t > 48 ? m.map(v => v * 48 / t) : m;
    });
    const acha = G => {
      const c = G.map(u => u.reduce((a, k) => a + k.v, 0) / u.length),
        de = new Map();
      G.forEach((u, g) => u.forEach(k => de.set(k.i + '.' + k.j, g)));
      for (let n = 0; n < 400; n++) {
        let ok = true;
        F.forEach(({
          w
        }, i) => {
          for (let j = 0; j < w.length; j++) {
            const e = j ? de.get(i + '.' + (j - 1)) : -1,
              d = j < w.length - 1 ? de.get(i + '.' + j) : -1;
            if (e < 0 && d < 0) continue;
            const f = Mi[i][j] - ((d < 0 ? 48 : c[d]) - (e < 0 ? 0 : c[e]));
            if (f > .02) {
              ok = false;
              if (e < 0) c[d] += f;else if (d < 0) c[e] -= f;else {
                c[e] -= f / 2;
                c[d] += f / 2;
              }
            }
          }
        });
        if (ok) return c;
      }
      return null;
    };
    const nao = new Set(),
      id = (a, b) => [...a, ...b].map(k => k.i + '.' + k.j).sort().join();
    for (;;) {
      let m = null;
      for (let a = 0; a < G.length; a++) for (let b = a + 1; b < G.length; b++) {
        const V = [...G[a], ...G[b]],
          v = V.map(k => k.v),
          e = Math.max(...v) - Math.min(...v);
        if (e <= 8 && (!m || e < m[0]) && new Set(V.map(k => k.i)).size === V.length && !nao.has(id(G[a], G[b]))) m = [e, a, b];
      }
      if (!m) break;
      const N = G.filter((_, i) => i !== m[1] && i !== m[2]);
      N.push([...G[m[1]], ...G[m[2]]]);
      if (acha(N)) G = N;else nao.add(id(G[m[1]], G[m[2]]));
    }
    const c = acha(G);
    let n = -1;
    if (!c) return h;
    G.forEach((u, g) => u.forEach(k => {
      k.c = c[g];
    }));
    return h.replace(/--cols:(?:minmax\(0,[\d.]+fr\) ?)+/g, m => {
      n++;
      const C = [0, ...K.filter(k => k.i === n).sort((a, b) => a.j - b.j).map(k => k.c), 48],
        S = C.slice(1).map((c, i) => c - C[i]);
      return S.length < 2 ? m : '--cols:' + S.map(s => `minmax(0,calc((100% + 8px)*${s.toFixed(3)}/48 - 8px))`).join(' ');
    });
  };
  const fila = (n, L) => {
    L = L.filter(Boolean);
    return L.length ? `<div class="g g${n}${L.map(c => (/^<\w+ class="([^"]*)"/.exec(c.h)?.[1] || '').split(/\s+/).filter(k => k && k !== 'c').map(k => ' tem-' + k).join('')).join('')}" data-k="g${n}" style="--cols:${L.map(c => `minmax(0,${c.p}fr)`).join(' ')};--ks:${L.map(c => /class="c cacas lg"/.test(c.h) ? 'cacasg' : /data-k="([\w-]+)"/.exec(c.h)?.[1] || 'x').join(' ')};--cols2:${L.map(c => `minmax(0,${c.q || c.p}fr)`).join(' ')}">${L.map(c => c.h).join('')}</div>` : '';
  };
  const EST = '<span class="est">estimado</span>';
  const idE = n => CA?.L?.find(h => h[0] === n)?.[7],
    fic = n => idE(n) ? `data-poke="${idE(n)}" role="button" tabindex="0" aria-label="Ficha de ${x(n)}"` : '';
  const fichaJ = id => {
    const h = CA?.L?.find(a => String(a[7]) === String(id));
    if (!h || JN) return;
    fiP = h[0];
    avF = '';
    abreJ('ficha');
  };
  let fiP = '',
    avF = '';
  const diF = () => false,
    melO = () => (CA?.out || []).filter(a => a[1] <= nivelAg).pop()?.[0] || 0;
  const cacaF = n => {
    const h = CA?.L?.find(a => a[0] === n);
    if (!h) return;
    fechaJ();
    AMB.__mostrar?.('mapa', {
      nome: h[0],
      regiao: CA.reg[h[1]]
    });
  };
  let ouN = 0,
    ouS = '';
  const ouL = () => (CA?.L || []).filter(h => CA.reg[h[1]] === 'outland').sort((a, b) => b[3] - a[3]),
    abH = h => h[3] ? h[3] * 1e4 / (xpA(h[2]) * ((js(() => lerP())?.total || 1) * .95)) : 0,
    ouAb = a => {
      const L = ouL();
      ouN = +a;
      ouS = L.some(h => h[0] === cacaAg && h[3]) ? cacaAg : L.find(h => h[3])?.[0] || '';
      avF = '';
      abreJ('outl');
    };
  let ouEst = null;
  const OUM = [1, 1.1, 1.15, 1.25, 1.3, 1.5, 1.65, 1.85, 2, 2.15, 2.3, 2.45, 2.6, 2.75, 3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 5, 5.25, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13, 14, 16, 17, 20],
    OUK = ['bossTokens', 'fragChave', 'fragShiny', 'fragBicicleta', 'ossoSacrificio'],
    OUW = {
      bossTokens: 'Boss Token',
      fragChave: 'Fragmento de Chave',
      fragShiny: 'Fragmento de Shiny Stone',
      fragBicicleta: 'Fragmento de Bicicleta',
      ossoSacrificio: 'Osso do Sacrifício'
    },
    olN = p => {
      const c = p?.caca || '',
        m = /Outland (\d+)/i.exec(c);
      if (m) return +m[1];
      if (/outland/i.test(c)) return 1;
      const n = c.split(' · ')[0],
        h = /n[ií]vel 150$/i.test(c) && CA?.L?.find(h => h[0] === n);
      return h && CA.reg[h[1]] === 'outland' ? 1 : 0;
    },
    diCh = c => 'pkp-diario:' + c,
    diFim = (c, S) => {
      if (!(S?.v >= 20 || S?.x)) return;
      const D0 = le(diCh(c), null) || {
          L: []
        },
        {
          de,
          f,
          v,
          e,
          h,
          x,
          i,
          g,
          r$: r,
          sp,
          s
        } = S;
      D0.L = [{
        de,
        f: f || de,
        v,
        e: Math.round(e * 10) / 10,
        h: h || 0,
        x,
        i: i || [0, 0, 0, 0, 0],
        g: Math.round((g || 0) * 100) / 100,
        r: Math.round((r || 0) * 1e3) / 1e3,
        ...(sp ? {
          sp
        } : {}),
        s: (s || []).slice().sort((a, b) => b[2] - a[2]).slice(0, 4)
      }, ...D0.L];
      while (D0.L.length > 40) {
        const u = D0.L.pop(),
          A = D0.A || (D0.A = {
            n: 0,
            de: u.de,
            v: 0,
            e: 0,
            h: 0,
            x: 0,
            i: [0, 0, 0, 0, 0],
            g: 0,
            r: 0
          });
        A.n++;
        A.f = u.f;
        for (const k of ['v', 'e', 'h', 'x', 'g', 'r']) A[k] += u[k] || 0;
        A.i = A.i.map((n, j) => n + (u.i[j] || 0));
      }
      guarda(diCh(c), D0);
    },
    ouConta = p => {
      const c = p?.c,
        a = c?.abates || 0,
        ms = c?.ms || 0,
        t = Date.now();
      if (!p?.conta || !p.caca || !ms) return null;
      const ch = 'pkp-outl-' + p.conta,
        S = le(ch, null),
        o = olN(p),
        k = OUK.map(k => c[k] || 0),
        r = k.reduce((s, v) => s + v, 0),
        B = {
          o,
          a,
          r,
          ms,
          c: k,
          t
        };
      if (!S) {
        guarda(ch, o ? {
          ...B,
          v: 0,
          e: 0,
          x: 0,
          n: 0,
          h: 0,
          i: [0, 0, 0, 0, 0],
          g: 0,
          r$: 0,
          s: [],
          de: t,
          f: t
        } : B);
        return o ? le(ch, null) : null;
      }
      const z = ms < S.ms - 5e3 || a < S.a - 5 || r < S.r,
        da = z ? a : Math.max(0, a - S.a),
        dm = z ? ms : Math.max(0, ms - S.ms),
        c0 = S.c || k,
        dk = z ? k : k.map((v, i) => Math.max(0, v - c0[i]));
      if (!o) {
        if (!S.o) {
          if (z || da >= 20 || t - (S.t || 0) > 3e4) guarda(ch, B);
          return null;
        }
        const f = (S.fo || 0) + da;
        if (f >= 20) {
          diFim(p.conta, S);
          guarda(ch, B);
        } else if (z || da || S.fo === undefined) guarda(ch, {
          ...S,
          a,
          r,
          ms,
          c: k,
          t,
          fo: f
        });
        return null;
      }
      const nova = !S.o,
        vale = nova ? z && t - (S.t || 0) < 15e4 : S.fo === undefined || z,
        N = nova ? {
          v: 0,
          e: 0,
          x: 0,
          n: 0,
          h: 0,
          i: [0, 0, 0, 0, 0],
          g: 0,
          r$: 0,
          s: [],
          de: t - (vale ? ms : 0)
        } : {
          h: S.v && S.a ? Math.round(S.v / S.a * S.ms) : 0,
          g: 0,
          r$: 0,
          s: S.v ? [[S.o, '', S.v]] : [],
          ...S,
          i: S.i || (S.x && S.x === r ? k.slice() : [0, 0, 0, 0, 0])
        };
      delete N.fo;
      if (z) N.n++;
      Object.assign(N, B);
      if (vale) {
        N.v += da;
        N.h += dm;
        N.e += da * (OUM[o - 1] || CA?.out?.find(b => b[0] === o)?.[2] || 1);
        if (da) {
          N.f = t;
          const u = N.s.find(s => s[0] === o && s[1] === (p.pk || ''));
          u ? u[2] += da : N.s.push([o, p.pk || '', da]);
        }
        const G = precoG().p;
        dk.forEach((n, i) => {
          if (!n) return;
          N.x += n;
          N.i[i] += n;
          const v = n * (G[OUK[i]] || 0) * .85;
          if (!v) N.sp = (N.sp || 0) + n;
          N.g += v;
          N.r$ += v * saqG() * dolar();
        });
      }
      if (nova || z || da || S.fo !== undefined || t - (S.t || 0) > 3e4) guarda(ch, N);
      return N;
    },
    ouJz = (E, X) => {
      const P = k => {
        let t = Math.exp(-E),
          s = 0;
        for (let i = 0; i <= k; i++) {
          s += t;
          t *= E / (i + 1);
        }
        return Math.min(1, s);
      };
      let lo = 0,
        hi = 0;
      while (P(lo) < .1) lo++;
      while (P(hi) <= .9) hi++;
      const men = X < E,
        q = men ? P(X) : X ? 1 - P(X - 1) : 1,
        ced = E < 1 && X <= hi,
        n10 = lim(Math.round(q * 10), 1, 9),
        n100 = Math.max(1, Math.round(q * 100));
      return {
        lo,
        hi,
        q,
        men,
        ced,
        fx: `de ${pt(lo)} a ${pt(hi)}`,
        nE: E < .05 ? 'quase zero' : E < 10 ? E.toLocaleString('pt-BR', {
          maximumFractionDigits: 1
        }) : pt(E),
        cl: ced ? '' : X < lo ? q < .01 ? 'ruim' : 'av' : 'ok',
        t: ced ? 'Ainda é cedo' : X < lo ? q < .01 ? 'Azar demais' : 'Azar' : X > hi ? 'Muita sorte' : 'Dentro do esperado',
        vz: q >= .095 ? `acontece em ${n10} de cada 10 vezes` : q >= .01 ? `acontece em ${n100} de cada 100 vezes` : 'acontece menos de 1 vez em 100'
      };
    },
    ouCai = n => n ? `${pt(n)} ${n === 1 ? 'caiu' : 'caíram'}` : 'nenhum caiu',
    ouVi = n => `${pt(n)} ${n === 1 ? 'vitória' : 'vitórias'}`,
    sorteOu = (p, S, im) => {
      if (!S?.v) return '';
      const X = S.x,
        J = ouJz(S.e * 1.16e-4, X),
        m = OUM[S.o - 1] || 1,
        um = 1 / (1.16e-4 * m),
        h = S.h > 72e4 ? um / (S.v / (S.h / 36e5)) : 0;
      return `<button type="button" class="so-o" data-p="diAb" ${dc(`Raros nesta ida à Outland, desde ${diQ(S.de)}\nO painel só conta o que viu cair. O que veio antes está em Achados, que soma a sessão inteira.\nCaíram: ${pt(X)}\nEsperado para ${ouVi(S.v)}: ${J.nE}, o normal é ${J.fx}\n${J.ced ? 'Com tão poucas vitórias ainda não dá para saber se é sorte ou azar.' : X < J.lo || X > J.hi ? `${X ? 'Cair ' + pt(X) : 'Não cair nenhum'}${J.men ? X ? ' ou menos' : '' : ' ou mais'} com essas vitórias ${J.vz}.` : 'O que caiu está dentro do normal.'}${J.q < .01 && J.men ? '\nSó azar quase não explica. Confira no jogo se a caça é mesmo na Outland.' : ''}\nClique para abrir o Diário de raros\n@nao É sorte, não é promessa\nChance que o jogo anuncia: Boss Token, 1 em ${pt(1e4 / m)} vitórias aqui. Chave, Shiny Stone, Bicicleta e Osso, 1 em ${pt(25e4 / m)} cada.\nLoot Boost aumenta a chance e não está nesta conta.`, 'button')}>${im ? `<img src="${x(im)}" alt="">` : ic('estrela')}<span><span class="so-n">${X ? `${X === 1 ? 'Caiu' : 'Caíram'} <b>${pt(X)}</b>` : '<b>Nenhum</b> caiu'}${J.ced ? ` em <b>${pt(S.v)}</b> ${S.v === 1 ? 'vitória' : 'vitórias'}` : ` · o normal é <b>${J.fx}</b>`}</span><span class="so-t"><b class="${J.cl && 'di-' + J.cl}">${J.t}${J.ced && h ? ':' : ''}</b>${J.ced && h ? ` vem 1 a cada ${dur(h * 36e5)}` : ''} · <i style=font-style:normal>conta </i>desde ${diQ(S.de)}</span></span></button>`;
    },
    diQ = t => {
      const d = new Date(t),
        h = d.toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit'
        });
      return d.toDateString() === new Date().toDateString() ? h : d.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit'
      }) + ' ' + h;
    },
    diTudo = c => {
      const S = c ? le('pkp-outl-' + c, null) : null,
        D0 = c && le(diCh(c), null) || {
          L: []
        },
        ab = S?.o && (S.v || S.x) ? [{
          ...S,
          r: S.r$ || 0,
          h: S.h || 0,
          g: S.g || 0,
          i: S.i || [0, 0, 0, 0, 0],
          s: (S.s || []).slice().sort((a, b) => b[2] - a[2]),
          ab: S.fo === undefined ? 1 : 0
        }] : [],
        L = [...ab, ...D0.L],
        A = D0.A || null,
        ini = Math.min(...L.map(s => s.de), A?.de ?? 1 / 0, 1 / 0),
        V = (c && AMB.__raros0?.[c] || []).filter(s => s.f <= ini);
      return {
        L: [...L, ...V],
        A
      };
    },
    diTem = () => {
      const T = diTudo(contaA);
      return !!(T.L.length || T.A);
    },
    diH = () => {
      const {
          L,
          A
        } = diTudo(contaA),
        T = [...L, ...(A ? [A] : [])],
        so = k => T.reduce((s, a) => s + (a[k] || 0), 0),
        im = k => q(`#eco-achados .eco-slot[data-campo="${k}"] img`)?.getAttribute('src'),
        ft = k => im(k) ? `<img src="${x(im(k))}" alt="">` : ic('estrela'),
        X = so('x'),
        V = so('v'),
        J = ouJz(so('e') * 1.16e-4, X),
        I = OUK.map((k, j) => T.reduce((s, a) => s + (a.i?.[j] || 0), 0)),
        g = so('g'),
        sp = so('sp'),
        PG = precoG().p,
        gE = OUK.every(k => PG[k]) ? so('e') * (PG.bossTokens / 1e4 + OUK.slice(1).reduce((s, k) => s + PG[k], 0) / 25e4) * .85 : 0,
        d1 = t => new Date(t).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit'
        }),
        cab = s => `<div class="rcp-c">${ic('estrela')}<span>Diário de raros</span>${s ? `<small>${s}</small>` : ''}<button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div>`;
      if (!T.length) return cab('') + `<div class="qz"><p class="d">Ainda não há nada para contar. Quando você caçar numa Outland com o jogo aberto, cada ida aparece aqui: quantas vitórias, o que caiu e quanto era esperado.</p></div>`;
      const de = Math.min(...T.map(a => a.de)),
        fr = (X, J) => `${ouCai(X)}, o normal seria ${J.fx}`,
        mai = s => s[0].toUpperCase() + s.slice(1),
        nmO = s => {
          const O = [...new Set((s.s || []).map(a => a[0]))].sort((a, b) => a - b);
          return O.length > 1 ? `Outlands ${O.slice(0, -1).join(', ')} e ${O.at(-1)}` : `Outland ${O[0] || s.o || ''}`;
        },
        qdo = s => `${diQ(s.de)} até ${s.ab ? 'agora' : new Date(s.f).toDateString() === new Date(s.de).toDateString() ? diQ(s.f).split(' ').pop() : diQ(s.f)}`,
        li = s => {
          const J = ouJz(s.e * 1.16e-4, s.x),
            P = [...new Set((s.s || []).map(a => a[1]).filter(Boolean))];
          return `<li ${dc(`${nmO(s)}${s.ab ? ', você está nela' : ''}\nQuando: ${qdo(s)}\nTempo caçando: ${dur(s.h)}\n${(s.s || []).filter(a => a[1]).map(a => `${a[1]}, Outland ${a[0]}: ${ouVi(a[2])}`).join('\n')}\nEsperado para ${ouVi(s.v)}: ${J.nE}\n${s.x ? s.i.map((n, j) => n ? `${OUW[OUK[j]]}: ${pt(n)}` : '').filter(Boolean).join('\n') + `\nVendendo na hora, você receberia ${gmD(s.g)} gemas` : 'Nenhum raro caiu'}${s.sp ? `\nSem preço na hora: ${pt(s.sp)}` : ''}${s.m ? '\n@nao Contado nas visitas, antes de o Diário existir\nO fim de cada sessão pode ter ficado de fora, tanto das vitórias quanto dos raros.' : ''}`)}>${P[0] ? pk(P[0], 38) : ic('portal')}<div class="di-a"><b>${nmO(s)}${P[0] ? ` · ${x(P[0])}${P.length > 1 ? ` e mais ${P.length - 1}` : ''}` : ''}</b><small>${qdo(s)} · ${ouVi(s.v)}</small></div><div class="di-i">${s.i.map((n, j) => n ? `<span>${ft(OUK[j])}${n > 1 ? `<b>${pt(n)}</b>` : ''}</span>` : '').join('')}</div><div class="di-r"><b class="${J.cl && 'di-' + J.cl}">${J.t}</b><small>${J.ced ? s.x ? ouCai(s.x) : 'nenhum ainda' : `${ouCai(s.x)}, normal ${J.fx}`}</small></div></li>`;
        };
      return cab(`desde ${d1(de)}`) + `<div class="fo rol" data-k="fo"><div class="fo-e ${J.cl === 'ok' ? 'ok' : J.cl}">${ic(J.ced ? 'tempo' : J.cl === 'ok' ? 'certo' : 'aviso')}<span><b>${J.ced ? `${mai(ouCai(X))}: ainda é cedo para dizer` : `${mai(fr(X, J))}`}</b><small>${J.ced ? `Com ${ouVi(V)} o esperado ainda é menos de 1 raro.` : `${J.t}. ${X < J.lo ? `Isso ${J.vz}.` : X > J.hi ? 'Veio mais do que o comum.' : X < so('e') * 1.16e-4 ? 'Veio pouco, mas isso é comum: não é defeito.' : 'É o comum para essas vitórias.'}`}</small></span></div>
<div class="fo-c di-c">${OUK.map((k, j) => `<span class="${I[j] ? '' : 'z'}">${ft(k)}<b>${OUW[k].replace('Fragmento de ', 'Frag. ').replace('do Sacrifício', '')}</b><small class="${I[j] ? 'av1' : ''}">${I[j] ? `${I[j] === 1 ? 'caiu' : 'caíram'} ${pt(I[j])}` : 'nenhum'}</small></span>`).join('')}</div>
<div class="fo-g"><div class="fo-b" ${dc(`Quanto valia o que caiu\nÉ o preço do dia em que cada um caiu, já sem os 15% que o jogo cobra na venda.\nVocê pode ter vendido, usado ou guardado: isto não olha a mochila.${gE >= 1 ? `\nNa média, com essas vitórias e os preços de hoje: ${pt(gE)} gemas. Boa parte disso vem da Chave e da Bicicleta, que caem muito pouco: sem uma delas, você fica abaixo da média mesmo com sorte normal.` : ''}${sp ? `\nSem preço na hora, fora da conta: ${pt(sp)}` : ''}`)}><img class="fo-m" src="/img/moeda-gema.png" alt=""><div><h5>Valor do que caiu</h5><p class="fo-n">${gmD(g)} <small>gemas</small></p><p>${rS(so('r'))}${gE >= 1 ? ` · na média seriam <b>${pt(gE)}</b> gemas` : ''}</p></div></div><div class="fo-b" ${dc(`Vitórias na Outland\nCada selvagem vencido é uma chance de cair um raro.\nEm quanto mais alta a Outland, maior a chance.`)}>${ic('portal')}<div><h5>Vitórias na Outland</h5><p class="fo-n">${pt(V)}</p><p>${dur(so('h'))} caçando</p></div></div></div>
<section><h5>Cada ida à Outland</h5><ul class="di-l">${L.map(li).join('')}</ul>${A ? `<p class="d">E mais ${pt(A.n)} ${A.n === 1 ? 'ida antiga' : 'idas antigas'}: ${ouCai(A.x)} em ${ouVi(A.v)}.</p>` : ''}</section><p class="d">O normal usa a chance que o jogo anuncia. É sorte: pode passar um dia sem nada e cair dois seguidos. O Loot Boost aumenta a chance e não está nesta conta.</p></div>`;
    };
  let xoN = 7,
    xoM = {};
  const xoOu = v => v[3] ? v[4] * 1e3 / 840 : 0,
    // vitórias por hora: o ouro não depende de bônus (840 por vitória no Nv 150)
    xoNv = v => {
      let a = 1,
        b = 2e5;
      while (a < b) {
        const m = a + b + 1 >> 1;
        XN(m) <= v ? a = m : b = m - 1;
      }
      return a;
    },
    xoQ = E => {
      const J = E.map(([l, v]) => [l, Math.max(1, Math.round(v * 2))]),
        la = J.reduce((s, a) => s + a[0], 0),
        md = J.reduce((s, a) => s + a[0] * a[1], 0),
        dp = Math.sqrt(J.reduce((s, a) => s + a[0] * a[1] ** 2, 0)),
        f = .5 * .85;
      if (la > 400) return [md - 1.28 * dp, md, md + 1.28 * dp].map(v => v * f);
      const P = [Math.exp(-la)];
      let s = P[0],
        a = s >= .1 ? 0 : -1,
        b = s >= .9 ? 0 : -1;
      for (let n = 1; b < 0 && n < md + 12 * dp + 900; n++) {
        let k = 0;
        for (const [l, v] of J) if (v <= n) k += l * v * P[n - v];
        s += P[n] = k / n;
        if (a < 0 && s >= .1) a = n;
        if (s >= .9) b = n;
      }
      return [a, md, b < 0 ? md + 1.28 * dp : b].map(v => v * f);
    },
    xoC = (d, p, dias = xoN) => {
      const c = minhaC(),
        V = precoG().p,
        cv = d?.curva,
        tn = p?.tn;
      if (!c || d?.conta !== contaA || !(cv?.length > 2) || p.pk !== c.pk || d.curvaPk && d.curvaPk !== p.pk || !V.bossTokens || !p.fins && (p.total || 1) > 1.01) return null;
      const ag = Math.floor(Date.now() / 6e5) * 6e5,
        F = Object.entries(p.fins || {}),
        k = [contaA, c.em, cv[0][1], cv.length, tn, p.caca, dias, ag, p.fins?.evento?.[0] > Date.now() + 5e3, V.bossTokens, V.fragChave, G().nivel?.alvo].join(),
        m = xoM[dias];
      if (m?.k === k && m.F.length === F.length && F.every(([n, v], i) => n === m.F[i][0] && v[1] === m.F[i][1][1] && Math.abs(v[0] - m.F[i][1][0]) < 5e3)) return m.v;
      xoM[dias] = {
        k,
        F,
        v: null
      };
      const L = ouL(),
        aqui = L.find(h => h[0] === (p.caca || '').split(' · ')[0] && h[3]),
        o = aqui || L[0],
        at = c.out.filter(a => a[1] <= tn).pop(),
        T = ag + dias * 864e5;
      if (!o?.[3] || !at || cv[cv.length - 1][2] < T) return null;
      const kb = xoOu(o),
        xb = o[3] * 1e4,
        FI = Object.entries(p.fins || {}).filter(([k, v]) => k !== 'boostPokexp' && v[0] > ag).map(([k, v]) => [v[0], 1 + v[1] / 100]),
        mu = t => FI.reduce((m, [e, x]) => t >= e ? m / x : m, 1),
        W = (a, b) => {
          const Z = [a, ...FI.map(f => f[0]).filter(e => e > a && e < b).sort((x, y) => x - y), b];
          let s = 0;
          for (let i = 1; i < Z.length; i++) s += (Z[i] - Z[i - 1]) * mu(Z[i - 1]);
          return s / 36e5;
        },
        // horas, pesadas pelo bônus que ainda vale
        xpEm = (t, j) => {
          const i = Math.max(1, cv.findIndex(a => a[j] >= t)),
            a = cv[cv[i] ? i : cv.length - 1],
            b = cv[(cv[i] ? i : cv.length - 1) - 1];
          return XN(b[0]) + (XN(a[0]) - XN(b[0])) * lim(W(b[j], t) / (W(b[j], a[j]) || 1), 0, 1);
        },
        chega = n => {
          const i = cv.findIndex(a => a[0] >= n);
          if (i < 1) return 0;
          let a = cv[i - 1][2],
            b = cv[i][2],
            x = XN(n);
          for (let q = 0; q < 30; q++) {
            const m = (a + b) / 2;
            xpEm(m, 2) < x ? a = m : b = m;
          }
          return b;
        },
        mOut = n => c.out.filter(a => a[1] <= n).pop()?.[2] || at[2],
        ir = t => {
          const h = (T - t) / 36e5,
            X = [[3, .85], [2, 1], [1, 1.05]].map(([j, f]) => xpEm(t, j) + xb * f * W(t, T));
          let K = 0;
          for (let i = 0; i < 40; i++) {
            const u = t + (T - t) * (i + .5) / 40;
            K += mOut(xoNv(xpEm(t, 2) + xb * W(t, u))) * h / 40;
          }
          const q = f => xoQ([[K * kb * f / 1e4, V.bossTokens], ...['fragChave', 'fragShiny', 'fragBicicleta', 'ossoSacrificio'].map(k => [K * kb * f / 25e4, V[k] || 0]).filter(a => a[1])]);
          return {
            t,
            n: X.map(xoNv),
            x: X[1],
            g: [q(.85)[0], q(1)[1], q(1.05)[2]],
            tk: K * kb / 1e4
          };
        };
      const XP = [3, 2, 1].map(j => xpEm(T, j)),
        A = [],
        alvo = c.out.find(a => a[1] === metaN(d, p)?.alvo && a[1] > tn) || c.out.find(a => a[1] > tn),
        tA = alvo ? chega(alvo[1]) : 0,
        E0 = p.fins?.evento?.[0] || 0,
        E = E0 > Date.now() + 5e3 ? E0 : 0;
      A.push({
        id: 'ja',
        ...ir(ag)
      });
      if (tA > ag && tA < T - 864e5) A.push({
        id: 'nv',
        a: alvo,
        ...ir(tA)
      });
      if (E > ag && E < T - 864e5) A.push({
        id: 'ev',
        ...ir(E)
      });
      A.sort((a, b) => a.t - b.t);
      const nx = c.out.find(a => a[1] > tn),
        em = u => {
          const f = XN(nx[1]) - xpEm(u, 2);
          if (f <= 0) return chega(nx[1]);
          let a = u,
            b = u + 200 * 864e5;
          if (W(u, b) * xb < f) return 0;
          for (let q = 0; q < 40; q++) {
            const m = (a + b) / 2;
            W(u, m) * xb < f ? a = m : b = m;
          }
          return b;
        };
      const ate = (n, u) => [1.05, 1, .85].map((k, i) => {
        const f = XN(n) - xpEm(u, i + 1);
        if (f <= 0) return null;
        let a = u,
          b = u + (f / (xb * k) * 2 + 1440) * 36e5;
        for (let q = 0; q < 60; q++) {
          const m = (a + b) / 2;
          W(u, m) * xb * k < f ? a = m : b = m;
        }
        return Math.round(b);
      });
      return xoM[dias].v = {
        ag,
        ate,
        nvEm: u => xoNv(xpEm(u, 2)),
        T,
        dias,
        o,
        at,
        nx,
        uJa: nx ? em(ag) : 0,
        uEv: nx && E ? em(E) : 0,
        nE: E ? xoNv(xpEm(E, 2)) : 0,
        aqui: !!aqui,
        r: c.rota.find(f => f[8] > Date.now()),
        n: XP.map(xoNv),
        x: XP[1],
        A,
        ja: A.find(a => a.id === 'ja'),
        E,
        menos: E > ag ? 1 - mu(E) : 0
      };
    },
    xoA = (g, n) => {
      const q = g[2] / n < 30 ? 1 : g[2] / n < 300 ? 5 : 10;
      return [g[0], g[2]].map(v => Math.round(v / n / q) * q);
    },
    xoF = (g, n = 1) => {
      const [a, b] = xoA(g, n);
      return a === b ? pt(a) : `${pt(a)} a ${pt(b)}`;
    },
    xoRS = (g, n = 1) => {
      const [a, b] = xoA(g, n).map(v => v * saqG() * dolar()),
        f = u => b < 10 ? u.toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) : pt(u);
      return `R$\u00a0${f(a)} a ${f(b)}`;
    },
    xoL = n => {
      const a = pt(n[0]),
        b = pt(n[2]);
      return a === b ? a : `${a} a ${b}`;
    },
    xoD = t => new Date(t).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit'
    }),
    xoFx = z => z ? `<div class="xo-f"><img src="/img/moeda-gema.png" alt=""><span ${dc(`${z.aqui ? 'Ficando' : 'Indo agora para'} a Outland ${z.at[0]}, em média, por dia\n${xoF(z.ja.g, z.dias)} gemas, ou ${xoRS(z.ja.g, z.dias)}\nItem raro é sorte: há dia com quase nada e dia com muito.`)}>${z.aqui ? 'Aqui' : 'Indo agora'}: <b>${xoF(z.ja.g, z.dias)} gemas</b>/dia</span><button type="button" class="bt" data-p="xoAb" ${dc('Compara ficar no XP com ir para a Outland\nMostra o nível e as gemas de cada escolha. Nada muda no jogo.', 'button').replace(' role="button"', '').replace('tabindex="0" ', '')} aria-label="Comparar com o XP">Comparar</button></div>` : '';
  const xoH = () => {
    const p = js(() => lerP()) || {},
      z = xoC(D, p),
      gm = '<img src="/img/moeda-gema.png" alt="gemas">',
      cab = `<div class="rcp-c">${ic('portal')}<span>XP ou Outland?</span>${EST}<button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div>`;
    if (!z) return cab + `<div class="qz"><p class="d">${p.pk && CA?.pk && p.pk !== CA.pk ? `Você trocou para o ${x(p.pk)}. Refazendo a conta: espere cerca de 30 segundos.` : 'Ainda sem dados para comparar. Aparece aqui em poucos minutos.'}</p></div>`;
    const ate = xoD(z.T),
      ja = z.ja,
      dn = z.n[1] - ja.n[1],
      h100 = Math.round(z.menos * 100),
      esp = h100 >= 15,
      ev = z.A.find(a => a.id === 'ev'),
      fim = z.E ? `${xoD(z.E)}, ${hm(z.E)}` : '',
      TAB = precoG(),
      no = a => a.id === 'ja' ? z.aqui ? 'Continuar na Outland' : 'Ir agora' : a.id === 'ev' ? 'Quando o evento de XP acabar' : `No Nv ${pt(a.a[1])}, que abre a Outland ${a.a[0]}`;
    return cab + `<div class="xo rol" data-k="xo"><div class="xo-d" role="group" aria-label="Até quando comparar"><span>O que você teria daqui a</span>${[3, 7, 14].map(n => `<button type="button" data-p="xoD" data-a="${n}" aria-pressed="${n === xoN}">${n} dias</button>`).join('')}<small>em ${ate}</small></div>
<div class="xo-2"><section style="--c:var(--p-xp)">${pk(z.r?.[0] || cacaAg, 74)}<div><h5>${z.aqui ? 'Voltar ao XP' : 'Ficar no XP'}</h5><p class="xo-n" ${dc(`Seguindo as Próximas caças com o seu ${p.pk}\nÉ a mesma previsão do cartão Meta. Já conta os bônus de XP que vão acabar.`)}>Nv ${xoL(z.n)}</p><p>nenhuma gema de item raro</p></div></section>
<section style="--c:var(--p-roxo)">${pk(z.o[0], 74)}<div><h5>${z.aqui ? 'Ficar na' : 'Ir agora para a'} Outland ${z.at[0]}</h5><p class="xo-n" ${dc(`Média por dia, já sem os 15% que ficam com o jogo\nEsperado: ${pt(ja.tk / z.dias)} Boss Token por dia. O resto vem de fragmentos e ossos, bem mais raros.\nPreço do meio das vendas de 7 dias, até ${TAB.d}. Pode mudar até você vender.\nO R$ é o valor de saque da gema.`)}>${gm}${xoF(ja.g, z.dias)}<small>por dia</small></p><p>${xoRS(ja.g, z.dias)} por dia</p><p ${dc(`Você para no Nv ${xoL(ja.n)}\nDeixa de ganhar perto de ${g(Math.max(0, z.x - ja.x))} de XP até ${ate}`)}>${dn > 0 ? `<b>${pt(dn)} níveis a menos</b> em ${ate}` : 'quase o mesmo nível'}</p></div></section></div>
<p class="xo-v ${esp ? 'esp' : ''}">${ic(esp ? 'tempo' : 'ok')}<span>${esp ? `<b>Esperar o evento acabar custa menos.</b> Depois de ${fim}, cada gema tira ${h100}% menos XP de você, e as gemas por dia são as mesmas.` : `<b>Esperar não deixa mais barato.</b> ${z.E ? 'O bônus que vai acabar é pequeno' : 'Não há evento de XP ligado'}: vá quando quiser mais gemas do que níveis.`}</span></p>
<div class="xo-t" role="table" aria-label="Quando trocar"><div role="row"><span role="columnheader">Quando ir para a Outland</span><span role="columnheader">Nível em ${ate}</span><span role="columnheader">Gemas até ${ate}</span></div>${z.A.map(a => `<div role="row" class="${esp && a === ev ? 'at' : ''}"><span role="cell"><b>${no(a)}</b><small>${a.id === 'ja' ? `Outland ${z.at[0]}` : `${xoD(a.t)}, perto de ${hm(a.t)}`}</small></span><span role="cell">${xoL(a.n)}</span><span role="cell"><b>${gm}${xoF(a.g)}</b><small>${xoRS(a.g)}</small></span></div>`).join('')}<div role="row"><span role="cell"><b>Não ir</b><small>só XP</small></span><span role="cell">${xoL(z.n)}</span><span role="cell"><b>0</b></span></div></div>
<p class="xo-s">Item raro é sorte: em 8 de cada 10 vezes dá dentro da faixa. Conta feita com o seu ${x(p.pk)}, sem contar shiny nem ouro.</p></div>`;
  };
  const outlH = () => {
    const o = CA?.out?.find(a => a[0] === ouN),
      L = ouL(),
      F = AMB.__pkpFichas,
      s = L.find(h => h[0] === ouS),
      m = L[0]?.[3] || 1,
      eu = CA?.L?.find(h => h[0] === cacaAg),
      cab = `<div class="rcp-c">${ic('portal')}<span>Caçar na Outland ${ouN}</span>${o ? `<small class="ou-r">itens raros <b>×${dec(o[2])}</b></small>` : ''}${EST}<button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div>`;
    if (!L.some(h => h[3])) return cab + '<div class="qz"><p class="d">Ainda sem a conta das caças. Ela aparece aqui em poucos minutos.</p></div>';
    const pkA = js(() => lerP())?.pk || '',
      vel = !!pkA && pkA !== CA.pk,
      ds = diF(s || L[0]),
      pd = h => (F?.n[h[7]]?.[1] || []).map(a => F.i[a[0]]).join(' e ');
    return cab + `<div class="ou-x"><p>Os itens raros têm a mesma chance em todos. <b>Quanto mais rápido você vence, mais raros caem.</b></p>${vel ? `<p class="ou-av">${ic('aviso')}<span>Você trocou para o <b>${x(pkA)}</b>. Refazendo a conta: a lista ainda é do ${x(CA.pk)}, espere cerca de 30 segundos</span></p>` : eu?.[3] && s?.[3] && CA.reg[eu[1]] !== 'outland' && s[3] < eu[3] * .92 ? `<p class="ou-av">${ic('aviso')}<span>Aqui o XP é menor: <b>${nu(s[3] * 1e4)}</b> por hora. Em ${x(eu[0])}, onde você está: <b>${nu(eu[3] * 1e4)}</b></span></p>` : `<p>Conta feita com o seu <b>${x(CA.pk)}</b></p>`}</div>
<div class="ou-l rol" role="group" aria-label="Pokémon da Outland ${ouN}">${L.map((h, i) => `<button type="button" class="ou-i" data-p="ouSel" data-a="${x(h[0])}" aria-pressed="${h[0] === ouS}" ${h[3] ? '' : 'disabled'} ${dc(`${h[0]}\n${h[3] ? `Seu ${CA.pk} vence perto de ${pt(Math.round(abH(h) / 10) * 10)} por hora (estimado)\n${g(h[3] * 1e4)} de XP e ${g(h[4] * 1e3)} de ouro por hora` : `Seu ${CA.pk} não vence aqui`}${pd(h) ? `\nTambém pode cair: ${pd(h)}` : ''}`)}>${pk(h[0], 46)}<span class="ou-t"><b class="e">${x(h[0])}</b><span class="ou-s">${selos(tpL(h[5]), 1)}${h[0] === cacaAg ? AQ : !i ? '<span class="ou-m">melhor</span>' : ''}</span>${h[3] ? `<span class="bar"><i style="width:${r1(h[3] / m * 100)}%"></i></span><small><b>${pt(Math.round(abH(h) / 10) * 10)}</b> vitórias por hora</small>` : '<small>não vence aqui</small>'}</span></button>`).join('')}</div>
<div class="ou-p">${s ? `${pk(s[0], 38)}<div><b>${x(s[0])}</b><small role="status">${avF ? x(avF) : ds ? 'Se estiver em combate, espera a luta acabar' : `No mapa, escolha a Outland ${ouN}`}</small></div><button type="button" class="bt pri" data-p="ouVai"  ${dc(ds ? `Vai para a Outland ${ouN} caçar ${s[0]}\nA contagem da sessão recomeça do zero.` : 'Mostra onde clicar no mapa para trocar.')}>${ds ? 'Caçar aqui' : 'Ver no mapa'}</button>` : ''}</div>`;
  };
  const fichaH = () => {
    const h = CA?.L?.find(a => a[0] === fiP),
      F = AMB.__pkpFichas,
      cab = `<div class="rcp-c">${ic('alvo')}<span>${x(fiP)}</span><button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div>`;
    if (!h) return cab;
    const t = tpL(h[5]),
      f = F?.n[h[7]],
      [b, L] = f || [null, []],
      ef = a => t.reduce((m, d) => m * (F.t[a]?.[d] ?? 1), 1),
      g4 = F ? Object.keys(F.t).map(a => [a, ef(a)]) : [],
      mt = v => '×' + v.toLocaleString('pt-BR'),
      li = (n, v, m) => v.length ? `<div class="fd-l"><span class="d">${n}</span><span class="fd-m">${v.sort((a, b) => m ? b[1] - a[1] : a[1] - b[1]).map(a => `<span>${selos([a[0]], 1)}${a[1] ? `<b class="${a[1] >= 4 ? 'f4' : ''}">${mt(a[1])}</b>` : ''}</span>`).join('')}</span></div>` : '',
      meu = F ? tps(CA.pk).map(a => [a, ef(a)]).sort((a, b) => b[1] - a[1])[0] : null,
      jg = h[3] && CA.reg[h[1]] !== 'outland' ? 980 * xpA(h[2]) : 0,
      fe = h[2] > nivelAg,
      eu = h[0] === cacaAg,
      mx = Math.max(150, ...(b || []));
    return cab + `<div class="qz fd"><div class="fd-t" style="--tp:${corT(t)}"><span class="fd-p">${pk(h[0], 104)}</span><div><div class="fd-s">${selos(t, 1)}${eu ? AQ : ''}</div><p>${x(rgF(CA.reg[h[1]]))}, mapa Nv ${pt(h[2])}</p>${fe ? `<p class="fd-c">${ic('cadeado')} faltam ${pt(h[2] - nivelAg)} níveis para abrir</p>` : ''}${h[3] ? `<div class="fd-n"><span><span class="n">${nu(h[3] * 1e4)}<small>XP/h</small></span>${SB(h[3] * 1e4)}</span><span><span class="n">${nu(h[4] * 1e3)}<small>ouro/h</small></span></span></div>` : `<p class="fd-c">${ic('caveira')}${x(CA.pk)} ${h[8] === 2 ? 'tem nível baixo para caçar' : h[8] ? 'pode desmaiar' : 'não vence'} aqui</p>`}</div>${fe || eu ? '' : `<div class="fd-a"><button type="button" class="bt" data-p="cacaF" data-a="${x(h[0])}"  ${dc(diF(h) ? (CA.reg[h[1]] === 'outland' ? `Vai para a Outland ${melO() || 1}, a melhor aberta para você.` : 'Troca para esta caça agora.') + '\nSe estiver em combate, espera a luta acabar. A contagem da sessão recomeça do zero.' : 'Mostra onde clicar no mapa para trocar.')}>Mostrar onde</button>${avF ? `<small>${x(avF)}</small>` : ''}</div>`}</div>
<div class="fd-v" ${dc(`Quem luta nesta conta\nXP e ouro por hora são do ${CA.pk}, o seu pokémon ativo: quanto ele demora para vencer, com os seus bônus de agora.${jg ? `\nHunt Analyser do jogo: ${g(jg)} de XP por hora, sem bônus\nO jogo faz a mesma conta para qualquer pokémon. Aqui ela usa a força do seu.` : ''}`)}>${pk(CA.pk, 46)}<div><span class="d">conta feita com o seu</span><b>${x(CA.pk)}</b></div><span class="fd-x">contra</span>${pk(h[0], 46)}<div><span class="d">${fe ? 'no nível em que o mapa abre' : 'agora'}</span>${meu ? `<span class="fd-m"><span>golpe de ${selos([meu[0]], 1)}<b class="${meu[1] >= 2 ? 'ok' : meu[1] < 1 ? 'f4' : ''}">${mt(meu[1])}</b></span></span>` : ''}</div></div>
<div class="fd-g"><div><h5>Atributos base</h5>${b ? ['HP', 'ATK', 'DEF', 'SP.ATK', 'SP.DEF', 'SPEED'].map((n, i) => `<div class="fd-b"><span class="d">${n}</span><span class="bar"><i style="width:${r1(b[i] / mx * 100)}%"></i></span><b>${b[i]}</b></div>`).join('') : '<p class="d">Sem dados desta espécie</p>'}</div>
<div><h5>O que pode cair <small>por abate, sem bônus</small></h5>${L.length ? L.map(a => `<div class="fd-i"><span class="e">${x(F.i[a[0]])}</span><b>${pcF(a[1])}</b></div>`).join('') + (CA.reg[h[1]] === 'outland' ? '<p class="d">mais os raros da Outland</p>' : '') : '<p class="d">Nenhum item conhecido</p>'}<div class="fd-h">${shF(h)}</div></div></div>
<div class="fd-w">${li('Fraco a', g4.filter(a => a[1] > 1), 1)}${li('Resiste a', g4.filter(a => a[1] > 0 && a[1] < 1))}${li('Imune a', g4.filter(a => !a[1]))}</div></div>`;
  };
  const dPk = (d, p) => d && false && d.curvaPk && p?.pk && d.curvaPk !== p.pk ? {
    ...d,
    curva: null,
    curvaPk: p.pk,
    semFicha: null,
    meta: d.meta && {
      ...d.meta,
      prev: null
    },
    proxima: d.proxima && {
      ...d.proxima,
      prev: null
    },
    outros: null,
    troca: p.pk
  } : d;
  const semD = d => d?.troca ? ['Refazendo a data', 'refazendo', `Você trocou para o ${d.troca}\nA data dele aparece em cerca de 1 minuto`] : d?.semFicha ? ['Sem data: falta a ficha', 'sem ficha', `Ainda não tenho a ficha do ${d.semFicha}\nEla chega sozinha quando a equipe subir um nível`] : ouroF() && !minhaC()?.curvaOuro ? ['Calculando a data', 'calculando', 'O painel está fazendo a conta das caças\nA data aparece aqui em poucos segundos'] : !d || d.espera === 'conta' ? ['Calculando a data', 'calculando', 'O painel está fazendo a conta das caças\nA data aparece aqui em poucos segundos'] : d?.espera === 'caca' ? ['A data aparece com 5 min de caça', 'sem data', 'Deixe o jogo caçando\nCom 5 minutos de caça o painel mede o seu ritmo de XP e mostra a data aqui'] : ['Meta longe: sem data ainda', 'sem data', 'A conta das caças não vai tão longe\nChegando mais perto da meta, a data aparece aqui'];
  const shF = h => {
    const ol = CA.reg[h[1]] === 'outland',
      n = h[2],
      M = (js(() => lerP())?.total || 1) * .95,
      xa = xpA(n),
      ab = h[3] ? h[3] * 1e4 / (xa * M) : 0,
      d = ab ? 24e3 / ab / 24 : 0;
    return `${!ol && temSh(h[0]) ? pk('Shiny ' + h[0], 52) : `<span class="fd-e">${ic('estrela')}</span>`}<div><b>Chance de shiny</b>${ol ? '<p>Na Outland não sai shiny</p>' : `<p><span class="n">1 em 24.000</span> por bola lançada</p><p class="d">${d ? `aparece ≈ 1 a cada ${d >= 1.95 ? pt(Math.round(d)) + ' dias' : pt(Math.max(1, Math.round(d * 24))) + ' h'} aqui, com bola em todo abate. ` : ''}Quase sempre escapa da bola</p>`}</div>`;
  };
  const xpA = n => n <= 150 ? Math.trunc(.6 * n * n) + 8 : Math.round(13500 * (n / 150) ** 1.25); // XP de um abate, regra do jogo
  const rgF = r => r ? r[0].toUpperCase() + r.slice(1) : '',
    pcF = v => v < .01 ? '< 0,01%' : v.toLocaleString('pt-BR', {
      maximumFractionDigits: v < 1 ? 2 : v < 10 ? 1 : 0
    }) + '%';
  const barra5 = (v, max) => `<span class="bar"><i style="width:${r1(lim(v / max * 100, 2, 100))}%"></i></span>`,
    AQ = `<span class="aqui">${ic('alvo')}aqui</span>`;
  const colhe = () => {
    let L = [];
    try {
      L = JSON.parse(sessionStorage.getItem('leitor-eventos') || '[]');
    } catch {}
    const n = ach.length;
    for (const l of L) if (/VENDEU|DROP|SHINY|CAPTUROU|DESMAIO|PAROU/.test(l) && !ach.some(a => a[1] === l && Date.now() - a[0] < 864e5)) ach.unshift([Date.now(), l]);
    for (const e of le('pkp-mercado-ev', [])) {
      if (e.k !== 'marketVendido') continue;
      const l = `${new Date(e.t).toLocaleTimeString('pt-BR')} VENDEU ${e.d} por ${e.v} ${e.m === 'orb' ? 'gemas' : 'ouro'}`;
      if (!ach.some(a => a[1].slice(9) === l.slice(9) && Math.abs(a[0] - e.t) < 6e4)) ach.unshift([e.t, l]);
    }
    const f = ach.filter(a => Date.now() - a[0] < (/VENDEU/.test(a[1]) ? 6048e5 : 864e5)).slice(0, 40);
    if (ach.length !== n || f.length !== ach.length) {
      ach = f;
      guarda('pkp-achados', ach);
    }
  };
  let mistG = false;
  const serie = (p, xh) => {
    let L = HI.conta === p.conta && HI.L || [];
    const f = p.tn + p.tx / (p.tnx || 1e18),
      u = L[L.length - 1];
    if (p.conta && p.tn && xh && !mistG && (!u || Date.now() - u[0] > 6e5)) {
      L = [...L, [Date.now(), +f.toFixed(2), Math.round(xh), (p.caca || '').split(' · ')[0], 1]].filter(a => Date.now() - a[0] < 9e7).slice(-150);
      HI = {
        conta: p.conta,
        L
      };
      guarda('pkp-hist', HI);
    }
    return L;
  };
  let luA = ['', []];
  const lucro = p => {
    const c = p.c || {},
      ms = c.ms || 0,
      ini = Date.now() - ms,
      h = ms / 36e5;
    if (!(h > .02)) return null;
    const s = localStorage.getItem('capturas-hist:' + String(p.conta).toLowerCase()) || '[]';
    if (luA[0] !== s) luA = [s, js(() => s) || []];
    const S = luA[1].filter(a => a.em >= ini - 5e3),
      V = S.filter(a => a.vendido > 0),
      venda = V.reduce((a, b) => a + b.vendido, 0),
      custo = o => Object.entries(o || {}).reduce((a, [k, n]) => a + n * (p.itens?.[k]?.[1] || 0), 0),
      bolas = custo(p.bolas),
      pocoes = custo(p.pocoes),
      ab = c.gold || 0;
    return {
      h,
      abates: c.abates || 0,
      capturas: c.capturas || 0,
      noHist: S.length,
      completo: S.length >= (c.capturas || 0),
      n: V.length,
      venda,
      media: V.length ? venda / V.length : 0,
      bolas,
      pocoes,
      ab,
      cap: venda - bolas,
      porBola: c.abates ? (venda - bolas) / c.abates : 0,
      total: ab + venda - bolas - pocoes,
      ult: V.slice(0, 8)
    };
  };
  const lucroJ = () => {
    const p = js(() => lerP()) || {},
      l = lucro(p),
      r = Math.round;
    return JSON.stringify(l ? {
      conta: p.conta,
      caca: p.caca,
      horas: +l.h.toFixed(2),
      abates: l.abates,
      capturas: l.capturas,
      noHistorico: l.noHist,
      completo: l.completo,
      vendidas: l.n,
      venda: l.venda,
      media: r(l.media),
      bolas: l.bolas,
      pocoes: l.pocoes,
      ouroAbate: l.ab,
      lucroCaptura: l.cap,
      lucroCapturaHora: r(l.cap / l.h),
      porBola: r(l.porBola),
      total: l.total,
      totalHora: r(l.total / l.h),
      ultimas: l.ult.map(a => [a.em, a.nome, a.speciesId, a.vendido])
    } : null);
  };
  let contaA = '',
    MED = null,
    JN = null,
    pulouJ = false;
  const nasceu = Date.now(),
    G = () => {
      const g = le('pkp-meta', {})[contaA] || {};
      return g;
    },
    poeG = o => {
      if (!contaA) return;
      const a = le('pkp-meta', {}),
        v = {
          ...a[contaA],
          ...o
        };
      for (const k in v) if (v[k] == null) delete v[k];
      guarda('pkp-meta', {
        ...a,
        [contaA]: v
      });
    };
  const XN = L => 50 / 3 * (L ** 3 - 6 * L * L + 17 * L - 12),
    minhaC = () => CA?.conta === contaA ? CA : null,
    ouroF = () => G().foco === 'ouro',
    rotaF = () => {
      const c = minhaC();
      return (ouroF() ? c?.rotaOuro : c?.rota) || [];
    },
    proxO = (p, c) => {
      const n = (p.caca || '').split(' · ')[0],
        nv = NR((/n[ií]vel\s*([\d.]+)/i.exec(p.caca || '') || [])[1] || ''),
        ref = c.L.find(h => h[0] === n && h[2] === nv)?.[4] || 0;
      return (c.rotaOuro || []).filter(f => f[8] > Date.now() && !(f[0] === n && f[2] === nv) && f[6] > ref);
    },
    MOE = '<img class="mo-i" src="/assets/site/assets/ui/moeda-ouro.png" alt="">';
  let noRumo = 0,
    lpM = [0, null];
  const lpR = () => {
      const t = Date.now();
      if (Math.abs(t - lpM[0]) > 500) lpM = [t, js(() => lerP())];
      return lpM[1];
    },
    rumo = d => {
      if (noRumo || ouroF()) return null;
      const p = lpR(),
        n = G().nivel;
      if (!p?.tn) return null;
      const v = n?.via && n.alvo > p.tn ? n.via : null,
        na = olN(p);
      if (!na && !v) return null;
      noRumo = 1;
      try {
        const z = xoC(d, p, 7);
        return z ? {
          z,
          na,
          s: na ? z.ag : Math.max(v.s, z.ag),
          o: na || v.o
        } : null;
      } finally {
        noRumo = 0;
      }
    },
    rumoM = d => {
      const u = rumo(d);
      if (!u) return {};
      const q = u.s > Date.now() + 36e5;
      return {
        q: q ? [u.s, u.z.nvEm(u.s)] : null,
        por: q ? `XP até ${xoD(u.s)}, depois Outland ${u.o}` : u.na ? 'pela Outland, onde você está' : `pela Outland ${u.o}`
      };
    },
    prevN = (d, nv) => {
      const c = prevXP(d, nv),
        u = rumo(d);
      if (!u) return !noRumo && naOut() ? null : c;
      const v = u.z.ate(nv, u.s);
      return v.some(t => t) || c ? v.map((t, i) => t ?? Math.min(c?.[i] ?? u.s, u.s)) : null;
    };
  const naOut = () => !ouroF() && !!olN(lpR());
  const prevXP = (d, nv) => {
    const o = ouroF();
    if (!o && d?.meta?.alvo === nv && d.meta.prev) return d.meta.prev;
    const L = o ? minhaC()?.curvaOuro : d?.curva;
    if (!L?.length) return null;
    const i = L.findIndex(a => a[0] >= nv);
    if (i < 1) return null;
    const a = L[i - 1],
      b = L[i],
      k = (XN(nv) - XN(a[0])) / (XN(b[0]) - XN(a[0]) || 1);
    return [1, 2, 3].map(j => Math.round(a[j] + (b[j] - a[j]) * k));
  };
  const nomeN = nv => {
    const c = minhaC(),
      o = c?.out.find(o => o[1] === nv),
      r = rotaF().find((r, i) => i && !r[12] && r[3] === nv);
    return o ? 'Abrir a Outland ' + o[0] : r ? 'Caçar ' + r[0] : D?.conta === contaA && D.meta?.alvo === nv && D.meta.titulo || 'Nível ' + pt(nv);
  };
  const eqL = () => [...document.querySelectorAll('.eq-linha')].map(l => /^(.*?)\s*Nv\s*([\d.]+)/.exec(T(q('.pl-nome,.ativo-nome', l)))).filter(Boolean).map(z => [AMB.__nomePk(z[1]), N(z[2])]);
  const eqM = (d, p, m) => {
    const o = d?.outros;
    if (ouroF() || !o || o.de !== p.pk || o.alvo !== m?.alvo || !m.prev?.[1]) return null;
    const eq = eqL().map(a => a[0]);
    return o.L.filter(a => a[0] !== p.pk && eq.includes(a[0]) && a[2] < m.prev[1]).sort((a, c) => a[2] - c[2])[0] || null;
  };
  const outroPk = (d, p, m) => {
    const b = eqM(d, p, m);
    if (!b || !(m.prev[1] - b[2] > 864e5)) return '';
    const dm = t => {
        const h = dia(t);
        return h === 'hoje' || h === 'amanhã' ? h : new Date(t).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit'
        });
      },
      n = Math.round((m.prev[1] - b[2]) / 864e5),
      ds = `${n} dia${n > 1 ? 's' : ''} antes`;
    return `<p class="me-ot" ${dc(`Outro pokémon da sua equipe\nCom o ${b[0]}, Nv ${pt(b[1])}: ${dm(b[2])}\nCom o ${p.pk}, o de agora: ${dm(m.prev[1])}\nÉ a mesma previsão, trocando só o pokémon\nSó para você saber: nada é trocado, e treinar o ${p.pk} pode ser o que você quer`)}>${pk(b[0], 30)}<span>Com o ${x(b[0])}: <b>${dm(b[2])}</b><br>${ds}</span></p>`;
  };
  const metaN = (d, p) => {
    const m = metaA(d, p),
      n = m?.alvo <= p.tn && /abr(?:ir|e) a outland (\d+)/i.exec(m.titulo || '')?.[1];
    return n ? {
      ...m,
      titulo: olN(p) >= +n ? `Outland ${n} aberta` : `Já pode abrir a Outland ${n}`
    } : m;
  };
  const metaA = (d, p) => {
    const n = G().nivel,
      f = (alvo, titulo, o) => ({
        titulo: titulo || nomeN(alvo),
        alvo,
        prev: alvo > p.tn ? prevN(d, alvo) : null,
        ...rumoM(d),
        ...o
      });
    if (n?.alvo) return f(n.alvo, n.nome, {
      minha: 1
    });
    if (d?.meta && d.meta.alvo > p.tn) return ouroF() || !d.meta.prev || rumo(d) || naOut() ? {
      ...d.meta,
      prev: prevN(d, d.meta.alvo),
      ...rumoM(d)
    } : d.meta;
    const o = minhaC()?.out.find(o => o[1] > p.tn);
    return o ? f(o[1]) : d?.meta || null;
  };
  const ganhoC = (c, b, nv) => {
    const L = [[c.tn, b.g], ...Object.entries(b.cam || {}).map(([n, v]) => [+n, v])],
      i = L.findIndex(z => z[0] >= nv);
    if (i < 0) return L.at(-1)[1];
    if (!i) return b.g;
    const [u, w] = [L[i - 1], L[i]];
    return u[1] + (w[1] - u[1]) * (nv - u[0]) / (w[0] - u[0]);
  };
  const chegaC = (d, p, c, b, nv) => {
    if (ouroF()) return null;
    const v = b.cam && nv > p.tn ? nv === metaN(d, p)?.alvo && metaN(d, p).prev || prevN(d, nv) : null;
    if (!v) return null;
    const t = v[1] - Date.now(),
      z = t / (1 + ganhoC(c, b, nv) / 100);
    return t > 0 ? {
      nv,
      antes: v[1],
      novo: Date.now() + z,
      dif: t - z
    } : null;
  };
  const chegaE = (d, p, c, b, nv, e) => {
    const z = (!e || nv === metaN(d, p)?.alvo) && chegaC(d, p, c, b, nv);
    return !z ? null : e ? {
      nv,
      antes: e[2],
      novo: z.novo,
      dif: e[2] - z.novo
    } : z;
  };
  const venceE = (d, p, c, b, e) => !e || chegaE(d, p, c, b, metaN(d, p).alvo, e)?.dif >= 864e5;
  const maisE = (d, p, c, b, e) => {
    const m = metaN(d, p),
      n = Date.now();
    return Math.round(((1 + ganhoC(c, b, m.alvo) / 100) * (e[2] - n) / (m.prev[1] - n) - 1) * 100);
  };
  const semE = (d, p) => {
    const L = d?.outros && d.outros.de === p.pk ? d.outros.L.map(a => a[0]) : [];
    return eqL().filter(a => a[0] !== p.pk && a[1] >= (p.pn || 0) / 2 && !L.includes(a[0])).map(a => a[0]);
  };
  const qdC = t => t - Date.now() < 5184e5 ? `${dia(t).split(' ')[0].replace(/[.,]/g, '')} ${new Date(t).getHours()}h` : new Date(t).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    ...(t - Date.now() > 2e10 ? {
      year: 'numeric'
    } : {})
  });
  const dfC = z => {
    const m = Math.abs(z) / 6e4;
    return m < 30 ? '' : (m < 90 ? '1 hora' : m < 1440 ? `${Math.round(m / 60)} horas` : m < 2808 ? `${dec(Math.round(m / 144) / 10)} dia` : `${Math.round(m / 1440)} dias`) + (z > 0 ? ' mais cedo' : ' mais tarde');
  };
  const quandoN = (d, nv) => {
    const v = prevN(d, nv);
    if (!v) return semD(d)?.[1] || 'sem previsão';
    const t = Math.max(v[1], Date.now() + 6e4),
      z = t - Date.now();
    return z < 1728e5 ? `${dia(t)} ${hm(t)}` : new Date(v[1]).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      ...(z > 2e10 ? {
        year: 'numeric'
      } : {})
    });
  };
  const chegaP = (d, p, falta) => {
    const L = ouroF() ? minhaC()?.curvaOuro : d?.curva;
    if (!L?.length || !p.tn) return null;
    const ag = Date.now(),
      boost = (f, c) => {
        const m = /\+([\d.,]+)%/.exec(bxL().find(b => b.f === f)?.t || ''),
          fim = +q(`.tr-ativo.${c}:not(.atrasados) [data-ate]`)?.dataset.ate || Infinity;
        return m ? [fim, 1 + parseFloat(m[1].replace(/\./g, '').replace(',', '.')) / 100] : [0, 1];
      },
      T = boost('boostXp', 'boost-xp'),
      P = boost('boostPokexp', 'boost-pokexp'),
      k = t => (t < P[0] ? P[1] : 1) / (t < T[0] ? T[1] : 1),
      X_ = L.map(a => XN(a[0])),
      em = (x, j) => {
        let i = X_.findIndex(v => v >= x);
        if (i < 0) return null;
        if (!i) return L[0][j];
        return L[i - 1][j] + (L[i][j] - L[i - 1][j]) * (x - X_[i - 1]) / (X_[i] - X_[i - 1] || 1);
      },
      xpEm = (t, j) => {
        const i = L.findIndex(a => a[j] >= t);
        if (i < 0) return null;
        if (!i) return X_[0];
        return X_[i - 1] + (X_[i] - X_[i - 1]) * (t - L[i - 1][j]) / (L[i][j] - L[i - 1][j] || 1);
      },
      r = [1, 2, 3].map(j => {
        let x = XN(p.tn) + Math.min(p.tx || 0, XN(p.tn + 1) - XN(p.tn)),
          f = falta,
          s = ag;
        for (const b of [T[0], P[0]].filter(b => b > ag && b < Infinity).sort((a, b) => a - b)) {
          const xb = xpEm(b, j);
          if (xb == null) break;
          const g = Math.max(0, xb - x) * k(s);
          if (g >= f) break;
          f -= g;
          x = Math.max(x, xb);
          s = b;
        }
        const t = em(x + f / k(s), j);
        return t == null ? null : Math.max(ag, Math.round(t));
      });
    return r[1] == null ? null : r;
  };
  let MEP = null;
  const pasP = v => v < 100 ? 10 : v < 500 ? 50 : 100,
    sugP = pn => {
      const s = pasP(pn),
        b = Math.floor(pn / s);
      return [1, 2, 3, 5].map(k => (b + k) * s);
    },
    alvoP = p => G().pks?.[p.pk] || sugP(p.pn)[0],
    poeP = (nome, v) => {
      const k = {
        ...G().pks
      };
      if (v) k[nome] = v;else delete k[nome];
      poeG({
        pks: Object.keys(k).length ? k : null
      });
      MEP = null;
    },
    pxP = p => Math.min(p.px || 0, XN(p.pn + 1) - XN(p.pn)),
    faltaP = (p, a) => Math.max(0, XN(a) - XN(p.pn) - pxP(p)),
    quandoP = (d, p, a) => {
      const t = chegaP(d, p, faltaP(p, a))?.[1];
      if (!t) return '';
      return t - Date.now() < 1728e5 ? `${dia(t)} ${hm(t)}` : new Date(t).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        ...(t - Date.now() > 2e10 ? {
          year: 'numeric'
        } : {})
      });
    },
    metaP = (p, d) => {
      if (!p.pk || !(p.pn > 0)) return '';
      const a = alvoP(p),
        f = faltaP(p, a),
        ok = a <= p.pn,
        ini = XN(Math.max(1, Math.floor((p.pn - 1) / pasP(p.pn)) * pasP(p.pn))),
        k = ok ? 100 : lim((XN(p.pn) + pxP(p) - ini) / (XN(a) - ini || 1) * 100, 2, 100);
      if (MEP && MEP.pk !== p.pk) MEP = null;
      if (MEP) return `<div class="me-p ed" data-k="me-p">${pk(p.pk, 26)}<b class="e">Meta do ${x(p.pk)}</b><label>Nível<input data-in="mp.nv" value="${x(MEP.nv)}" inputmode="numeric" maxlength="7" autocomplete="off" ${MEP.er ? 'aria-invalid="true"' : ''}></label><button type="button" class="bt pri" data-p="metaPOk">Salvar</button>${MEP.er ? `<span class="rcp-e" role="status">${MEP.er}</span>` : sugP(p.pn).slice(0, 3).map(n => `<button type="button" class="bt" data-p="metaPN" data-a="${n}">Nv ${pt(n)}<small>${quandoP(d, p, n)}</small></button>`).join('')}<button type="button" class="bt me-pf" data-p="metaPF">Fechar</button></div>`;
      const z = ok ? null : chegaP(d, p, f);
      return `<div class="me-p" data-k="me-p" ${dc(`Meta do ${p.pk}, o pokémon que está caçando\nEstá no Nv ${pt(p.pn)}\n${ok ? 'Meta alcançada. Clique no lápis para escolher a próxima' : `Falta para o Nv ${pt(a)}: ${g(f)} de XP\n${z ? `Mais provável: ${hora(z[1])}\nMais cedo: ${hora(z[0])}\nMais tarde: ${z[2] ? hora(z[2]) : 'mais de um ano'}\nConta os bônus de XP que acabam\nMuda se você trocar de caça ou parar` : semD(d)?.[2] || 'Sem previsão para este nível ainda'}`}`)}>${pk(p.pk, 26)}<span class="me-pn"><b class="e">${x(p.pk)}</b><b class="n">${pt(p.pn)}</b></span><button type="button" class="med" data-p="metaPAb" aria-expanded="false" aria-label="Mudar a meta de nível do ${x(p.pk)}">${p.pn > a ? 'meta' : 'de'} ${pt(a)}${ic('lapis')}</button><span class="bar"><i style="width:${r1(k)}%"></i></span><span class="me-pq">${ok ? '<b class="ok">meta alcançada</b>' : z ? `<b class="ok">${quandoP(d, p, a)}</b>` : semD(d)?.[1] || 'sem previsão ainda'}</span></div>`;
    };
  const sugN = (tn, n = 6) => {
    const L = [],
      c = minhaC(),
      add = (v, t) => v > tn && !L.some(a => a[0] === v) && L.push([v, t]);
    for (const o of (c?.out || []).filter(o => o[1] > tn).slice(0, 3)) add(o[1], 'Outland ' + o[0]);
    const r = rotaF().find((r, i) => i && r[3] > tn);
    if (r) add(r[3], r[0]);
    const s = tn < 100 ? 50 : tn < 500 ? 100 : tn < 2000 ? 250 : tn < 6000 ? 500 : 1000,
      b = Math.floor(tn / s);
    for (let k = 1; L.length < n; k++) add((b + k) * s, '');
    return L.slice(0, n).sort((a, b) => a[0] - b[0]);
  };
  const opN = tn => {
    const c = minhaC();
    if (!c?.out?.length) return null;
    const f = c.L?.filter(h => c.reg[h[1]] === 'outland').sort((a, b) => b[3] - a[3])[0]?.[0],
      O = c.out.filter(o => o[1] > tn).slice(0, 4).map(o => ({
        nv: o[1],
        f,
        t: 'Abre a Outland ' + o[0],
        d: `Outland é a área de itens raros\nNa ${o[0]} a chance deles é ×${dec(o[2])}`
      })),
      R = rotaF().filter((r, i) => i && r[3] > tn && !O.some(a => a.nv === r[3])).slice(0, 2).map(r => ({
        nv: r[3],
        f: r[0],
        t: 'Caçar ' + r[0],
        d: `A partir daí ${r[0]} passa a render mais ${ouroF() ? 'ouro' : 'XP'}`
      })),
      L = [...O, ...R].sort((a, b) => a.nv - b.nv);
    return L.length ? L : null;
  };
  const tresH = (d, p) => {
    const z = xoC(D, p, 7);
    if (!z || z.aqui || !z.nx || z.nx[1] <= p.tn) return '';
    const n = z.nx[1],
      o = z.at[0];
    const ev = z.E && z.A.find(a => a.id === 'ev'),
      T = xoD(z.T),
      h = Math.round(z.menos * 100),
      foco = G().foco,
      rec = ev && h >= 15 ? 'ev' : foco === 'raro' ? 'ja' : 'xp',
      qx = quandoN(d, n),
      vai = t => `Nv ${pt(n)}: ${t ? qdC(t) : 'só daqui a meses'}`,
      L = [ev && {
        id: 'ev',
        t: `Outland ${o} dia ${xoD(z.E)}`,
        f: z.r?.[0] || cacaAg,
        v: ev.n,
        g: ev.g,
        q: vai(z.uEv),
        a: `${n}|${z.E}|${o}`,
        b: `Caça por XP até o evento acabar, ${xoD(z.E)} às ${hm(z.E)}, e depois vai para a Outland ${o}`
      }, {
        id: 'ja',
        t: `Outland ${o} agora`,
        f: z.o[0],
        v: z.ja.n,
        g: z.ja.g,
        q: vai(z.uJa),
        a: `${n}|0|${o}`,
        b: `Outland é a área de itens raros, que se vendem por gemas\nVocê começa a juntar já e sobe de nível mais devagar`
      }, {
        id: 'xp',
        t: 'Só no XP',
        f: p.pk,
        v: z.n,
        q: `Nv ${pt(n)}: ${/\d/.test(qx) ? qx : 'sem data ainda'}`,
        a: n,
        b: `Continua caçando por XP\nAo chegar no Nv ${pt(n)} abre a Outland ${n && z.nx[0]}`
      }].filter(Boolean),
      menos = a => {
        const k = z.n[1] - a.v[1];
        return a.id === 'xp' ? 'fica sem as gemas' : k > 0 ? `${pt(k)} níveis a menos` : 'quase o mesmo nível';
      },
      porque = rec === 'ev' ? `depois do evento, cada gema custa ${h}% menos XP.` : rec === 'ja' ? 'você marcou itens raros como prioridade.' : `você marcou ${foco === 'ouro' ? 'ouro' : 'nível'} como prioridade e a Outland sobe mais devagar.`;
    return `<div class="me-ok m3" data-k="me-ok"><p class="me-okt">${ic('meta')}Meta alcançada! Qual é a próxima?<button type="button" class="bt" data-p="xoAb" data-a="7">Ver conta</button><button type="button" class="bt" data-p="metaAb">Outro nível</button></p><div class="me-s" style="--n:${L.length}" role="group" aria-label="Próxima meta">${L.map(a => `<button type="button" class="c3${a.id === rec ? ' rec' : ''}" data-p="metaN" data-a="${a.a}" ${dc(`${a.t}${a.id === rec ? ' (recomendado)' : ''}\n${a.b}\nClicar só muda a meta e as datas do painel. A caça você troca no jogo.`, 'button')}><span class="h3">${pk(a.f, 22)}<b>${a.t}</b></span><span>${T}: Nv <b>${xoL(a.v)}</b></span><span class="g">${a.g ? `<img src="/img/moeda-gema.png" alt=""><span><b>${xoRS(a.g)}</b> em gemas</span>` : 'nenhuma gema'}</span><span class="m">${menos(a)}</span><span class="q">${a.q}</span></button>`).join('')}</div><p class="p3"><b>Recomendado:</b> ${porque}</p></div>`;
  };
  const erroN = (v, tn) => {
    const n = NR(String(v || ''));
    return !(n > 0) ? 'Escreva só o número do nível' : n <= tn ? `Você já está no Nv ${pt(tn)}` : n > 1e5 ? 'O máximo é 100.000' : '';
  };
  const metaE = (p, d) => {
    const m = metaN(d, p),
      n = NR(String(MED.nv || '')),
      e = MED.er || '',
      ok = n > p.tn && n <= 1e5;
    return `<div class="me-e" data-k="me-e"><div class="me-s" role="group" aria-label="Sugestões">${sugN(p.tn).map(a => `<button type="button" data-p="metaN" data-a="${a[0]}" aria-pressed="${m?.alvo === a[0]}"><small>${x(a[1]) || '&nbsp;'}</small><b>Nv ${pt(a[0])}</b><small>${quandoN(d, a[0])}</small></button>`).join('')}</div><div class="me-f"><label>Nível<input data-in="mg.nv" value="${x(MED.nv)}" inputmode="numeric" maxlength="7" autocomplete="off" ${e ? 'aria-invalid="true"' : ''}></label><label class="me-nm">Nome<input data-in="mg.nome" value="${x(MED.nome)}" placeholder="opcional" maxlength="40" autocomplete="off"></label><button type="button" class="bt pri" data-p="metaOk">Salvar</button></div><p class="${e ? 'rcp-e' : 'd'}" role="status">${e || (ok ? 'Chega ' + quandoN(d, n) : '')}</p><div class="me-r"><button type="button" class="bt" data-p="metaAuto" ${G().nivel ? '' : 'disabled'}>Voltar ao automático</button><button type="button" class="bt" data-p="perg">Refazer perguntas</button><button type="button" class="bt" data-p="metaF">Fechar</button></div></div>`;
  };
  let MO = null;
  const leOuro = t => {
      const m = /^([\d.,]+)\s*([a-zõã]*)$/.exec(String(t ?? '').trim().toLowerCase());
      if (!m) return NaN;
      const f = {
        '': 1,
        k: 1e3,
        mil: 1e3,
        m: 1e6,
        mi: 1e6,
        kk: 1e6,
        'milhão': 1e6,
        'milhao': 1e6,
        'milhões': 1e6,
        milhoes: 1e6,
        b: 1e9,
        bi: 1e9,
        kkk: 1e9,
        'bilhão': 1e9,
        'bilhao': 1e9,
        'bilhões': 1e9,
        bilhoes: 1e9,
        t: 1e12,
        tri: 1e12
      }[m[2]];
      if (!f) return NaN;
      const n = /^\d{1,3}([.,]\d{3})+$/.test(m[1]) && !(m[2] && /^\d+[.,]\d{3}$/.test(m[1]) && m[1][0] === '0') ? +m[1].replace(/[.,]/g, '') : /^\d+([.,]\d+)?$/.test(m[1]) ? +m[1].replace(',', '.') : NaN;
      return Math.round(n * f);
    },
    gO = n => n >= 1e12 ? dec(n / 1e12) + ' tri' : n >= 1e9 ? dec(n / 1e9) + ' bi' : n >= 1e6 ? dec(n / 1e6) + ' mi' : g(n),
    erOuro = t => {
      const n = leOuro(t);
      return !(n >= 1e3) ? 'Escreva o valor: 30B, 500M' : n > 1e15 ? 'Valor alto demais' : '';
    },
    tempoL = h => {
      const d = h / 24,
        c = (n, a, b) => `${n} ${n === 1 ? a : b}`;
      if (h < 1) return 'menos de 1 hora';
      if (h < 48) return c(Math.round(h), 'hora', 'horas');
      if (d < 60) return c(Math.round(d), 'dia', 'dias');
      const m = Math.round(d / 30.44);
      if (m < 12) return c(m, 'mês', 'meses');
      const a = Math.floor(m / 12),
        r = m % 12;
      return a >= 100 ? 'mais de 100 anos' : c(a, 'ano', 'anos') + (r && a < 10 ? ' e ' + c(r, 'mês', 'meses') : '');
    },
    ouroT = l => {
      const o = G().ouro,
        t = N(T(q('#tr-gold'))),
        v = l.total / l.h,
        tC = h => {
          const a = h / 8766;
          return a >= 100 ? 'mais de 100 anos' : (h < 1 ? '' : l.completo ? '' : 'até ') + (h < 1 ? '< 1 hora' : a >= 1 ? dec(a) + ' anos' : tempoL(h));
        };
      if (MO) return `<div class="og og-e" data-k="og-e"><p class="og-t">${ic('meta')}${o ? 'Mudar a meta de ouro' : 'Nova meta de ouro'}</p>${ouroH(l)}</div>`;
      if (!o?.alvo) {
        const E = [1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 5e9, 1e10, 3e10, 1e11, 5e11].filter(n => n > t * 1.2).slice(0, 5);
        return `<div class="og og-n" data-k="og-n"><p class="og-t">${ic('meta')}Juntar quanto de ouro?</p><div class="me-s" role="group" aria-label="Meta de ouro">${E.map(n => `<button type="button" data-p="moN" data-a="${n}"><b>${gO(n)}</b><small>${v > 0 ? tC((n - t) / v) : 'sem lucro'}</small></button>`).join('')}<button type="button" data-p="moAb"><b>Outro</b><small>escolher valor</small></button></div></div>`;
      }
      const f = o.alvo - t,
        h = f / v,
        ok = f <= 0,
        nao = !ok && !(v > 0),
        k = lim(t / o.alvo * 100, 0, 100),
        y = r1(92 - k * .84),
        ag = Date.now(),
        d = z => {
          const a = new Date(ag + z * 36e5);
          return h < 72 ? `${dia(+a)} ${a.getHours()}h` : h > 7200 ? a.toLocaleDateString('pt-BR', {
            month: 'short',
            year: 'numeric'
          }).replace(' de ', ' ').replace('.', '') : a.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit'
          });
        };
      return `<div class="og" data-k="og" ${dc(`Você tem ${pt(t)}\nMeta: ${pt(o.alvo)}\nLucro por hora: ${l.completo ? '' : 'pelo menos '}${g(v)}\nConta feita guardando todo o lucro e com a caça ligada o dia inteiro.${l.completo ? '' : '\nO lucro de verdade é maior, então deve chegar antes.'}${l.h < .5 ? '\nSessão curta: o tempo ainda vai mudar bastante' : ''}`)}><div class="og-a"><p class="og-t">${ic('meta')}<span class="e">Você tem</span></p><div class="n og-v">${gO(t)}</div><button type="button" class="med" data-p="moAb" aria-label="Mudar a meta de ouro" title="Mudar a meta"><span class="e">${o.nome ? x(o.nome) : 'Meta'}: ${gO(o.alvo)}</span>${ic('lapis')}</button><p class="d">${ok ? `sobram ${gO(-f)}` : `faltam ${gO(f)}`}</p></div>
<div class="og-g" aria-hidden="true"><div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 8H100" class="t"/><path d="M0 100V${y}L100 8V100Z" class="f"/><path d="M0 ${y}L100 8" class="l"/></svg><i style="top:${y}%"></i>${ic('meta')}</div><p><span>hoje</span>${ok || nao || h > 876e3 ? '' : `<span>${d(h / 2)}</span><span>${d(h)}</span>`}</p></div>
<div class="og-c"><p class="og-t">${ic('tempo')}Chega na meta</p>${ok ? '<div class="n">Pronto</div><p class="d">já dá para comprar</p>' : nao ? '<div class="n ruim">Não chega</div><p class="d">a caça está sem lucro</p>' : `${h < 72 ? `<p class="og-d">${dia(ag + h * 36e5)}</p>` : ''}<div class="n">${h > 876e3 ? 'longe' : h < 72 ? new Date(ag + h * 36e5).getHours() + 'h' : d(h)}</div><p class="d">${l.completo || h < 1 ? 'em' : 'em até'} <b>${tempoL(h)}</b></p>`}</div></div>`;
    },
    ouroH = l => {
      const o = G().ouro;
      if (MO) {
        const n = leOuro(MO.v),
          v = !MO.er && n >= 1e3 ? `= ${pt(n)}` : '';
        return `<div class="mo mo-e" data-k="mo-e"><label>Valor<input data-in="mo.v" value="${x(MO.v)}" placeholder="30B" maxlength="18" autocomplete="off" ${MO.er ? 'aria-invalid="true"' : ''}></label><label class="mo-g">Para<input data-in="mo.n" value="${x(MO.n)}" placeholder="opcional" maxlength="28" autocomplete="off"></label><p class="${MO.er ? 'rcp-e' : 'd'}" role="status">${MO.er || v || 'Exemplos: 30B, 500M, 1,5 bi'}</p><div class="mo-a">${o ? '<button type="button" class="bt tira" data-p="moTira">Apagar<span class="xm">meta</span></button>' : ''}<button type="button" class="bt" data-p="moAb">Cancelar</button><button type="button" class="bt pri" data-p="moOk">Salvar</button></div></div>`;
      }
      if (!o?.alvo) return `<div class="mo mo-v" data-k="mo-v"><button type="button" class="bt" data-p="moAb">${ic('meta')}<span class="mo-g1">Criar meta de ouro</span><span class="mo-g2">Meta</span></button></div>`;
      const t = N(T(q('#tr-gold'))),
        f = o.alvo - t,
        v = l.total / l.h,
        h = f / v,
        ok = f <= 0,
        ch = Date.now() + h * 36e5,
        k = lim(t / o.alvo * 100, 0, 100);
      return `<div class="mo" data-k="mo" ${dc(`Você tem ${pt(t)}\nMeta: ${pt(o.alvo)}\nLucro por hora: ${l.completo ? '' : 'pelo menos '}${g(v)}\nConta feita guardando todo o lucro e com a caça ligada o dia inteiro.${l.completo ? '' : '\nO lucro de verdade é maior, então deve chegar antes.'}${l.h < .5 ? '\nSessão curta: o tempo ainda vai mudar bastante' : ''}`)}><div class="mo-l"><button type="button" class="med" data-p="moAb" aria-label="Mudar a meta de ouro" title="Mudar a meta">${ic('meta')}<span class="e">${o.nome ? x(o.nome) : 'Meta'}</span><span class="mo-v2">${gO(o.alvo)}</span>${ic('lapis')}</button><b class="${ok ? 'ok' : v > 0 ? '' : 'ruim'}">${ok ? 'Já dá para comprar' : v > 0 ? (l.completo || h < 1 ? '' : 'até ') + tempoL(h) : 'sem lucro'}</b></div><div class="mo-b"><i style="width:${r1(k)}%"></i></div><div class="mo-l"><small>${ok ? `sobram ${gO(-f)}` : `faltam ${g(f)}`}</small><small>${ok || !(v > 0) || h > 876e3 ? '' : h < 72 ? `${dia(ch)} ${new Date(ch).getHours()}h` : new Date(ch).toLocaleDateString('pt-BR', h > 24 * 300 ? {
        month: 'short',
        year: 'numeric'
      } : {
        day: '2-digit',
        month: '2-digit'
      })}</small></div></div>`;
    };
  const poeN = (alvo, nome, via) => {
    poeG({
      nivel: {
        alvo,
        ...(nome ? {
          nome
        } : {}),
        ...(via ? {
          via
        } : {})
      }
    });
    MED = null;
  };
  const SACO = () => {
    const L = [],
      cheio = [];
    for (const [id, re] of [['pokebola', /ball$/i], ['pocao', /potion$/i], ['revive', /revive$/i]]) {
      const e = q(`#auto-itens [data-am-abrir="${id}"]`),
        m = /na mochila: ([\d.]+)(?: \((.*)\))?$/.exec(e?.title || ''),
        img = q('img', e)?.getAttribute('src') || '';
      if (!m) continue; // a foto é a do grupo
      const I = (m[2] ? m[2].split(' · ') : []).map(a => /^(.+) ([\d.]+)$/.exec(a)).filter(Boolean).map(a => ({
        n: a[1],
        q: N(a[2]),
        i: { ultra: UIB + 'ball-ultra.png', great: UIB + 'ball-great.png', beast: '/img/ball-beast.png' }[(/^(\w+) ball$/i.exec(a[1])?.[1] || '').toLowerCase()] || img, // cada bola com a foto dela
        z: !N(a[2])
      }));
      L.push(...I);
      if (I.reduce((t, a) => t + a.q, 0) === N(m[1])) cheio.push(re);
    }
    return {
      L,
      cheio
    };
  };
  const CHP = () => {
    const L = [...document.querySelectorAll('.auto-chip')].map(b => ({
      n: (b.title || '').split(' — ')[0].trim(),
      q: N(T(q('.q', b))),
      i: q('img', b)?.getAttribute('src'),
      z: b.classList.contains('vazio')
    }));
    if (L.length) return L;
    const A = js(() => AMB.__acoes?.estoque?.()) || [],
      S = SACO(),
      R = [...A, ...S.L.filter(c => !A.some(a => a.n === c.n))];
    R.cheio = S.cheio;
    return R;
  };
  const CATE = [[/ball$/i, 'Bola'], [/potion$/i, 'Poção'], [/revive$/i, 'Revive']];
  let estT = 0;
  const CHG = (conta, chip) => {
    if (!conta) return chip;
    const k = 'estoque:' + conta,
      ag = Date.now(),
      g = le(k, {}),
      v = {};
    for (const [n, a] of Object.entries(g)) if (ag - a[2] < 18e5) v[n] = a;
    for (const n in v) if (chip.cheio?.some(re => re.test(n)) && !chip.some(c => c.n === n)) v[n] = [0, v[n][1], ag];
    let novo = false;
    for (const c of chip) if (c.n && Number.isFinite(c.q)) {
      if (!v[c.n]) novo = true;
      v[c.n] = [c.q, c.i || v[c.n]?.[1] || '', ag];
    }
    if (chip.length && (novo || ag - estT > 3e4)) {
      estT = ag;
      guarda(k, v);
    }
    return [...chip.map(c => c.i || !v[c.n]?.[1] ? c : {
      ...c,
      i: v[c.n][1]
    }), ...Object.entries(v).filter(([n]) => !chip.some(c => c.n === n)).map(([n, [q, i, t]]) => ({
      n,
      q,
      i,
      t,
      z: !q
    }))];
  };
  const vontB = () => le('pkp-bola-vontade:' + contaA, null),
    vontR = () => le('pkp-rotina-vontade:' + contaA, {});
  let gasA = null;
  const gasG = p => {
      const c = p?.c,
        ms = c?.ms || 0;
      if (!p?.conta || !p.caca || !ms || /^Centro /.test(p.caca)) return null;
      const ch = 'pkp-gasto:' + p.conta,
        k = p.caca + '|' + p.pk,
        ag = Date.now(),
        n = {
          o: c.gold || 0
        };
      for (const [i, v] of [...Object.entries(p.bolas || {}), ...Object.entries(p.pocoes || {}), ...Object.entries(p.revives || {})]) {
        const m = p.itens?.[i]?.[0];
        if (m) n[m] = v;
      }
      let G0 = le(ch, null),
        L = G0?.k === k ? G0.L : [];
      const u = L.at(-1);
      if (u && (ms < u[1] || Object.keys(u[2]).some(i => (n[i] || 0) < u[2][i]))) L = [];
      if (!L.length && ms < 3e5) L = [[ag - ms, 0, {}]];
      if (!L.length || ag - L.at(-1)[0] >= 3e5) {
        L = [...L, [ag, ms, n]];
        while (L.length > 2 && ms - L[1][1] >= 36e5) L = L.slice(1);
        guarda(ch, {
          k,
          L
        });
      }
      const b = L[0],
        h = (ms - b[1]) / 36e5;
      if (h < 1 / 3) return {
        falta: Math.max(1, Math.ceil(20 - h * 60))
      };
      const g = {};
      for (const i in n) if (i !== 'o' && n[i] - (b[2][i] || 0) > 0) g[i] = (n[i] - (b[2][i] || 0)) / h;
      return {
        g,
        h
      };
    },
    h9 = ag => {
      const d = new Date(ag);
      if (d.getHours() >= 9) d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
      return +d;
    },
    noiteC = ({
      ag,
      it,
      disp
    }) => {
      const F = 1.25,
        fim = h9(ag),
        H = (fim - ag) / 36e5,
        r = {
          fim,
          H,
          M: it.map(a => ({
            ...a,
            h: a.q / a.g,
            qt: Math.max(0, Math.ceil((a.g * F * H - a.q) / 50) * 50)
          }))
        };
      r.C = r.M.filter(a => a.qt > 0).sort((a, b) => a.h - b.h);
      const val = r.C.filter(a => a.preco),
        dM = disp;
      r.tot = val.reduce((s, a) => s + a.qt * a.preco, 0);
      r.cabe = r.tot <= dM;
      if (!r.cabe) {
        let h = H;
        const q = (a, h) => Math.max(0, Math.floor((a.g * F * h - a.q) / 10) * 10),
          t = h => val.reduce((s, a) => s + q(a, h) * a.preco, 0);
        while (h > 0 && t(h) > dM) h -= .25;
        r.P = val.map(a => ({
          ...a,
          qt: q(a, h)
        })).filter(a => a.qt > 0);
        r.tot = t(h);
        r.ate = ag + Math.min(...r.C.map(a => (a.q + (r.P.find(b => b.n === a.n)?.qt || 0)) / a.g)) * 36e5;
      }
      return r;
    },
    NOG = n => /ball$/i.test(n) ? ['As bolas', 'acabam'] : /revive$/i.test(n) ? ['Os revives', 'acabam'] : ['As poções', 'acabam'],
    noiteH = (p, CH, parB, pI, ag) => {
      if (!p.caca || /^Centro /.test(p.caca)) return '';
      const L = (im, cl, a, b, d) => `<div class="noi n-${cl}" data-k="noi" ${dc(d)}>${im ? `<img src="${x(im)}" alt="">` : ic(cl === 'ok' ? 'lua' : cl === 'md' ? 'tempo' : 'aviso')}<span><b>${a}</b><small>${b}</small></span></div>`,
        am = new Date(ag).getHours() >= 9 ? 'amanhã às 9h' : 'as 9h',
        hr = t => {
          const d = new Date(Math.round(t / 6e5) * 6e5);
          return d.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
          });
        },
        dq = t => {
          const n = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date(ag).setHours(0, 0, 0, 0)) / 864e5);
          return n > 1 ? 'depois de amanhã' : `${n ? 'amanhã' : 'hoje'} às ${hr(t)}`;
        },
        oI = '<img src="/assets/site/assets/ui/moeda-ouro.png" alt="de ouro">';
      if (!gasA || gasA.falta) return L('', 'md', 'Medindo o gasto', `resposta em ${gasA?.falta || 20} min`, 'Dura até amanhã?\nO painel mede 20 min na mesma caça antes de responder.\nTrocar de caça ou de pokémon recomeça a medida.');
      const pc = Object.fromEntries(Object.values(p.itens || {}).map(a => [a[0], a[1]])),
        us = Object.keys(gasA.g).filter(n => !(parB && /ball$/i.test(n))),
        J = us.filter(n => doJogo(p, n, CH.find(c => c.n === n)?.q)),
        it = us.filter(n => !J.includes(n)).map(n => {
          const c = CH.find(c => c.n === n);
          return {
            n,
            q: c ? c.q : null,
            i: c?.i,
            g: gasA.g[n],
            preco: pc[n] || 0
          };
        });
      if (it.some(a => a.q == null)) return L('', 'md', 'Lendo a mochila', `falta ver ${x(it.find(a => a.q == null).n)}`, 'Dura até amanhã?\nA quantidade aparece quando o jogo avisar, ao usar na caça.');
      const res = +(G().reserva ?? 0) || 0,
        ou = N(T(q('#tr-gold'))),
        r = noiteC({
          ag,
          it,
          disp: Math.max(0, ou - res)
        }),
        cada = it.map(a => `${a.n}: tem ${pt(a.q)}, gasta ${a.g < 10 ? dec(r1(a.g)) : pt(a.g)} por hora${a.q / a.g > 48 ? ', sobra' : `, até perto das ${hr(ag + a.q / a.g * 36e5)}`}`).join('\n'),
        pe = `\n@nao É estimativa\nMedido na última hora de caça. Se trocar de caça ou desmaiar, muda.${res ? `\nSeu ouro mínimo de ${g(res)} fica guardado.` : ''}`,
        cb = `Dura até ${am}?\n${[cada, J.length ? `O Repor itens do jogo compra: ${J.join(', ')}` : repT() ? 'O Repor itens do jogo está ligado, mas a lista dele não aparece aqui.' : ''].filter(Boolean).join('\n') || 'Quase não gasta bola, poção nem revive.'}`;
      const co = a => a.map(b => `${pt(b.qt)} ${b.i && (a.length > 1 || !r.cabe) ? `<img class="ni" src="${x(b.i)}" alt="${x(b.n)}">` : x(b.n)}`).join(' + '),
        z = r.C[0];
      if (z) {
        const [s, v] = NOG(z.n),
          ja = z.h * 3600 < 60,
          pas = z.h >= r.H,
          t = ja ? `${s} acabaram` : pas ? `${s} podem faltar perto das 9h` : `${s} ${v} às ${hr(ag + z.h * 36e5)}`,
          A = r.cabe ? r.C : r.P;
        return L(z.i, 'av', t, r.C.every(a => pI.includes(a.n)) ? 'a compra está em O que melhorar agora' : repT() ? 'veja se o Repor itens do jogo compra' : !A.length ? z.preco ? 'seu ouro livre não paga mais' : `compre ${co(r.C)}` : `compre ${co(A)}: <i>${g(r.tot)}${oI}</i>${r.cabe ? '' : ` · dura até ${hr(r.ate)}`}`, `${cb}\n${A.length ? `Comprar: ${A.map(b => `${pt(b.qt)} ${b.n}`).join(', ')} = ${pt(r.tot)} de ouro\n${r.cabe ? 'Com um quarto a mais, por segurança.' : 'É o que o seu ouro livre paga.'}${A.some(b => b.qt > 9999) ? '\nA loja vende até 9.999 por vez.' : ''}\n` : ''}A compra é sua: o painel não compra isto.${pe}`);
      }
      const m = r.M.filter(a => a.h < 48).sort((a, b) => a.h - b.h)[0],
        s = m || it[0];
      return L(s?.i, 'ok', `Aguenta até ${am}`, J.length && !m ? 'o Repor itens do jogo compra mais' : m ? `${NOG(m.n)[0].toLowerCase()} vão até ${dq(ag + m.h * 36e5)}` : it.length ? 'o que tem dura mais de 2 dias' : 'quase não gasta bola nem poção', `${cb}${pe}`);
    };
  const BO = () => null;
  const bolaJ = p => {
    const e = q('#auto-corpo [data-am-abrir="pokebola"]');
    if (!e || e.dataset.vip === '1' || !e.dataset.luz) return '';
    const on = e.dataset.luz === 'on',
      c = p.c || {},
      n = Object.values(p.bolas || {}).reduce((a, v) => a + v, 0);
    return `<div class="bo2 jg ${on ? '' : 'off'}" data-k="bo2" ${dc(`Bola automática do jogo\nQuem lança é o próprio jogo. Para mudar, abra Configurações > Automações > Pokebola.\n${e.title}\nBolas na sessão: ${pt(n)}\nCapturas: ${pt(c.capturas)}`)}><b class="${on ? '' : 'av1'}">Bola do jogo ${on ? 'ligada' : e.dataset.luz === 'pausa' ? 'parada' : 'desligada'}</b>${on ? `<span><b>${pt(c.capturas)}</b> ${c.capturas === 1 ? 'captura' : 'capturas'}${c.capturas && n ? `<small>1 a cada ${pt(Math.round(n / c.capturas))}</small>` : ''}</span>` : ''}</div>`;
  };
  const bolaB = (b1, b2, p) => bolaJ(p);
  const FOC = [['xp', 'raio', 'Subir de nível'], ['ouro', 'moeda', 'Juntar ouro'], ['raro', 'portal', 'Itens raros', 'nas Outlands']].filter(a => true);
  const PQ = () => ['foco', 'nivel', 'tema'],
    TQ = {
      foco: 'O que você quer agora?',
      nivel: 'Até que nível?',
      tema: 'Qual tema?'
    };
  const ouroO = () => {
    const o = N(T(q('#tr-gold'))) || 0;
    if (!(o > 1e4)) return [1e3, 1e4, 1e5];
    const r = v => {
      const e = 10 ** Math.floor(Math.log10(v));
      return Math.round(v / e) * e;
    };
    return [...new Set([.1, .25, .5].map(k => r(o * k)))];
  };
  const tnA = () => js(() => lerP())?.tn || nivelAg || 1;
  const sugR = () => {
    const p = js(() => lerP()) || {},
      g = G();
    return {
      foco: g.foco || 'xp',
      nivel: metaN(D?.conta === contaA ? D : null, p)?.alvo || sugN(tnA())[0][0],
      reserva: g.reserva ?? ouroO()[N(T(q('#tr-gold'))) > 1e4 ? 1 : 0],
      auto: {},
      tema
    };
  };
  const leRes = () => {};
  const poeRes = () => {};
  const valM = k => {
    const d = dPk(D?.conta === contaA ? D : null, js(() => lerP())),
      g = G();
    if (k === 'nivel') {
      const v = metaN(d, js(() => lerP()) || {})?.alvo;
      return v && !sugN(tnA()).some(a => a[0] === v) ? pt(v) : '';
    }
    if (k === 'res') {
      const v = JN?.rec?.ouroMin;
      return v != null && !ouroO().includes(v) ? pt(v) : '';
    }
    return '';
  };
  const salvaM = e => {
    const c = JN,
      k = e.dataset.in.slice(3),
      v = e.value.trim();
    if (!c || v === valM(k) || !v) return true;
    const n = NR(v.replace(/%$/, '')),
      er = k === 'nivel' ? erroN(v, tnA()) : n >= 0 && n <= 1e12 ? '' : 'Escreva só o número';
    c.er = er ? {
      [k]: er
    } : {};
    if (er) {
      pinJ();
      return false;
    }
    if (k === 'nivel') poeN(n);else poeRes(n);
    return true;
  };
  const resJ = (d, p, m, pv) => {
    const L = [],
      ag = Date.now(),
      qd = t => (t = Math.max(t, ag + 6e4)) - ag < 1728e5 ? `${dia(t)} ${hm(t)}` : new Date(t).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit'
      }),
      li = (t, h, sub = '') => L.push(`<p><b>${t}</b><span>${h}</span>${sub ? `<small>${sub}</small>` : ''}</p>`);
    if (m && p.tn) {
      const f = m.alvo - p.tn,
        v = m.prev,
        h = v ? Math.max(v[1] - ag, 6e4) / 36e5 : 0,
        q = x(String(m.titulo || '').replace(/^Nv [\d.]+,?\s*/i, '')),
        Q = q.charAt(0).toUpperCase() + q.slice(1);
      li(`Nv ${pt(m.alvo)}`, f <= 0 ? `<em class="ok">meta alcançada</em>${f < 0 ? ` · você está no Nv ${pt(p.tn)}` : ''}` : `${f === 1 ? 'falta 1 nível' : `faltam ${pt(f)} níveis`}${h > 0 ? ` · chega em <em>${tempoL(h)}</em>, ${qd(v[1])}` : ' · sem previsão ainda'}`, [q && !/^(Nível|Nv) [\d.]+$/i.test(q) ? Q : '', f > 0 && h > 0 && qd(v[0]) !== qd(v[2]) ? `pode ser de ${qd(v[0])} a ${qd(v[2])}` : ''].filter(Boolean).join(' · '));
    }
    const o = G().ouro,
      l = o?.alvo && p.conta ? lucro(p) : null;
    if (o?.alvo) {
      const tem = N(T(q('#tr-gold'))),
        f = o.alvo - tem,
        v = l ? l.total / l.h : 0,
        h = f / v;
      li(`Ouro ${gO(o.alvo)}`, f <= 0 ? '<em class="ok">já dá para comprar</em>' : `faltam ${gO(f)}${o.nome ? ` para ${x(o.nome)}` : ''}${!l ? ' · sem previsão ainda' : !(v > 0) ? ' · a caça está sem lucro' : h > 876e3 ? ' · longe demais' : ` · chega em ${l.completo || h < 1 ? '' : 'até '}<em>${tempoL(h)}</em>`}`);
    }
    if (pv) {
      const z = D?.conta === contaA ? undefined : null,
        sm = z?.semana,
        fe = sm && (typeof sm.fecha === 'number' ? sm.fecha : Date.parse(String(sm.fecha).replace(' ', 'T'))),
        va = sm && fe > ag && z.em >= semIni();
    }
    const P = PSSm && PSSm.conta === p.conta && ag - PSSm.em < 6e5 ? PSSm.t.find(a => /^(pausa|estoque|compra|caca|sac):|^auto:.*(potion|revive|hunt|pocao|voltar)/i.test(a.id) && (!/^compra:/.test(a.id) || PSSm.alvo === m?.alvo) && (!/^caca:/.test(a.id) || (G().foco || 'xp') === 'xp')) : null;
    if (!L.length) return '';
    return `<div class="jm-res" data-k="jm-res">${L.join('')}${P ? `<div class="jm-antes">${ic('rota')}<span><b>Para chegar antes: ${x(P.t)}</b><small>${x(P.ganho)}${P.custo ? ` · ${x(P.custo)}` : ''}</small></span><button type="button" class="bt" data-p="jmVer">Ver</button></div>` : ''}</div>`;
  };
  const PRECO_0 = {
      t: new Date(2026, 11, 28, 19).getTime(),
      p: {
        bossTokens: 7,
        fragChave: 135,
        fragShiny: 31,
        fragBicicleta: 90,
        ossoSacrificio: 4,
        fragMega: 85,
        tmPeca: 292,
        tmPecaAoe: 395
      }
    },
    precoG = () => {
      const g = le('pkp-precos', null),
        a = g?.t > PRECO_0.t ? g : PRECO_0,
        ok = Date.now() - a.t < 6048e5;
      return {
        p: ok ? a.p || {} : {},
        t: ok ? a.t : 0,
        d: new Date(a.t).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit'
        })
      };
    },
    gmD = v => v.toLocaleString('pt-BR', {
      maximumFractionDigits: v < 100 ? 1 : 0
    });
  let RS = le('pkp-reais', false) === true;
  const dolar = () => {
      const v = +le('pkp-dolar', 5.67);
      return v > 1 && v < 50 ? v : 5.67;
    },
    gemU = () => {
      const g = le('pkp-gema-us', {}) || {},
        ok = v => v >= .001 && v <= .1;
      return {
        s: ok(g.s) ? g.s : .009,
        c: ok(g.c) ? g.c : .01
      };
    },
    saqG = () => gemU().s,
    leGU = () => {
      for (const [k, s] of [['s', '#sw-usdt'], ['c', '#sw-orbs']]) {
        const e = q('#modal .sw-caixa ' + s)?.closest('.sw-caixa')?.querySelector('.sw-topo em'),
          v = +(/0[.,]\d{3,}/.exec(T(e)) || [''])[0].replace(',', '.');
        if (v >= .001 && v <= .1) {
          const g = le('pkp-gema-us', {}) || {};
          if (g[k] !== v) {
            guarda('pkp-gema-us', {
              ...g,
              [k]: v
            });
            if (RS) ant.h = '';
          }
        }
      }
    },
    dolT = () => {
      const t = +le('pkp-dolar-t', 0),
        g = gemU(),
        r = v => 'R$ ' + v.toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
      return `Mostra o valor das gemas em reais\n1.000 gemas: ${r(g.s * 1e3 * dolar())} se você sacar, ${r(g.c * 1e3 * dolar())} se for comprar\nDólar a ${r(dolar())}${t ? ', atualizado ' + hora(t) : ', valor aproximado'}`;
    },
    rS = v => 'R$\u00a0' + (Math.abs(v) < 100 ? v.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) : pt(Math.round(v))),
    gemR = n => rS(n * saqG() * dolar()),
    rs = h => {
      if (!RS || !h) return h;
      const n = (a, k) => gemR(+a.replace(/\./g, '').replace(',', '.') * (k ? 1e3 : 1)),
        N = '(\\d[\\d.]*(?:,\\d+)?)(k?)',
        I = '<img src="/img/moeda-gema\\.png"[^>]*>';
      return h.replace(new RegExp('(?<![\\d.,])' + N + '\\s*' + I, 'g'), (m, a, k) => n(a, k)).replace(new RegExp(I + '(\\s*)' + N + '(?![\\d.,]*\\d)', 'g'), (m, e, a, k) => n(a, k)).replace(/(?<![\d.,])(\d[\d.]*) (a|e|ou) (\d[\d.]*) gemas\b/g, (m, a, j, b) => `${n(a)} ${j} ${n(b)}`).replace(/(?<![\d.,])(\d[\d.]*(?:,\d+)?) gemas?\b/g, (m, a) => n(a));
    },
    lojaRS = () => {
      for (const e of document.querySelectorAll('#modal :is(.cm-preco.orb,#cm-gemas)')) {
        const n = RS ? +(e.title || T(e)).replace(/\D/g, '') : 0,
          v = n ? gemR(n) : '';
        if (v) {
          if (e.dataset.pkpR !== v) e.dataset.pkpR = v;
        } else if (e.dataset.pkpR) delete e.dataset.pkpR;
      }
    },
    poeRS = () => {
      leGU();
      H.toggleAttribute('data-pkp-rs', RS);
      lojaRS();
      const e = q('#tr-gemas-box');
      if (e) {
        const v = gemR(N(T(q('#tr-gemas'))));
        if (RS) {
          if (e.dataset.pkpR !== v) e.dataset.pkpR = v;
        } else if (e.dataset.pkpR) delete e.dataset.pkpR;
      }
    },
    viraRS = () => {
      RS = !RS;
      guarda('pkp-reais', RS);
      ant.h = '';
      some();
      poeRS();
      passo();
    };
  const metasH = () => {
    const c = JN,
      g = G(),
      d = dPk(D?.conta === contaA ? D : null, js(() => lerP())),
      tn = tnA(),
      m = metaN(d, js(() => lerP()) || {}),
      E = c.er || {},
      rv = c.rec?.ouroMin,
      OO = ouroO(),
      b = (p, a, on, t, s) => `<button type="button" class="jm-b" data-p="${p}" data-a="${a}" aria-pressed="${!!on}"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</button>`,
      cp = (k, l, ex = '') => `<label class="jm-i">${l}<input data-in="jm.${k}" inputmode="numeric" maxlength="15" autocomplete="off" placeholder="digite" ${E[k] ? 'aria-invalid="true"' : ''}>${ex}</label>`,
      li = (i, t, h, k, ex = '') => `<div class="jm-l" data-k="jm-${k}"><h3>${ic(i)}${t}</h3><div><div class="jm-o">${h}</div>${E[k] ? `<p class="rcp-e" role="alert">${E[k]}</p>` : ex}</div></div>`;
    const mh = `<div class="rcp-c">${ic('meta')}<span>Metas</span><button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div><div class="qz jm">` + resJ(d, js(() => lerP()) || {}, m, false) + li('meta', 'Nível', sugN(tn).map(a => b('metaN', a[0], m?.alvo === a[0], pt(a[0]), (a[1] ? a[1] + ', ' : '') + quandoN(d, a[0]))).join('') + cp('nivel', 'Outro'), 'nivel', g.nivel ? `<p class="d"><button type="button" class="bt" data-p="metaAuto">Voltar ao automático</button></p>` : '') + li('raio', 'Objetivo', FOC.map(a => b('metaFoco', a[0], (g.foco || 'xp') === a[0], a[2])).join(''), 'foco') + '' + '' + '' + '' + `</div><div class="qz-r"><button type="button" class="bt" data-p="perg">Refazer perguntas</button><button type="button" class="bt pri" data-p="jnF">Pronto</button></div>`;
    return contaA ? mh : mh.replace('<div class="qz jm">', () => `<div class="qz jm"><div class="av" role="status">${ic('aviso')}<span><b>Ainda não dá para guardar metas.</b> O jogo não mostrou o nome da sua conta. Espere ele carregar: os botões ligam sozinhos.</span></div>`).replace(/<(button|input)(?![^>]*data-p="jnF")/g, '<$1 disabled style="opacity:.45;cursor:default"');
  };
  let eJ = null,
    PE = null;
  const avisoE = (t, s, mais = '') => `<div data-k="erro" role="alert" style="flex:none;box-sizing:border-box;width:100%;margin:0 0 8px;padding:14px 18px;border:2px solid var(--p-av);border-radius:12px;text-align:center;color:var(--p-txt)"><b style="display:block;color:var(--p-av);font-size:16px">${t}</b><span style="font-size:13.5px">${s}</span>${mais}</div>`;
  const pinJ = () => {
    const c = JN;
    if (!c) return;
    try {
      pintaJ(c);
      eJ = null;
    } catch (e) {
      eJ = String(e?.stack || e);
      AMB.__pkpErro = PE = eJ;
      c.h = null;
      if (!c.e.querySelector('[data-k=erro]')) c.e.innerHTML = avisoE('Esta janela deu erro.', 'O resto do painel continua funcionando.', '<p style="margin-top:10px"><button type="button" class="bt pri" data-p="jnF">Fechar</button></p>');
    }
  };
  const pintaJ = c => {
    if (c.tipo === 'quests') {
      const h = questsH();
      if (c.h !== h) {
        c.h = h;
        c.e.innerHTML = h;
      }
      return;
    }
    if (c.tipo === 'metas') {
      const h = rs(metasH());
      if (c.h !== h) {
        c.h = h;
        const t = document.createElement('template'),
          foi = c.e.contains(document.activeElement);
        t.innerHTML = h;
        morfa(c.e, t.content);
        if (foi && !c.e.contains(document.activeElement)) c.e.focus({
          preventScroll: true
        });
      }
      for (const e of c.e.querySelectorAll('input')) if (e !== document.activeElement) {
        const v = c.er?.[e.dataset.in.slice(3)] ? e.value : valM(e.dataset.in.slice(3));
        if (e.value !== v) e.value = v;
      }
      return;
    }
    if (c.tipo === 'autos' || c.tipo === 'ficha' || c.tipo === 'outl' || c.tipo === 'xo' || c.tipo === 'fora' || c.tipo === 'diario') {
      const h = c.tipo === 'diario' ? diH() : c.tipo === 'fora' ? foraH() : c.tipo === 'xo' ? xoH() : rs(c.tipo === 'outl' ? outlH() : fichaH());
      if (c.h !== h) {
        const f = c.e.contains(document.activeElement) && document.activeElement.dataset.a,
          ol = q('.ou-l', c.e)?.scrollTop;
        c.h = h;
        c.e.innerHTML = h;
        if (ol) q('.ou-l', c.e).scrollTop = ol;
        if (f) q(`[data-a="${f}"]`, c.e)?.focus({
          preventScroll: true
        });
      }
      return;
    }
    const L = PQ(),
      i = c.i,
      k = L[i],
      r = c.r,
      d = dPk(D?.conta === contaA ? D : null, js(() => lerP())),
      tn = tnA(),
      op = (k1, v, on, i1, t, s) => `<button type="button" class="qz-i" data-p="qz" data-a="${k1}|${v}" aria-pressed="${!!on}">${i1 ? ic(i1) : ''}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></button>`,
      cab = (t, n) => `<div class="rcp-c">${ic('meta')}<span>${t}</span>${n ? `<small>${n}</small>` : ''}<button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div>`;
    let h;
    if (i < 0) h = cab('Painel pronto') + `<div class="qz bv"><p>${ic('painel', 'ok')}Mostra XP, lucro, estoque, melhores caças e metas da sua conta.</p><p>${ic('cadeado', 'ok')}Só lê a tela do jogo. Não clica, não compra e não joga por você.</p><p>${ic('meta', 'ok')}O botão Mostrar onde destaca na tela onde clicar. Quem clica é você.</p></div><div class="qz-r"><button type="button" class="bt" data-p="qzA">Usar o automático</button><button type="button" class="bt pri" data-p="qzN">Responder ${L.length} perguntas</button></div>`;else if (i >= L.length) {
      const li = (a, b) => `<span>${a}</span><b>${b}</b>`;
      h = cab('Tudo certo?') + `<div class="qz"><div class="qz-s">${li('Objetivo', FOC.find(a => a[0] === r.foco)[2])}${li('Nível', `${pt(r.nivel)}, ${quandoN(d, r.nivel)}`)}${li('Tema', TEMAS.find(a => a[0] === r.tema)[2])}</div></div><div class="qz-r"><button type="button" class="bt" data-p="qzV">Voltar</button><button type="button" class="bt pri" data-p="qzOk">Começar</button></div>`;
    } else {
      const liv = (k1, v, l) => `<label class="qz-l">${l}<input data-in="qz.${k1}" value="${v}" inputmode="numeric" maxlength="15" autocomplete="off"></label>`,
        SN = sugN(tn),
        OO = ouroO();
      const c1 = {
        foco: () => FOC.map(a => op('foco', a[0], r.foco === a[0], a[1], a[2], a[3])).join(''),
        nivel: () => SN.map(a => op('nivel', a[0], r.nivel === a[0], '', 'Nv ' + pt(a[0]), (a[1] ? a[1] + ', ' : '') + quandoN(d, a[0]))).join(''),
        reserva: () => OO.map(v => op('reserva', v, r.reserva === v, 'moeda', pt(v))).join(''),
        tema: () => TEMAS.map(a => op('tema', a[0], r.tema === a[0], a[1], a[2])).join('')
      }[k]();
      const ex = k === 'nivel' ? liv('nivel', SN.some(a => a[0] === r.nivel) ? '' : pt(r.nivel), 'Outro nível') : k === 'reserva' ? liv('reserva', OO.includes(r.reserva) ? '' : pt(r.reserva), 'Outro valor') : '';
      h = cab('Suas metas', `${i + 1} de ${L.length}`) + `<div class="qz-b" role="progressbar" aria-valuemin="1" aria-valuemax="${L.length}" aria-valuenow="${i + 1}"><i style="width:${r1((i + 1) / L.length * 100)}%"></i></div><div class="qz"><h3 tabindex="-1">${TQ[k]}</h3><div class="qz-o ${k}">${c1}</div>${ex}<p class="rcp-e" role="alert">${c.er || ''}</p></div><div class="qz-r"><button type="button" class="bt" data-p="qzV" ${i < 1 && !c.bv ? 'disabled' : ''}>Voltar</button><button type="button" class="bt" data-p="qzP">Pular</button><button type="button" class="bt pri" data-p="qzN">Continuar</button></div>`;
    }
    c.e.innerHTML = h;
    const f = q('h3', c.e) || q('.pri', c.e);
    if (c.foco !== i) {
      c.foco = i;
      f?.focus({
        preventScroll: true
      });
    } else if (c.ult) q(`[data-a="${c.ult}"]`, c.e)?.focus({
      preventScroll: true
    });
    const y = c.e.getBoundingClientRect();
    if (y.top < 0 || y.bottom > innerHeight) c.e.scrollIntoView({
      block: 'nearest'
    });
  };
  const livraJ = () => {
    fechaL();
    return true;
  };
  const abreJ = tipo => {
    if (JN || !host || tipo !== 'perg' && !livraJ()) return;
    const v = document.createElement('div'),
      e = document.createElement('div');
    v._livre = 1;
    v.className = 'rcp-v';
    e.className = 'rcp qzj';
    e.tabIndex = -1;
    e.setAttribute('role', 'dialog');
    e.setAttribute('aria-modal', 'true');
    if (tipo === 'metas') e.classList.add('jmj');
    if (tipo === 'quests') e.classList.add('qstj');
    if (tipo === 'outl') e.classList.add('ouj');
    if (tipo === 'xo') e.classList.add('xoj');
    if (tipo === 'fora' || tipo === 'diario') e.classList.add('foj');
    e.setAttribute('aria-label', {
      metas: 'Metas',
      din: 'Dinheiro no jogo',
      ficha: 'Ficha de ' + fiP,
      outl: 'Caçar na Outland ' + ouN,
      xo: 'XP ou Outland',
      fora: 'Enquanto você esteve fora',
      diario: 'Diário de raros'
    }[tipo] || 'Suas metas');
    v.append(e);
    const g = G(),
      bv = !g.feito;
    JN = {
      tipo,
      v,
      e,
      rol: host.scrollTop,
      bv,
      i: tipo !== 'perg' ? 0 : g.parc?.i ?? (bv ? -1 : 0),
      r: tipo !== 'perg' ? {} : {
        ...sugR(),
        ...g.parc?.r
      }
    };
    if (tipo === 'perg') JN.i = Math.min(JN.i, PQ().length);
    MED = null;
    if (tipo !== 'perg') v.addEventListener('pointerdown', a => {
      if (a.target === v) fechaJ();
    });
    e.addEventListener('keydown', a => {
      const cM = tipo === 'metas' && a.target.matches('input');
      if (cM && a.key === 'Escape' && a.target.value.trim() !== valM(a.target.dataset.in.slice(3))) {
        JN.er = {};
        a.target.value = valM(a.target.dataset.in.slice(3));
        e.focus({
          preventScroll: true
        });
        pinJ();
        a.preventDefault();
      } else if (cM && a.key === 'Enter') {
        if (salvaM(a.target)) {
          e.focus({
            preventScroll: true
          });
          ant.h = '';
          passo();
        }
        a.preventDefault();
      } else if (a.key === 'Escape') {
        fechaJ();
        a.preventDefault();
      } else if (a.key === 'Enter' && a.target.matches('input')) {
        FAZR.qzN();
        a.preventDefault();
      } else if (/^Arrow(Up|Down|Left|Right)$/.test(a.key) && a.target.matches('.qz-i')) {
        const L = [...e.querySelectorAll('.qz-i')],
          i = L.indexOf(a.target) + (/Up|Left/.test(a.key) ? -1 : 1);
        L[(i + L.length) % L.length].focus();
        a.preventDefault();
      } else if (a.key === 'Tab') {
        const L = [...e.querySelectorAll('button,input')].filter(b => !b.disabled),
          i = L.indexOf(document.activeElement);
        if (a.shiftKey ? i <= 0 : i === L.length - 1) {
          L[a.shiftKey ? L.length - 1 : 0]?.focus();
          a.preventDefault();
        }
      }
      a.stopPropagation();
    });
    {
      let nv = null;
      e.addEventListener('focusin', a => {
        if (a.target.matches('input')) nv = a.target;
      });
      e.addEventListener('click', a => {
        if (a.target === nv) a.target.select();
        nv = null;
      });
    }
    host.append(v);
    host.classList.add('rcp-on');
    trazP();
    host.scrollTop = 0;
    pinJ();
    surge(v, e, (tipo === 'metas' ? q('[data-mt]', barra) : tipo === 'autos' ? q('[data-au]', barra) : tipo === 'fora' ? q('[data-fo]', barra) : tipo === 'ficha' || tipo === 'outl' || tipo === 'xo' || tipo === 'diario' || tipo === 'quests' ? null : q('.meta', host))?.getBoundingClientRect());
    if (tipo !== 'perg') e.focus({
      preventScroll: true
    });
    if (tipo === 'metas') leRes();
  };
  const fechaJ = () => {
    const c = JN;
    if (!c) return;
    JN = null;
    pulouJ = true;
    if (c.tipo === 'perg' && !c.fim) poeG({
      parc: {
        i: c.i,
        r: c.r
      }
    });
    const y = c.v.getBoundingClientRect().top;
    if (host) {
      host.classList.remove('rcp-on');
      host.scrollTop = c.rol;
    }
    parte(c.v, c.e, y - c.v.getBoundingClientRect().top);
    some();
    setTimeout(passo, 260);
  };
  const veJ = () => {
    if (JN) {
      if (JN.v.parentNode !== host) {
        host.append(JN.v);
        host.classList.add('rcp-on');
    trazP();
      }
      if (JN.tipo !== 'perg' || eJ) pinJ();
      return;
    }
    const g = G();
    if (pulouJ || g.feito || !contaA || !nivelAg || null || null || MED || ['#modal', '#ficha', '#confirmar', '#gwr'].some(s => vis(q(s))) || Date.now() - nasceu < (minhaC() ? 2e3 : 15e3)) return;
    abreJ('perg');
  };
  const guardaJ = () => {
      if (JN?.tipo === 'perg') poeG({
        parc: {
          i: JN.i,
          r: JN.r
        }
      });
    },
    andaJ = n => {
      JN.er = '';
      JN.i += n;
      JN.ult = '';
      guardaJ();
      pinJ();
    };
  const passoVer = a => {
      const [t, o] = JSON.parse(a);
      AMB.__mostrar?.(t, o);
    },
    passoNao = a => {
      if (!contaA) return;
      const m = le('pkp-passos-nao', {});
      m[contaA] = [...new Set([...(m[contaA] || []), a])];
      guarda('pkp-passos-nao', m);
      PSSund = {
        a,
        conta: contaA,
        ate: Date.now() + 8000
      };
      setTimeout(passoRedo, 8200);
    },
    passoVolta = () => {
      const m = le('pkp-passos-nao', {});
      m[contaA] = (m[contaA] || []).filter(i => i !== PSSund?.a);
      guarda('pkp-passos-nao', m);
      PSSund = null;
    };
  const FAZJ = {
    moAb: () => {
      const o = G().ouro;
      MO = MO ? null : {
        v: o ? gO(o.alvo) : '',
        n: o?.nome || '',
        er: ''
      };
      if (MO) setTimeout(() => q('[data-in="mo.v"]', host)?.select(), 60);
    },
    moN: a => poeG({
      ouro: {
        alvo: +a
      }
    }),
    moTira: () => {
      poeG({
        ouro: null
      });
      MO = null;
    },
    moOk: () => {
      const e = erOuro(MO.v);
      if (e) {
        MO.er = e;
        return;
      }
      const n = MO.n.trim();
      poeG({
        ouro: {
          alvo: leOuro(MO.v),
          ...(n ? {
            nome: n
          } : {})
        }
      });
      MO = null;
    },
    cpT: () => {
      cpT = !cpT;
      cpN = 24;
      passoRedo();
    },
    cpM: () => {
      cpN += 24;
      passoRedo();
    },
    cpO: a => {
      cpO = a;
      cpN = 24;
      passoRedo();
    },
    jmVer: () => {
      fechaJ();
      aba = 'geral';
      guarda('pkp-aba', aba);
      guarda('pkp-cofre', false);
      host.scrollTop = 0;
    },
    irCacas: () => {
      aba = 'cacas';
      guarda('pkp-aba', aba);
      guarda('pkp-cofre', false);
      host.scrollTop = 0;
      some();
      ant.h = '';
      passo();
    },
    passoVer,
    passoNao,
    passoVolta,
    metaAb: () => {
      const p = js(() => lerP()) || {},
        n = G().nivel;
      MED = MED ? null : {
        nv: pt(metaN(D, p)?.alvo || ''),
        nome: n?.nome || '',
        er: ''
      };
      if (MED) setTimeout(() => q('[data-in="mg.nv"]', host)?.select(), 60);
    },
    metaF: () => {
      MED = null;
    },
    metaPAb: () => {
      const p = js(() => lerP()) || {};
      MED = null;
      MEP = {
        pk: p.pk,
        pn: p.pn,
        nv: pt(alvoP(p)),
        er: ''
      };
      setTimeout(() => q('[data-in="mp.nv"]', host)?.select(), 60);
    },
    metaPF: () => {
      MEP = null;
    },
    metaPN: a => {
      if (MEP) poeP(MEP.pk, +a);
    },
    metaPOk: () => {
      if (!MEP) return;
      const e = erroN(MEP.nv, js(() => lerP())?.pn || MEP.pn);
      if (e) {
        MEP.er = e;
        return;
      }
      poeP(MEP.pk, NR(MEP.nv));
    },
    metaN: a => {
      const [v, t, o] = String(a).split('|');
      poeN(+v, '', o ? {
        s: +t || Date.now(),
        o: +o
      } : null);
    },
    metaAuto: () => {
      poeG({
        nivel: null
      });
      MED = null;
    },
    metaOk: () => {
      const e = erroN(MED.nv, tnA());
      if (e) {
        MED.er = e;
        return;
      }
      poeN(NR(MED.nv), MED.nome.trim());
    },
    perg: () => {
      if (JN) fechaJ();
      abreJ('perg');
    },
    metas: () => abreJ('metas'),
    metaBom: a => poeMt('bom', a),
    metaFoco: a => {
      poeG({
        foco: a
      });
      MF.o = a === 'ouro' ? 'ou' : 'xp';
      guarda('pkp-mapas', MF);
    },
    metaRes: a => {
      JN.er = {};
      poeRes(+a);
    },
    trc: () => {
      TRO.on = !TRO.on;
    },
    cmo: () => {
      TRO.cam = !TRO.cam;
    },
    trL: a => {
      TRO.liga = a === '1';
      TRO.er = '';
    },
    trV: a => {
      const t = AMB.__acoes?.treino;
      if (!t) return;
      const r = a === '1' ? t.ligar(true, planoT()) : t.ligar(false);
      TRO.liga = false;
      TRO.er = /^ERRO/.test(r) ? r.replace(/^ERRO:\s*/, '') : '';
    },
    autos: () => abreJ('autos'),
    cacaF: a => {
      cacaF(a);
    },
    outlAb: a => ouAb(a),
    xoAb: a => {
      if (+a) xoN = +a;
      abreJ('xo');
    },
    diAb: () => abreJ('diario'),
    xoD: a => {
      xoN = +a;
      if (JN) pinJ();
    },
    ouSel: a => {
      ouS = a;
      avF = '';
    },
    ouVai: () => {
      if (ouS) cacaF(ouS, ouN);
    },
    jnF: () => fechaJ(),
    jnAbre: a => abreJ(a),
    qz: a => {
      const c = JN,
        [k, v] = a.split('|');
      if (!c) return;
      c.er = '';
      c.ult = a;
      if (k === 'auto') c.r.auto = {
        ...c.r.auto,
        [v]: !c.r.auto?.[v]
      };else c.r[k] = /^(foco|tema)$/.test(k) ? v : +v;
      if (k === 'foco' && false) {}
      guardaJ();
      pinJ();
      if (k === 'tema') poeTema(v);else if (/^(foco|nivel|reserva)$/.test(k)) {
        const i = c.i;
        setTimeout(() => {
          if (JN === c && c.i === i) andaJ(1);
        }, 190);
      }
    },
    qzN: () => {
      const c = JN,
        k = PQ()[c.i],
        e = q('.qz-l input', c.e),
        v = e?.value.trim();
      if (v) {
        const n = NR(v),
          er = k === 'nivel' ? erroN(v, tnA()) : !(n >= 0 && n <= 1e12) ? 'Escreva só o número' : '';
        if (er) {
          c.er = er;
          q('.rcp-e', c.e).textContent = er;
          e.setAttribute('aria-invalid', 'true');
          return;
        }
        c.r[k] = n;
      }
      andaJ(1);
    },
    qzV: () => andaJ(-1),
    qzP: () => {
      const k = PQ()[JN.i],
        s = sugR();
      if (k === 'auto') JN.r.auto = {};else JN.r[k] = s[k];
      andaJ(1);
    },
    qzA: () => {
      JN.r = sugR();
      JN.i = PQ().length;
      guardaJ();
      pinJ();
    },
    qzOk: () => {
      const c = JN,
        r = c.r,
        n = G().nivel;
      c.fim = 1;
      poeG({
        foco: r.foco,
        nivel: {
          alvo: r.nivel,
          ...(n?.alvo === r.nivel && n.nome ? {
            nome: n.nome
          } : {})
        },
        pos: null,
        bom: null,
        ...{
          reserva: r.reserva
        },
        feito: Date.now(),
        parc: null
      });
      MF.o = r.foco === 'ouro' ? 'ou' : 'xp';
      guarda('pkp-mapas', MF);
      fechaJ();
    }
  };
  const metas = o => {
    contaA = js(() => lerP())?.conta || contaA;
    if (o != null) {
      if (typeof o === 'string') o = JSON.parse(o);
      if (!contaA) return 'ERRO: conta não lida';
      if (o.conta && o.conta !== contaA) return 'ERRO: a conta aberta é outra';
      if (G().feito && !o.forcar) return 'JÁ TEM METAS, nada mudou: ' + JSON.stringify(G());
      const g = {
        feito: Date.now(),
        parc: null
      };
      if ('nivel' in o) g.nivel = o.nivel == null ? null : {
        alvo: +(o.nivel.alvo ?? o.nivel),
        ...(o.nome || o.nivel.nome ? {
          nome: o.nome || o.nivel.nome
        } : {})
      };
      for (const k of ['foco', 'reserva']) if (k in o) g[k] = o[k];
      poeG(g);
      if (o.tema) poeTema(o.tema);
      if (JN?.tipo === 'perg') {
        JN.fim = 1;
        fechaJ();
      }
      ant.h = '';
      passo();
    }
    const {
      parc,
      ...g
    } = G();
    return JSON.stringify({
      conta: contaA,
      ...g
    });
  };
  const AGI = {
      tipo: 'girar',
      raid: 'ficha',
      sacrificio: 'osso',
      evento: 'raio',
      meta: 'meta',
      rota: 'rota',
      alvo: 'alvo'
    },
    Mai = s => s.charAt(0).toUpperCase() + s.slice(1),
    diaL = a => {
      const s = dia(a);
      if (/^(hoje|amanhã)$/.test(s)) return Mai(s);
      const f = new Date(a);
      return Mai(f.toLocaleDateString('pt-BR', {
        weekday: 'long'
      }).split('-')[0]) + ', ' + (a - Date.now() > 5184e5 ? f.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit'
      }) : f.getDate());
    };
  const daquiA = s => {
    const m = /(?:(\d+)\s*d)?\s*(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?\s*$/.exec(String(s || '').trim());
    if (!m || !(m[1] || m[2] || m[3])) return null;
    const p = m[3] ? 3e5 : 36e5;
    return Math.round((Date.now() + ((+m[1] || 0) * 24 + (+m[2] || 0) + (+m[3] || 0) / 60) * 36e5) / p) * p;
  };
  const fimB = () => {
    const ag = Date.now(),
      data = s => {
        const m = /(\d\d)\/(\d\d)(?:\/(\d{4}))?,? (\d\d):(\d\d)/.exec(s || '');
        if (!m) return null;
        const a = +m[3] || new Date().getFullYear(),
          t = +new Date(a, m[2] - 1, m[1], m[4], m[5]);
        return !m[3] && t < ag - 864e5 ? +new Date(a + 1, m[2] - 1, m[1], m[4], m[5]) : t;
      },
      tt = c => q('.tr-ativo.' + c)?.title,
      F = {
        vip: () => data(tt('vip')),
        guildBoost: () => data(tt('guild-boost')),
        sacrificio: () => data(tt('sac-ativo')),
        guild: () => daquiA(/em ([^)]*)\)/.exec(tt('guild-boss') || '')?.[1]),
        boostXp: () => daquiA(T(q('.tr-ativo.boost-xp')).replace(/^\D+/, '')),
        twitch: () => +q('.tr-ativo.twitch')?.dataset.twFim || null,
        kick: () => +q('.tr-ativo.kick')?.dataset.kkFim || null,
        evento: () => {
          const m = /(\d+):(\d\d):(\d\d)/.exec(T(q('#evento-faixa')));
          return m ? ag + (+m[1] * 3600 + +m[2] * 60 + +m[3]) * 1e3 : null;
        }
      };
    return bxL().filter(e => e.f !== 'boostPokexp').map(e => {
      const m = /^(.*?):.*?\+([\d.,]+)%/.exec(e.t);
      return m && [F[e.f]?.(), m[1], m[2], e.f];
    }).filter(a => a?.[0] > ag && a[0] < ag + 6048e5);
  };
  const RB = {
    vip: /vip/i,
    guildBoost: /guild/i,
    sacrificio: /sacrif/i,
    guild: /guild|boss/i,
    boostXp: /boost/i,
    twitch: /twitch/i,
    kick: /kick/i,
    evento: /evento/i
  };
  let AGL = [];
  // Quantas linhas da Agenda cabem sem rolagem; "just" encurta o gráfico do Lucro. Tenta do mais completo ao menor.
  const AGT = [[5, 0], [4, 0], [5, 1], [4, 1], [3, 1], [2, 1], [1, 1]],
    AGQ = { k: '', i: 0, fim: 0 },
    agN = () => AGT[AGQ.i][0],
    // Melhores caças: se o nível de uma não cabe ao lado do nome, ele desce em todas, para ficarem alinhadas.
    nomesC = () => {
      const L = [...host.querySelectorAll('.pod .nm')];
      host.classList.toggle('nm2', L.some(e => {
        const d = e.parentElement,
          k = d.querySelector('.pk'),
          lado = k && k.offsetTop + k.offsetHeight > e.offsetTop + 4;
        return e.firstElementChild.scrollWidth + e.lastElementChild.offsetWidth + 5 > d.clientWidth - 16 - (lado ? k.offsetWidth + 8 : 0);
      }));
    },
    cabe = v => {
      nomesC();
      const k = [host.offsetWidth, host.offsetHeight, AGL.length, v, Math.floor(Date.now() / 6e5)].join(),
        poe = i => {
          const m = AGQ.i !== i;
          AGQ.i = i;
          host.classList.toggle('justa', !!AGT[i][1]);
          return m;
        };
      if (k !== AGQ.k) {
        AGQ.k = k;
        AGQ.fim = 0;
        if (poe(0)) return true;
      }
      if (v !== 'geral' || AGQ.fim || host.scrollHeight <= host.clientHeight) return false;
      if (AGQ.i < AGT.length - 1) return poe(AGQ.i + 1);
      AGQ.fim = 1; // nem assim cabe: a tela rola, então mostra tudo
      return poe(0);
    };
  const agenda = (d, p, ag) => {
    AGL = [];
    const ou = ouroF(),
      outra = a => ou && /testar|trocar para|ca[çc]ar/i.test(a?.titulo || ''),
      gn = G().nivel?.alvo,
      px = outra(d?.proxima) || d?.proxima?.nivel <= p.tn || gn && d?.proxima && gn !== d.proxima.nivel ? null : d?.proxima,
      L = (d?.agenda || []).filter(a => a.quando > ag && !outra(a)).map(a => ({
        ...a
      })),
      mN = d && p.tn ? metaN(d, p) : null,
      nx = ou ? minhaC() && proxO(p, minhaC()).find(f => f[3] > p.tn && f[7]) : minhaC()?.rota.find((f, i) => i && !f[12] && f[3] > p.tn && f[7]),
      pr0 = daquiA(T(q('.eco-dia-tempo'))),
      val = pr0 && pr0 <= ag ? pr0 + 864e5 : pr0;
    if (px && p.tn && px.nivel > p.tn) L.push({
      quando: (ou ? prevN(d, px.nivel)?.[1] : px.prev?.[1] || px.nivel === d.meta?.alvo && d.meta.prev?.[1] || prevN(d, px.nivel)?.[1]) || 0,
      titulo: px.titulo,
      efeito: px.efeito,
      icone: 'meta',
      nivel: px.nivel
    });
    if (nx && !huntJ() && !px && !PSS.t.some(a => a.ini) && !L.some(a => a.nivel === nx[3])) L.push({
      quando: nx[7],
      titulo: 'Trocar para ' + nx[0],
      efeito: '',
      icone: 'rota',
      nivel: nx[3]
    });
    if (mN && mN.alvo > p.tn && !L.some(a => a.nivel === mN.alvo)) L.push({
      quando: mN.prev?.[1] || 0,
      titulo: mN.minha || !mN.titulo ? mN.titulo : nomeN(mN.alvo),
      efeito: '',
      icone: 'meta',
      nivel: mN.alvo
    });
    const u = d && p.tn ? rumo(d) : null;
    if (d && p.tn && (u || naOut())) for (const a of L) if (a.nivel) {
      const v = prevN(d, a.nivel);
      a.quando = v?.[1] || 0;
      if (v) a.fx = [v[0], v[2]];
    }
    if (u) {
      for (let i = L.length; i--;) if (/trocar para|^ca[çc]ar/i.test(L[i].titulo) && (u.na || L[i].quando >= u.s)) L.splice(i, 1);
      if (!u.na) L.push({
        quando: Math.max(u.s, ag + 6e4),
        titulo: `Ir para a Outland ${u.o}`,
        acao: 'trocar no mapa',
        efeito: '',
        icone: 'rota'
      });
    }
    for (const [t, n, g1, k] of fimB()) if (!L.some(a => RB[k]?.test(a.titulo) || Math.abs(a.quando - t) < 6e5 && /acaba|fim/i.test(a.titulo))) L.push({
      quando: t,
      titulo: n + ' acaba',
      efeito: `perde +${g1}% de XP`,
      icone: 'evento'
    });
    if (vipJ('prey') === 'on') {
      for (let i = L.length; i--;) if (/prey/i.test(L[i].titulo)) L.splice(i, 1);
    } else if (val > ag && !L.some(a => /prey/i.test(a.titulo))) L.push({
      quando: val,
      titulo: 'Prey grátis',
      efeito: '',
      icone: 'alvo'
    });
    L.forEach((a, i) => {
      if (/^renovar/i.test(a.acao || '') && a.quando - ag > 36e5) L[i] = {
        ...a,
        acao: ''
      };
    });
    if (PSS.t.some(a => a.sac)) for (let i = L.length; i--;) if (/sacrif/i.test(L[i].titulo)) L.splice(i, 1);
    L.sort((a, b) => (a.quando || 9e15) - (b.quando || 9e15));
    if (!L.length) return null;
    for (const a of L) if (a.nivel && a.quando && a.quando < ag + 6e4) a.quando = ag + 6e4;
    const dm = t => new Date(t).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        ...(t - ag > 2e10 ? {
          year: 'numeric'
        } : {})
      }),
      emD = a => a.lg ? pt(Math.round((a.quando - ag) / 864e5)) + ' dias' : dur(a.quando - ag),
      hmA = a => a.lg ? '' : ', ' + hm(a.quando);
    for (const a of L) {
      a.lg = !!a.fx && a.quando - ag > 1728e5;
      const e = a.efeito || '';
      a.s = /\bcai|zero|\bzera|perde|^[-−]/i.test(e) ? -1 : /^\+|\bsobe|\bganha|\bnov[oa]\b/i.test(e) || /^abre/i.test(a.titulo) ? 1 : 0;
      a.u = a.quando && a.quando - ag < 36e5;
      a.ef = e ? `<span class="ef ${a.s < 0 ? 'pe' : a.s ? 'ga' : ''}${a.nivel ? '' : ' sz'}">${a.s ? `<i aria-hidden="true">${a.s < 0 ? '▼' : '▲'}</i>` : ''}${x(e.replace(/^-/, '−').replace('para menos da metade', 'mais de 50%'))}</span>` : '';
      a.dc = dc([a.titulo + (a.nivel ? `, no Nv ${pt(a.nivel)}` : ''), e, a.quando ? `${a.lg ? Mai(diaL(a.quando)) : Mai(hora(a.quando))}, em ${emD(a)}${a.nivel ? ', estimado' : ''}${a.fx ? `\nPode ser de ${dm(a.fx[0])} a ${dm(a.fx[1])}` : ''}` : semD(d)?.[2] || 'Sem previsão ainda', a.acao ? 'Fazer: ' + a.acao : '', a.nivel && lidoT(d) ? `Lido do jogo: ${hora(lidoT(d))}` : ''].filter(Boolean).join('\n'));
    }
    if (L.length < 3) {
      const c = card('agd', L.length > 1 ? 4.6 : 2.5, 'agenda', 'Agenda', L.some(a => a.nivel) ? chipV(d) : '', `<div class="ax po" style="--n:${L.length}">${L.map(h => `<div class="ax-h ${h.u ? 'ur' : ''}" ${h.dc}><div class="tt"><span class="bl">${ic(AGI[h.icone] || 'agenda')}</span>${oqT(h.titulo)}</div><div class="n">${h.quando ? emD(h) : semD(d)?.[1] || 'sem data'}</div><p class="qd">${h.quando ? `${x(diaL(h.quando))}${hmA(h)}` : ''}${h.nivel && h.quando ? ' <span class="est">estimado</span>' : ''}</p>${h.ef}</div>`).join('')}</div>`, 'passos');
      c.q = c.p;
      c.h = c.h.replace('class="c ', 'class="c curta ');
      return c;
    }
    AGL = L;
    const [h, ...R] = L,
      V = R.slice(0, agN()),
      EST = '<span class="est">estimado</span>';
    let ud = h.quando ? diaL(h.quando) : '';
    return card('agd', L.length > 3 ? 7 : 5.6, 'agenda', 'Agenda', (L.some(a => a.nivel) ? chipV(d) : '') + (R.length > V.length ? `<span class="est" ${dc(R.slice(V.length).map(a => a.titulo + (a.quando ? ', ' + (a.lg ? dm(a.quando) : a.nivel ? dia(a.quando) + ', perto de ' + hm(a.quando) : hora(a.quando)) : '')).join('\n'))}>mais ${R.length - V.length}</span>` : ''), `<div class="ax ${V.length ? '' : 'so'}"><div class="ax-h ${h.u ? 'ur' : ''}" ${h.dc}><div class="tt"><span class="bl">${ic(AGI[h.icone] || 'agenda')}</span>${oqT(h.titulo)}</div>${h.ef}<div class="n">${h.quando ? emD(h) : semD(d)?.[1] || 'sem data'}</div><p class="qd">${h.quando ? `${x(diaL(h.quando))}${hmA(h)}` : ''}${h.nivel ? ' ' + EST : ''}</p>${h.acao ? `<span class="fz">${x(h.acao)}</span>` : ''}</div>${V.length ? `<div class="ax-l">${V.map((a, i) => {
      const g = a.quando ? diaL(a.quando) : 'Sem data',
        m = g !== (i ? ud : '');
      ud = g;
      return `<div class="${m && i ? 'nd' : ''} ${a.u ? 'ur' : ''}" ${a.dc}><b class="dl">${m ? x(g) : ''}</b><span class="hr">${!a.quando ? '' : !a.nivel ? hm(a.quando) : a.quando - ag < 864e5 ? '~' + hm(a.quando) : a.lg ? '<i class="ap">previsto</i>' : `<i class="ap">previsto</i><i class="ex">${hm(a.quando)}</i>`}</span>${ic(AGI[a.icone] || 'agenda')}<span class="ti e">${x(a.titulo)}</span>${a.ef || '<span></span>'}${a.acao ? `<span class="fz">${x(a.acao.split(' ')[0])}</span>` : a.nivel ? EST : ''}</div>`;
    }).join('')}</div>` : ''}</div>`, 'passos');
  };
  const subida = (p, m, L, w, h) => {
    const ag = Date.now(),
      nv = p.tn + p.tx / (p.tnx || 1e18),
      pv = m.prev,
      fut = pv ? Math.max(36e5, pv[2] - ag) : 0,
      ini = ag - lim(pv ? fut * .75 : 864e5, 216e5, 864e5);
    let V = L.filter(a => a[0] >= ini && a[1] <= nv + .01);
    const t0 = V.length ? Math.max(ini, V[0][0]) : ag - (pv ? fut * .12 : 36e5),
      t1 = pv ? Math.max(pv[2], ag + 36e5) + (pv[2] - t0) * .015 : ag + (ag - t0) * .12,
      lo = Math.min(nv, V[0]?.[1] ?? nv),
      hi = Math.max(m.alvo, nv + 1),
      b0 = h - 16,
      a0 = 17;
    const X = t => r1((t - t0) / (t1 - t0) * w),
      b = lo === nv ? b0 - 12 : b0 - 6,
      Y = n => r1(b - (n - lo) / (hi - lo || 1) * (b - a0)),
      xa = X(ag),
      ya = Y(nv),
      pts = [...V.map(a => [X(a[0]), Y(a[1])]), [xa, ya]],
      ln = pts.map(a => a.join(' ')).join('L');
    let gr = '',
      ult = -99;
    const ph = t1 - t0 > 216e6 ? 24 : t1 - t0 > 108e6 ? 12 : t1 - t0 > 54e6 ? 6 : t1 - t0 > 216e5 ? 3 : 1,
      d = new Date(t0);
    d.setMinutes(0, 0, 0);
    for (let t = d.getTime(); t < t1; t += 36e5) {
      const hh = new Date(t).getHours();
      if (t < t0 || hh % ph) continue;
      const k = X(t),
        r = hh ? hh + 'h' : t - Date.now() > 5184e5 ? new Date(t).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit'
        }) : dia(t).split(' ')[0];
      if (k < 14 || k > w - 16 || k - ult < 34) continue;
      ult = k;
      gr += `<path d="M${k} ${hh ? b0 - 3 : a0}V${b0}" stroke="var(--p-linha)" ${hh ? '' : 'stroke-dasharray="2 3"'}/><text x="${k}" y="${h - 3}" text-anchor="middle">${r}</text>`;
    }
    const est = [[.1, .32], [.23, .42], [.34, .22], [.47, .3], [.58, .2], [.71, .45], [.83, .22], [.93, .5]].map(a => `<path d="M${Math.round(a[0] * w)} ${Math.round(a[1] * h)}h2v2h-2z"/>`).join('');
    let f = '';
    if (pv) {
      const c = X(pv[0]),
        e = X(pv[1]),
        z = X(pv[2]);
      f = `<path d="M${xa} ${ya}L${c} ${a0}H${z}Z" fill="var(--p-ok)" opacity=".16"/><path d="M${xa} ${ya}${m.q && m.q[0] < pv[1] ? `L${X(m.q[0])} ${Y(Math.min(m.q[1], m.alvo))}` : ''}L${e} ${a0}" stroke="var(--p-ok)" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M${e} ${a0}v-15h10l-2.5 3.500 2.500 3.500h-8v8z" fill="var(--p-ok)"/>`;
    }
    const tx = (p.tn > m.alvo ? `Nível ${pt(p.tn)}\nMeta ${pt(m.alvo)} alcançada` : `Nível ${pt(p.tn)} de ${pt(m.alvo)}`) + (V.length ? `\n${hora(V[0][0])}: Nv ${pt(Math.floor(V[0][1]))}` : '') + (pv ? `\nChegada: ${hora(pv[1])}` : '');
    return `<div class="me-g" data-k="me-g" ${dc(tx)}><svg class="cv" aria-hidden="true"><g fill="var(--p-dim)" opacity=".35">${est}</g>${gr}<path d="M0 ${b0}H${w}" stroke="var(--p-linha)"/><path d="M0 ${a0}H${w}" stroke="var(--p-ok)" stroke-dasharray="2 4" opacity=".55"/><text x="0" y="${a0 - 5}">Nv ${pt(m.alvo)}</text>${f}<path d="M${pts[0][0]} ${b0}L${ln}V${b0}Z" fill="var(--p-xp)" opacity=".2"/><path d="M${ln}" fill="none" stroke="var(--p-xp)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${xa}" cy="${ya}" r="4" fill="var(--p-txt)"/></svg>${p.pk ? `<span class="eu" style="left:${lim(xa, 20, w - 20)}px;top:${lim(ya - 6, 42, h)}px">${pk(p.pk, 42, 'vivo')}</span>` : ''}</div>`;
  };
  const ritmo = (L, xh, cn, w, h) => {
    const ag = Date.now();
    let B = [];
    for (let i = 1; i < L.length; i++) if (L[i][2] > 0) B.push([L[i - 1][0], L[i][0], L[i][2], L[i][3]]);
    if (L.length && xh && !mistG) B.push([L[L.length - 1][0], ag, xh, cn]);
    B = B.filter(b => b[1] > ag - 864e5 && b[1] - b[0] > 6e4);
    if (B.length < 2) return '<div class="ri-vz">O gráfico aparece<br>na próxima leitura</div>';
    const t0 = Math.max(B[0][0], ag - 864e5),
      mx = Math.max(...B.map(b => b[2])),
      W = t => (t - t0) / (ag - t0) * w,
      G = [];
    for (const b of B) {
      const u = G[G.length - 1];
      u && u.c === b[3] ? u.b.push(b) : G.push({
        c: b[3],
        b: [b]
      });
    }
    return G.map(s => {
      const a = Math.max(t0, s.b[0][0]),
        z = s.b[s.b.length - 1][1],
        l = W(a),
        wd = Math.max(2, W(z) - l - 2),
        alt = Math.max(...s.b.map(b => b[2])) / mx,
        hb = h - 26,
        v = s.b.map(b => b[2]);
      return `<span ${dc(`${s.c || 'Caça'}: ${g(s.b.reduce((t, b) => t + b[2] * (b[1] - Math.max(b[0], a)), 0) / s.b.reduce((t, b) => t + b[1] - Math.max(b[0], a), 0))} de XP por hora\nMédia de ${hora(a)} a ${z > ag - 6e4 ? 'agora' : hm(z)}`)} style="left:${r1(l)}px;width:${r1(wd)}px">${wd >= 20 && s.c ? `<span style="position:absolute;left:0;right:0;bottom:${Math.round(alt * hb) + 25}px">${pk(s.c, 24)}</span>` : ''}${Array.from({
        length: Math.max(1, Math.round(wd / 9))
      }, (_, i, n = Math.max(1, Math.round(wd / 9))) => {
        const e = a + (z - a) * i / n,
          f = a + (z - a) * (i + 1) / n;
        let t = 0,
          k = 0;
        for (const b of s.b) {
          const o = Math.min(b[1], f) - Math.max(b[0], e);
          if (o > 0) {
            t += o;
            k += o * b[2];
          }
        }
        return `<i style="flex:1 1 0;height:${Math.max(2, Math.round((t ? k / t : 0) / mx * hb))}px"></i>`;
      }).join('')}</span>`;
    }).join('');
  };
  const poeV = (e, k, v) => {
    if (e && e.style.getPropertyValue(k) !== v) v ? e.style.setProperty(k, v) : e.style.removeProperty(k);
  };
  const medir = (s, w, h) => {
    const e = host && q(s, host);
    return [e?.clientWidth || w, e?.clientHeight || h];
  };
  const passoIc = t => /prey|tipo do dia/i.test(t) ? 'girar' : /token|raid|boss/i.test(t) ? 'ficha' : /sacrif/i.test(t) ? 'osso' : /evento|xp/i.test(t) ? 'raio' : /test/i.test(t) ? 'teste' : /nv \d/i.test(t) ? 'meta' : 'agenda';
  const AVD = {},
    firme = (k, v) => {
      const a = AVD[k];
      if (!a || a[0] !== v) AVD[k] = [v, Date.now()];
      return !!v && Date.now() - AVD[k][1] > 2e4;
    };
  const BXN = {
      vip: 'o VIP',
      boostXp: 'o XP Boost',
      guildBoost: 'o Boost da Guild',
      sacrificio: 'o Sacrifício',
      guild: 'o bônus do ranking da guild',
      raid: 'o bônus da Raid',
      twitch: 'o bônus da Twitch',
      kick: 'o bônus da Kick',
      evento: 'o evento'
    },
    bxV = () => Math.round((1 + bxT()) * 1e3) / 1e3;
  const bxHist = conta => {
    if (!conta) return {
      H: []
    };
    const ag = Date.now(),
      v = bxV(),
      f = bxL().map(b => b.f).filter(i => BXN[i]),
      igual = (a, b) => Math.abs(a / b - 1) < .005;
    let s = le('pkp-bxm', null);
    if (s?.c !== conta) s = {
      c: conta,
      H: []
    };
    const antes = JSON.stringify(s),
      u = s.H[s.H.length - 1];
    if (u && igual(v, u.v)) {
      delete s.n;
      s.f = f;
      if (!(ag - s.visto < 3e4)) s.visto = ag;
    } else if (!s.n || !igual(v, s.n.v)) s.n = {
      v,
      t: ag
    };else if (ag - s.n.t >= 2e4) {
      const a = s.f || f;
      s.H = [...s.H, {
        t: s.n.t,
        v,
        h: !!u && s.n.t - s.visto < 36e4,
        sai: a.filter(i => !f.includes(i)),
        entra: f.filter(i => !a.includes(i))
      }].slice(-40);
      s.f = f;
      s.visto = ag;
      delete s.n;
    }
    if (JSON.stringify(s) !== antes) guarda('pkp-bxm', s);
    return s;
  };
  const bxSess = (s, ms) => {
    const ag = Date.now(),
      ini = ag - (ms || 0),
      H = s.H,
      v = H.length ? H[H.length - 1].v : 0;
    let soma = 0,
      tempo = 0,
      troca = null;
    H.forEach((a, i) => {
      const d = Math.min(ag, H[i + 1] ? H[i + 1].t : ag) - (i ? Math.max(ini, a.t) : ini);
      if (d <= 0) return;
      soma += a.v * d;
      tempo += d;
      if (i && a.t > ini && Math.abs(a.v / H[i - 1].v - 1) >= .02) troca = a;
    });
    return {
      v,
      troca,
      fat: troca && soma ? v * tempo / soma : 1
    };
  };
  const bxNota = t => {
    const n = a => a.map(i => BXN[i]).join(' e '),
      q = t.h ? ' às ' + hm(t.t) : '',
      z = t.sai.length && !t.entra.length ? n(t.sai) + (t.sai.length > 1 ? ' acabaram' : ' acabou') : t.entra.length && !t.sai.length ? n(t.entra) + (t.entra.length > 1 ? ' começaram' : ' começou') : 'os bônus mudaram';
    return z[0].toUpperCase() + z.slice(1) + q;
  };
  const agoraJ = (p, V, troca) => {
    const c = p.c,
      cn = (p.caca || '').split(' · ')[0],
      k = p.conta + '|' + p.pk + '|' + p.caca,
      ag = Date.now(),
      b = bxV();
    if (!c?.xpTreinador || !c.abates || !cn) return null;
    let a = le('pkp-agora', null),
      u = a?.L?.[a.L.length - 1];
    if (a?.k !== k || !u || c.xpTreinador < u[1] || ag - u[0] > 3e5) {
      a = {
        k,
        t: ag,
        L: []
      };
      u = null;
    }
    if (!u || ag - u[0] >= 3e4) {
      a.L = [...a.L, [ag, c.xpTreinador, c.abates, b]].filter(z => ag - z[0] < 63e4);
      guarda('pkp-agora', a);
    }
    const P = [...a.L, [ag, c.xpTreinador, c.abates, b]];
    let X = 0,
      A = 0,
      h = 0;
    for (let i = 1; i < P.length; i++) {
      const m = P[i - 1],
        n = P[i];
      if (m[3] && n[3] && Math.abs(n[3] / m[3] - 1) >= .005) continue;
      X += (n[1] - m[1]) * (V / (n[3] || m[3] || V));
      A += n[2] - m[2];
      h += n[0] - m[0];
    }
    h /= 36e5;
    if (h >= .05) return {
      xpTreinador: X / h,
      abates: Math.round(A / h)
    };
    if (troca) return null; // a última leitura guardada é do bônus antigo: fica a média da sessão já corrigida
    const l = HI.conta === p.conta ? (HI.L || []).filter(z => !z[4]).pop() : null;
    return l && l[2] > 0 && l[3] === cn && ag - l[0] < 15e5 && (!CA || CA.pk === p.pk) && c.ms > 15e5 ? {
      xpTreinador: l[2]
    } : null;
  };
  const ritmoAgora = (p, e) => {
    if (!p.c) return {
      r: null,
      sess: 0,
      xh: 0,
      troca: null
    };
    const m = bxSess(bxHist(p.conta), p.c.ms),
      r = e?.porHora10min || agoraJ(p, m.v || bxV(), m.troca),
      sess = (p.c.ms > 3e5 ? p.c.xpTreinador * 36e5 / p.c.ms : 0) * m.fat,
      xh = r?.xpTreinador || sess,
      k = p.conta + '|' + p.pk + '|' + p.caca,
      o = le('pkp-xh', null),
      ag = Date.now();
    if (xh && p.conta && (o?.k !== k || ag - o.t > 3e4)) guarda('pkp-xh', {
      k,
      v: xh,
      t: ag
    });
    return {
      r,
      sess,
      xh,
      troca: m.troca
    };
  };
  let semA = 0;
  const leTela = () => {
    const p = js(() => lerP()) || {},
      e = AMB.E ? js(() => E.estado()) : null,
      {
        r,
        sess,
        xh,
        troca
      } = ritmoAgora(p, e),
      _sa = bxT() > .005 && (semA = xh / (1 + bxT()), guarda('pkp-bx', [bxT(), Date.now()])),
      d = D && D.conta === p.conta ? dPk(D, p) : null,
      av = [],
      cn = (p.caca || '').split(' · ')[0];
    nivelAg = p.tn || nivelAg;
    cacaAg = cn;
    // vitórias por hora medidas na sessão; com dois algarismos, para o Bestiário não mudar a cada segundo
    abAg = p.c?.ms > 6e5 ? +(p.c.abates * 36e5 / p.c.ms).toPrecision(2) : 0;
    contaA = p.conta || contaA;
    ouEst = ouConta(p);
    gasA = gasG(p);
    av.push(...AV.avisos());
    if (firme('con', e && !e.conectado && false)) av.push('O leitor de eventos está sem conexão');
    if (e?.ultima && N(e.ultima) > 90) av.push('Sem combate há ' + dur(N(e.ultima) * 1e3));
    const u = le('pkp-rotina-ultima:' + quem(), null);
    if (u?.xpHora && e?.porHora10min && xh < u.xpHora * .8) av.push(`XP por hora caiu de ${g(u.xpHora)} para ${g(xh)}`);
    const lig = i => {
        const a = amJ({
          'auto-potion': 'pocao',
          'auto-revive': 'revive',
          'auto-voltar-hunt': 'voltarHunt'
        }[i]);
        return a ? a.trava || a.luz !== 'off' : q('#' + i)?.checked !== false;
      },
      b1 = null,
      b2 = null,
      des = [['auto-potion', 'poções'], ['auto-revive', 'revive'], ['auto-voltar-hunt', 'voltar à hunt']].filter(a => !lig(a[0]) && vontR()['j:' + a[0].slice(5)] !== false).map(a => a[1]);
    const bN = amJ('pokebola');
    if (!firme('des', p.c ? des.join() : '')) des.length = 0;
    if (des.length) av.push('Automação do jogo desligada: ' + des.join(', '));
    if (d && Date.now() - d.em > 9e6) av.push('Dados das ferramentas parados desde ' + hora(d.em));
    mistG = !r && (HI.conta === p.conta && HI.L || []).some(a => a[3] && cn && a[3] !== cn && a[0] > Date.now() - (p.c?.ms || 0) + 12e4);
    return {
      p,
      e,
      r,
      sess,
      xh,
      troca,
      d,
      av,
      des,
      b1,
      b2,
      cn,
      L: serie(p, xh),
      topo: av.length ? `<div class="av" role="status" data-k="av">${ic('aviso')}${av.map(a => `<span>${x(a)}</span>`).join('')}</div>` : ''
    };
  };
  const ERC = {};
  let PSS = {
      t: [],
      n: 0
    },
    PSSund = null,
    PSSm = null;
  const amJ = id => {
    const e = q(`[data-am-abrir="${id}"]`);
    return e && {
      luz: e.dataset.luz,
      trava: e.dataset.vip === '1',
      motivo: String(e.title || '').replace(/^[^:]*:\s*/, '').replace(/^pausad[ao]\s*[:(—-]?\s*/i, '').replace(/\)$/, '')
    };
  };
  const autoW = () => le('pkp-w-estado:' + quem(), null)?.automation;
  const huntJ = () => !!q('.tr-ativo.vip') && q('[data-am-abrir="melhorHunt"]')?.dataset.luz === 'on' && (G().foco || 'xp') === ((autoW()?.huntAuto?.por || 'xp') === 'xp' ? 'xp' : 'ouro');
  // Repor itens ligado, mas a lista e os limites dele não aparecem na página: não dá para dizer se este item será comprado.
  const repT = () => q('[data-am-abrir="compras"]')?.dataset.luz === 'on' && !autoW()?.reposicao?.on;
  const doJogo = (p, nome, tem) => {
    if (q('[data-am-abrir="compras"]')?.dataset.luz !== 'on') return;
    const R = autoW()?.reposicao;
    if (!R?.on || N(T(q('#tr-gold'))) <= (+R.piso || 0)) return;
    for (const [k, v] of Object.entries(R.itens || {})) {
      const [t, id] = k.split(':'),
        n = t === 'ball' ? ['Poke Ball', 'Great Ball', 'Super Ball', 'Ultra Ball'][id - 1] : p.itens?.[id]?.[0];
      if (v.on && n === nome && (tem ?? 0) >= v.min / 2) return v;
    }
  };
  const passosC = ({
    p,
    d,
    cn,
    xh,
    b1,
    b2,
    des
  }) => {
    const L = [],
      ag = Date.now(),
      fo = G().foco || 'xp',
      hs = (p.c?.ms || 0) / 36e5,
      mc = minhaC(),
      conta = p.conta || contaA;
    const add = (id, nota, t, ganho, custo, botao, attr, extra) => L.push({
      id,
      nota,
      t,
      ganho,
      custo,
      botao,
      attr,
      ...extra
    });
    const guia = (tipo, dados) => `data-p="passoVer" data-a="${x(JSON.stringify([tipo, dados]))}"`;
    const GRP = {
      bolas: ['#auto-ball-opts', /ball$/i],
      pocoes: ['#auto-potion-opts', /potion$/i],
      revives: ['#auto-revive-opts', /revive$/i]
    };
    const chips = grupo => {
      const [sel, re] = GRP[grupo],
        V = [...document.querySelectorAll(sel + ' .auto-chip')];
      return V.length ? V.map(b => ({
        n: (b.title || '').split(' — ')[0].trim(),
        q: N(T(q('.q', b))),
        on: b.classList.contains('on')
      })) : CHP().filter(c => re.test(c.n));
    };
    const parou = {};
    for (const id of ['pocao', 'revive', 'voltarHunt']) {
      const a = amJ(id);
      if (a?.luz !== 'pausa') continue;
      const m = a.motivo.toLowerCase();
      if (/sem po[cç]|sem itens de cura/.test(m)) parou.pocoes ??= a.motivo;else if (/sem revive/.test(m)) parou.revives = a.motivo;
    }
    const coberto = {};
    if (conta) {
      const ouro = N(T(q('#tr-gold'))),
        disp = Math.max(0, ouro - (+G().reserva || 0)),
        F = [],
        DV = [],
        SEM = [];
      for (const grupo of ['pocoes', 'revives', 'bolas']) {
        const pa = parou[grupo];
        if (!pa && (coberto[grupo] || hs <= .2)) continue;
        const ch = chips(grupo),
          uso = hs > .2 ? Object.entries(p[grupo] || {}).map(([k, v]) => ({
            n: p.itens?.[k]?.[0],
            preco: p.itens?.[k]?.[1],
            v
          })).filter(u => u.n && u.v > 0).sort((a, b) => b.v - a.v) : [];
        const S = ch.filter(c => c.on || uso.some(u => u.n === c.n)),
          tem = S.reduce((a, c) => a + c.q, 0),
          taxa = gasA?.g ? uso.reduce((a, u) => a + (gasA.g[u.n] || 0), 0) || 1e-9 : uso.reduce((a, u) => a + u.v, 0) / hs,
          h = pa ? 0 : tem / taxa,
          it = uso.find(u => S.some(c => c.n === u.n)) || uso[0];
        if (!S.length || !it?.preco) {
          if (pa && disp >= (grupo === 'revives' ? 600 : 50)) SEM.push(grupo);
          continue;
        }
        if (!pa && doJogo(p, it.n, ch.find(c => c.n === it.n)?.q)) continue;
        if (!pa && repT()) {
          if (h < 2) DV.push([it.n, h]);
          continue;
        }
        if (pa || h < 2) F.push({
          grupo,
          nome: it.n,
          preco: it.preco,
          taxa,
          tem,
          h,
          antes: ch.find(c => c.n === it.n)?.q || 0,
          nomes: S.map(c => c.n)
        });
      }
      const qt = (a, H) => Math.min(9999, Math.max(0, Math.ceil((a.taxa * H - a.tem) / 10) * 10)),
        custo = H => F.reduce((s, a) => s + qt(a, H) * a.preco, 0);
      let H = Math.max(8, Math.ceil((h9(Date.now()) - Date.now()) / 36e5 * 2.5) / 2);
      while (H > .5 && custo(H) > disp) H -= .5;
      const paga = F.length > 0 && custo(H) <= disp && custo(H) > 0,
        I = paga ? F.filter(a => qt(a, H) > 0) : [],
        motivo = Object.values(parou)[0];
      const jun = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a.at(-1) : a[0],
        NG = {
          pocoes: 'poções',
          revives: 'revives',
          bolas: 'bolas'
        };
      if (DV.length) {
        const h = Math.min(...DV.map(a => a[1]));
        add('estoque:repor:' + DV.map(a => a[0]).join(), 95 - h * 10, `${jun(DV.map(a => a[0]))} ${h < 1 / 60 ? DV.length > 1 ? 'acabaram' : 'acabou' : `${DV.length > 1 ? 'acabam' : 'acaba'} em ${dur(h * 36e5)}`}`, 'veja se o Repor itens do jogo compra', '', '', '', {
          dica: 'O Repor itens do jogo está ligado, mas a lista dele não aparece nesta tela.\nConfira em Automações > Repor itens se este item está marcado.'
        });
      }
      if (motivo || I.length) {
        const h = I.length ? Math.min(...F.map(a => a.h)) : 0,
          depois = I.length ? Math.min(...F.map(a => (a.tem + qt(a, H)) / a.taxa)) : 0;
        const itens = [...I.map(a => ({
          grupo: a.grupo,
          nome: a.nome,
          qtd: qt(a, H),
          alvo: a.antes + qt(a, H)
        })), ...SEM.map(grupo => ({
          grupo
        }))];
        if (itens.length) add((motivo ? 'pausa:' : 'estoque:') + itens.map(a => a.grupo).join(), motivo ? 200 : 100 - h * 10, `Comprar ${jun(itens.map(a => a.nome || NG[a.grupo]))}`, motivo ? `a caça parou: ${motivo}` : h < 1 / 60 ? 'acabou: a caça está parada ou sem captura' : `acaba em ${dur(h * 36e5)}; comprando, dura ${dec(Math.floor(depois * 2) / 2)} h`, I.length ? `${I.map(a => `${pt(qt(a, H))} ${a.nome}`).join(' + ')} = ${g(custo(H))} de ouro (você tem ${g(ouro)})` : `na loja do jogo; você tem ${g(ouro)} de ouro`, 'Mostrar onde', guia('loja', itens), {
          itens: F.flatMap(a => a.nomes),
          dica: I.length ? (gasA?.g ? 'Estimado pelo uso da última hora, para durar até as 9h.' : 'Estimado pelo uso médio desta sessão.') + '\nA compra é sua: o painel só mostra onde clicar.' : undefined
        });
      }
    }
    {
      const C = [],
        nom = {
          'poções': ['auto-potion', 'Usar Poções', 'pocoes', 'pocao'],
          'revive': ['auto-revive', 'Usar Revive', 'revives', 'revive'],
          'voltar à hunt': ['auto-voltar-hunt', 'Voltar à hunt', null, 'voltarHunt']
        };
      const tem = gr => !gr || chips(gr).some(c => c.q);
      for (const n of des || []) {
        const a = nom[n];
        if (!a) continue;
        const nv = amJ(a[3]),
          cx = q('#' + a[0]);
        if ((nv ? nv.luz === 'off' && !nv.trava : cx && !cx.disabled) && tem(a[2])) C.push(nv ? [a[3], {
          'auto-potion': 'Poção',
          'auto-revive': 'Revive',
          'auto-voltar-hunt': 'Voltar à hunt'
        }[a[0]]] : [a[0], a[1]]);
      }
      const bN = amJ('pokebola'),
        sp = q('#auto-ball-sem-parar'),
        bolas = Object.values(p.bolas || {}).reduce((a, v) => a + v, 0);
      if ((bN ? bN.luz === 'off' && !bN.trava : sp && !sp.disabled && !sp.checked && !q('#auto-ball-captura')?.checked) && q('.tr-ativo.vip') && !b1?.ligada && !b2?.ligada && vontB()?.on !== false && firme('pssb', p.conta) && !bolas && !p.c?.capturas && hs >= 1 / 6 && (p.c?.abates || 0) >= 100 && tem('bolas')) C.push(bN ? ['pokebola', 'Pokebola'] : ['auto-ball-sem-parar', 'Lançar sem Parar']);
      if (C.length) {
        const bola = C.some(a => /ball|pokebola/.test(a[0])),
          nova = !!amJ(C[0][0]);
        add('auto:' + C.map(a => a[0]).join(), 90, `${nova ? 'Ligar' : 'Marcar'} ${C.map(a => a[1]).join(' e ')}`, bola ? `${pt(p.c.abates)} abates na sessão e nenhuma bola lançada` : 'a caça não para quando o pokémon cai', bola ? 'grátis: usa as bolas que você já tem' : 'grátis: usa o que está na mochila', 'Mostrar onde', guia('auto', C.map(a => [a[0], a[1]])), {
          auto: 1
        });
      }
    }
    if (vipJ('passe') !== 'on' && q('#btn-passe.tem-premio')) add('passe', 40, 'Pegar o prêmio do Passe', '1 prêmio de hoje', 'grátis, menos de 1 min', 'Mostrar onde', guia('passe', 0));
    if (conta && fo === 'xp') {
      const S = le('pkp-sac-fim', {}),
        b = fimB().find(b => b[3] === 'sacrificio');
      if (b && S[conta]?.[0] !== b[0]) {
        S[conta] = [b[0], b[2]];
        guarda('pkp-sac-fim', S);
      }
      const [t, pc1] = b ? [b[0], b[2]] : S[conta] || [];
      if (t && t - ag < 36e5 && ag - t < 864e5 && !(t > ag && !b)) add('sac:' + new Date(t).toDateString(), 60, t > ag ? 'Renovar o Sacrifício' : 'Refazer o Sacrifício', t > ag ? `mantém +${pc1}% de XP; acaba em ${dur(t - ag)}` : `volta a dar +${pc1}% de XP; acabou há ${dur(ag - t)}`, 'o jogo mostra o custo antes de resgatar', 'Mostrar onde', guia('sac', 0), {
        sac: 1
      });
    }
    const fraco = p.pn && p.pn < p.tn * .7 && p.tn - p.pn >= 10,
      [fN, fV] = fraco && [...document.querySelectorAll('.eq-linha')].map(l => /^(.*?)\s*Nv\s*([\d.]+)/.exec(T(q('.pl-nome,.ativo-nome', l)))).filter(Boolean).map(z => [AMB.__nomePk(z[1]), N(z[2])]).filter(([n, v]) => n !== p.pk && v >= Math.max(p.pn * 1.5, p.pn + 10) && v <= p.tn + 5).sort((a, b) => b[1] - a[1])[0] || [],
      fT = `${p.pk} é Nv ${pt(p.pn)} e você, Nv ${pt(p.tn)}`;
    if (fN) add('fraco', 97, `Troque para o ${fN}: ${p.pk} está fraco`, fT, `grátis; ${fN} é Nv ${pt(fV)}: clique nele na sua Equipe`, '', '', {
      av: 1,
      pk: fN,
      dica: `${p.pk} está fraco\n${fN} tem nível bem mais alto e deve caçar melhor.\nSó um pokémon da equipe luta por vez.`
    });
    const com = p.tn < 150 || fraco,
      a0 = fo === 'xp' && mc && mc.pk === p.pk ? mc.rota.find(f => f[8] > ag) : null,
      onde = h => guia('mapa', {
        nome: h[0],
        regiao: mc.reg[h[1]]
      });
    if (a0 && com && !cn && !huntJ()) add('caca:' + a0[0] + a0[2], fraco ? 96 : 90, fraco ? fN ? `Ou cace ${a0[0]} com o ${p.pk}` : `${p.pk} está fraco: cace ${a0[0]}` : `Comece caçando ${a0[0]}`, fraco ? fT : `${g(a0[5] * 1e4)} de XP por hora (estimado)`, `grátis; Nv ${pt(a0[2])}, ${RG[mc.reg[a0[1]]] || mc.reg[a0[1]]}; ${a0[12] ? 'ele sobe rápido ali' : `fique até o Nv ${pt(a0[4])}`}`, 'Mostrar onde', onde(a0), {
      caca: 1,
      pk: a0[0],
      ini: 'começar',
      ...(fraco ? {
        av: 1,
        dica: `${fT}\n${a0[0]}: ${g(a0[5] * 1e4)} de XP por hora (estimado).\nEle ganha o mesmo XP que você, então alcança o seu nível aos poucos.`
      } : {})
    });
    const nvC = NR((/n[ií]vel\s*([\d.]+)/i.exec(p.caca || '') || [])[1] || ''),
      col = fo === 'ouro' ? 4 : 3;
    if (mc && cn && (fo === 'xp' || fo === 'ouro') && mc.pk === p.pk && !huntJ()) {
      const at = mc.L.find(h => h[0] === cn && h[2] === nvC && mc.reg[h[1]] !== 'outland'),
        mb = a0 ? mc.L.find(h => h[0] === a0[0] && h[1] === a0[1] && h[2] === a0[2]) : mc.L.filter(h => h[2] <= p.tn && mc.reg[h[1]] !== 'outland' && h[col]).sort((a, b) => b[col] - a[col])[0];
      const risco = !!at?.[8] && !at[col],
        ref = risco ? col === 3 && xh ? xh / 1e4 : 0 : at?.[col] && Math.max(at[col], col === 3 && xh ? xh / 1e4 : 0);
      if (mb?.[col] && (ref ? mb[col] >= ref * 1.1 : risco)) {
        const gn = ref ? Math.round((mb[col] / ref - 1) * 100) : 0;
        add('caca:' + mb[0] + mb[2], fraco ? 96 : risco ? 85 : 50 + Math.min(gn, 30), fraco ? fN ? `Ou cace ${mb[0]} com o ${p.pk}` : `${p.pk} está fraco: cace ${mb[0]}` : `Caçar ${mb[0]} em vez de ${cn}`, fraco ? `${fT}${risco ? `; pode desmaiar em ${cn} (estimado)` : ''}` : risco ? `Pode desmaiar em ${cn} (estimado)` : `${gn > 300 ? 'mais de 4x' : '+' + gn + '%'} de ${fo === 'ouro' ? 'ouro' : 'XP'} por hora (estimado)`, `grátis; Nv ${pt(mb[2])}, ${RG[mc.reg[mb[1]]] || mc.reg[mb[1]]}${a0 && com ? a0[12] ? '; ele sobe rápido ali' : `; fique até o Nv ${pt(a0[4])}` : ''}`, 'Mostrar onde', guia('mapa', {
          nome: mb[0],
          regiao: mc.reg[mb[1]]
        }), {
          caca: 1,
          pk: mb[0],
          de: cn,
          ...(risco || fraco ? {
            av: 1
          } : {}),
          ...(a0 && com ? {
            ini: 'trocar'
          } : {}),
          dica: `Teste 5 minutos e compare o ${fo === 'ouro' ? 'ouro' : 'XP'} por hora.`
        });
      }
    }
    if (fraco && !fN && !huntJ() && !L.some(a => a.id.startsWith('caca:')) && a0 && cn) add('fraco', 96, `${p.pk} está fraco: ${a0[0] === cn ? `fique em ${cn}` : `cace ${a0[0]}`}`, fT, a0[0] === cn ? 'grátis; é a melhor caça segura para ele' : 'grátis; é a caça segura para ele', 'Mostrar onde', onde(a0), {
      av: 1,
      caca: 1,
      pk: a0[0]
    });
    {
      const c = fo === 'xp' && compraD(p),
        tenho = b => b.preco <= N(T(q(b.moeda === 'gemas' ? '#tr-gemas' : '#tr-gold'))),
        e = c ? eqM(d, p, metaN(d, p)) : null,
        B = c ? c.L.filter(a => a.s >= 10 && tenho(a) && venceE(d, p, c, a, e)) : [],
        R = B.some(a => a.moeda === 'gemas') ? B.filter(a => a.moeda === 'gemas') : B,
        mg = Math.max(...R.map(a => a.s)),
        a = R.filter(a => a.s >= mg - 5).sort((a, b) => a.preco - b.preco)[0];
      if (a) {
        const ge = a.moeda === 'gemas',
          f = a.preco - N(T(q(ge ? '#tr-gemas' : '#tr-gold')));
        const O = ge ? (c.T || c.L).filter(b => b.moeda === 'ouro' && b.s >= 10 && b.golpe <= 40 && tenho(b) && venceE(d, p, c, b, e)) : [],
          mo = Math.max(...O.map(b => b.s)),
          ouA = O.filter(b => b.s >= mo - 5).sort((a, b) => a.preco - b.preco)[0];
        const alvo = metaN(d, p)?.alvo,
          fimC = +(Object.keys(a.cam || {}).at(-1) || 0);
        const ch = (b, nv) => chegaE(d, p, c, b, nv, e),
          qd = qdC,
          df = dfC,
          ref = e ? e[0] : c.de,
          falta = semE(d, p);
        const tA = ch(a, alvo),
          tF = fimC > (alvo || 0) ? ch(a, fimC) : null,
          tM = [tA, tF].filter(z => z && z.dif >= 864e5),
          pct = `+${a.s}% de XP por hora até o Nv ${pt(fimC || c.tn)} (estimado)`,
          gan = tM[0] ? `Nv ${pt(tM[0].nv)} ${df(tM[0].dif)} (estimado)` : pct;
        const NVt = [[alvo, tA], [fimC, tF]].filter(z => z[1]),
          cel = (b, nv) => {
            const z = ch(b, nv),
              t = z && df(z.dif),
              k = t.lastIndexOf(' mais ');
            return `<div><b class="${!t ? '' : z.dif > 0 ? 'ok' : 'ct-n'}">${t ? t.slice(0, k) : 'quase igual'}</b><small>${t ? t.slice(k + 1) + ', ' : ''}${qd(z.novo)}</small></div>`;
          };
        const op = b => {
          const gm = b.moeda === 'gemas',
            t = N(T(q(gm ? '#tr-gemas' : '#tr-gold'))),
            f = b.preco - t,
            v = n => gm ? pt(n) : g(n);
          return `<div class="cq ${gm ? 'gm' : 'ou'}" ${dc(`${b.nome} Nv ${pt(b.nivel)}\n+${b.s}% de XP por hora até o Nv ${pt(fimC || c.tn)}\nMaior golpe que leva: ${b.golpe}% da vida`)}><div class="cq-p"><img src="${gm ? '/img/moeda-gema.png' : '/assets/site/assets/ui/moeda-ouro.png'}" alt=""><div><b>${v(b.preco)} ${gm ? 'gemas' : 'ouro'}</b><small class="${f > 0 ? 'ct-n' : 'ok'}">${f > 0 ? `faltam ${v(f)}` : 'dá para comprar'}</small></div></div>${NVt.length ? NVt.map(z => cel(b, z[0])).join('') : `<div><b class="ok">+${b.s}%</b><small>de XP por hora</small></div>`}</div>`;
        };
        const nvL = (tM[0] || NVt[0]?.[1])?.nv,
          linha = (b, i) => {
            const gm = b.moeda === 'gemas',
              f = b.preco - N(T(q(gm ? '#tr-gemas' : '#tr-gold'))),
              v = n => gm ? pt(n) + ' gemas' : g(n) + ' ouro',
              z = nvL && ch(b, nvL),
              dt = z && df(z.dif),
              quando = !nvL ? `+${b.s}% de XP por hora` : !dt ? 'quase o mesmo prazo' : (b.nome === a.nome ? 'chega ~' : '~') + dt.replace(' mais cedo', ' antes').replace(' mais tarde', ' depois') + (e ? ' que o ' + e[0] : '');
            return `<span class="po"><span class="pc-ou">${i ? 'ou' : ''}</span><b class="pc ${gm ? 'gm' : 'ou'}"><img src="${gm ? '/img/moeda-gema.png' : '/assets/site/assets/ui/moeda-ouro.png'}" alt="">${v(b.preco)}</b><span>${b.nome === a.nome ? '' : x(b.nome) + ': '}${quando}</span><em class="pc-t ${f > 0 ? 'falta' : 'tem'}">${f > 0 ? 'faltam ' + v(f) : 'dá para comprar'}</em></span>`;
          };
        if (tM[0] || !NVt.length) add('compra:' + a.nome, 45 + Math.min(a.s, 30), e ? `${a.nome} passa do seu ${e[0]}` : `Trocar ${c.de} por ${a.nome}`, gan, `${ge ? pt(a.preco) + ' gemas' : g(a.preco) + ' de ouro'}${f > 0 ? `; faltam ${ge ? pt(f) : g(f)}` : ''}`, 'Ver opções', 'data-p="irCacas"', {
          um: `<div class="cqs" style="--n:${NVt.length || 1}">${NVt.length ? `<div class="cq-c"><span>Se comprar agora</span>${NVt.map(z => `<span><b>${z[1] === tA ? 'Meta, ' : ''}Nv ${pt(z[0])}</b><small>${e ? 'com o ' + x(e[0]) : 'sem trocar'}, ${qd(z[1].antes)}</small></span>`).join('')}</div>` : ''}${op(a)}${ouA ? op(ouA) : ''}</div>`,
          ops: linha(a, 0) + (ouA ? linha(ouA, 1) : ''),
          sub: nvL ? (nvL === alvo ? 'meta ' : '') + 'Nv ' + pt(nvL) : '',
          pk: a.nome,
          de: ref,
          dica: `${a.nome} Nv ${pt(a.nivel)} no lugar do ${ref}\n${e ? `Comparado com o ${e[0]}, o mais rápido que você já tem\n` : ''}Tempo estimado para a compra feita agora.${falta.length ? `\nAinda sem conta para: ${falta.join(', ')}. Compare antes de comprar.` : ''}\nA compra é sua: o painel só mostra o anúncio.`
        });
      }
    }
    const time = nivs();
    const nao = le('pkp-passos-nao', {})[conta] || [],
      V = L.filter(a => !nao.includes(a.id) && !(olN(p) && /^(compra|caca):/.test(a.id))).sort((a, b) => b.nota - a.nota),
      Tp = V.slice(0, 3);
    const und = PSSund && PSSund.conta === conta && ag < PSSund.ate ? `<p class="pss-u" role="status">Passo dispensado <button type="button" data-p="passoVolta">Desfazer</button></p>` : '';
    const IC1 = {
        pausa: 'pocao',
        estoque: 'bolsa',
        auto: 'engre',
        passe: 'estrela',
        sac: 'tempo'
      },
      li = (a, i) => `<li data-k="ps-${i}" ${a.ops ? 'class="op"' : ''} ${a.dica ? dc(a.dica) : ''}><b class="pss-n">${i + 1}</b>${a.pk ? pk(a.pk, Tp.length < 3 ? 52 : 36) : `<span class="pss-i">${ic(IC1[a.id.split(':')[0]] || 'rota')}</span>`}<div class="pss-t"><b>${x(a.t)}${a.sub ? ` <small>${a.sub}</small>` : ''}</b>${a.ops || `<p><span class="ok" ${a.av || /^(pausa|estoque):/.test(a.id) ? 'style="color:var(--p-av)"' : ''}>${x(a.ganho)}</span><span>${x(a.custo)}</span></p>`}</div>${a.botao ? `<button type="button" class="pss-b" ${a.attr}>${a.botao}</button>` : '<span></span>'}<button type="button" class="pss-x" data-p="passoNao" data-a="${x(a.id)}" aria-label="Dispensar: ${x(a.t)}" title="Não mostrar este passo">×</button></li>`;
    const um = a => `<div class="pss-1" data-k="ps-0" ${a.dica ? dc(a.dica) : ''}><div class="pss-p">${a.pk ? `${a.de ? `<span class="ant">${pk(a.de, 52)}</span><span class="pss-s" aria-hidden="true">→</span>` : ''}<span class="nov">${pk(a.pk, 84, 'vivo')}</span>` : `<span class="nov">${ic(IC1[a.id.split(':')[0]] || 'rota')}</span>`}</div><div class="pss-t ${a.um ? 'larg' : ''}"><b>${x(a.t)}</b>${a.um || `<p class="gr ${a.av || /^(pausa|estoque):/.test(a.id) ? 'av1' : ''}">${x(a.ganho)}</p><p>${x(a.custo)}</p>`}<div class="pss-a">${a.botao ? `<button type="button" class="pss-b" ${a.attr}>${a.botao}</button>` : ''}<button type="button" class="pss-x" data-p="passoNao" data-a="${x(a.id)}" aria-label="Dispensar: ${x(a.t)}" title="Não mostrar este passo">×</button></div></div></div>`;
    if (Tp.length === 1) return {
      t: Tp,
      n: 1,
      p: 6.5,
      h: `<section class="c pss" data-k="pss"><h4>${ic('rota')}O que melhorar agora${und}${!q('.tr-ativo.vip')&&Tp.some(a=>/^(pausa|estoque):/.test(a.id))?`<button type="button" class="aj" style="margin-left:auto" data-p="fora" aria-haspopup="dialog">${ic('tempo')}Vou sair</button>`:''}</h4>${um(Tp[0])}</section>`
    };
    return {
      t: Tp,
      n: Tp.length,
      p: 6.5,
      h: Tp.length ? `<section class="c pss" data-k="pss"><h4>${ic('rota')}O que melhorar agora${und || (V.length > 3 ? `<span>mais ${V.length - 3} depois</span>` : '')}${!q('.tr-ativo.vip')&&Tp.some(a=>/^(pausa|estoque):/.test(a.id))?`<button type="button" class="aj" style="margin-left:auto" data-p="fora" aria-haspopup="dialog">${ic('tempo')}Vou sair</button>`:''}</h4><ol class="pss-l n${Tp.length}">${Tp.map(li).join('')}</ol></section>` : und ? `<section class="pss-ok" data-k="pss">${und}</section>` : ''
    };
  };
  const passoRedo = () => {
    ant.h = '';
    setTimeout(passo, 0);
  };
  const geral = ({
    p,
    e,
    r,
    sess,
    xh,
    troca,
    d,
    av,
    des,
    cn,
    L,
    topo,
    b1,
    b2
  }, so) => {
    let pss = {
      t: [],
      n: 0,
      h: ''
    };
    try {
      if (!so) pss = passosC({
        p,
        d,
        cn,
        xh,
        b1,
        b2,
        des
      });
      delete ERC.passos;
    } catch (e) {
      ERC.passos = String(e?.message || e).slice(0, 120);
    }
    PSS = pss;
    if (!so) PSSm = {
      t: pss.t,
      conta: p.conta,
      em: Date.now(),
      alvo: metaN(d, p)?.alvo
    };
    const pAuto = pss.t.some(a => a.auto),
      pSac = pss.t.some(a => a.sac),
      pCaca = pss.t.some(a => a.caca),
      pItens = pss.t.find(a => a.itens)?.itens || [];
    if (pAuto) {
      const A2 = av.filter(a => !/^Automação do jogo desligada/.test(a));
      topo = A2.length ? `<div class="av" role="status" data-k="av">${ic('aviso')}${A2.map(a => `<span>${x(a)}</span>`).join('')}</div>` : '';
    }
    const ag = Date.now(),
      o = [topo],
      cd = (n, f) => {
        try {
          f();
          delete ERC[n];
        } catch (e) {
          ERC[n] = String(e?.message || e).slice(0, 120);
        }
      };
    let meta = null;
    cd('meta', () => {
      const mN = d && p.tn ? metaN(d, p) : null;
      if (mN) {
        const m = mN,
          pv = m.prev && m.prev.map(t => Math.max(t, Date.now() + 6e4)),
          [w, h] = medir('.me-g', 450, 120),
          tt = String(m.titulo || '').replace(/^Nv [\d.]+,?\s*/i, '') || m.titulo || '',
          pm = pv ? r1((pv[1] - pv[0]) / (pv[2] - pv[0] || 1) * 100) : 50;
        const bat = m.alvo <= p.tn,
          novato = p.tn < 150,
          ddm = t => new Date(t).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit'
          }),
          entre = v => ddm(v[0]) === ddm(v[2]) ? `entre ${hm(v[0])} e ${hm(v[2])}` : `entre ${ddm(v[0])} e ${ddm(v[2])}`;
        meta = {
          p: 7.2,
          linha: !pv && !bat && !MED && `<div class="me-l" data-k="me-l">${ic('meta')}<b class="e" ${dcL(d)}>${/^(Nível|Nv) [\d.]+$/i.test(tt) ? 'Nível' : x(tt.charAt(0).toUpperCase() + tt.slice(1))}</b>${chipV(d)}<span>${pt(p.tn)}</span><button type="button" class="med" data-p="metaAb" aria-expanded="false" aria-label="Mudar a meta de nível" title="Mudar a meta">${p.tn > m.alvo ? 'meta' : 'de'} ${pt(m.alvo)}${ic('lapis')}</button><span class="d">${m.alvo > p.tn ? m.alvo - p.tn === 1 ? 'falta 1 nível' : `faltam ${pt(m.alvo - p.tn)} níveis` : 'meta alcançada'}</span>${semD(d) ? `<span class="d me-sd" ${dc(`Quando você chega na meta\n${semD(d)[2]}`)}>${semD(d)[0]}</span>` : ''}${G().parc && !JN ? `<button type="button" class="bt" data-p="perg">Continuar perguntas</button>` : ''}</div>`,
          h: `<section class="c meta" data-k="meta"><div><h4 ${dcL(d)}>${ic('meta')}Meta${chipV(d)}</h4><p class="me-t">${x(tt.charAt(0).toUpperCase() + tt.slice(1))}${/^(já pode )?abrir a outland/i.test(tt) ? '<small class="me-oq">área de itens raros</small>' : ''}${m.por && m.alvo > p.tn ? `<small class="me-oq me-por">${m.por}</small>` : ''}</p>${outroPk(d, p, m)}<p class="me-tr">Nível do treinador</p><div class="n me-n" data-ct>${pt(p.tn)}<small><button type="button" class="med" data-p="metaAb" aria-expanded="${!!MED}" aria-label="Mudar a meta de nível" title="Mudar a meta">${p.tn > m.alvo ? 'meta' : 'de'} ${pt(m.alvo)}${ic('lapis')}</button></small></div><p class="d" style="margin-top:5px">${m.alvo > p.tn ? `${m.alvo - p.tn === 1 ? 'falta 1 nível' : `faltam ${pt(m.alvo - p.tn)} níveis`}` : 'meta alcançada'}</p>${G().parc && !JN ? `<button type="button" class="bt" data-p="perg">Continuar perguntas</button>` : ''}</div>${MED ? metaE(p, d) + '</section>' : bat ? (tresH(d, p) || `<div class="me-ok" data-k="me-ok"><p class="me-okt">${ic('meta')}Meta alcançada! Qual é a próxima?</p><div class="me-s" role="group" aria-label="Próxima meta">${opN(p.tn)?.map(a => {
            const q_ = quandoN(d, a.nv);
            return `<button type="button" class="op" data-p="metaN" data-a="${a.nv}" ${dc(`Meta no Nv ${pt(a.nv)}: ${a.t.charAt(0).toLowerCase() + a.t.slice(1)}\n${a.d}\nChegada estimada: ${q_}`, 'button')}>${a.f ? pk(a.f, 30) : ''}<span class="tx"><b>Nv ${pt(a.nv)}</b><small>${x(a.t)}</small><small class="qd">${/\d/.test(q_) ? 'chega ' + q_ : q_}</small></span></button>`;
          }).join('') ?? sugN(p.tn).map(a => `<button type="button" data-p="metaN" data-a="${a[0]}"><small>${x(a[1]) || '&nbsp;'}</small><b>Nv ${pt(a[0])}</b><small>${quandoN(d, a[0])}</small></button>`).join('')}</div></div>`) + '</section>' : subida(p, m, L, w, h) + `<div class="me-c${novato ? ' nv' : ''}" ${pv ? dc(`Quando você chega na meta\n${m.por ? `Data contando ${m.por}\n` : ''}${!d.med ? 'É uma estimativa pela conta das caças, com o jogo aberto o tempo todo e a troca de caça na hora certa\nCom 5 minutos de caça o painel passa a usar também o seu ritmo de verdade' : novato ? 'É uma estimativa. Conta o jogo aberto o tempo todo e a troca de caça na hora certa' : 'Previsão pelo seu ritmo de XP. Muda se você trocar de caça ou parar.'}\nMais provável: ${hora(pv[1])}\nMais cedo: ${hora(pv[0])}\nMais tarde: ${hora(pv[2])}${lidoT(d) ? `\nLido do jogo: ${hora(lidoT(d))}` : ''}`) : semD(d) ? dc(`Quando você chega na meta\n${semD(d)[2]}`) : ''}><h4>${ic('tempo')}Chegada${pv && !d.med ? ' <span class="est">estimado</span>' : ''}</h4>${pv ? `<p class="dd">${x(dia(pv[1]))}</p><div class="n">${hm(pv[1])}</div>${novato || ddm(pv[0]) !== ddm(pv[2]) ? `<p class="d">${entre(pv)}</p>` : `<div class="fx" style="--m:${pm}%"></div><div class="fxl"><span>${hm(pv[0])}</span><span>${hm(pv[2])}</span></div>`}<p class="d" style="margin-top:2px">faltam <b style="color:var(--p-txt)">${dur(pv[1] - ag)}</b></p>${novato ? '<p class="me-se">se o jogo ficar aberto e você trocar de caça quando a Agenda avisar</p>' : ''}` : `<p class="d" style="margin:auto 0">${semD(d)?.[0] || 'Sem previsão ainda'}</p>`}</div></section>`}`
        };
      }
    });
    if (meta) cd('metaPk', () => {
      const z = metaP(p, d);
      if (z) {
        meta.h = meta.h.replace(/<\/section>$/, () => z + '</section>');
        if (meta.linha) meta.linha = meta.linha.replace(/<\/div>$/, () => z + '</div>');
      }
    });
    let rit = null;
    const c = p.c || {},
      rz = c.xpTreinador && c.xpPokemon ? c.xpPokemon / c.xpTreinador : 1;
    cd('XP', () => {
      if (xh || c.xpTreinador) {
        const [w, h] = medir('.ri-g', 240, 72),
          df = sess && r ? Math.round((xh / sess - 1) * 100) : 0;
        const nv = (i, nm, n, a, b, v) => n && b ? `<div ${dc(`${nm} está no Nv ${pt(n)}\nXP neste nível: ${g(a)} de ${g(b)}\nFalta para o Nv ${pt(n + 1)}: ${g(Math.max(0, b - a))}`)}>${i}<div style="min-width:0"><p><span class="e">${x(nm)}</span><span>Nv ${pt(n + 1)}${v ? ` em <b>${dur((b - a) / v * 36e5)}</b>` : ''}</span></p><span class="bar"><i style="width:${r1(lim(a / b * 100, 0, 100))}%"></i></span></div></div>` : '';
        const hO = !r && olN(p) && c.abates > 99 && c.ms ? ouL().find(h => h[0] === cn && h[3]) : null,
          jt = hO && Math.abs(xh / (c.abates * 36e5 / c.ms) / (hO[3] * 1e4 / xoOu(hO)) - 1) > .2;
        rit = card('ritmo', 6, 'raio', 'XP', '<span class="oq">faz subir de nível · </span>' + (r ? 'últimos 10 min' : 'média da sessão'), `<div class="ri"><div class="ri-n${r && sess || Math.abs(rz - 1) > .01 ? ' ri-c' : ''}"><div class="n">${nu(xh)}<small>/h</small></div>${r && sess && !troca ? `<span class="sel ${df >= -3 ? 'ok' : 'ruim'}" ${dc(`Seu ritmo agora contra a média\nCompara os últimos 10 min com a sessão inteira.\nMédia da sessão: ${g(sess)} por hora`)}>${Math.abs(df) < 3 ? 'na média' : Math.abs(df) + '% ' + (df > 0 ? 'acima' : 'abaixo') + ' da média'}</span>` : ''}${SB(xh)}${jt ? `<small class="sb ri-jt" ${dc(`Média de tudo que você caçou na sessão\nA sessão tem ${dur(c.ms)} e junta outras caças e outros bônus. Cada vitória dela rendeu ${g(c.xpTreinador / c.abates)} de XP; em ${cn} rende perto de ${g(hO[3] * 1e4 / xoOu(hO))}.\nSó nesta caça, o estimado é ${g(hO[3] * 1e4)} por hora.\nCom alguns minutos de painel aberto aparece o medido nos últimos 10 min.`)}>junta outras caças</small>` : ''}${troca ? `<small class="sb" ${dc(`${bxNota(troca)}\nO XP por hora já é o dos bônus de agora.\nO total da sessão continua igual ao do jogo: ele junta o tempo de antes e o de depois.`)}>${bxNota(troca)}</small>` : ''}<p ${Math.abs(rz - 1) > .01 ? dc(`XP nesta sessão\nTreinador: ${g(c.xpTreinador)}\nPokémon: ${g(c.xpPokemon)}`) : ''}><b>${g(c.xpTreinador)}</b> na sessão${Math.abs(rz - 1) > .01 ? `<span class="ri-pk"><br><b>${g(c.xpPokemon)}</b> do pokémon</span>` : ''}</p></div><div class="ri-g" data-k="ri-g">${ritmo(L, xh, cn, w, h)}</div></div>
<div class="nvs">${nv(ic('pessoa'), 'Treinador', p.tn, p.tx, p.tnx, xh)}${nv(pk(p.pk || '', 24), p.pk || 'Pokémon', p.pn, p.px, p.pnx, xh * rz)}</div><div class="mn"><span ${dc('Selvagens vencidos nesta sessão\nMais abates por hora dão mais XP, ouro e capturas.')}>${ic('espada')}<b>${pt(c.abates)}</b><small>abates</small></span><span><b>${pt(r?.abates != null ? r.abates : c.ms ? c.abates * 36e5 / c.ms : 0)}</b><small>por hora</small></span>${e ? `<span class="${e.desmaios ? 'ruim' : ''}" ${dc(`Vezes que o seu pokémon desmaiou${e.min ? ' em ' + dur(e.min * 6e4) : ''}\nMuitos desmaios: use poção melhor ou uma caça mais fácil.${ach.filter(a => Date.now() - a[0] < 864e5 && /DESMAIO|PAROU/.test(a[1])).slice(0, 6).map(a => '\n' + a[1].slice(0, 5) + (/PAROU/.test(a[1]) ? ' a caça parou' : ' desmaio')).join('')}`)}>${ic('caveira')}<b>${pt(e.desmaios)}</b><small>${e.desmaios === 1 ? 'desmaio' : 'desmaios'}</small></span>` : ''}</div>`);
      }
    });
    const rgN = r => r ? r[0].toUpperCase() + r.slice(1) : '';
    let dd = null;
    cd('tipo do dia', () => {
      const z = q('#eco-dia'),
        nm = T(q('.eco-dia-nome b', z || document.createElement('i')));
      if (z && !z.hidden && nm) {
        const k = [...(q('.tipo', z)?.classList || [])].find(a => NT[a]),
          f = T(q('.eco-dia-tempo', z)).replace(/^.* em /, ''),
          rg = T(q('.eco-dia-regra', z)),
          ps = (d?.passos || []).find(a => /tipo do dia/i.test(a[0]));
        const o = le('pkp-dia', null),
          ok = o && o.conta === p.conta && String(o.tipo).toLowerCase() === String(k).toLowerCase() && o.de === p.pk,
          b = ok && o.m,
          tn1 = NT[k] || nm,
          on1 = {
            equipe: 'na equipe',
            colecao: 'na Coleção',
            depot: 'no Depot',
            fora: 'fora da equipe'
          },
          [lD, aD] = medir('.dia', 0, 0),
          dG = lD >= 330 && aD >= 88;
        const vz1 = (/(\d+)\s*[×x]/.exec(rg) || [])[1],
          pv1 = ok && o.perto,
          dT = [`Hoje o tipo do dia é ${tn1}`, '@tipo ' + k, vz1 ? `Pokémon do tipo ${tn1} batem ${vz1 === '2' ? 'o dobro' : vz1 + ' vezes mais'} nas caças do Mapa. Vale para os seus e para os selvagens.` : rg, ...(ouroF() ? [] : !ok || !o.tem ? [] : b ? [`@sim Vale usar o ${b.nome} hoje`, `@vs ${b.nome}|${100 + b.g}|${b.g}% mais XP`, `@vs ${o.de}|100|caçando agora`, `Onde ele está: ${on1[b.onde]}`, `Onde caçar: ${b.caca}, ${rgN(b.reg)}, Nv ${pt(b.nc)}`, 'Coloque ele na equipe, deixe ativo e troque de caça. Só compensa até o tipo mudar.'] : [`@nao Continue com o ${o.de}`, ...(pv1 ? [`@vs ${o.de}|100|caçando agora`, `@vs ${pv1.nome}|${Math.max(1, 100 + pv1.g)}|${pv1.g < 0 ? `${-pv1.g}% menos XP` : pv1.golpe > 40 ? 'desmaia fácil' : `só ${pv1.g}% mais XP`}`] : []), o.n ? `${o.n === 1 ? `Você tem 1 pokémon de ${tn1}, e ele não compensa` : `Você tem ${pt(o.n)} pokémon de ${tn1}, e nenhum compensa`} hoje.` : `Você não tem ${o.doTipo ? 'outro ' : ''}pokémon de ${tn1} que possa caçar no lugar dele.`]), ok && o.blo ? `O ${o.blo.nome} Nv ${pt(o.blo.nv)} também é de ${tn1}, mas o nível dele ainda está acima do que você pode usar.` : '', ps && !d?.agenda ? 'Depois: ' + ps[0] : ''].filter(Boolean).join('\n');
        const dX = ouroF() || !ok || !o.tem ? '' : b ? `<span class="dia-m">${pk(b.nome, 56)}<span><span class="d">seu melhor hoje</span><span class="t e">${x(b.nome)}</span><b class="ok">+${b.g}% XP</b><span class="d e">${on1[b.onde]}, em ${x(b.caca)}</span></span></span>` : `<span class="dia-m no"><span><span class="t e">Fique com o ${x(o.de)}</span><span class="d">${o.n ? `nenhum dos seus de ${x(tn1)} rende mais` : `você não tem outro de ${x(tn1)}`}</span></span></span>`;
        dd = {
          p: 1.9,
          h: `<button type="button" class="dia ${z.classList.contains('alerta-hunt') ? 'al' : ''}" data-k="dia" data-clica="#eco-dia" style="--tp:${corT([k])}" data-dica="${x(dT)}"><h4>${ic('girar')}Tipo do dia</h4><span class="co"><img src="${x(q('.eco-dia-selo img', z)?.getAttribute('src'))}" alt=""><span style="min-width:0"><span class="t e">${x(NT[k] || nm)}</span><span class="d oq">2× mais forte</span><span class="d">muda em</span><span class="n">${x(f)}</span></span>${dG ? dX : ''}</span></button>`
        };
      }
    });
    const junta = !!(!so && meta?.linha && rit);
    if (junta) {
      rit.h = rit.h.replace('</h4>', () => '</h4>' + meta.linha);
      meta = null;
    }
    if (so || junta) ;else if (d) o.push(fila(1, [meta, rit]));else o.push(`<div class="vz" data-k="esp" style="flex:none;padding:4px 6px">${ic('tempo')}<span>Lendo o jogo</span></div>`);
    const fo = G().foco || 'xp',
      mc = minhaC(),
      gO = fo === 'ouro' && mc?.L.length,
      lk = gO ? lucro(p) : null,
      uH = gO ? 'ouro/h' : 'XP/h',
      C0 = gO ? mc.L.filter(h => h[2] <= p.tn && h[4] && mc.reg[h[1]] !== 'outland').sort((a, b) => b[4] - a[4]).slice(0, 5).map(h => ({
        n: h[0],
        nv: pt(h[2]),
        v: h[4] * 1e3
      })) : (d?.cacas || []).map(a => {
        const m = /^(.*?) \(Nv ([\d.]+)\)$/.exec(a[0]);
        return {
          n: m ? m[1] : a[0],
          nv: m ? m[2] : '',
          v: a[1]
        };
      }),
      cv = /n[ií]vel\s*([\d.]+)/i.exec(p.caca || '')?.[1],
      eu = cn && cv ? {
        n: cn,
        nv: cv,
        v: xh,
        eu: 1
      } : null,
      // A caça de agora usa a mesma estimativa das outras: com o XP medido, a comparação e a aba Caça davam números diferentes.
      hE = eu && mc?.pk === p.pk ? mc.L.find(h => h[0] === cn && h[2] === +String(cv).replace(/\./g, '') && mc.reg[h[1]] !== 'outland') : null,
      vE = hE ? gO ? (hE[4] || 0) * 1e3 : (hE[3] || 0) * 1e4 : 0,
      C = [...(eu ? [gO ? {
        ...eu,
        v: vE || (lk ? lk.ab / lk.h : 0)
      } : {
        ...eu,
        v: vE || xh
      }] : []), ...C0.filter(c => c.n !== cn)].slice(0, 4),
      mx = Math.max(1, ...C.map(c => c.v));
    const dq = c => `${c.n}, Nv ${c.nv}\n${g(c.v)} de ${gO ? 'ouro' : 'XP'} por hora, ${c.eu && !vE ? gO || !r?.xpTreinador ? 'média da sessão' : 'medido agora' : 'estimado'}${c.eu && vE && !gO && xh ? `\nVocê está fazendo ${g(xh)} agora, medido na sessão` : ''}${gO ? '\nOuro dos selvagens, antes de pagar bolas e poções. O que sobra está em Lucro da caça.' : ''}${gO ? '' : SBt(c.v)}${tps(c.n).length ? '\n' + tps(c.n).map(t => NT[t] || t).join(' e ') : ''}`;
    let cac = null;
    const nF = p.pn && p.pn < p.tn * .7 && p.tn - p.pn >= 10 ? `<span class="est" style="color:var(--p-av)">${x(p.pk)} fraco: Nv ${pt(p.pn)}</span>` : '';
    cd('caças', () => {
      if (C.length) cac = card('cacas', 5.5, 'alvo', 'Melhores caças', nF || (vE || C.some(c => !c.eu) ? EST : ''), `<div class="pod">${C.map(c => `<div class="${c.eu ? 'aq' : ''}" style="--tp:${corT(tps(c.n))}" ${fic(c.n)} ${dc(dq(c))}><div class="tp">${selos(tps(c.n)) || '<span></span>'}${c.eu ? '<small class="cna">Agora</small>' : ''}</div>${pk(c.n, host.clientWidth > 780 && (matchMedia('(max-height:800px)').matches && host.clientWidth <= 1100 || matchMedia('(max-height:750px)').matches && host.clientWidth <= 1300) ? 56 : lim(Math.min(medir('.pod', 400, 150)[1] - 82, (medir('.pod', 400, 150)[0] - 21) / 4 - 16), 44, 132))}<div class="nm"><span class="e">${x(c.n)}</span><span class="d" style="font-weight:500">${x(c.nv)}</span></div><span class="n">${c.v ? nu(c.v) : '–'}<small>${uH}</small></span>${gO ? '' : SB(c.v)}${barra5(c.v, mx)}</div>`).join('')}</div>`, 'lg');
    });
    let outC = null;
    cd('Outlands', () => {
      if (fo === 'raro' && mc?.out.length) {
        const at = mc.out.filter(a => a[1] <= p.tn).pop(),
          pr = mc.out.find(a => a[1] > p.tn),
          bl = (a, t, s) => a ? `<div class="${s ? 'at' : ''}"><span class="no">${a[0]}</span><span><small>${t}</small><b>raros ×${dec(a[2])}</b><small>${s || `Nv ${pt(a[1])}, ${quandoN(d, a[1])}`}</small></span></div>` : '';
        outC = card('outm', 2.8, 'portal', 'Outlands', pr ? EST : '', `<div class="om">${bl(at, 'Aberta', 'melhor para raros agora')}${bl(pr, `Faltam ${pt((pr?.[1] || 0) - p.tn)} níveis`)}</div>`);
      }
    });
    let prx = null;
    cd('próximas caças', () => {
      const ou = fo === 'ouro',
        PX = ou ? mc ? proxO(p, mc).slice(0, 4) : [] : (mc?.rota || []).filter(f => f[8] > ag).filter((f, i, A) => !i || f[5] > A[0][5]).slice(0, 5);
      if (PX.length > (ou ? 0 : 1) && fo !== 'raro') prx = card('prx', 3, 'rota', 'Próximas caças', (ou ? '<span class="oq">só as que dão mais ouro</span> ' : '<span class="oq">XP faz subir de nível</span> ') + (ou && autoC()?.on ? '<span class="oq">Trocar sozinho segue o XP</span> ' : '') + (p.pn && p.pn < p.tn * .7 && p.tn - p.pn >= 10 && mc.pk === p.pk ? `<span class="est" style="color:var(--p-av)">${x(p.pk)} está fraco: Nv ${pt(p.pn)}</span>` : (z => z ? `<span class="est">estimado se ${z} agora</span>` : EST)(PSS.t.find(a => a.ini)?.ini)), (() => {
        const [a, ...R] = PX,
          vl = f => nu(ou ? f[6] * 1e3 : f[5] * 1e4),
          un = ou ? MOE + 'ouro/h' : 'XP/h',
          sb = f => ou ? '' : SB(f[5] * 1e4),
          ja = ou && a[3] <= p.tn,
          dq = (f, i) => dc(`${f[0]}, ${rg(f[1])}\n${i ? `${huntJ() ? 'O jogo troca sozinho' : 'Trocar'}: ${f[12] ? `quando ${p.pk} chegar ao Nv ${pt(f[12])}` : `no Nv ${pt(f[3])}`}` : `Ficar: ${R[0]?.[12] ? `até ${p.pk} chegar ao Nv ${pt(R[0][12])}` : `até o Nv ${pt(f[4])}`}`}\n${ou ? `Ouro por hora: ${g(f[6] * 1e3)}` : `XP por hora: ${g(f[5] * 1e4)}${SBt(f[5] * 1e4)}`}`);
        const rep = !!cac && a[0] === cn || PSS.t.some(a => a.ini);
        return `<div class="px ${rep ? 'so' : ''}">${rep ? '' : `<div class="px-a" ${fic(a[0])} ${dq(a, ou && !ja ? 1 : 0)} style="--tp:${corT(tpL(a[9]))}"><span class="px-s">${pk(a[0], 56, 'vivo')}</span><div style="min-width:0"><b class="e">${x(a[0])}</b><div class="n">${vl(a)}<small>${un}</small></div>${sb(a)}<p class="e">${huntJ() ? 'o jogo troca sozinho' : ou ? ja ? 'troque agora' : `troque no Nv ${pt(a[3])}` : R[0]?.[12] ? `até ele ser Nv ${pt(R[0][12])}` : `fica até o Nv ${pt(a[4])}`}</p></div></div>`}<div class="px-r">${R.slice(0, 3).map((f, k) => `<div ${fic(f[0])} ${dq(f, 1)}><span class="px-n">${f[12] ? `ele no Nv ${pt(f[12])}` : `${p.tn < 150 ? 'no ' : ''}Nv ${pt(f[3])}`}</span>${pk(f[0], rep ? 64 : 34)}<b class="e">${x(f[0])}</b><span class="n">${vl(f)}<small>${un}</small></span>${sb(f)}<small class="e">${String(f[12] ? new Date(f[7]).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit'
        }) : quandoN(d, f[3])).replace('sem previsão', 'sem data')}</small></div>`).join('')}</div></div>`;
      })());
    });
    const chip = CHP();
    let luc = null;
    cd('lucro', () => {
      const l = lucro(p);
      if (l && (l.ab || l.venda)) {
        const gs = (o, n) => Object.entries(o || {}).map(([k, v]) => `${p.itens?.[k]?.[0] || n}: ${pt(v)} usadas, ${g(v * (p.itens?.[k]?.[1] || 0))} de ouro`).join('\n') || 'Nada gasto ainda',
          u = v => v / l.h,
          ent = l.ab + l.venda || 1;
        luc = card('lucro', 3.3, 'moeda', 'Lucro da caça', l.completo ? 'por hora' : `<span class="sel" style="color:var(--p-av)" ${dc('Este é o lucro mínimo\nO jogo só mostra as 100 últimas capturas, então parte das vendas fica de fora.\nO lucro de verdade é maior.')}>pelo menos</span>`, `<div class="lu-n"><div><small class="lu-t" ${dc('Média da sessão inteira\nSoma todas as caças desde o último Reset. Se você trocou de caça, a de agora pode render mais ou menos que isto.\nO ouro só da caça de agora está na aba Caças.')}>Sobra por hora, na sessão</small><span class="n ${l.total < 0 ? 'neg' : ''}">${nu(u(l.total))}</span></div><p><b>${g(l.total)}</b><br>nesta sessão</p></div>
<div class="lu-b" aria-hidden="true"><i style="width:${r1(lim(100 - (l.bolas + l.pocoes) / ent * 100, 0, 100))}%"></i></div>
<div class="lu-c"><div class="ga"><p><b>Ganha</b><b>+${g(u(l.ab + l.venda))}</b></p><p ${dc('Ouro que os selvagens deixam\nCada selvagem vencido dá ouro na hora.')}><span><s>Derrotar </s>selvagens</span><span>${g(u(l.ab))}</span></p><p ${dc(`Ouro de vender os capturados\nVendas por hora: ${g(u(l.venda))}\n${l.n ? `Cada um vendido dá: ${g(l.media)}\n` : ''}Depois de pagar as bolas: ${l.cap < 0 ? '' : '+'}${g(u(l.cap))}\nCapturas na sessão: ${pt(l.capturas)}`)}><span><s>Vender </s>capturas</span><span>${g(u(l.venda))}</span></p></div><div class="gs"><p><b>Gasta</b><b>−${g(u(l.bolas + l.pocoes))}</b></p><p ${dc('Gasto com bolas nesta sessão\nO número do cartão é a média por hora.\n' + gs(p.bolas, 'bolas'))}><span>Bolas</span><span>${g(u(l.bolas))}</span></p><p ${dc('Gasto com poções nesta sessão\nO número do cartão é a média por hora.\n' + gs(p.pocoes, 'poções'))}><span>Poções</span><span>${g(u(l.pocoes))}</span></p></div></div>
${so ? `<div class="lu-m">${l.n ? `<span ${dc('Quanto cada captura rendeu\nMédia das vendas desta sessão. As últimas:\n' + l.ult.slice(0, 6).map(a => `${a.nome}, ${hm(a.em).replace(':', 'h')}: ${pt(a.vendido)} de ouro`).join('\n'))}><b>${g(l.media)}</b> cada venda</span>` : ''}<span ${dc(`Cada bola lançada\n${l.porBola < 0 ? 'Perde' : 'Sobra'}: ${pt(Math.abs(l.porBola))} de ouro\nCapturas nesta sessão: ${pt(l.capturas)}`)}><b>${pt(Math.abs(l.porBola))}</b> ${l.porBola < 0 ? 'perde' : 'sobra'} por bola</span><span class="lu-cp"><b>${pt(l.capturas)}</b> ${l.capturas === 1 ? 'captura' : 'capturas'}</span></div>${ouroH(l)}` : ouroT(l)}`);
      }
    });
    let eqp = null,
      eqB = null;
    cd('equipe', () => {
      eqp = cartaoE();
      if (eqp && !prT()) {
        eqB = eqp;
        eqB.q = eqB.p = 7;
        eqp = null;
      }
    });
    o.push(fila('2 gs2', [d && !junta ? null : rit, ...({
      ouro: eqp ? [eqp, luc, cac] : [luc, cac, prx],
      raro: [outC, cac, luc, eqp]
    }[fo] || (eqp ? [eqp, luc, cac] : [cac, prx, luc]))]));
    const S = (d?.passos || []).filter(a => !(dd && /tipo do dia/i.test(a[0])));
    let pas = null;
    cd('agenda', () => {
      pas = agenda(d, p, ag);
    });
    if (!pas && S.length) pas = card('passos', S.length > 4 ? 5 : 4.2, 'rota', 'Próximos passos', '', `<div class="tl">${S.map((a, i) => {
      const n = typeof a[1] === 'number',
        t = n ? a[1] > ag ? dur(a[1] - ag) : 'agora' : a[1] || (i ? 'depois' : 'próximo');
      return `<div class="${i ? '' : 'pr'}" ${dc(a[0] + (n ? '\n' + hora(a[1]) : ''))}><span class="bl">${ic(passoIc(a[0]))}</span><span class="n">${x(t)}</span><p>${x(ROT[a[0]] || a[0])}</p></div>`;
    }).join('')}</div>`);
    const hs = (p.c?.ms || 0) / 36e5,
      uso = {};
    for (const [k, n] of [...Object.entries(p.bolas || {}), ...Object.entries(p.pocoes || {})]) {
      const nm = p.itens?.[k]?.[0];
      if (nm) uso[nm] = n;
    }
    const CH = CHG(p.conta, chip),
      lido = c => c.t ? `\nLido há ${Math.max(1, Math.round((ag - c.t) / 6e4))} min` : '';
    const ritH = n => gasA?.g ? gasA.g[n] || 0 : hs > .2 ? (uso[n] || 0) / hs : 0,
      est = CH.filter(c => !c.z && c.q && ritH(c.n) > 0 && c.q / ritH(c.n) < 1e3 && !pItens.includes(c.n)).map(c => ({
        ...c,
        h: c.q / ritH(c.n)
      })).sort((a, b) => a.h - b.h).slice(0, 3),
      c2 = 2 * Math.PI * 20;
    let dura = null;
    cd('estoque', () => {
      if (pItens.length && !est.length) return;
      const bo = BO(b1, b2, p),
        pard = c => bo && !bo.on && /ball$/i.test(c.n),
        bB = bolaB(b1, b2, p),
        noi = noiteH(p, CH, !!bo && !bo.on, pItens, ag); // Cada tipo tem o seu lugar: com tempo, só a quantidade, ou "lendo" enquanto o jogo não avisa.
      const solto = c => `<div ${dc(`${c.n}\nNa mochila: ${pt(c.q)}${lido(c)}\n${gasA?.g ? 'Quase não foi usado na última hora.' : 'O tempo que dura aparece depois de usar um pouco na caça.'}`)}><span class="anel">${c.i ? `<img src="${x(c.i)}" alt="">` : ic('pocao')}</span><span style="min-width:0"><span class="n">${pt(c.q)}</span><span class="q">${x(c.n)}</span></span></div>`,
        resto = CATE.map(([r, nm]) => {
          if (est.some(c => r.test(c.n)) || pItens.some(n => r.test(n))) return '';
          const c = CH.filter(c => c.q && r.test(c.n)).sort((a, b) => b.q - a.q)[0];
          if (c) return solto(c);
          return CH.some(c => r.test(c.n)) ? '' : `<div class="lendo" ${dc(`${nm}\nAinda lendo: a quantidade aparece quando o jogo avisar, ao usar na caça.`)}><span class="anel">${ic('pocao')}</span><span style="min-width:0"><span class="n d">lendo</span><span class="q">${nm}</span></span></div>`;
        });
      if (est.length) dura = card('dura', est.length + resto.filter(Boolean).length > 2 ? 5.2 : 4.3, 'tempo', 'Estoque dura', `${q('.tr-ativo.vip')?'':`<button type="button" class="aj" data-p="fora" aria-haspopup="dialog">${ic('tempo')}Vou sair</button>`}`, `${noi}<div class="ld">${est.map(c => {
        const rj = doJogo(p, c.n, c.q),
          co = pard(c) ? 'var(--p-tri)' : rj ? 'var(--p-ok)' : c.h < .5 ? 'var(--p-ruim)' : c.h < 1.5 ? 'var(--p-av)' : 'var(--p-ok)',
          l = lim(c.h / 12, .03, 1);
        return `<div ${dc(`${c.n}\nNa mochila: ${pt(c.q)}${lido(c)}\nGastas nesta sessão: ${pt(uso[c.n])}\nUso: ${ritH(c.n) < 10 ? dec(r1(ritH(c.n))) : pt(ritH(c.n))} por hora, ${gasA?.g ? 'na última hora' : 'na média da sessão'}\n${pard(c) ? 'Bola automática desligada: não está gastando.' : rj ? `O Repor itens do jogo compra mais quando chegar a ${pt(rj.min)}.` : `Acaba em: ${dur(c.h * 36e5)}, neste ritmo`}`)}><span class="anel"><svg class="cv" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" fill="none" stroke="var(--p-tri)" stroke-width="4"/><circle cx="23" cy="23" r="20" fill="none" stroke="${co}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${r1(c2)}" stroke-dashoffset="${r1(c2 * (1 - l))}"/></svg>${c.i ? `<img src="${x(c.i)}" alt="">` : ic('pocao')}</span><span style="min-width:0"><span class="n ${pard(c) ? 'd' : c.h < .5 && !rj ? 'ruim' : ''}">${pard(c) ? 'parado' : dur(c.h * 36e5)}</span><span class="q"><b>${pt(c.q)}</b> restam</span></span></div>`;
      }).join('')}${resto.filter(Boolean).slice(0, 3 - est.length).join('')}</div>${bB}`);else {
        const n = resto.filter(Boolean).length,
          nada = !CH.some(c => CATE.some(([r]) => r.test(c.n)));
        dura = card('dura', n > 2 ? 5.2 : 4.3, 'bolsa', 'Estoque', `${q('.tr-ativo.vip')?'':`<button type="button" class="aj" data-p="fora" aria-haspopup="dialog">${ic('tempo')}Vou sair</button>`}`, noi + (nada ? `<div class="ld so"><p class="ld-av">Lendo o estoque. As quantidades aparecem quando o jogo avisar, ao usar bola ou poção na caça.</p></div>` : n ? `<div class="ld so">${resto.join('')}</div>` : `<div class="ld so"><p class="ld-av">Sem bolas, poções nem revives na mochila.</p></div>`) + bB);
      }
    });
    const gema = '<img src="/img/moeda-gema.png" alt="gemas">',
      ouro = '<img src="/assets/site/assets/ui/moeda-ouro.png" alt="ouro">',
      sp = s => {
        const z = /^(.*?) Nv ([\d.]+)/.exec(s);
        return z ? [z[1], z[2]] : [s, ''];
      },
      val = s => `<span class="n">${x(String(s).replace(/\s*(gemas?|ouro).*$/i, ''))}${/ouro/i.test(s) ? ouro : /gema/i.test(s) ? gema : ''}</span>`;
    const h24 = ach.filter(a => ag - a[0] < 864e5);
    let ven = null;
    cd('vendas', () => {
      const AN = anuncios(d),
        volta = le('pkp-mercado-ev', []).filter(e => ag - e.t < 864e5 && /Expirou|Devolvido/.test(e.k) && !AN.some(a => doAn(e.d, a.nome.replace(/ Nv [\d.]+$/, '')))).map(e => ({
          v: 0,
          n: sp(e.d),
          p: '',
          tx: txAn({
            st: 'voltou'
          })
        })),
        V = [...AN.filter(a => a.st !== 'vendido').map(a => ({
          v: 0,
          n: sp(a.nome),
          p: a.p,
          tx: txAn(a),
          ok: a.st === 'aberto'
        })), ...volta],
        VD = h24.map(a => /^(\d\d:\d\d):\d\d VENDEU (.*?) por (.*gemas?)$/.exec(a[1])).filter(Boolean).map(m => ({
          v: 1,
          h: m[1],
          n: sp(m[2]),
          p: m[3]
        })),
        VT = [...VD.slice(0, V.length ? Math.max(1, 3 - V.length) : 3), ...V, ...VD.slice(V.length ? Math.max(1, 3 - V.length) : 3)];
      if (VT.length) ven = card('venda', 2.7, 'venda', 'Vendas em gemas', VT.length > 3 ? `<span class="est" ${dc(VT.slice(3).map(a => `${a.n[0]}: ${a.p}, ${a.v ? 'vendido às ' + a.h : a.tx[0]}`).join('\n'))}>mais ${VT.length - 3}</span>` : '', `<div class="li ve">${VT.slice(0, 3).map(a => `<div class="${a.v ? 'vd' : ''}" ${dc(`${a.n[0]}${a.n[1] ? ', Nv ' + a.n[1] : ''}\n${a.v ? `Vendido às ${a.h} por ${a.p}` : a.tx[1]}`)}>${pk(a.n[0], 28)}<span style="min-width:0"><span class="t e">${x(a.n[0])}</span><span class="s">${a.v ? `<b>vendido</b> às ${a.h}` : a.tx[0]}</span></span>${a.p ? val((a.v ? '+' : '') + a.p) : ''}</div>`).join('')}</div>`);
    });
    let ac = null;
    cd('achados', () => {
      const sl = [...document.querySelectorAll('#eco-achados .eco-slot')].map(b => ({
          k: b.dataset.campo,
          t: b.title,
          n: N(T(q('b', b))),
          i: q('img', b)?.getAttribute('src')
        })),
        nS = k => sl.find(a => a.k === k)?.n || 0;
      const sv = nS('shiniesVistos'),
        sp1 = nS('shinies'),
        nB = Object.values(p.bolas || {}).reduce((a, v) => a + v, 0),
        ol = !!olN(p),
        tS = cn && temSh(cn),
        cS1 = nB && hs > .2 && !ol,
        nCp = p.c?.capturas || 0,
        di = cS1 && nCp > 4 ? 24e3 / (nCp / hs) / 24 : 0,
        dV = cS1 ? 24e3 / (nB / hs) / 24 : 0,
        ch1 = cS1 ? (1 - (1 - 1 / 24e3) ** nB) * 100 : 0,
        rs = sl.filter(a => a.i && !/^shinies/.test(a.k)),
        R1 = [...rs.filter(a => a.n), ...(ol ? ['bossTokens', 'fragChave', 'fragShiny', 'fragBicicleta', 'ossoSacrificio'] : ['tmPecaAoe', 'fragShiny', 'bossTokens', 'fragMega', 'tmPeca', 'fragChave', 'fragBicicleta', 'ossoSacrificio']).map(k => rs.find(a => a.k === k && !a.n)).filter(Boolean)].slice(0, 8),
        U1 = h24.filter(a => / (DROP|CAPTUROU|SHINY)/.test(a[1])).map(a => {
          const h = a[1].slice(0, 5),
            l = a[1].slice(9),
            m = /^DROP (.*?) x(\d+)$/.exec(l),
            z = /^CAPTUROU (SHINY )?(.*?) Nv/.exec(l);
          return {
            t: a[0],
            h,
            n: m ? m[1] + (m[2] > 1 ? ' x' + m[2] : '') : z ? (z[1] ? 'Shiny ' : '') + z[2] : /^SHINY/.test(l) ? 'Shiny ' + (/pegou/.test(l) ? 'pego' : 'visto') : l
          };
        }).slice(0, 12),
        qTx = v => v >= 1.95 ? `a cada ${pt(v)} dias` : v >= .95 ? 'por dia' : `a cada ${pt(Math.max(1, v * 24))} h`,
        qd1 = qTx(di),
        PRc = precoG(),
        pg = k => PRc.p[k] || 0,
        tem = rs.filter(a => a.n),
        VL = tem.filter(a => pg(a.k)),
        vB = VL.reduce((s, a) => s + a.n * pg(a.k), 0),
        sP = tem.filter(a => !pg(a.k)),
        sorteO = ol ? sorteOu(p, ouEst, rs.find(a => a.k === 'bossTokens')?.i) : '',
        rrV = !tem.length ? sorteO ? '' : '<p class="rr-0">nenhum raro nesta sessão ainda</p>' : vB ? `<p class="rr-v" ${dc(`Quanto você recebe vendendo o que pegou nesta sessão\n${VL.map(a => `${pt(a.n)} ${a.t}: ${pt(pg(a.k))} gemas cada`).join('\n')}\nO jogo fica com 15% da venda. Esse desconto já está feito.\nPreço do meio das vendas dos últimos 7 dias, até ${PRc.d}. O valor pode mudar até você vender.${sP.length ? `\nSem preço conhecido, fora da conta: ${sP.map(a => a.t).join(', ')}` : ''}`)}><span>Vendendo, você recebe</span><b><span>${gmD(vB * .85)}</span>${gema}<i>${gemR(vB * .85)}</i></b></p>` : '<p class="rr-0">ainda sem preço para o que você pegou</p>';
      ac = card('achado', 4.6, 'estrela', ol ? 'Achados na sessão' : 'Achados', ol && U1.length > (sorteO ? 1 : 2) ? `<span class="est" ${dc(U1.slice(sorteO ? 1 : 2).map(a => `${a.h} ${a.n}`).join('\n'))}>mais ${U1.length - (sorteO ? 1 : 2)}</span>` : cS1 ? EST : '', `<div class="acd ${ol ? 'so-r' : 'so-s'}">${ol ? '' : `<div class="sh ${sv || sp1 ? 'on' : ''}" ${dc(!sv && !sp1 ? `Shiny: versão rara, com desenho próprio\nChance: 1 em 24.000 por bola lançada\nForça: 3 vezes a do comum em tudo\nNa loja do jogo: vale 10 vezes mais\nQuando surgir um, ele é contado aqui${ol ? '\nNa Outland não sai shiny' : ''}` : `Shiny ${cn || ''}\nNesta sessão: ${sv} ${sv === 1 ? 'visto' : 'vistos'}, ${sp1} ${sp1 === 1 ? 'pego' : 'pegos'}${cS1 ? `\nChance: 1 em 24.000 por bola lançada\nBolas lançadas: ${pt(nB)}\nChance de já ter visto um: ${ch1 < 1 ? 'menos de 1' : Math.round(ch1)}%\nNesse ritmo aparece 1 ${qTx(dV)}. Ver não é pegar: quase sempre ele escapa da bola.\nO item Shiny Boost dobra a chance e não está nesta conta.` : ol ? '\nNa Outland não sai shiny' : ''}`)}><span class="sh-p">${tS ? pk('Shiny ' + cn, 54, 'vivo') : ic('estrela')}</span><div><b class="e">${tS ? 'Shiny ' + x(cn) : 'Shiny'}</b>${!sv && !sp1 ? `<p>Versão rara, 3× mais forte</p><p class="d">${di ? `pega ≈ 1 ${qd1}` : 'só surge ao lançar bolas'}</p>` : `<p><b>${sv}</b> ${sv === 1 ? 'visto' : 'vistos'} <b>${sp1}</b> ${sp1 === 1 ? 'pego' : 'pegos'}</p>${di ? `<p class="d">pega ≈ 1 ${qd1}</p>` : ''}`}</div></div>`}${ol ? `<div class="rr"><div class="rr-i">${R1.map(a => `<span class="${a.n ? '' : 'z'}" ${dc(`${a.t}\nCaíram nesta sessão: ${pt(a.n)}${pg(a.k) ? `\nCada um vende por perto de ${pt(pg(a.k))} gemas, e você recebe ${gmD(pg(a.k) * .85)} gemas` : ''}`)}><img src="${x(a.i)}" alt=""><b>${pt(a.n)}</b></span>`).join('')}</div>${sorteO}${U1.length ? `<div class="rr-u">${U1.slice(0, sorteO ? 1 : 2).map(a => `<p class="${ag - a.t < 6e5 ? 'nv' : ''}" data-k="u${a.t}"><span>${a.h}</span><b class="e">${x(a.n)}</b></p>`).join('')}</div>` : ''}${rrV}</div>` : ''}</div>`);
    });
    if (so && ac) cd('parado', () => {
      const P = abertos(d);
      if (P.length) ac.h = ac.h.replace(/<\/section>$/, () => `<div class="cofp" ${dc(`Parado\n${P.map(a => `${a[0]}: ${a[1]}`).join('\n')}\n@nao Anunciado e ainda sem comprador\nNa Coleção, o pokémon ganha o selo Parado. Guardar: shiny ou nota 3,5 ou mais. Equipe não se vende.`)}><b>Parado</b>${P.slice(0, 2).map(a => `<span>${pk(sp(a[0])[0], 22)}${val(a[1])}</span>`).join('')}${P.length > 2 ? `<span>+${P.length - 2}</span>` : ''}</div></section>`).replace('class="c achado', 'class="c tem-par achado');
    });
    if (so) return fila(0, [rit, luc, innerWidth < 1700 ? null : dd, ac]);
    let oG = null;
    cd('Outland', () => {
      const oN = olN(p);
      if (oN && mc) oG = cacasO({
        p,
        cn,
        d,
        o: oN,
        r: mc.L.filter(h => h[2] <= p.tn && h[3] && mc.reg[h[1]] !== 'outland').sort((a, b) => b[3] - a[3])[0]
      });
    });
    if (oG) {
      if (rit) rit.p = rit.q = 6;
      for (const [c, q] of [[dd, 1.75], [pas, pas?.q || 6.4], [dura, 3.6], [ven, 2.4]]) if (c) c.q = q;
      const ps1 = pss.h ? {
        ...pss,
        p: 6,
        q: 10
      } : null;
      return [topo, d ? '' : o.find(h => h.includes('data-k="esp"')) || '', fila('4 g4c oul', oG), fila('2 gs2 oul', [eqp, rit, luc]), fila('3 oul', ps1 ? [ps1, pas, dura, eqB] : [dd, pas, dura, ven, eqB])].join('');
    }
    if (pss.n) {
      for (const [c, q] of [[dd, 1.75], [pas, pas?.q || 6.4], [dura, 3.6], [ven, 2.4], [ac, 3.9]]) if (c) c.q = q;
      const meio = eqp ? [eqp, rit, luc] : [rit, luc, pCaca ? null : cac, prx];
      if (rit) rit.p = rit.q = 4;
      return [topo, d ? '' : o.find(h => h.includes('data-k="esp"')) || '', fila('1 s1', [{
        ...pss,
        q: 10
      }, junta ? {
        ...rit,
        p: 7.2,
        q: 4.6
      } : meta && {
        ...meta,
        q: 4.6
      }]), fila('2 gs2 s2', junta ? meio.filter(c => c !== rit) : meio), fila(3, [dd, pas, dura, ven, eqB, ac])].join('');
    }
    if (pss.h) o.splice(1, 0, pss.h);
    for (const [c, q] of [[dd, 1.75], [pas, pas?.q || 6.4], [dura, 3.6], [ven, 2.4], [ac, 3.9]]) if (c) c.q = q;
    o.push(fila(3, [dd, pas, dura, ven, eqB, ac]));
    return o.join('');
  };
  const tpL = a => a.map(i => CA.tp[i]),
    rg = i => RG[CA.reg[i]] || CA.reg[i];
  const autoC = () => null,
    cacaA = () => '';
  const PRB = {
    spawn: e => `+${e} por onda`,
    dano: e => `+${e * 10}% de dano`,
    defesa: e => `-${e * 10}% de dano sofrido`,
    captura: e => `+${e * 3}% de captura`
  };
  const preyL = (ab, cn) => (CA.prey || []).filter(a => a[5] > Date.now()).map(a => {
    const au = G().foco === 'ouro',
      k = au ? 4 : 3,
      un = au ? 'ouro' : 'XP',
      h = ab.find(b => b[0] === a[0] && b[1] === a[1]),
      o = ab.find(b => b !== h),
      q = h && o && o[k] ? h[k] / o[k] : 0,
      pc = Math.round(Math.abs(q - 1) * 100),
      la = h && h[0] === cn,
      nx = a[3] === 'defesa' || a[3] === 'captura';
    const v = !q ? ['', 'ainda acima do nível do seu pokémon'] : q >= 1.08 ? ['ok', `${la ? 'fique' : 'vá'} até as 18:00: ${pc}% mais ${un} que ${x(o[0])}`] : q >= 1 ? ['ok', `quase igual a ${x(o[0])}: tanto faz`] : ['av1', `${pc < 1 ? 'quase igual a' : pc + '% menos ' + un + ' que'} ${x(o[0])}: ${la ? 'volte para lá' : 'não vale ir'}`];
    return `<div class="ac-l pyl" data-k="pyl" ${dc(`Prey de hoje: ${a[0]}\nBônus: ${PRB[a[3]]?.(a[4]) || a[3]}, ${a[4]} estrelas. Vale até as 18:00.\n${h ? `${un} por hora lá, já com o bônus: ${g(h[k] * (au ? 1e3 : 1e4))}\n` : ''}${o ? `${o[0]}, a melhor sem a Prey: ${g(o[k] * (au ? 1e3 : 1e4))}\n` : ''}${nx ? 'Este bônus não muda o XP nem o ouro.' : `Sozinho, o bônus soma ${dec(a[6])}%.`}\nEstimado. A lista de caças ao lado já conta com ele.`)}>${pk(a[0], 26)}<b class="ac-n">Prey de hoje</b><span>${PRB[a[3]]?.(a[4]) || ''}</span><span class="${v[0]}">${v[1]}</span></div>`;
  }).join('');
  const vipJ = id => q('.tr-ativo.vip') && q(`[data-am-abrir="${id}"]`)?.dataset.luz || '',
    cacaJ = () => {
      const l = vipJ('melhorHunt');
      return l ? `<div class="ac-l" data-k="acl"><b class="ac-n">Melhor hunt do jogo</b><span class="${l === 'off' ? 'av1' : 'ok'}">${l === 'off' ? 'desligada' : 'ligada'}</span>${l === 'off' ? `<span class="ac-t"><button type="button" class="bt" data-p="passoVer" data-a="${x(JSON.stringify(['auto', [['melhorHunt', 'Melhor hunt']]]))}">Mostrar onde</button></span>` : '<span class="ac-t"><span>o jogo leva você para a que rende mais</span></span>'}</div>` : '';
    };
  const compraD = p => {
    const c = le('pkp-compra-caca', null);
    return c && c.conta === p.conta && c.de === p.pk && Date.now() - c.em < 216e5 && (c.T || c.L)?.length && (c.T || c.L)[0].s != null ? c : null;
  };
  let cpT = false,
    cpO = 'xp',
    cpN = 24; // abre 24 por vez: centenas de sprites de uma vez travam a tela
  const compraC = (p, d) => {
    const c = compraD(p);
    if (!c) {
      cpT = false;
      return null;
    }
    const tem = N(T(q('#tr-gemas'))),
      ou = N(T(q('#tr-gold'))),
      TD = c.T || c.L,
      ab = cpT && TD.length > c.L.length;
    const alvo = metaN(d, p)?.alvo,
      e = eqM(d, p, metaN(d, p)),
      ref = e ? e[0] : c.de,
      falta = semE(d, p);
    const V = ab ? [...TD].sort(cpO === 'preco' ? (a, b) => (a.moeda === 'ouro') - (b.moeda === 'ouro') || a.preco - b.preco || b.s - a.s : (a, b) => b.s - a.s || a.preco - b.preco) : c.L.filter(a => venceE(d, p, c, a, e));
    const sn = v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`,
      AL = Object.keys((c.L[0] || TD[0]).alto || {}),
      fim = AL.at(-1);
    const meu = `seu ${ref}${e ? ` Nv ${pt(e[1])}` : p.pn ? ` Nv ${pt(p.pn)}` : ''}`;
    const cp = a => {
      const ge = a.moeda === 'gemas',
        f = a.preco - (ge ? tem : ou),
        mais = e ? maisE(d, p, c, a, e) : 0,
        TN = e ? [['Até o Nv ' + pt(alvo), mais]] : [['Agora', a.g], ...AL.map(n => ['Nv ' + pt(n), a.alto[n]])];
      const vd = !venceE(d, p, c, a, e) ? chegaE(d, p, c, a, alvo, e)?.dif > 0 ? ['av', `Quase igual ao ${e[0]}`] : ['ruim', `Seu ${e[0]} é melhor`] : a.s <= 0 ? ['ruim', 'Não vale'] : a.s < 10 ? ['av', 'Ganha pouco'] : a.golpe > 25 ? ['av', 'Vale, mas é frágil'] : ['ok', 'Vale a pena'],
        um = AL.find(n => a.alto[n] > 0);
      const T2 = [...(alvo && alvo < +fim ? [[alvo, 'sua meta']] : []), [+fim, '']].map(([n, m]) => ({
        z: chegaE(d, p, c, a, n, e),
        n,
        m
      })).filter(o => o.z);
      const tempo = T2.map(o => {
        const q = dfC(o.z.dif);
        return `<span>no Nv ${pt(o.n)}${o.m ? ` (${o.m})` : ''} <b class="${!q ? '' : o.z.dif > 0 ? 'ok' : 'ct-n'}">${q ? q.replace(' mais cedo', ' antes').replace(' mais tarde', ' depois') + (e ? ' que o ' + x(e[0]) : '') : 'quase no mesmo dia'}</b></span>`;
      }).join(' · ');
      const av = [!e && a.g < 0 && um ? `Agora rende ${-a.g}% menos; no Nv ${pt(um)} já passa na frente` : '', a.golpe > 25 ? `<span class="av1">Pode desmaiar: leva golpes de ${a.golpe}% da vida</span>` : ''].filter(Boolean);
      const pq = `${tempo ? `<p>Chega ${tempo}</p>` : `<p>${sn(a.s)} de XP por hora, na média até o Nv ${pt(fim || c.tn)}</p>`}${av.length ? `<p class="d">${av.join(' · ')}</p>` : ''}`;
      return `<div class="cp" data-k="cp${a.anuncio}" ${dc(`${a.nome} Nv ${pt(a.nivel)}, P${a.p}, qualidade ${dec(a.q)}
IVs: ${a.iv.join(' / ')}
Melhor caça hoje: ${a.caca}, Nv ${pt(a.nc)}
${e ? `${sn(mais)} de XP por hora que o ${e[0]}, até o Nv ${pt(alvo)}` : `${sn(a.s)} de XP por hora na média do caminho${fim ? ` até o Nv ${pt(fim)}` : ''}`}${IN && !e ? `,
já contando o que o ${c.de} ganha com os abates` : ''}
Os dias são estimados, comprando agora`)}>${pk(a.nome, 44)}<div style="min-width:0"><div class="cp-t1"><b class="e">${x(a.nome)} <small>Nv ${pt(a.nivel)}</small></b><span class="cp-g v-${vd[0]}">${vd[1]}</span></div><div class="cp-w">${pq}</div><div class="cp-n"><small class="cp-r">XP a mais,<br>${e ? 'que o ' + x(e[0]) : 'no seu nível'}:</small>${TN.map(([t, v]) => `<span><small>${t}</small><b ${v < 0 ? 'style="color:var(--p-ruim)"' : ''}>${sn(v)}</b></span>`).join('')}</div></div><div><span class="pr">${ge ? pt(a.preco) : g(a.preco)}<img src="${ge ? '/img/moeda-gema.png' : '/assets/site/assets/ui/moeda-ouro.png'}" alt="${ge ? 'gemas' : 'ouro'}"></span>${f > 0 ? `<p style="margin-bottom:4px;text-align:right;color:var(--p-av)">faltam ${ge ? pt(f) : g(f)}</p>` : ''}${btAn(a)}</div></div>`;
    };
    const ordem = ab ? `<span class="cp-o" role="group" aria-label="Ordem">${[['xp', 'Mais XP'], ['preco', 'Mais barato']].map(o => `<button type="button" data-p="cpO" data-a="${o[0]}" aria-pressed="${cpO === o[0]}">${o[1]}</button>`).join('')}</span>` : '';
    const IN = c.ini && [js(() => AMB.__acoes.estado())?.inicial?.nome, le('pkp-inicial', null)?.nome].find(Boolean) === c.de ? c.ini : null,
      mk = IN && (IN.n < 15e4 ? [15e4, 'acerta mais um'] : IN.n < 3e5 ? [3e5, 'TM em área'] : null),
      dd = mk && IN.h ? (mk[0] - IN.n) / IN.h / 24 : 0,
      cab = `${mk ? `<span class="cp-i" ${dc(`Abates do ${c.de}: ${pt(IN.n)} de ${pt(mk[0])}\nFaltam ${dd < 1 ? 'menos de 1 dia' : 'perto de ' + Math.round(dd) + ' dias'} caçando com ele\n150 mil: cada golpe acerta mais um selvagem colado\n300 mil: golpe TM, em área 3x3\nSó conta o que ele mesmo derruba`)}>${pk(c.de, 20)}<b>${g(IN.n)}</b> de ${g(mk[0])} abates</span>` : ''}<span class="cp-i cp-leg" ${e || falta.length ? dc(`${e ? `O ${e[0]} é o mais rápido da sua equipe: a compra só vale se passar dele.` : 'Comparado com o pokémon em campo.'}${falta.length ? `\nAinda sem conta para: ${falta.join(', ')}.` : ''}`) : ''}>${pk(ref, 22)}<span>comparado com o <b>${x(meu)}</b></span></span><span class="est">estimado</span>${ordem}${TD.length > c.L.length ? `<button type="button" class="bt cp-v" data-p="cpT" aria-expanded="${ab}">${ab ? 'Voltar' : `Ver todos (${TD.length})`}</button>` : ''}`;
    return {
      ab,
      ...card('cpc', 9, 'venda', 'Pokémon para caçar', cab, `<div class="cp-l ${ab ? 'rol' : ''}" data-k="cpl" ${ab ? 'tabindex="0" role="group" aria-label="Todos os pokémon para caçar"' : ''}>${V.slice(0, ab ? cpN : 9).map(cp).join('') || `<p class="d" style="padding:6px 2px">${e ? `Nada à venda ganha do seu ${x(e[0])} por 1 dia ou mais, e ele você já tem. Não gaste.` : `Nenhum rápido e com dano alto compensa agora: o ${x(c.de)} rende igual ou mais até o Nv ${pt(fim || c.tn)}.`}</p>`}${ab && V.length > cpN ? `<button type="button" class="bt cp-m" data-p="cpM">Mostrar mais (${V.length - cpN})</button>` : ''}</div>`, ab ? 'cp-t' : '')
    };
  };
  let olF = false;
  const cacasO = ({
    p,
    cn,
    d,
    o,
    r
  }) => {
    const L = ouL().filter(h => h[3]);
    if (!L.length) return null;
    const S = ouConta(p) || {},
      B = L[0],
      eu = L.find(h => h[0] === cn) || B,
      vh = xoOu(eu),
      m = OUM[o - 1] || 1,
      pc = Math.round((xoOu(B) / vh - 1) * 100),
      z = xoC(d, p, 7),
      t = tpL(eu[5]),
      real = S.h > 18e5 && S.v >= 200 ? S.v / (S.h / 36e5) : 0,
      PG = precoG(),
      im = k => q(`#eco-achados .eco-slot[data-campo="${k}"] img`)?.getAttribute('src'),
      cada = h => h < 1 ? `${pt(Math.max(1, h * 60))} min` : h < 48 ? `${pt(h)} ${Math.round(h) === 1 ? 'hora' : 'horas'}` : `${pt(h / 24)} dias`,
      ls = (pc >= 8 ? L : L.filter(h => h !== eu)).filter(h => h !== eu).slice(0, 4);
    const a = card('agora', 5, 'alvo', 'Seu alvo na Outland ' + o, EST, `<p class="ag-v ${pc >= 8 ? 'v-troca' : 'v-fica'}">${pc >= 8 ? `<b>Dá para vencer mais rápido:</b> ${x(B[0])}, ${pc}% mais por hora.` : `<b>Pode ficar aqui:</b> ${pc < 1 ? 'é um dos que você vence mais rápido' : `trocar daria só ${pc}% mais`}.`}</p><div class="ag"><div class="ag-p" ${fic(eu[0])} style="--tp:${corT(t)}">${pk(eu[0], 96, 'vivo')}</div><div class="ag-i"><div><div class="t e">${x(eu[0])}</div><p class="d">raros <b>×${dec(m)}</b> nesta Outland</p></div><div>${selos(t, 1)}</div><div ${dc(`Vitórias por hora\nEstimado para o seu ${p.pk || 'pokémon'}: ${pt(vh)}${real ? `\nNesta ida à Outland, de verdade: ${pt(real)}` : ''}\nCada vitória é uma chance de cair um raro. A chance é igual em todos os pokémon daqui, por isso o melhor é o que você vence mais rápido.`)}><div class="n">${pt(vh)}<small>vitórias/h</small></div></div><p class="d">${nu(eu[3] * 1e4)} XP/h · ${nu(eu[4] * 1e3)} ouro/h</p><button type="button" class="bt oa-t" data-p="outlAb" data-a="${o}">Trocar alvo</button></div><div class="lc">${ls.map(h => `<div ${fic(h[0])} ${dc(`${h[0]}\nVitórias por hora: ${pt(xoOu(h))}\nXP por hora: ${g(h[3] * 1e4)}${SBt(h[3] * 1e4)}\nOuro por hora: ${g(h[4] * 1e3)}\nTipo: ${tpL(h[5]).map(a => NT[a] || a).join(' e ')}`)}>${pk(h[0], 28)}<div style="min-width:0"><div class="nm"><span class="e">${x(h[0])}</span></div>${barra5(xoOu(h), xoOu(B))}</div><span class="n">${pt(xoOu(h))}<small>/h</small></span></div>`).join('')}</div></div>`);
    const it = OUK.map((k, j) => {
        const h = (j ? 25e4 : 1e4) / m / vh,
          v = PG.p[k] || 0,
          n = S.i?.[j] || 0;
        return `<div class="${n ? 'on' : ''}" ${dc(`${OUW[k]}\nChance: 1 em ${pt((j ? 25e4 : 1e4) / m)} vitórias aqui\nNo seu ritmo: 1 a cada ${cada(h)}, em média\n${v ? `Vende por perto de ${pt(v)} gemas. Você recebe ${gmD(v * .85)}, ou ${gemR(v * .85)}, já sem os 15% do jogo.` : 'Ainda sem preço conhecido'}\nCaíram nesta ida: ${pt(n)}\n@nao É sorte, não é promessa\nPode demorar bem mais, ou cair dois seguidos.`)}><span class="oi-f">${im(k) ? `<img src="${x(im(k))}" alt="">` : ic('estrela')}${n ? `<i>${pt(n)}</i>` : ''}</span><b class="e">${OUW[k].replace('Fragmento de ', 'Frag. ').replace(' do Sacrifício', '')}</b><span class="oi-c">1 a cada<br><b>${cada(h)}</b></span>${v ? `<span class="oi-v"><img src="/img/moeda-gema.png" alt="gemas"><b>${gmD(v * .85)}</b><small>${gemR(v * .85)}</small></span>` : '<span class="oi-v"><small>sem preço</small></span>'}</div>`;
      }).join(''),
      AC = autoC();
    const c = card('ocai', 7, 'estrela', 'O que pode cair aqui', `${S.g > 0 ? `<b class="ok ro-nt" ${dc(`O que já caiu nesta ida à Outland\nVendendo, você recebe ${gmD(S.g)} gemas, ou ${rS(S.r$ || 0)}, já sem os 15% do jogo.\nConta o preço do dia em que cada um caiu.`)}>já caíram ${gmD(S.g)} gemas em itens</b>` : '<span class="ro-nt">quanto você recebe vendendo</span>'} ${EST}`, `<div class="oi">${it}</div><div class="oi-p"><div>${S.v ? sorteOu(p, S, im('bossTokens')) : '<p class="d">Comece a caçar para contar o que cai.</p>'}</div><div>${xoFx(z)}${r ? `<p class="oi-x" ${dc(`A melhor caça de XP agora\n${r[0]}: ${g(r[3] * 1e4)} de XP por hora, estimado\nConta os seus bônus e o tipo do dia, que muda às 18h. O tipo do dia vale no Mapa e não na Outland.\nAqui na Outland: ${g(eu[3] * 1e4)}${AC?.on ? '\nO Trocar sozinho fica parado enquanto você está na Outland. Ele volta quando você sair.' : ''}`)} >${pk(r[0], 22)}<span>No XP, hoje: <b>${x(r[0])}</b>, ${nu(r[3] * 1e4)}/h${AC?.on ? ' · troca sozinha parada aqui' : ''}</span></p>` : ''}</div></div>`, 'rota');
    return [a, c];
  };
  const cacas = ({
    p,
    topo,
    cn,
    d
  }) => {
    if (!CA || CA.conta !== p.conta) return topo + `<div class="vz" data-k="esp" style="justify-content:center">${ic('mapa')}<span>${AV.erroCaca() || 'Calculando as caças'}</span></div>`;
    const tn = p.tn || CA.nv,
      ab = CA.L.filter(h => h[2] <= tn && h[3] && CA.reg[h[1]] !== 'outland').sort((a, b) => G().foco === 'ouro' ? b[4] - a[4] : b[3] - a[3]),
      r = ab[0],
      o = [topo];
    if (!r) return topo + `<div class="vz" data-k="esp" style="justify-content:center">${ic('mapa')}<span>${x(CA.aviso || 'Nenhuma caça para mostrar ainda')}</span></div>`;
    const oN = olN(p),
      oI = String(CA.reg.indexOf('outland')),
      oT = oN ? cacasO({
        p,
        cn,
        d,
        o: oN,
        r
      }) : null;
    if (!!oT !== olF) {
      olF = !!oT;
      if (olF && MF.r === '') MF.r = oI;else if (!olF && String(MF.r) === oI) MF.r = '';
    }
    let ou = ab.slice(1, 5);
    const eu = ab.find(h => h[0] === cn);
    if (eu && eu !== r && !ou.includes(eu)) ou = [...ou.slice(0, 3), eu];
    const xp = h => h[3] * 1e4,
      au = h => h[4] * 1e3,
      t = tpL(r[5]);
    const vl = G().foco === 'ouro' ? au : xp,
      un = G().foco === 'ouro' ? 'ouro' : 'XP',
      base = eu && eu !== r ? eu : ab[1],
      qz = base && vl(base) ? vl(r) / vl(base) : 0,
      mais = qz >= 3 ? `${dec(Math.round(qz * 10) / 10)} vezes mais ${un}` : `${Math.round((qz - 1) * 100)}% mais ${un}`;
    const vd = !qz ? null : eu === r ? ['v-fica', 'Fique aqui', qz < 1.01 ? `rende igual ao ${x(base[0])}, a 2ª melhor` : `${mais} que o ${x(base[0])}, a 2ª melhor`] : eu ? qz < 1.08 ? ['v-fica', 'Pode ficar no ' + x(eu[0]), qz < 1.01 ? 'trocar não muda quase nada' : `trocar daria só ${mais}`] : [huntJ() ? 'v-fica' : 'v-troca', huntJ() ? 'O jogo leva você' : 'Troque para cá', `${mais} que no ${x(eu[0])}, onde você está`] : ['', 'A que mais rende', qz < 1.01 ? `empata com o ${x(base[0])}` : `${mais} que o ${x(base[0])}, a 2ª`];
    const fk = !!eu && eu !== r && !!qz && qz < 1.08,
      dq = fk ? eu : r,
      td = fk ? tpL(eu[5]) : t,
      ls = fk ? [r, ...ou.filter(h => h !== eu)].slice(0, 4) : ou,
      gm = fk ? Math.round((qz - 1) * 100) : 0;
    const ag = card('agora', 5, 'alvo', fk ? 'Sua caça agora' : G().foco === 'ouro' ? 'Melhor caça para ouro' : 'Melhor caça agora', `<select class="av-b" data-in="av.bike" aria-label="Sua bicicleta">${AV.cfg().bike ? '' : '<option value="" selected>Qual a sua bicicleta?</option>'}${AV.bikes.map(b => `<option value="${b[0]}" ${b[0] === AV.cfg().bike ? 'selected' : ''}>${b[0] === '1' ? b[1] : 'Bicicleta ' + b[1].toLowerCase()}</option>`).join('')}</select>${EST}`, `${p.pk && p.pk !== CA.pk ? `<p class="ag-v v-fica"><b>Você trocou para o ${x(p.pk)}.</b> Refazendo a conta: isto ainda é do ${x(CA.pk)}. Leva cerca de 30 segundos.</p>` : vd ? `<p class="ag-v ${vd[0]}"><b>${vd[1]}:</b> ${vd[2]}.${r[6] && vd[1].startsWith('Pode') === false ? ` Seu ${x(CA.pk)} bate mais forte nela.` : ''}</p>` : ''}<div class="ag"><div class="ag-p" ${fic(dq[0])} style="--tp:${corT(td)}">${pk(dq[0], 96, 'vivo')}</div><div class="ag-i"><div><div class="t e">${x(dq[0])}</div><p class="d">${x(rg(dq[1]))}, mapa Nv ${pt(dq[2])}</p></div><div>${selos(td, 1)}</div><div>${G().foco === 'ouro' ? `<div class="n">${nu(au(dq))}<small>${MOE}ouro/h</small></div><div class="n" style="margin-top:5px">${nu(xp(dq))}<small>XP/h</small></div>` : `<div class="n">${nu(xp(dq))}<small>XP/h</small></div>${SB(xp(dq))}<div class="n" style="margin-top:5px">${nu(au(dq))}<small>ouro/h</small></div>`}</div><p class="d">Nv ${pt(tn + 1)} em <b style="color:var(--p-txt)">${dur((p.tnx - p.tx) / xp(dq) * 36e5)}</b></p></div><div class="lc">${ls.map(h => `<div class="${h[0] === cn ? 'aq' : ''}" ${fic(h[0])} ${dc(`${h[0]}, ${rg(h[1])}, mapa ${pt(h[2])}\nXP por hora: ${g(xp(h))}${SBt(xp(h))}\nOuro por hora: ${g(au(h))}\nTipo: ${tpL(h[5]).map(a => NT[a] || a).join(' e ')}\nEstimado para o seu pokémon ativo, no nível e no tipo do dia de agora.`)}>${pk(h[0], 28)}<div style="min-width:0"><div class="nm"><span class="e">${x(h[0])}</span>${h[0] === cn ? AQ : fk && h === r ? `<small class="gn">${gm < 1 ? 'quase igual' : '+' + gm + '%'}</small>` : `<small>Nv ${pt(h[2])}</small>`}</div>${G().foco === 'ouro' ? barra5(h[4], r[4]) : barra5(h[3], r[3])}</div><span class="n">${G().foco === 'ouro' ? MOE + nu(au(h)) : nu(xp(h)) + SB(xp(h))}</span></div>`).join('')}</div></div>`);
    const AC = autoC(),
      alvoC = AC?.on && (AC.teste ? {
        nome: AC.teste.para
      } : AC.proxima),
      r0 = CA.rota.find(f => f[8] > Date.now()),
      pq = eu && r0 && r0[3] <= tn && r0[0] !== eu[0] && eu[3] ? r0[5] / eu[3] - 1 : -1,
      wC = AC?.on && !AC.teste && AC.estado === 'esperando nivel' && pq >= 0 && pq < .08 ? {
        n: r0[0],
        de: eu[0],
        g: Math.max(1, Math.round(pq * 100))
      } : null;
    const ouR = G().foco === 'ouro',
      R = (ouR ? proxO(p, CA) : CA.rota.filter(f => f[8] > Date.now()).filter((f, i, A) => !i || f[5] > A[0][5])).map((f, i, A) => {
        const dp = i || ouR && f[3] > tn,
          sz = !ouR && alvoC && alvoC.nome === f[0] && (i || AC.teste),
          qdN = (n, o) => !ouR && prevN(d, n)?.[1] || o,
          ini = dp ? f[12] ? f[7] : qdN(f[3], f[7]) : Date.now(),
          fm = A[i + 1]?.[12] ? f[8] : Math.max(ini, qdN(f[4], f[8])),
          tt = tpL(f[9]),
          fica = fm - ini,
          longe = fica > 51e8 || ini - Date.now() > 78e8,
          xr = f[5],
          foi = f[11] || [];
        const pc = i || dp || !eu || f[0] === eu[0] ? -1 : ouR ? eu[4] ? f[6] / eu[4] - 1 : -1 : AC?.on ? -1 : pq,
          nz = pc >= 0 && pc < .08 ? Math.max(1, Math.round(pc * 100)) : 0;
        return `<div class="${i ? '' : 'pr'} ${longe && !sz ? 'lg' : ''} ${sz ? 'sz' : ''}" ${fic(f[0])} style="--tp:${corT(tt)}" ${dc(`${f[0]}\n${nz ? `Só ${nz}% a mais de ${ouR ? 'ouro' : 'XP'} que o ${eu[0]}, onde você está\nAinda não vale trocar: é tão pouco que quase não faz diferença, e a conta pode errar por isso.\nVale trocar quando passar de 8%.\n` : ''}Mapa: ${rg(f[1])}, Nv ${pt(f[2])}\n${dp ? `${huntJ() ? 'O jogo troca sozinho' : 'Trocar'}: ${f[12] ? `quando ${CA.pk} chegar ao Nv ${pt(f[12])}` : `no Nv ${pt(f[3])}`}, perto de ${new Date(ini).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: ini - Date.now() > 15e9 ? 'numeric' : undefined
        })}` : `${nz ? 'Segue como a melhor' : 'Ficar:'} ${A[i + 1]?.[12] ? `até ${CA.pk} chegar ao Nv ${pt(A[i + 1][12])}` : `até o Nv ${pt(f[4])}`}, perto de ${new Date(fm).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit'
        })}`}${ouR ? `\nOuro por hora: ${g(f[6] * 1e3)}` : `${xr == null ? '' : `\nXP por hora${foi.length ? ', com os bônus de hoje' : ''}: ${g(xr * 1e4)}`}${SBt(f[5] * 1e4)}`}${foi.length ? `\nQuando chegar lá, sem os bônus que acabam: ${g(f[10] * 1e4)} por hora\nBônus que já terão acabado: ${foi.join(', ')}` : ''}`)}><span class="nv">${sz ? ic('girar') : ''}${dp ? f[12] ? `ele no Nv ${pt(f[12])}` : `no Nv ${pt(f[3])}` : !ouR && wC && f[0] === wC.n ? `+${wC.g}%` : nz ? `+${nz}%` : 'Agora'}</span>${pk(f[0], 56)}<b class="e">${x(f[0])}</b>${ouR ? `<span class="n">${nu(f[6] * 1e3)}<small>${MOE}ouro/h</small></span>` : xr == null ? '' : `<span class="n">${nu(xr * 1e4)}<small>XP/h</small></span>${SB(xr * 1e4)}`}<span class="d">fica ${longe ? 'uns ' : ''}${durL(fica)}</span></div>`;
      }).join('');
    if (oT) o.push(fila('4 g4c', oT));else o.push(fila('4 g4c', [ag, card('rota', 7, 'rota', 'Próximas caças', `<span class="ro-nt">${ouR ? AC?.on ? 'Trocar sozinho segue o XP, não esta lista' : 'só as que dão mais ouro que a de agora' : 'XP/h com os bônus de hoje'}</span> ${EST}`, `<div class="ro rol" data-k="ro">${R || (ouR ? `<p class="d" style="margin:auto">${CA.rotaOuro ? 'Nenhuma caça à vista dá mais ouro que a sua' : 'Calculando as caças de ouro'}</p>` : '')}</div>${preyL(ab, cn)}${AC ? cacaA(AC, tn, ouR ? null : wC) : cacaJ()}`)]));
    const at = CA.out.filter(a => a[1] <= tn).pop()?.[0] || 0;
    const tmO = (d, a) => {
      const v = prevN(d, a[1]),
        z = v ? v[1] - Date.now() : 0;
      if (!(z > 0)) return '<span class="ot-t"></span>';
      const m = z / 6e4,
        n = (q, u, w) => `${pt(q)} ${q === 1 ? u : w}`,
        t = m < 60 ? n(Math.max(1, Math.round(m)), 'minuto', 'minutos') : m < 2880 ? n(Math.round(m / 60), 'hora', 'horas') : m < 86400 ? n(Math.round(m / 1440), 'dia', 'dias') : m < 1051200 ? n(Math.round(m / 43800), 'mês', 'meses') : n(Math.round(m / 525600), 'ano', 'anos');
      return `<span class="ot-t" ${dc(`Outland ${a[0]} em ${t}\nPerto de ${quandoN(d, a[1])}\nConta seguindo as caças que mais rendem em cada nível. Já desconta os bônus de XP que vão acabar, então não é só o XP por hora de agora.`)}>em <b>${t}</b></span>`;
    };
    const ot = card('out', 3.6, 'portal', 'Outlands', diTem() ? '<button type="button" class="di-ab" data-p="diAb" data-dica="Diário de raros\nMostra cada ida sua à Outland: o que caiu e quanto era esperado.">Diário de raros</button>' : '<span class="oq">área de itens raros</span>', `${oT ? '' : xoFx(xoC(d, p, 7))}<div class="ol rol" data-k="ol" tabindex="0" role="group" aria-label="Outlands">${CA.out.map(a => `<div class="${a[1] <= tn ? 'ab' : ''} ${a[0] === (oT ? oN : at) ? 'at' : ''}"><span class="no">${a[0]}</span><span>abre no <b>Nv ${pt(a[1])}</b></span><span>raros <b>×${dec(a[2])}</b></span><span>${a[1] <= tn ? oT && a[0] === oN ? 'você está aqui' : a[0] === at ? 'melhor aberta' : 'aberta' : `faltam ${pt(a[1] - tn)}`}</span>${a[1] <= tn ? `<button type="button" class="bt ${a[0] === at ? 'pri' : ''}" data-p="outlAb" data-a="${a[0]}" aria-label="Caçar na Outland ${a[0]}" ${dc(`Escolher o que caçar na Outland ${a[0]}\nAbre a lista dos pokémon, do mais rápido para o mais lento. Nada muda até você confirmar.`)}>Mostrar onde</button>` : tmO(d, a)}</div>`).join('')}</div>`);
    const mp = {
      p: 8.4,
      h: `<section class="c mapas" data-k="mapas" data-fixo><h4>${ic('mapa')}Mapas<span class="est" style="margin-left:4px">estimado</span><span class="mf"><label>${ic('lupa')}<input type="text" placeholder="Buscar" aria-label="Buscar pokémon" autocomplete="off" spellcheck="false"></label><select aria-label="Região"><option value="">Todas</option>${CA.reg.map((a, i) => `<option value="${i}">${x(RG[a] || a)}</option>`).join('')}</select><button type="button" data-f>Com vantagem</button></span></h4><div class="mt"><span></span><span>Pokémon</span><span>Tipo</span><span>Região</span><button type="button" data-o="nv">Nível${ic('seta')}</button><button type="button" data-o="xp">XP/h com e sem bônus${ic('seta')}</button><button type="button" data-o="ou">Ouro/h${ic('seta')}</button></div><div class="mt m2" aria-hidden="true"><span></span><span>Pokémon</span><span>Tipo</span><span>Região</span><button type="button" tabindex="-1" data-o="nv">Nível${ic('seta')}</button><button type="button" tabindex="-1" data-o="xp">XP/h com e sem bônus${ic('seta')}</button><button type="button" tabindex="-1" data-o="ou">Ouro/h${ic('seta')}</button></div><div class="ml rol" tabindex="0" role="group" aria-label="Lista de mapas"><div class="mh" style="position:relative"></div></div></section>`
    };
    const cp = oT ? null : compraC(p, d);
    if (cp?.ab) {
      o.push(fila(5, [cp]));
      return o.join('');
    }
    if (cp) o.push(fila(2.1, [cp]));
    o.push(fila(5, [mp, ot]));
    return o.join('');
  };
  let mapaL = [],
    mapaK = '',
    paradoT = 0;
  const HL = 30;
  const lista = forca => {
    const c = host && q('.mapas', host);
    if (!c || !CA) return;
    const ml = q('.ml', c),
      mh = q('.mh', c),
      co = ml.clientWidth >= 1240 ? 2 : 1,
      k = JSON.stringify([MF, busq, nivelAg, CA.em, co]);
    c.classList.toggle('duas', co > 1);
    if (k !== mapaK || !ml.dataset.ok) {
      if (!ml.dataset.ok) {
        ml.dataset.ok = 1;
        q('select', c).value = MF.r;
        q('input', c).value = busq;
      }
      const antes = mapaK && JSON.parse(mapaK),
        sR = q('select', c);
      if (sR.value !== String(MF.r)) sR.value = MF.r;
      mapaK = k;
      const b = busq.trim().toLowerCase(),
        v = h => MF.o === 'xp' ? h[3] : h[4];
      mapaL = CA.L.filter(h => (MF.r === '' ? CA.reg[h[1]] !== 'outland' : h[1] === +MF.r) && (!MF.f || h[6]) && (!b || h[0].toLowerCase().includes(b)));
      mapaL.sort(MF.o === 'nv' ? (a, b) => a[2] - b[2] || a[0].localeCompare(b[0]) : (a, b) => (a[2] > nivelAg) - (b[2] > nivelAg) || (a[2] > nivelAg ? a[2] - b[2] : v(b) - v(a)));
      mh.style.height = Math.ceil(mapaL.length / co) * HL + 'px';
      if (!antes || antes[1] !== busq || JSON.stringify(antes[0]) !== JSON.stringify(MF)) {
        const i = MF.o === 'nv' && !b ? Math.max(0, mapaL.findIndex(h => h[2] > nivelAg) - 3) : 0;
        ml.scrollTop = Math.floor(i / co) * HL;
      }
      for (const e of c.querySelectorAll('[data-o]')) {
        e.setAttribute('aria-pressed', e.dataset.o === MF.o);
        e.classList.toggle('up', e.dataset.o === 'nv');
      }
      const f = q('[data-f]', c);
      f.setAttribute('aria-pressed', !!MF.f);
      f.dataset.dica = `Mostra só as caças em que o ${CA.pk} bate mais forte`;
    }
    const i0 = Math.max(0, Math.floor(ml.scrollTop / HL) - 1) * co,
      i1 = Math.min(mapaL.length, i0 + (Math.ceil((ml.clientHeight || 240) / HL) + 3) * co),
      mx = Math.max(1, ...CA.L.map(h => h[2] <= nivelAg && CA.reg[h[1]] !== 'outland' ? h[3] : 0));
    const s = mapaL.slice(i0, i1).map((h, j) => {
      const fe = h[2] > nivelAg,
        eu = h[0] === cacaAg;
      return `<div class="mr ${fe ? 'fe' : ''} ${eu ? 'aq' : ''}" ${fic(h[0])} style="top:${Math.floor((i0 + j) / co) * HL}px${co > 1 ? `;left:${j % 2 ? 'calc(50% + 8px)' : 0};right:${j % 2 ? 0 : 'calc(50% + 8px)'}` : ''}">${pk(h[0], 26, '', forca)}<span class="nm"><span class="e">${x(h[0])}</span>${eu ? AQ : ''}</span>${selos(tpL(h[5]))}<span>${x(rg(h[1]))}</span><span class="n" style="text-align:left">${pt(h[2])}</span>${fe ? `<span class="fc">${ic('cadeado')}faltam ${pt(h[2] - nivelAg)} níveis</span>` : h[3] ? `<span class="xp">${barra5(h[3], mx)}<span class="n">${nu(h[3] * 1e4)}</span>${SB(h[3] * 1e4) || '<span></span>'}</span><span class="n">${nu(h[4] * 1e3)}</span>` : `<span class="fc">${h[8] === 2 ? 'nível alto' : h[8] ? 'desmaia' : 'não vence'}</span>`}</div>`;
    }).join('') || `<div class="vz" style="padding:14px 6px">${ic('lupa')}<span>Nenhum mapa com esse filtro</span></div>`;
    if (mh.dataset.s !== String(s.length) + i0 + forca + nivelAg + co || forca) {
      const t = document.createElement('template');
      t.innerHTML = s;
      morfa(mh, t.content);
      mh.dataset.s = String(s.length) + i0 + forca + nivelAg + co;
      anima();
    }
  };
  const rolou = () => {
    lista(0);
    clearTimeout(paradoT);
    paradoT = setTimeout(() => lista(1), 180);
  };
  // Bestiário: abates e capturas de cada espécie só existem na janela Pokédex do jogo. Quando a pessoa abre essa janela, o painel anota o que está escrito nela.
  const BMR = [[25e3, '0,05%'], [5e4, '0,15%'], [1e5, '0,5%']],
    BF = {
      r: '',
      t: '',
      f: false,
      o: 'nv',
      ...le('pkp-bst-f', {})
    };
  let bsBusca = '',
    bsL = [],
    bsK = '',
    bsV = null,
    bsC = '',
    bsG = '',
    bsX = 1,
    abAg = 0,
    bsT = 0;
  const bsCh = () => 'pkp-bst:' + contaA.toLowerCase(),
    bsD = () => {
      if (bsC !== contaA) {
        bsC = contaA;
        bsV = contaA ? le(bsCh(), null) : null;
        bsG = bsK = '';
      }
      return bsV;
    },
    bsN = h => bsD()?.e?.[h[7]] || null,
    bsVale = h => CA.reg[h[1]] !== 'outland' && !FOL.has(h[7] > 1025 ? h[7] % 1000 : +h[7]),
    bsFalta = h => {
      const n = bsN(h),
        d = n && bsVale(h) && BMR.find(a => n[0] < a[0]);
      return d ? d[0] - n[0] : 1e12;
    },
    // vitórias por hora: na caça de agora, a medida; nas outras, a mesma estimativa da aba Caças
    bsAb = h => h[2] > nivelAg || !h[3] ? 0 : h[0] === cacaAg && abAg || h[3] * 1e4 / (xpA(h[2]) * bsX),
    bsTempo = h => {
      const a = bsAb(h);
      return a ? bsFalta(h) / a : 1e12;
    },
    bsH = t => {
      const u = (n, um, m) => `${n} ${n === 1 ? um : m}`,
        d = t / 24;
      return t < 1 ? 'menos de 1 h' : t < 23.5 ? Math.round(t) + ' h' : d < 9.95 ? `${String(Math.round(d * 10) / 10).replace('.', ',')} ${d < 1.95 ? 'dia' : 'dias'}` : d < 45 ? Math.round(d) + ' dias' : d < 350 ? u(Math.round(d / 30.4), 'mês', 'meses') : d < 3650 ? `${String(Math.round(d / 36.5) / 10).replace('.', ',')} ${d < 712 ? 'ano' : 'anos'}` : 'mais de 10 anos';
    };
  const leDex = () => {
    if (!contaA || contaA !== quem() || !CA?.L) return;
    const g = q('#grade-dex'),
      l = q('#bst-lista'),
      R = [],
      N = s => +String(s || '').replace(/\D/g, '') || 0;
    if (vis(g)) {
      const k = 'd' + g.childElementCount + (g.firstElementChild?.title || '') + (g.lastElementChild?.title || '');
      if (g._pkpL === g.firstElementChild && bsG === k) return;
      const NM = new Map(CA.L.map(h => [h[0].toLowerCase(), h[7]])),
        NO = new Set(CA.L.filter(h => CA.reg[h[1]] !== 'outland').map(h => +h[7]));
      for (const c of g.querySelectorAll('.dex-card')) {
        const m = /^([\d.]+) derrotas? · ([\d.]+) capturas?$/.exec(c.title),
          zero = c.classList.contains('desconhecido'),
          nu0 = /^#0*(\d+)/.exec(T(q('.dx-n', c))),
          id = nu0 && NO.has(+nu0[1]) ? +nu0[1] : NM.get(T(q('.dx-nome', c)).toLowerCase()) || 0;
        if (id && (m || zero)) R.push([id, m ? N(m[1]) : 0, m ? N(m[2]) : 0]);
      }
      g._pkpL = g.firstElementChild;
      bsG = k;
    } else if (vis(l)) {
      const L = [...l.querySelectorAll('.bst-esp[data-poke]')],
        k = 'b' + L.length + L.slice(0, 3).map(e => T(q('.bst-n', e))).join();
      if (bsG === k) return;
      bsG = k;
      for (const e of L) if (/\d/.test(T(q('.bst-n', e)))) R.push([+e.dataset.poke, N(T(q('.bst-n', e)))]);
    } else {
      bsG = '';
      return;
    }
    if (!R.length) return;
    const o = bsD() || {
      e: {}
    };
    for (const [id, k, c] of R) o.e[id] = [k, c ?? o.e[id]?.[1] ?? -1];
    o.em = Date.now();
    bsV = o;
    guarda(bsCh(), o);
    bsK = '';
  };
  // os três marcos do bônus e quanto tempo de caça falta para cada um
  const bsM = (h, n) => {
    const a = bsAb(h),
      med = h[0] === cacaAg && abAg;
    return `<div class="bm" ${dc(`Tempo até cada bônus\n${a ? `${med ? 'Pelo seu ritmo nesta sessão' : `Estimado para o seu ${CA.pk}`}: perto de ${pt(+a.toPrecision(2))} derrotados por hora\n${BMR.map(m => `${g(m[0])} (+${m[1]}): ${n[0] >= m[0] ? 'já conseguiu' : bsH((m[0] - n[0]) / a)}`).join('\n')}\nConta só o tempo caçando este pokémon` : h[2] > nivelAg ? `O tempo aparece quando você chegar ao nível ${pt(h[2])}` : `Seu ${CA.pk} ainda não vence este pokémon`}`)}>${BMR.map(m => `<span class="${n[0] >= m[0] ? 'ok' : ''}"><small>${g(m[0])}</small><b>${n[0] >= m[0] ? 'feito' : a ? bsH((m[0] - n[0]) / a).replace('menos de ', '<').replace('mais de ', '+') : '–'}</b></span>`).join('')}</div>`;
  };
  const bestiario = ({
    p,
    topo
  }) => {
    if (!CA || CA.conta !== p.conta) return topo + `<div class="vz" data-k="esp" style="justify-content:center">${ic('livro')}<span>${AV.erroCaca() || 'Preparando o Bestiário'}</span></div>`;
    const op = (v, t, s) => `<option value="${v}"${s ? ' selected' : ''}>${x(t)}</option>`;
    return topo + `<section class="c bst" data-k="bst" data-fixo><h4>${ic('livro')}Bestiário<b class="bq"></b><span class="mf"><label>${ic('lupa')}<input type="text" placeholder="Buscar" aria-label="Buscar pokémon" autocomplete="off" spellcheck="false"></label><select data-b="t" aria-label="Tipo">${op('', 'Todos os tipos')}${CA.tp.map(a => [a, NT[a] || a]).sort((a, b) => a[1].localeCompare(b[1])).map(a => op(...a)).join('')}</select><select data-b="r" aria-label="Região">${op('', 'Todas as regiões')}${CA.reg.map((a, i) => op(i, RG[a] || a)).join('')}</select><select data-b="o" aria-label="Ordem"></select><button type="button" data-bf>Só os que consigo caçar</button></span></h4><div class="bs"></div><div class="bl rol" tabindex="0" role="group" aria-label="Lista de pokémon"><div class="bh"></div></div></section>`;
  };
  // Só os cartões à vista existem na página: a lista tem mais de mil pokémon.
  const listaB = forca => {
    const c = host && q('.bst', host);
    if (!c || !CA) return;
    const bl = q('.bl', c),
      bh = q('.bh', c),
      D0 = bsD(),
      larg = bl.clientWidth - 6,
      co = Math.max(1, Math.floor((larg + 8) / 236)),
      lc = Math.floor((larg - (co - 1) * 8) / co),
      al = (D0 ? 148 : 76) + 8,
      k = JSON.stringify([BF, bsBusca, nivelAg, CA.em, D0?.em, contaA, cacaAg, abAg]);
    bsX = (js(() => lerP())?.total || 1) * .95;
    if (k !== bsK || !bl.dataset.ok) {
      const de = bsK && bl.dataset.ok ? JSON.parse(bsK) : null;
      bsK = k;
      if (!D0 && BF.o !== 'nm') BF.o = 'nv';
      const so = q('[data-b=o]', c),
        oh = [['nv', 'Ordem: nível'], ['nm', 'Ordem: nome'], ...(D0 ? [['ab', 'Ordem: mais derrotados'], ['ft', 'Ordem: falta menos para o bônus'], ['tm', 'Ordem: bônus mais rápido']] : [])].map(a => `<option value="${a[0]}">${a[1]}</option>`).join('');
      if (so._h !== oh) so.innerHTML = so._h = oh;
      for (const e of c.querySelectorAll('[data-b]')) if (e.value !== String(BF[e.dataset.b])) e.value = BF[e.dataset.b];
      if (!bl.dataset.ok) q('input', c).value = bsBusca;
      bl.dataset.ok = 1;
      const b = bsBusca.trim().toLowerCase(),
        ti = CA.tp.indexOf(BF.t);
      bsL = CA.L.filter(h => (BF.r === '' || h[1] === +BF.r) && (!BF.t || h[5].includes(ti)) && (!BF.f || h[2] <= nivelAg && h[3]) && (!b || h[0].toLowerCase().includes(b)));
      const nv = (a, z) => a[2] - z[2] || a[0].localeCompare(z[0]);
      bsL.sort(BF.o === 'nm' ? (a, z) => a[0].localeCompare(z[0]) : BF.o === 'ab' ? (a, z) => (bsN(z)?.[0] || 0) - (bsN(a)?.[0] || 0) || nv(a, z) : BF.o === 'ft' ? (a, z) => bsFalta(a) - bsFalta(z) || nv(a, z) : BF.o === 'tm' ? (a, z) => bsTempo(a) - bsTempo(z) || nv(a, z) : nv);
      if (!de || de[1] !== bsBusca || JSON.stringify(de[0]) !== JSON.stringify(BF)) bl.scrollTop = 0;
      const f = q('[data-bf]', c);
      f.setAttribute('aria-pressed', !!BF.f);
      f.dataset.dica = `Esconde os que o ${CA.pk} ainda não alcança ou não vence`;
      q('.bq', c).textContent = pt(bsL.length) + ' pokémon';
      const V = D0 ? CA.L.map(bsN).filter(Boolean) : [],
        bs = q('.bs', c),
        h = D0 ? `<span><b>${pt(V.filter(n => n[0] > 0).length)}</b> já derrotados</span>${V.some(n => n[1] >= 0) ? `<span><b>${pt(V.filter(n => n[1] > 0).length)}</b> já capturados</span>` : ''}<span><b>${pt(CA.L.filter(h => bsVale(h) && bsN(h)?.[0] >= 25e3).length)}</b> com bônus de dano</span><span class="d" ${dc('Bônus de dano\nDerrotar muitas vezes o mesmo pokémon deixa você mais forte contra o tipo dele nas caças do Mapa.\n' + BMR.map(a => `${g(a[0])} derrotados: +${a[1]} de dano`).join('\n') + '\nVale o maior dos três. Lendários, Mega e Outland não contam.')}>${ic('estrela')}Como funciona o bônus</span><span class="d bu">Anotado ${new Date(D0.em).toDateString() === new Date().toDateString() ? 'hoje' : 'em ' + new Date(D0.em).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} às ${FHM.format(D0.em)}. Abra a Pokédex do jogo para atualizar</span>` : `<span class="bv">${ic('aviso')}Quer ver quantos você já derrotou e capturou? Abra a Pokédex do jogo uma vez e o painel anota.</span><button type="button" class="bt" data-p="passoVer" data-a="${x(JSON.stringify(['pokedex', {}]))}">Mostrar onde</button>`;
      if (bs._h !== h) bs.innerHTML = bs._h = h;
    }
    const li = Math.ceil(bsL.length / co);
    bh.style.height = Math.max(0, li * al - 8) + 'px';
    const i0 = Math.max(0, Math.floor(bl.scrollTop / al) - 1) * co,
      i1 = Math.min(bsL.length, i0 + (Math.ceil((bl.clientHeight || 300) / al) + 3) * co);
    const s = bsL.slice(i0, i1).map((h, j) => {
      const i = i0 + j,
        fe = h[2] > nivelAg,
        n = bsN(h),
        px = BMR.find(a => n && n[0] < a[0]),
        an = px ? BMR[BMR.indexOf(px) - 1]?.[0] || 0 : 0,
        ja = n && BMR.filter(a => n[0] >= a[0]).pop(),
        pe = !D0 ? '' : `<div class="bp">${!n ? '<span class="d">ainda sem anotação</span>' : `<span>${n[0] ? `<b>${g(n[0])}</b> ${n[0] === 1 ? 'derrotado' : 'derrotados'}` : '<span class="d">nunca derrotado</span>'}</span>${n[1] > 0 ? `<span class="bc" ${dc(n[1] === 1 ? 'Você já capturou 1' : `Você já capturou ${pt(n[1])}`)}>${ic('bola')}${g(n[1])}</span>` : ''}`}</div>${n && bsVale(h) ? `<div class="bb" ${dc(`${h[0]}: ${pt(n[0])} derrotados\n${ja ? `Já dá +${ja[1]} de dano contra o tipo dele\n` : ''}${px ? `Faltam ${pt(px[0] - n[0])} para +${px[1]}` : 'Bônus completo'}`)}><span class="bar"><i style="width:${px ? r1((n[0] - an) / (px[0] - an) * 100) : 100}%"></i></span><small>${px ? `faltam ${g(px[0] - n[0])}` : 'completo'}</small></div>${bsM(h, n)}` : '<div class="bb"></div>'}`;
      return `<div class="bk ${fe ? 'fe' : ''} ${h[0] === cacaAg ? 'aq' : ''}" ${fic(h[0])} style="--tp:${corT(tpL(h[5]))};left:${i % co * (lc + 8)}px;top:${Math.floor(i / co) * al}px;width:${lc}px;height:${al - 8}px"><div class="bt1">${pk(h[0], 56, '', forca)}<div><b class="e">${x({ Nidoranfe: 'Nidoran ♀', Nidoranma: 'Nidoran ♂' }[h[0]] || h[0])}</b>${selos(tpL(h[5]))}<span class="d e">${fe ? ic('cadeado') : ''}Nv ${pt(h[2])} · ${x(rg(h[1]))}</span></div></div>${pe}</div>`;
    }).join('') || `<div class="vz" style="padding:14px 6px">${ic('lupa')}<span>Nenhum pokémon com esse filtro</span></div>`;
    if (bh._s !== s) {
      bh._s = s;
      const t = document.createElement('template');
      t.innerHTML = s;
      morfa(bh, t.content);
    }
  };
  const rolouB = () => {
      listaB(0);
      clearTimeout(bsT);
      bsT = setTimeout(() => listaB(1), 180);
    },
    filtraB = () => {
      guarda('pkp-bst-f', BF);
      listaB(1);
    };
  const TRO = {
      on: false
    },
    planoT = () => [],
    poeMt = (k, v) => poeG({
      [k]: +v
    }),
    FAZ = {},
    qAnota = () => {},
    questsH = () => '',
    existe = () => '',
    leFi = () => null,
    rolouL = () => {},
    pegou = () => {},
    fechaL = () => {},
    veuL = () => {},
    HP = 36,
    PD = {},
    parL = 0,
    SM = {},
    FP = {},
    lutL = [],
    sobeP = () => {},
    pMerc = () => {},
    soltaF = () => {},
    nivs = () => null,
    btAn = () => '',
    MM0 = {},
    esM = 0,
    semIni = () => 0;
  const entrou = e => {
    const k = e.target.dataset?.in;
    if (!k) return;
    if (k.startsWith('av.')) {
      if (e.type === 'change') mudaA(k.slice(3), e.target);
      return;
    }
    const v = e.target.value;
    if (k.startsWith('mo.')) {
      if (MO) {
        MO[k.slice(3)] = v;
        MO.er = '';
        passo();
      }
      return;
    }
    if (k.startsWith('mp.')) {
      if (MEP) {
        MEP[k.slice(3)] = v;
        MEP.er = '';
      }
      return;
    }
    if (k.startsWith('mg.')) {
      if (MED) {
        MED[k.slice(3)] = v;
        MED.er = '';
        passo();
      }
      return;
    }
    if (k.startsWith('qz.')) return;
    if (k.startsWith('jm.')) {
      if (e.type === 'change') {
        salvaM(e.target);
        ant.h = '';
        passo();
      }
      return;
    }
  };
  const clicou = e => {
    const b = e.target.closest('[data-p]');
    if (b && !b.disabled) {
      some();
      (FAZ[b.dataset.p] || FAZR[b.dataset.p] || FAZA[b.dataset.p])?.(b.dataset.a);
      if (b.dataset.p === 'jnF' || b.dataset.p === 'rcFecha' && true) {
        setTimeout(passo, 260);
        return;
      }
      ant.h = '';
      passo();
    }
  };
  const NR = s => /^\d+$|^\d{1,3}(\.\d{3})+$/.test(s = String(s ?? '').trim()) ? +s.replace(/\./g, '') : NaN;
  const fechaR = () => {};
  const FAZR = {
    ...FAZJ,
    fora: () => abreFora(document.activeElement)
  };
  const FAZA = {
      avSai: () => setTimeout(() => window.PainelPoke?.desligar())
    },
    mudaA = (k, e) => {
      AV.campo(k, e.value);
      ant.h = '';
      passo();
    },
    acertaA = () => {
      for (const e of host.querySelectorAll('.av-b')) if (e !== document.activeElement) {
        const v = AV.cfg()[e.dataset.in.slice(3)] || '';
        if (e.value !== v) e.value = v;
      }
    };
  const forcaH = (n, t) => dicaH(t);
  const REG = {
      "q": 1.6,
      "iv": 22,
      "p": 2,
      "n": 4631,
      "d": [0.298, 0.71, 0.811, 0.876, 0.921, 0.955, 0.983, 1.01, 1.031, 1.052, 1.072, 1.088, 1.105, 1.12, 1.137, 1.154, 1.173, 1.198, 1.225, 1.261, 1.548],
      "r": [0.119, 0.473, 0.657, 0.792, 0.87, 0.924, 0.968, 1.007, 1.04, 1.069, 1.098, 1.128, 1.154, 1.182, 1.216, 1.25, 1.289, 1.335, 1.395, 1.495, 2.2],
      "t": [0.061, 0.341, 0.563, 0.771, 0.881, 0.958, 1.008, 1.048, 1.084, 1.125, 1.163, 1.198, 1.235, 1.274, 1.315, 1.37, 1.43, 1.501, 1.597, 1.755, 3.088],
      "p5": {
        "q": 1.23,
        "iv": 18,
        "p": 5,
        "n": 374,
        "d": [0.62, 0.751, 0.801, 0.853, 0.87, 0.908, 0.933, 0.949, 0.967, 0.989, 1.011, 1.033, 1.057, 1.077, 1.107, 1.137, 1.162, 1.186, 1.232, 1.277, 1.433],
        "r": [0.418, 0.561, 0.661, 0.718, 0.76, 0.807, 0.848, 0.869, 0.912, 0.941, 0.979, 1.028, 1.07, 1.128, 1.175, 1.216, 1.299, 1.374, 1.482, 1.668, 2.629],
        "t": [0.317, 0.484, 0.592, 0.64, 0.676, 0.746, 0.794, 0.848, 0.883, 0.927, 1.012, 1.077, 1.12, 1.181, 1.262, 1.328, 1.403, 1.55, 1.7, 1.963, 3.159]
      },
      "s": {
        "q": 1.29,
        "iv": 21,
        "p": 1,
        "n": 815,
        "d": [0.486, 0.769, 0.821, 0.859, 0.896, 0.921, 0.941, 0.965, 0.989, 1.011, 1.033, 1.063, 1.089, 1.115, 1.146, 1.172, 1.205, 1.237, 1.276, 1.351, 2.269],
        "r": [0.422, 0.577, 0.644, 0.694, 0.737, 0.778, 0.82, 0.879, 0.939, 0.979, 1.021, 1.075, 1.126, 1.193, 1.249, 1.322, 1.403, 1.483, 1.587, 1.792, 3.738],
        "t": [0.322, 0.488, 0.558, 0.619, 0.673, 0.725, 0.784, 0.85, 0.912, 0.973, 1.053, 1.123, 1.203, 1.306, 1.398, 1.492, 1.645, 1.768, 1.939, 2.362, 8.479]
      }
    },
    EXQ = [.95, .8, .8, .8, .8, .95],
    BPO = [0, .05, .1, .25, 1],
    regD = a => a.shiny ? REG.s : a.p === 5 ? REG.p5 : REG,
    mulD = (z, a) => (1 + (BPO[z.p - 1] || 0)) * (a.shiny ? 3 : 1),
    comoQ = a => a.shiny ? 'shiny' : a.p === 5 ? 'P5' : 'comum';
  const ALX = {
      "1": "105.30.105.140.105.55,35.60.40.85.40.70,39.52.43.60.50.65,40.30.30.55.30.85,40.30.32.50.52.65,40.40.35.50.100.70,40.40.40.70.40.20,40.45.35.65.55.70,40.45.40.65.40.65,40.65.40.80.40.65,45.50.35.55.75.40,45.55.45.65.45.75,45.60.30.80.50.65,45.60.40.70.50.45,50.60.45.100.80.65,50.65.45.85.65.95,53.45.35.65.55.70,53.45.40.65.40.65,55.100.60.125.60.110,55.60.40.70.50.45,57.65.45.85.65.95,58.64.58.80.65.80,58.75.83.83.113.40,60.55.145.75.150.40,63.110.70.115.70.90,65.70.70.90.100.70,70.110.70.115.70.90,70.95.115.120.50.85,80.70.70.90.100.70,91.72.90.129.90.108",
      "2": "100.75.115.90.115.85,104.91.63.91.73.68,105.150.90.150.90.95,105.180.100.180.100.115,106.130.90.110.154.90,106.90.130.90.154.110,110.143.85.120.85.85,115.115.85.90.75.100,130.85.80.85.95.60,150.100.120.100.120.90,150.80.44.90.54.80,20.40.90.30.90.25,25.35.70.95.55.45,30.30.42.30.42.70,30.35.30.100.35.80,30.40.70.70.25.60,30.45.55.70.55.85,35.40.100.90.55.35,38.35.35.65.55.50,38.55.85.30.65.30,40.45.65.100.120.90,40.65.30.45.35.60,40.65.95.60.45.35,43.29.131.29.131.37,43.29.31.29.31.37,43.40.90.30.90.25,43.70.48.50.60.38,44.75.35.63.33.45,45.30.15.85.65.65,45.50.45.115.55.95,50.150.50.150.50.150,50.50.77.95.77.91,50.65.107.105.107.86,50.65.65.90.90.100,50.85.125.85.115.20,50.95.90.95.90.180,53.54.53.37.46.45,55.115.70.80.70.90,55.40.85.80.105.40,55.90.80.50.105.96,57.80.91.80.87.75,58.95.145.50.105.30,60.100.60.100.60.120,60.48.45.43.90.42,60.50.100.95.70.65,60.50.120.90.80.30,60.50.40.85.75.95,60.65.60.130.75.110,60.65.80.170.95.130,60.69.95.69.95.36,60.79.105.59.85.36,60.80.110.50.80.45,61.90.45.50.50.160,63.75.60.105.60.105,65.130.60.95.110.65,65.45.43.55.43.72,65.55.115.100.40.60,65.60.75.110.121.64,65.90.120.85.70.60,67.50.100.95.70.65,68.80.50.60.50.102,70.110.75.145.85.145,70.120.100.145.105.20,70.60.62.100.82.80,70.70.70.70.70.70,70.75.60.105.60.105,70.75.80.135.80.135,70.94.50.94.50.66,71.91.63.91.73.68,73.73.73.127.73.121,75.75.55.105.85.30,75.87.63.87.63.98,75.90.90.140.90.115,76.25.45.67.55.24,78.60.85.135.91.36,78.80.105.155.111.56,78.84.78.109.85.100,80.100.50.100.50.200,83.80.80.135.80.121,84.86.88.111.101.60,85.115.80.105.80.50,85.135.100.125.100.70,85.73.70.73.115.67,85.80.70.135.75.90,86.76.86.116.56.95,86.88.92.129.86.126,88.112.80.95.95.60,90.100.90.125.85.90,90.125.90.85.90.100,90.50.34.60.44.70,90.75.75.90.100.70,90.75.85.115.90.55,90.85.75.115.100.115,90.85.85.125.100.95,90.90.85.125.90.100,90.95.85.55.65.70,91.90.106.130.106.77,95.95.85.125.75.55",
      "3": "100.100.100.100.100.100,110.65.75.125.85.30,116.55.85.107.95.29,120.70.110.75.120.85,130.65.60.110.95.65,140.85.95.145.95.130,25.20.15.105.55.90,30.40.55.40.55.60,35.65.35.65.35.65,40.35.30.120.70.105,45.30.40.105.50.20,48.72.48.72.48.48,49.40.55.40.55.60,50.180.20.180.20.150,50.60.95.120.70.70,60.55.90.145.90.80,60.65.65.134.114.70,60.70.65.125.105.90,60.85.50.95.85.110,60.95.50.145.130.30,62.65.65.125.115.80,65.40.50.125.60.30,65.50.35.115.95.95,65.60.110.130.95.65,68.65.65.125.115.80,70.70.115.130.90.60,70.80.102.80.102.40,70.80.70.80.70.110,75.125.70.125.70.115,75.75.130.75.130.95,75.75.75.125.95.40,77.70.90.145.75.43,78.107.75.100.100.70,80.102.120.103.120.100,80.105.105.105.105.80,80.116.75.65.75.119,80.80.80.80.80.80,86.92.88.68.75.73,88.120.75.100.75.142",
      "4": "106.150.70.194.120.140,108.120.141.101.115.115,113.70.120.135.65.52,137.113.89.137.107.97,200.100.50.100.50.80,35.90.45.30.30.40,57.90.95.136.103.29,70.85.65.125.65.120,72.115.87.123.91.142,80.160.60.170.130.80,86.112.108.88.95.93"
    },
    alcR = b => {
      const k = b.join('.');
      for (const a in ALX) if ((',' + ALX[a] + ',').includes(',' + k + ',')) return +a;
      const f = b[3] - Math.max(b[1], b[0]);
      return f <= 0 ? 1 : f < 25 ? 2 : f < 50 ? 3 : 4;
    },
    papR = (b, a) => a >= 3 ? 'longe' : Math.max(b[1], b[3]) < .9 * (b[2] + b[4]) / 2 ? 'tanque' : a === 1 ? 'frente' : 'meio';
  const classe = (b, a, al = alcR(b)) => {
    const g = regua(b, a),
      pp = papR(b, al),
      Z = regD(a),
      m = mulD(a, a),
      m0 = mulD(Z, a),
      v = i => (b[i] + 2 * a.iv[i]) * a.q ** EXQ[i] * m,
      r = i => (b[i] + 2 * Z.iv) * Z.q ** EXQ[i] * m0,
      L = i => posR(Z.r, v(0) / r(0) * v(i) / r(i)),
      fi = L(2),
      es = L(4),
      f = fi < 33,
      e = es < 33,
      nao = pp === 'longe' ? '' : pp === 'meio' ? g.d < 33 ? 'bate pouco' : f && e ? 'aguenta pouco dos dois lados' : '' : f && e ? 'aguenta pouco dos dois lados' : f ? 'aguenta pouco golpe físico' : e ? 'aguenta pouco golpe especial' : pp === 'frente' && g.d < 33 ? 'bate pouco' : '',
      n0 = pp === 'longe' ? g.d : pp === 'tanque' ? g.r : g.t,
      n = nao ? Math.min(n0, 66) : n0,
      s = n >= 67 ? 'forte' : n >= 33 ? 'na media' : 'fraco';
    return {
      s,
      n,
      pp,
      al,
      cq: comoQ(a),
      d: g.d,
      r: g.r,
      fi,
      es,
      k: g.k,
      nao,
      pq: nao || (s === 'forte' ? g.d >= 67 && g.r >= 67 ? 'bate e aguenta bem' : g.d >= 67 ? 'bate muito' : g.r >= 67 ? 'aguenta bem' : 'bom no conjunto' : g.d < 33 ? 'bate pouco' : pp !== 'longe' && g.r < 33 ? 'aguenta pouco' : 'parecido com os que os rivais usam')
    };
  };
  const posR = (L, v) => {
    if (v <= L[0]) return 0;
    for (let i = 1; i < L.length; i++) if (v < L[i]) return Math.round((i - 1 + (v - L[i - 1]) / (L[i] - L[i - 1])) * 5);
    return 100;
  };
  const regua = (b, a, Z = regD(a)) => {
    const m = mulD(a, a),
      m0 = (1 + BPO[Z.p - 1]) * (Z === REG.s ? 3 : 1),
      v = i => (b[i] + 2 * a.iv[i]) * a.q ** EXQ[i] * m,
      r = i => (b[i] + 2 * Z.iv) * Z.q ** EXQ[i] * m0,
      k = b[1] >= b[3] ? 1 : 3,
      D = v(k) / r(k),
      R = v(0) / r(0) * (v(2) + v(4)) / (r(2) + r(4));
    return {
      d: posR(Z.d, D),
      r: posR(Z.r, R),
      t: posR(Z.t, D * R),
      k
    };
  };
  const leCru = () => {
    const c = q('#ficha-corpo');
    if (!c) return null;
    const iv = [...c.querySelectorAll('.fi-stat .fi-iv')].slice(0, 6).map(e => N(T(e).replace(/\D/g, ''))),
      b = [...c.querySelectorAll('.fi-stat-refino .fi-stat-num')].slice(0, 6).map(e => N(T(e).replace(/\D/g, ''))),
      qq = Number((/\d,\d+/.exec(T(q('.pk-selo-q', c))) || [''])[0].replace(',', '.')),
      p = +(/P\s*(\d)/.exec(T(q('.pk-selo-pot', c)))?.[1] || 0);
    if (iv.length < 6 || iv.some(v => !(v >= 1 && v <= 32)) || b.length < 6 || b.some(v => !(v > 0)) || !qq || !(p >= 1 && p <= 5)) return null;
    return {
      nome: T(q('.fi-nome', c)),
      b,
      iv,
      q: qq,
      p,
      shiny: !!q('.hf-shiny', c)
    };
  };
  let clE = null,
    clA = null;
  const clS = () => {
      clE?.remove();
      clE = clA = null;
      document.removeEventListener('pointermove', clF, true);
      document.removeEventListener('keydown', clK, true);
      document.removeEventListener('scroll', clS, true);
    },
    clF = e => {
      if (!clA?.isConnected || !clA.contains(e.target)) clS();
    },
    clK = e => {
      if (e.key === 'Escape') {
        clS();
        e.stopPropagation();
      }
    };
  const machuca = c => {
    const F = AMB.__pkpFichas?.t,
      L = [...(c?.querySelectorAll('.fi-tipos .tipo') || [])].map(e => [...e.classList].find(k => NT[k])).filter(Boolean);
    if (!F || !L.length) return [];
    return Object.keys(NT).map(a => {
      const v = L.reduce((m, d) => m * (F[a]?.[d] ?? 1), 1);
      return [a, v > 1 ? 1 + (v - 1) * 1.5 : v];
    }).filter(z => z[1] > 1).sort((a, b) => b[1] - a[1]);
  };
  const clsB = (e, f, g, s, al, pp, PF, cl) => {
    const MT = machuca(q('#ficha-corpo')),
      vz = v => v.toLocaleString('pt-BR'),
      gT = [...new Set(MT.map(z => z[1]))].map(v => [v, MT.filter(z => z[1] === v)]);
    const Z = regD(f),
      cq = comoQ(f),
      eC = cq !== 'comum',
      cC = eC ? regua(f.b, f, REG).t : 0,
      fi = cl.fi,
      es = cl.es,
      D = [['Dano', 'quanto ele bate', g.d, pp !== 'tanque'], ...[['Aguenta golpe físico', 'vida e DEF', fi], ['Aguenta golpe especial', 'vida e SP.DEF', es]].map(z => [...z, pp !== 'longe'])].sort((a, b) => b[3] - a[3]),
      todos = D.every(z => z[3]),
      fu = {
        longe: ['Luta de longe', `a ${al} quadrados do alvo. O que mais importa é o dano.`],
        tanque: ['Segura a frente', 'e apanha pelo time. O que mais importa é aguentar.'],
        frente: ['Luta colado', 'no alvo. Precisa bater e aguentar.'],
        meio: ['Luta a 2 quadrados', 'do alvo. Precisa bater e aguentar um pouco.']
      }[pp],
      PQ = {
        HP: ['vida', Math.min(fi, es)],
        DEF: ['defesa contra golpe físico', fi],
        'SP.DEF': ['defesa contra golpe especial', es],
        ATK: ['força do golpe', g.d],
        'SP.ATK': ['força do golpe', g.d]
      },
      pot = [f.p > Z.p && f.p >= 3 ? `a potência P${f.p}` : '', f.q >= Z.q ? 'a qualidade' : ''].filter(Boolean),
      fr = PF.map(z => {
        const q = PQ[z[0]],
          v = q?.[1];
        return `<div class="w"><p><b>${z[0]}</b> <span>${q ? q[0] : 'velocidade'}</span><em>${f.iv[z[1]]} <small>de 32</small></em></p><i><u style="width:${Math.max(3, f.iv[z[1]] / 32 * 100)}%"></u></i><p class="r">${v == null ? 'Ele ataca mais devagar que outros iguais a ele.' : v >= 67 ? `${pot.length ? `Compensado: ${pot.join(' e ')} ${pot.length > 1 ? 'cobrem' : 'cobre'} essa falta.` : 'O resto dele cobre essa falta.'}` : v >= 33 ? 'Compensado só em parte.' : 'Nada compensa: aqui ele fica fraco.'}</p></div>`;
      }).join(''),
      h = `<div class="t">${pk((f.shiny ? 'Shiny ' : '') + f.nome, 46)}<div><b>${x(f.nome)}</b><span class="s ${s[1]}">${ic(s[0])}<b>${s[2]}</b></span></div></div><p class="q">${eC ? `Entre os <b>${cq}</b>` : 'De nascença'}: <b class="${s[1]}">${cl.pq}</b></p><p class="f"><b>${fu[0]}</b> ${fu[1]}</p><div class="l">${D.map(z => `<div class="${grauR(z[2])}"><p><b>${z[0]}</b>${z[3] && !todos ? '<span class="im">importa mais</span>' : ''}<em>${{
        ok: 'bom',
        av1: 'médio',
        ruim: 'fraco'
      }[grauR(z[2])]}</em></p><i><u style="width:${Math.max(3, z[2])}%"></u><s></s></i></div>`).join('')}<p class="g"><s></s>${eC ? `um ${cq} mediano` : 'um pokémon comum'}</p></div>${fr ? `<div class="pfx"><b class="h">Ponto fraco de nascença</b>${fr}</div>` : ''}${gT.length ? `<div class="mt"><b class="h">O que mais machuca ele</b>${gT.map(([v, L]) => `<div class="${v >= 5 ? 'mx' : ''}"><span>${L.map(z => `<span class="ti" style="background:${CT[z[0]] || '#556'}"><img src="/img/tipos/${z[0].toLowerCase()}.svg" alt="" width="13" height="13">${x(NT[z[0]])}</span>`).join('')}</span><em>${vz(v)}× <small>o dano</small></em></div>`).join('')}</div>` : ''}<p class="n">${eC ? `<b>${f.shiny ? 'Shiny' : cq} se compara só com ${cq}.</b> ${f.shiny ? 'Todo shiny tem 3 vezes os atributos' : 'Todo P5 tem 2 vezes os atributos'}, então perto de um comum quase todos pareceriam fortes.${cC >= 67 && s[1] !== 'ok' ? ` Este ainda ganha da maioria dos comuns da espécie.` : ''} ` : 'Comparado com os comuns (P1 a P4) que os jogadores usam, cada um medido pela própria espécie. '}O nível não conta.</p>`;
    const abre = () => {
      if (clA === e && clE) return;
      clS();
      clA = e;
      clE = document.createElement('div');
      clE.id = 'pkp-cls-b';
      clE.setAttribute('aria-hidden', 'true');
      clE.innerHTML = h;
      document.body.append(clE);
      const R = e.getBoundingClientRect(),
        w = clE.offsetWidth,
        a = clE.offsetHeight,
        W = innerWidth,
        A = innerHeight,
        cabe = R.left - w - 12 >= 6;
      let X = cabe ? R.left - w - 12 : R.right + 12;
      if (!cabe && X + w > W - 6) X = lim(R.left, 6, W - w - 6);
      const emb = !cabe && R.right + 12 + w > W - 6,
        Y = emb ? R.bottom + 8 + a <= A - 6 ? R.bottom + 8 : Math.max(6, R.top - a - 8) : lim(R.top - 20, 6, Math.max(6, A - a - 6));
      clE.style.left = X + 'px';
      clE.style.top = Y + 'px';
      document.addEventListener('pointermove', clF, true);
      document.addEventListener('keydown', clK, true);
      document.addEventListener('scroll', clS, true);
    };
    e.addEventListener('pointerenter', abre);
    e.addEventListener('pointerleave', clS);
    e.addEventListener('focus', () => {
      if (e.matches(':focus-visible')) abre();
    });
    e.addEventListener('blur', clS);
    e.setAttribute('aria-label', `${f.nome}: ${s[2]}${eC ? ` entre os ${cq}` : ''}. De nascença: ${cl.pq}. ${fu.join(' ')} ${D.map(z => `${z[0]}: ${z[2]} de 100`).join('. ')}.${PF.length ? ` Ponto fraco: ${PF.map(z => `${z[0]} ${f.iv[z[1]]} de 32`).join(', ')}.` : ''}${MT.length ? ` O que mais machuca: ${MT.map(z => `${NT[z[0]]} ${vz(z[1])} vezes`).join(', ')}.` : ''}`);
  };
  const grauR = v => v >= 67 ? 'ok' : v >= 33 ? 'av1' : 'ruim',
    // Abates do inicial: o jogo só mostra na ficha. Entre uma leitura e outra, contaI soma os abates da sessão enquanto ele está em campo.
    leIni = () => {
      const c = q('#ficha-corpo'), b = q('#fi-inicial .fi-ini-n', c);
      if (!b || !/\d/.test(T(b))) return;
      const id = ([...c.querySelectorAll('.txt-num')].map(T).find(t => /^#\d{3,}$/.test(t)) || '').slice(1), o = le(INI, {});
      if (!id) return;
      const on = k => q(`#fi-inicial [data-chave=${k}].on`, c) ? 1 : 0;
      delete o[id];
      guarda(INI, Object.fromEntries([...Object.entries(o).slice(-19), [id, { n: +T(b).replace(/\D/g, ''), a: on('aoe'), z: on('zmove'), t: Date.now() }]]));
    },
    poeCls = () => {
      js(leIni);
      const a = q('#ficha-corpo .fi-placas-heroi');
      if (!a || q('#pkp-cls')) return;
      const f = leCru();
      if (!f) return;
      const cl = classe(f.b, f);
      js(() => guardaCls(f, cl));
      const g = {
          d: cl.d,
          r: cl.r,
          t: cl.n,
          k: cl.k
        },
        s = {
          forte: ['forte', 'ok', 'forte'],
          'na media': ['medio', 'av1', 'na média'],
          fraco: ['fraco', 'ruim', 'fraco']
        }[cl.s],
        al = cl.al,
        pp1 = cl.pp,
        PF = [['HP', 0], ['DEF', 2], ['SP.DEF', 4], [g.k === 1 ? 'ATK' : 'SP.ATK', g.k], ['SPEED', 5]].filter(z => f.iv[z[1]] < 10 && !(pp1 === 'longe' && [0, 2, 4].includes(z[1])) && !(pp1 === 'tanque' && [g.k, 5].includes(z[1]))),
        fun = {
          longe: `Luta de longe (${al} quadrados): o dano conta mais`,
          tanque: 'Segura a frente: a resistência conta mais',
          frente: 'Luta colado: precisa bater e aguentar',
          meio: 'Luta a 2 quadrados: precisa bater e aguentar um pouco'
        }[pp1],
        ln = (n, v) => {
          const c = grauR(v);
          return `<span class="b ${c}"><small>${n}</small><i><u style="width:${Math.max(4, v)}%"></u></i><b>${{
            ok: 'alto',
            av1: 'médio',
            ruim: 'baixo'
          }[c]}</b></span>`;
        },
        e = document.createElement('div');
      e.id = 'pkp-cls';
      e.tabIndex = 0;
      e.setAttribute('role', 'group');
      clsB(e, f, g, s, al, pp1, PF, cl);
      e.innerHTML = `<span class="s ${s[1]}">${ic(s[0])}<b>${s[2]}</b></span>${comoQ(f) !== 'comum' ? `<span class="fu" style="flex:0 0 auto">entre os ${comoQ(f)}</span>` : ''}${ln('Dano', g.d)}${ln('Golpe físico', cl.fi)}${ln('Golpe especial', cl.es)}<span class="fu">${fun}</span>${PF.length ? `<span class="pf">Ponto fraco: <b>${PF.map(z => `${z[0]} (IV ${f.iv[z[1]]} de 32)`).join(', ')}</b></span>` : ''}`;
      a.before(e);
    };
  // Cartão da equipe. A classificação vem da ficha: cada ficha da equipe aberta uma vez fica guardada neste navegador.
  const ESN = 'pkp-especie', poeEsp = (id, n) => {
    n = n && semRef(n);
    const o = le(ESN, {});
    if (!id || !n || o[id] === n) return;
    delete o[id];
    guarda(ESN, Object.fromEntries([...Object.entries(o).slice(-59), [id, n]]));
  };
  const INI = 'pkp-inicial-n', NAS = 'pkp-nasceu',
    guardaCls = (f, cl) => {
      const id = ([...document.querySelectorAll('#ficha-corpo .txt-num')].map(T).find(t => /^#\d{3,}$/.test(t)) || '').slice(1);
      if (!id || !q(`#time .eq-linha[data-id="${id}"]`) && !le(EQP(), []).some(a => a.id === id)) return;
      if (f?.nome) poeEsp(id, String(f.nome).replace(/^Shiny /, ''));
      const o = le(NAS, {}), v = [cl.s, cl.pq];
      if (JSON.stringify(o[id]) === JSON.stringify(v)) return;
      delete o[id];
      guarda(NAS, Object.fromEntries([...Object.entries(o).slice(-59), [id, v]]));
    },
    timeE = () => [...document.querySelectorAll('#time .eq-linha[data-id]')].slice(0, 5).map(e => {
      const n = q('.pl-nome,.ativo-nome', e), l = (e.title || e.dataset.pkpT || '').split('\n'), i = l.findIndex(a => a.includes(' · ')),
        campo = e.classList.contains('ativo-card'), m = /^(.*?)\s*Nv\s*([\d.]+)/.exec(T(n));
      const es = i > 0 ? l[0] : campo && q('[title]:not(.pl-colecao-marca)', n)?.title.split('\n')[0];
      if (m && es) poeEsp(e.dataset.id, es);
      return m && { id: e.dataset.id, ap: m[1].trim(), n: semRef(es || le(ESN, {})[e.dataset.id] || m[1].trim()), nv: N(m[2]) };
    }).filter(Boolean),
    // A equipe de PvP só existe na tela enquanto o PvP do jogo está aberto: lida ali e guardada neste navegador.
    EQP = () => 'pkp-equipe-pvp:' + contaA,
    leSlots = () => {
      const L = contaA ? [...document.querySelectorAll('#modal .pvp-equipe .pvp-slot.cheio[data-pk]')].slice(0, 5) : [];
      if (!L.length) return;
      const E = timeE(), v = L.map(e => {
        const id = e.dataset.pk, m = E.find(a => a.id === id), ap = T(q('.pvp-slot-nome', e)).replace(/^\W*✨\s*/, ''), nv = N((/[\d.]+/.exec(T(q('.pvp-slot-nv', e))) || [''])[0]);
        return m || { id, ap, n: semRef(le(ESN, {})[id] || ap), nv };
      });
      if (v.every(a => a.ap && a.nv) && JSON.stringify(v) !== JSON.stringify(le(EQP(), []))) guarda(EQP(), v);
    },
    // Resultado das lutas: o jogo mostra o PR na tela, e cada luta soma 9 ou tira 6. Só se lê esse número.
    LTS = () => 'pkp-lutas:' + contaA,
    SEM = () => 'pkp-semanas:' + contaA,
    // A semana fecha no sábado às 23:59 de Brasília, e o mês soma as semanas que fecham nele.
    sabP = (t = Date.now()) => {
      const d = new Date(t - 108e5);
      d.setUTCDate(d.getUTCDate() + 6 - d.getUTCDay());
      return d.toISOString().slice(0, 10);
    },
    mesPR = () => {
      const s = sabP(), m = s.slice(0, 7), L = [], d = new Date(m + '-01T12:00:00Z'), R = le(SEM(), {});
      d.setUTCDate(1 + (6 - d.getUTCDay()));
      while (d.toISOString().slice(0, 7) === m) {
        L.push(d.toISOString().slice(0, 10));
        d.setUTCDate(d.getUTCDate() + 7);
      }
      const i = L.indexOf(s), nm = new Date(m + '-15T12:00:00Z').toLocaleDateString('pt-BR', { month: 'long', timeZone: 'UTC' });
      return { nm: nm[0].toUpperCase() + nm.slice(1), pts: L.slice(0, i + 1).reduce((a, k) => a + (R[k] || 0), 0), falta: L.slice(0, i).some(k => !R[k]), al: Math.round(31173 / 4 * L.length / 100) * 100, n: L.length, fim: L[L.length - 1].slice(8) + '/' + m.slice(5) };
    },
    prT = () => N(T(q('#tr-rank-pr'))) || 0;
  let prU = null, prO = null, prA = null;
  const olhaPR = () => {
      const n = prT();
      if (!contaA || !n) { prU = null; return; }
      const R = le(SEM(), {}), sb = sabP();
      // Na virada, o jogo pode mostrar por instantes o PR da semana que fechou: esse não conta como desta.
      if (R[sb] !== n && !(R[sb] == null && R[sabP(Date.now() - 6048e5)] === n)) {
        R[sb] = n;
        guarda(SEM(), Object.fromEntries(Object.entries(R).sort().slice(-10)));
      }
      if (prU && prU[0] === contaA) {
        const d = n - prU[1];
        if (d === 9 || d === -6) {
          const o = le(LTS(), null) || { d: Date.now(), v: 0, x: 0, u: [] };
          o[d > 0 ? 'v' : 'x']++;
          o.u = [d > 0 ? 1 : 0, ...o.u].slice(0, 10);
          guarda(LTS(), o);
        }
      }
      prU = [contaA, n];
    },
    ouvePR = () => {
      const e = q('#tr-rank-pr');
      if (!e || e === prA) return;
      prO?.disconnect();
      prA = e;
      prO = new MutationObserver(olhaPR);
      prO.observe(e, { childList: true, characterData: true, subtree: true });
    },
    cartaoE = () => {
      ouvePR();
      olhaPR();
      const pr = prT(), EP = pr ? le(EQP(), []) : [], E0 = timeE(), E = EP.length ? EP.map(a => E0.find(b => b.id === a.id) || { ...a, n: semRef(le(ESN, {})[a.id] || a.n) }) : E0;
      if (!E.length) return null;
      const o = le(NAS, {}), L = pr ? le(LTS(), null) : null, tot = L ? L.v + L.x : 0,
        G3 = { forte: ['forte', 'ok', 'forte'], 'na media': ['medio', 'av1', 'médio'], fraco: ['fraco', 'ruim', 'fraco'] },
        SZ = E.map(a => SP.get(a.n)).filter(a => a?.cv), MX = [Math.max(24, ...SZ.map(a => a.w)), Math.max(24, ...SZ.map(a => a.h))],
        tm = `<div class="tm" style="grid-template-columns:repeat(${Math.max(3, E.length)},minmax(0,1fr))">${E.map(a => {
          const c = o[a.id], g = c && G3[c[0]];
          return `<div style="--tp:${corT(tps(a.n))}" ${dc(`${a.ap}, nível ${pt(a.nv)}\n${g ? `Nasceu ${g[2]}: ${c[1]}.\nComparado com outros da mesma força de nascença. Não muda com o nível.\nClique para ver onde abrir a ficha dele.` : 'Ainda sem classificação\nClique para ver onde abrir a ficha dele. Basta uma vez: a resposta fica guardada aqui.'}`, 'button')} data-p="passoVer" data-a="${x(JSON.stringify(['ficha', {id: a.id, nome: a.ap}]))}">${pkR(a.n, MX)}${g ? `<span class="slf ${g[1]}">${ic(g[0])}<span>${g[2]}</span></span>` : '<span class="slf">ver ficha</span>'}<span class="e">${x(a.ap)}</span><span class="n"><small>Nv </small>${pt(a.nv)}${g ? `<span class="ncl ${g[1]}">${ic(g[0])}<span>${g[2]}</span></span>` : '<span class="ncl vf">ver ficha</span>'}</span></div>`;
        }).join('')}</div>`;
      if (!pr) return card('eqp', 3.6, 'forte', 'Sua equipe', '', tm);
      const em = q('#tr-rank-emblema')?.getAttribute('src'), M = mesPR(), pc = tot ? Math.round(L.v / tot * 100) : 0, mil = v => g(v);
      return card('eqv', 6.3, 'espada', 'PvP', '', `<div class="eq-a"><div class="eq-r">${em ? `<img src="${x(em)}" alt="">` : ''}<span class="n" data-ct>${pt(pr)}<small>PR</small></span><span class="d">${x(T(q('#tr-rank-nome')))}</span></div>
<div class="eq-v" ${dc(tot ? `Suas lutas de PvP\n${L.v} vitórias e ${L.x} derrotas desde ${dma(L.d)}.\nConta só as lutas feitas com o jogo aberto neste navegador.` : 'Suas lutas de PvP\nA conta começa na próxima luta, com o jogo aberto neste navegador.')}><b class="t">Vitórias</b><p><span class="n">${tot ? pc + '%' : '–'}</span><span>${tot ? `${L.v}V ${L.x}D<br>desde ${dma(L.d)}` : 'a partir da<br>próxima luta'}</span></p><span class="bar" style="--cor:var(--p-ok)"><i style="width:${pc}%"></i></span></div></div>
<div class="eq-b"><p class="eq-h" ${dc(EP.length ? 'Sua equipe de PvP\nLida quando você abriu o PvP do jogo. Se trocar alguém, abra o PvP de novo.' : 'Esta é a equipe de caça\nPara ver a de PvP, abra o PvP do jogo uma vez.')}><b>${EP.length ? 'Equipe de PvP' : 'Equipe de caça'}</b>${EP.length ? '' : '<span>abra o PvP para ver a outra</span>'}</p>${tm}
<div class="eq-m" ${dc(`${M.nm}: soma do PR das ${M.n} semanas do mês\nVocê tem: ${M.falta ? 'pelo menos ' : ''}${pt(M.pts)} pontos\nTop 2.000: perto de ${pt(M.al)}\nFecha em ${M.fim}\nEstimativa: em dezembro de 2026 o 2.000º fez 31.173 pontos em 4 semanas.${M.falta ? '\nA extensão não viu todas as semanas deste mês.' : ''}`)}><p><span>${M.nm}: <b class="o">${M.falta ? 'pelo menos ' : ''}${mil(M.pts)}</b> de <b>~${mil(M.al)}</b> pontos para o Top 2.000</span><span>fecha ${M.fim}</span></p><span class="bar" style="--cor:var(--p-ouro)"><i style="width:${r1(lim(M.pts / M.al * 100, 1, 100))}%"></i></span></div>
${tot ? `<div class="eq-u"><p><b>Últimas lutas</b><span>mais recente</span><u></u><span>mais antiga</span></p><div>${L.u.map(v => `<i class="${v ? 'v' : 'd'}">${v ? '+9' : '−6'}</i>`).join('')}</div></div>` : '<p class="d">Últimas lutas: aparecem aqui depois da próxima.</p>'}</div>`, 'eqp');
    },
    dma = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  let mnE = null,
    mnV = null;
  const fechaMn = () => {
    mnE?.remove();
    mnE = null;
    if (mnV?.isConnected) mnV.focus?.({
      preventScroll: true
    });
    mnV = null;
  };
  const poteJ = o => js(() => AMB.__acoes?.poke?.(o)) || null;
  const alvoMn = t => {
    if (!t?.closest) return null;
    let e;
    if ((e = t.closest('.cm-card.poke')) && !e.classList.contains('cm-card-especie')) {
      const an = +(q('[data-fav]', e)?.dataset.fav || q('[data-anuncio]', e)?.dataset.anuncio || 0),
        id = +e.dataset.id || 0,
        a = an || id ? poteJ(an ? {
          anuncio: an
        } : {
          id
        }) : null;
      return a || {
        nome: T(q('.cm-nome-txt', e) || q('.cm-nome', e)),
        nivel: N(T(q('.cm-sub', e)).replace(/\D/g, '')),
        id
      };
    }
    if (e = t.closest('.poke-linha[data-id],.eco-pk[data-chave]')) {
      const id = +(e.dataset.id || e.dataset.chave.replace(/\D/g, ''));
      return id ? poteJ({
        id
      }) || {
        nome: 'Pokémon',
        id
      } : null;
    }
    if (e = t.closest('#ficha-corpo')) {
      const id = N((/#(\d{3,})/.exec(q('.fi-cartao .txt-num', e) ? [...e.querySelectorAll('.txt-num')].map(T).find(v => /^#\d+$/.test(v)) || '' : '') || [])[1]),
        a = leFi(),
        c = a || leCru();
      return c ? {
        ...poteJ({
          id
        }),
        ...c,
        nome: a?.nome || c.nome,
        id
      } : null;
    }
    if (e = t.closest('#pkp .mcd .lst>div')) {
      const i = q('[data-p=guardaM]', e)?.dataset.a,
        a = PD.mercado?.r?.L?.[+i];
      return a ? {
        ...a,
        id: a.id || poteJ({
          anuncio: a.anuncio
        })?.id || 0
      } : null;
    }
    return null;
  };
  const copiaT = async t => {
    try {
      await navigator.clipboard.writeText(t);
      return true;
    } catch {
      const i = document.createElement('textarea');
      i.value = t;
      i.style.cssText = 'position:fixed;opacity:0';
      document.body.append(i);
      i.select();
      let r = false;
      try {
        r = document.execCommand('copy');
      } catch {}
      i.remove();
      return r;
    }
  };
  const abreMn = ev => {
    if (H.classList.contains('mobile') || mnE?.contains(ev.target)) {
      if (mnE?.contains(ev.target)) ev.preventDefault();
      return;
    }
    const a = alvoMn(ev.target);
    if (!a?.nome) {
      fechaMn();
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    fechaMn();
    some();
    mnV = document.activeElement;
    const s6 = a.iv?.length === 6 && a.iv.every(v => v > 0),
      pode = s6 && existe(a.nome) && a.nivel > 0 && a.q > 0,
      m = mnE = document.createElement('div');
    m.id = 'pkp-menu';
    m.setAttribute('role', 'menu');
    m.setAttribute('aria-label', a.nome);
    m.innerHTML = `<p><b>${x(a.nome)}</b>${a.nivel ? `<span>Nv ${pt(a.nivel)}</span>` : ''}</p><button type="button" role="menuitem" data-m="id" ${a.id ? '' : 'disabled'}>${ic('copia')}<span>Copiar identidade</span><small>${a.id ? '#' + a.id : 'abra a ficha'}</small></button>`;
    document.body.append(m);
    const w = m.offsetWidth,
      h = m.offsetHeight,
      X = ev.clientX || 0,
      Y = ev.clientY || 0;
    m.style.left = lim(X, 6, innerWidth - w - 6) + 'px';
    m.style.top = (Y + h + 6 > innerHeight ? Math.max(6, Y - h) : Y) + 'px';
    m.onclick = async e => {
      const b = e.target.closest('button');
      if (!b) return;
      const fim = t => {
        b.classList.add('ok');
        b.innerHTML = ic('certo') + `<span>${t}</span>`;
        setTimeout(() => {
          if (mnE === m) fechaMn();
        }, 850);
      };
      fim((await copiaT('#' + a.id)) ? 'Copiado' : 'O navegador não deixou copiar');
    };
    m.onkeydown = e => {
      const L = [...m.querySelectorAll('button:not(:disabled)')],
        i = L.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        fechaMn();
      } else if (/^Arrow(Up|Down)$/.test(e.key) && L.length) L[(i + (e.key === 'ArrowUp' ? -1 : 1) + L.length) % L.length].focus();else if (e.key === 'Tab') fechaMn();else return;
      e.preventDefault();
      e.stopPropagation();
    };
    q('button:not(:disabled)', m)?.focus({
      preventScroll: true
    });
  };
  const foraMn = e => {
    if (mnE && !mnE.contains(e.target)) fechaMn();
  };
  document.addEventListener('contextmenu', abreMn, true);
  document.addEventListener('pointerdown', foraMn, true);
  document.addEventListener('wheel', foraMn, {
    capture: true,
    passive: true
  });
  let obC = null,
    obCe = null;
  const ouveC = () => {
    const c = q('#ficha-corpo');
    if (!c || obCe === c) return;
    obC?.disconnect();
    obCe = c;
    obC = new MutationObserver(poeCls);
    obC.observe(c, {
      childList: true
    });
    poeCls();
  };
  const tiraMn = () => {
    clS();
    obC?.disconnect();
    obC = obCe = null;
    prO?.disconnect();
    prO = prA = null;
    mnV = null;
    fechaMn();
    document.removeEventListener('contextmenu', abreMn, true);
    document.removeEventListener('pointerdown', foraMn, true);
    document.removeEventListener('wheel', foraMn, {
      capture: true
    });
    q('#pkp-cls')?.remove();
  };
  const GLO = [...(AMB.__avulso ? [[/\bPrey\b/, 'Prey', 'bônus contra um pokémon de caça, vale um dia. O primeiro sorteio de cada dia é grátis.', 'alvo'], [/Outland/, 'Outland', 'área do Mapa para treinador Nv 150 ou mais, onde caem itens raros.', 'portal'], [/XP\/h|XP por hora/, 'XP', 'faz subir de nível. XP/h é quanto você ganha em 1 hora.', 'raio']] : []), [/\bIVs?\b/, 'IV', 'talento de nascença em cada atributo, de 1 a 32. Maior é melhor.'], [/\bQ \d|[Qq]ualidade/, 'Qualidade (Q)', 'força geral com que ele nasceu. Maior é melhor.'], [/\bP[1-5]\b/, 'P1 a P5', 'potência. P5 é a mais forte.'], [/[Tt]ank/, 'Tankar', 'ficar na frente e segurar os golpes pelo time.'], [/[Ss]em bônus/, 'Bônus', 'VIP, boosts e eventos que aumentam o XP por um tempo.'], [/\bTM\b/, 'TM', 'golpe especial que acerta uma área.']];
  let nmS = null,
    nmC = null;
  const nomesD = t => {
    if (!nmS || nmC !== CA) {
      nmC = CA;
      nmS = new Set((CA?.L || []).map(h => h[0]));
    }
    const W = String(t).replace(/[,;:()+]/g, ' ').split(/\s+/),
      R = [],
      tem = n => n.length > 2 && (nmS.has(n) || existe(n) === n);
    for (let i = 0; i < W.length && R.length < 2; i++) {
      const d = W[i] + ' ' + (W[i + 1] || ''),
        n = tem(d) ? d : tem(W[i]) ? W[i] : '';
      if (n) {
        if (n === d) i++;
        if (!R.includes(n)) R.push(n);
      }
    }
    return R;
  };
  const CLR = [[/^Pelos stats-base da espécie: folga = SP\.ATK (\d+) − o maior entre ATK (\d+) e HP (\d+) = ([-−]?\d+)\..*de 1 a (\d+) → 2 casas; de (\d+) a (\d+) → 3; (\d+) ou mais → (\d+)\./, (m, s, a, h, f, c2, c3, c3m, c4, mx) => {
      f = +f.replace('−', '-');
      const n = f <= 0 ? 1 : f < +c3 ? 2 : f < +c4 ? 3 : +mx,
        e = k => k === n ? ' ← ele' : '',
        M = Math.max(+a, +h);
      return `${n === 1 ? 'Luta de perto\nEle precisa encostar no inimigo para bater.' : `Luta de longe\nEle acerta inimigos a até ${n} quadrados de distância.`}\n@h A conta\nAtaque especial (SP.ATK): ${s}\n${+a >= +h ? 'Ataque comum (ATK)' : 'Vida (HP)'}: ${M}\nDiferença (folga): ${s} − ${M} = ${String(f).replace('-', '−')}\n@h O que a diferença dá\n0 ou menos: de perto${e(1)}\nDe 1 a ${c2}: 2 quadrados${e(2)}\nDe ${c3} a ${c3m}: 3 quadrados${e(3)}\n${c4} ou mais: ${mx} quadrados${e(+mx)}\n@d Entra na conta o maior entre ataque (ATK) e vida (HP). Subir de nível (Nv) não muda.`;
    }], [/^A equipe do jogo escolheu o alcance desta espécie/, () => 'De que distância ele ataca\nCada espécie tem a sua distância.\nSubir de nível não muda isso.'], [/^BST total: a soma dos seis stats-base/, () => 'Força total da espécie (BST)\nQuanto maior, mais forte a espécie.\n@h A conta\n@d Vida (HP) + ataque (ATK) + defesa (DEF) + ataque especial (SP.ATK) + defesa especial (SP.DEF) + velocidade (SPD)\n@d É igual para todos da mesma espécie.'], [/^Mesmo mapa, mesmos pokemon e mesmo nível \d+ em todas/, () => 'Qual Outland escolher?\nOs pokémon são os mesmos em todas.\nQuanto maior o número, mais fácil cair item raro.\n@h A conta\n@d Chance do item na Outland 1 × multiplicador da Outland escolhida'], [/^Vai para a Coleção quem, depois de evoluir até o fim.*/, m => {
      const e = /um (\S+) de nota ([\d,]+) que vira um (\S+) de ([\d,]+).*mínima em ([\d,]+)/.exec(m);
      return `Guardar os que têm futuro\nGuarda sozinho o pokémon que vai ficar bom quando evoluir.${e ? `\n@h Exemplo\n${e[1]} hoje: nota ${e[2]}\nQuando virar ${e[3]}: nota ${e[4]}\nSua nota mínima: ${e[5]}\n@d ${e[4]} é maior que ${e[5]}, então ele é guardado.` : ''}`;
    }], [/^Escolhe os de MENOR nota do Depot \(até (\d+) por vez/, (m, n) => `Escolher os piores\nMarca até ${n} dos seus pokémon mais fracos para sacrificar.\nOs especiais ficam de fora: shiny, inicial, potência 5 (P5) e os da Coleção, por exemplo.`], [/^Boss Raid: \+([\d.,]+)% de XP do treinador.*até a próxima guerra \((.+?)\)/, (m, p, q) => `Prêmio da guild: +${p}%\nTodos ganham mais experiência (XP) e mais itens (farm).\nVale até: ${q}\n@d Quanto mais vida (HP) as reservas tiram do boss, maior o prêmio.\nClique para ver o Boss Raid.`], [/^Boss Raid: \+([\d.,]+)% XP treinador/, (m, p) => `Prêmio da guild: +${p}%\nTodos ganham mais experiência (XP) e mais itens (farm).\n@d Quanto mais vida (HP) as reservas tiram do boss, maior o prêmio.`], [/^\+([\d.,]+)% de XP do treinador e do pokemon para a guild inteira, até (.+?)\. Bancado por: (.+?)\. Clique/, (m, p, q, w) => `Bônus da guild: +${p}% de experiência (XP)\nVale até: ${q}\nQuem pagou: ${w}\nClique para ver o banco da guild.`], [/^Assista às lives oficiais na (\S+) e troque.*\+([\d.,]+)%/, (m, k, p) => `Ganhe +${p}% assistindo à ${k}\n1. Assista às lives do jogo.\n2. Junte pontos no canal.\n3. Troque os pontos por horas de bônus.\nClique para ver.`], [/^Ao vivo agora na (\S+): (.+?)\. Assista.*\+([\d.,]+)%/, (m, k, c, p) => `Tem live agora na ${k}!\nCanal: ${c}\nAssista, junte pontos e troque por +${p}% de bônus.\nClique para ver.`], [/^(.+?): ([\d.]+) nesta sessão — cada entrada na arena do boss/, (m, n, q) => `${n}\nVocê gastou: ${q}\nCada luta contra um boss gasta 1.`], [/^O SPD não refina: /, () => 'A velocidade (SPD) não melhora aqui\nEla já vem com o pokémon quando ele nasce.\n@h O que deixa o golpe mais rápido\n@d Velocidade da espécie (Speed base) + talento de nascença (IV) de velocidade'], [/^Você precisa estar online, com o jogo aberto\. Não estava às 00h/, () => 'Entre no jogo todo dia\nO prêmio do dia sai sozinho quando você entra.\nSe ficar um dia sem entrar, volta para o Dia 1.'], [/^Ligado, a vitrine mostra uma linha por espécie/, () => 'Juntar os iguais\nLigado: mostra cada espécie uma vez só\nDesligado: mostra todos os anúncios'], [/^Sem a cena, a batalha não tem onde aparecer/, () => 'A luta não aparece neste modo\nVocê só recebe o resultado.\nDesligue o modo para assistir.'], [/^Você está no Safari: seus boosts/, () => 'Você está no Safari\nSeus bônus de XP comprados estão em pausa.\nO VIP e os bônus de live e guild continuam.'], [/^No Showdown não entram .*Acima do nível (\d+)/, (m, n) => `Quem pode lutar no Showdown?\nNão podem: shiny, lendário, mítico, potência 5 (P5), os da Outland e quem tem golpe especial (Z-Move ou TM).\nQuem passa do nível (Nv) ${n} luta como se fosse ${n}.`], [/^Boost dos Atrasados: XP (.+?) no treinador e nos pokemon/, (m, t) => `Ajuda para alcançar os outros\nVocê ganha XP ${t}.\nEnquanto durar, desmaiar não tira XP.`], [/^Ao2: cada golpe dele/, () => 'Acerta 2 de uma vez (Ao2)\nCada golpe pega o alvo e mais 1 selvagem do lado.\nNão funciona na Outland.'], [/^Na hora da guerra, as reservas da guild.*até \+([\d.,]+)%/, (m, p) => `Quem ficou fora da guerra também ajuda\nEles lutam juntos contra um boss.\nQuanto mais dano, maior o prêmio da guild: até +${p}%.`], [/^Preço médio pago por unidade no RMT nos últimos (\d+) dias/, (m, d) => `Quanto costuma valer no mercado (RMT)\nÉ o preço médio dos últimos ${d} dias.\n@h A conta\n@d Total pago ÷ quantidade vendida\nToque para ver quem está vendendo.`], [/^Um anúncio muda de preço no máximo a cada (\d+) minutos/, (m, n) => `Espere um pouco para mudar o preço\nSó dá para mudar uma vez a cada ${n} minutos.\nTirar o anúncio pode a qualquer hora.`], [/^Você poderá editar o preço deste anúncio em (.+?)\. Um anúncio muda/, (m, t) => `Espere um pouco para mudar o preço\nFalta: ${t}`], [/^Escolhe os (\d+) mais fortes do filtro Local/, (m, n) => `Montar o time para mim\nEscolhe seus ${n} mais fortes e já coloca cada um no lugar certo.`], [/^Você ainda não tem Osso do Sacrifício: ele cai na Outland, 1 em ([\d.]+)/, (m, n) => `Você ainda não tem este osso\nEle cai na Outland, mas é bem raro.\n@h A conta\nChance na Outland 1: 1 em ${n}\n@d Outlands maiores e o bônus de itens (Loot Boost) aumentam a chance.`], [/^Mega evolui este pokemon sem precisar/, () => 'Fazer a Mega Evolução\nVocê precisa da pedra Mega dele.\nEle pode estar guardado, não precisa estar lutando.'], [/^Evolui este pokemon sem precisar/, () => 'Evoluir\nVocê precisa do nível certo e da pedra de evolução.\nEle pode estar guardado, não precisa estar lutando.'], [/^Este pokemon segura um Exp\. Share/, () => 'Ele está segurando um item\nTire o divisor de XP (Exp. Share) antes de vender.\nAbra a Mochila, vá em Itens Raros e clique em Remover.'], [/^Vende ao NPC, na hora da captura/, () => 'Vender sozinho\nO pokémon capturado que não for para a Coleção é vendido à loja do jogo (NPC) na hora.\nOs especiais nunca são vendidos.'], [/^Baixa este pokemon para o nível que você escolher.*\(Nv ([\d.]+)\)/, (m, n) => `Diminuir o nível\nUse quando ele está forte demais para obedecer você.\nMenor nível (Nv) possível: ${n}`], [/^Boost do Sacrifício Shiny valendo.*?\+([\d.,]+)% de XP.*?\+([\d.,]+)% de farm, até (.+?)\.?$/, (m, p, f, q) => `Bônus do Sacrifício Shiny\nMais experiência (XP): +${p}%\nMais itens (farm): +${f}%\nVale até: ${q}`], [/^Salva a Pokedex inteira numa planilha/, () => 'Baixar a Pokedex\nSalva os dados de todos os pokémon em uma planilha.\nSe for usar com inteligência artificial (IA), anexe o arquivo em vez de colar o texto.\nDá para baixar 1 vez por hora.'], [/^Copia a ficha deste pokemon em texto/, () => 'Perguntar à inteligência artificial (IA)\nCopia os dados deste pokémon.\nDepois é só colar no ChatGPT.'], [/^Copia a tabela de todas as espécies/, () => 'Perguntar à inteligência artificial (IA)\nCopia os dados de todos os pokémon e abre o ChatGPT.\nDepois é só colar (Ctrl+V).'], [/^Copia o manual inteiro e abre o ChatGPT/, () => 'Tirar dúvidas com inteligência artificial (IA)\nCopia o manual do jogo e abre o ChatGPT.\nDepois é só colar (Ctrl+V) e perguntar.'], [/^Comissão queimada nas vendas em gemas/, () => 'Taxa das vendas em gemas\nÉ a parte que o jogo cobra em cada venda.\n'], [/^Excluir esta conversa da sua lista/, () => 'Apagar esta conversa\nSome só para você. Clique de novo para confirmar.\nSe a pessoa escrever, ela volta.'], [/^Dica: com \+ antes ou depois do nome/, () => 'Procurar a família toda\nEscreva + junto do nome.\nExemplo: +bulbasaur mostra também as evoluções dele.'], [/^Aqui aparecem os pokemon da equipe, na ordem da Pokedex/, () => 'Time deste treinador\nVocê vê quem luta, mas não o lugar de cada um.\nO lugar só ele vê.'], [/^Baixa a Tabela de preços como planilha.*as ([\d.]+) linhas/, (m, n) => `Baixar os preços\nSalva em uma planilha o que está na tela.\nVão até ${n} linhas.`], [/^O Absorb Bulb aquece este ovo por (.+?): ele choca ([\d.,]+)%/, (m, p, n) => `Chocar mais rápido\nEste ovo abre ${n}% mais rápido.\nCusta: ${p}\nServe só para este ovo.`], [/^Este ovo está aquecido pelo Absorb Bulb: choca ([\d.,]+)%/, (m, n) => `Ovo aquecido\nEle abre ${n}% mais rápido.\nServe só para este ovo.`], [/^Quem sai de uma guild espera (.+?) para entrar em outra, e (.+?) para entrar no time/, (m, a, b) => `Saiu da guild? Tem espera\nPara entrar em outra: ${a}\nPara lutar na guerra por ela: ${b}`], [/^Seu lance de (.+?) Gemas está reservado/, (m, n) => `Você está ganhando o leilão\nSeu lance: ${n} gemas\nSe alguém oferecer mais, suas gemas voltam para você.`], [/^O boss luta sempre no nível (\d+)/, (m, n) => `O boss é sempre nível ${n}\nLevar um pokémon mais forte não deixa ele mais difícil.`], [/^Cria uma busca do Radar do RMT/, () => 'Avise quando aparecer\nO jogo avisa quando alguém anunciar o que você está procurando.'], [/^O Nv (\d+) é só o mínimo para evoluir/, (m, n) => `Precisa do nível (Nv) ${n} para evoluir\nEle não perde nível quando evolui.`], [/^Lendário não tem nota/, () => 'Lendário não tem nota\nEle é forte demais para a escala de 0 a 10.'], [/^Tira da vitrine as variantes de Outland/, () => 'Esconder os da Outland\nTira da lista os pokémon especiais de lá, como o Brave Blastoise.'], [/^Contar no chat: os seus números desta espécie/, () => 'Mostrar no chat\nConta para todos os seus números com este pokémon.\nPode usar a cada 2 minutos.'], [/^⚔ somado da equipe de guerra/, () => 'Força da guild na guerra\nÉ a soma da força de quem vai lutar.']],
    claro = t => {
      t = String(t || '').trim();
      const L = t.split('\n').map(s => s.trim()).filter(Boolean);
      let mex = false;
      const R = L.flatMap(s => {
        for (const [r, f] of CLR) {
          const m = r.exec(s);
          if (m) {
            mex = true;
            return f(...m).split('\n');
          }
        }
        if (s.length <= 90) return [s];
        const F = s.split(/(?<=[^\s.][.!?])(?<!\b(?:Ex|Nv|Sr|Dr|vs|etc)\.)\s+(?=[A-ZÀ-Ú+])/);
        if (F.length > 1) mex = true;
        return F;
      });
      return mex ? '@largo\n' + R.join('\n') : t;
    };
  const dicaH = t => {
    const L = String(t || '').split('\n').filter(Boolean),
      lg = L[0] === '@largo' && !!L.shift(),
      par = s => /^([^:]{2,30}): (.+)$/.exec(s);
    if (L.length < 2) return x(L[0] || '');
    let tp = '';
    const it = L.findIndex(s => s.startsWith('@tipo '));
    if (it >= 0) tp = L.splice(it, 1)[0].slice(6);
    const iF = L.findIndex(s => s.startsWith('@foto ')),
      fo = iF >= 0 ? L.splice(iF, 1)[0].slice(6) : '';
    const vs = L.filter(s => s.startsWith('@vs ')).map(s => s.slice(4).split('|')),
      mx = Math.max(1, ...vs.map(v => +v[1]));
    let ti = '',
      jv = 0;
    if (lg ? L[0].length <= 70 : !par(L[0])) {
      const h = L.shift(),
        N = tp || fo || vs.length ? [] : / no lugar d/.test(h) ? nomesD(h).reverse() : nomesD(h);
      ti = `<div class="dk-c">${fo ? `<img src="${x(fo)}" alt="" width="32" height="32" style="object-fit:contain">` : tp ? selos([tp]) : N.map(n => pk(n, N.length > 1 ? 34 : 42)).join(N.length > 1 ? ic('seta') : '')}<b class="dk-t">${x(h)}</b></div>`;
    }
    const g = lg ? [] : GLO.filter(z => z[0].test(t)).slice(0, 2);
    return ti + `<div class="dk">${L.map(s => {
      const e = /^@(sim|nao) (.+)$/.exec(s);
      if (e) return `<div class="dk-r ${e[1]}">${ic(e[1] === 'sim' ? 'forte' : 'certo')}<b>${x(e[2])}</b></div>`;
      if (s.startsWith('@vs ')) {
        if (jv++) return '';
        return `<div class="dk-v">${vs.map((v, i) => `${pk(v[0], 38)}<div><p><b class="e">${x(v[0])}</b><span>${x(v[2])}</span></p><i><u class="${i ? '' : 'pri'}" style="width:${Math.max(4, v[1] / mx * 100)}%"></u></i></div>`).join('')}</div>`;
      }
      if (lg && /^@[hd] /.test(s)) return `<p class="dk-${s[1]}">${x(s.slice(3))}</p>`;
      const m = par(s);
      if (lg && m && s.endsWith(' ← ele')) return `<span class="dk-e">${x(m[1])}</span><b class="dk-e">${x(m[2])}</b>`;
      if (lg && m && m[2].length > 42) return `<p><span class="dk-n">${x(m[1])}:</span> ${x(m[2])}</p>`;
      const tp1 = m && /^Trocar por (.+)$/.exec(m[1]);
      return m ? `<span>${tp1 ? `<span style="display:inline-flex;align-items:center;gap:4px">Trocar por ${pk(tp1[1], 24)} ${x(tp1[1])}</span>` : x(m[1])}</span><b>${x(m[2])}</b>` : `<p>${x(s)}</p>`;
    }).join('')}</div>` + (g.length ? `<div class="dk-g">${g.map(z => `<p>${z[3] ? ic(z[3]) + ' ' : ''}<b>${z[1]}</b> ${z[2]}</p>`).join('')}</div>` : '');
  };
  const nomeEq = a => {
    if (!H.hasAttribute('data-pkp-tela') || !a.matches('#time .eq-linha:not(.ativo)')) return '';
    const n = T(q('.pl-nome', a)), s = [...a.querySelectorAll('.pk-selos>*')].map(T).filter(Boolean).join(' · ');
    return n ? n.replace(/\s*Nv\s*/, ' Nv ') + (s ? '\n' + s : '') + '\n' : '';
  };
  // Tela muito larga (ultrawide): letras, fotos e cartões crescem juntos, em vez de o painel só esticar. zf é esse aumento.
  // zl é o aumento da lateral, do menu e do Cofre, que já são maiores: metade do outro.
  let zf = 1, zl = 1;
  const zoomTela = (w, h) => w < 2450 ? 1 : Math.max(1, Math.min(2, Math.floor(Math.min((w - 350) / 1560, (h - 200) / 690) * 4) / 4));
  const pinta = () => {
    const a = alvoDica;
    if (!a || !dica || !a.isConnected) return some();
    const fc = a.dataset.forca,
      h = fc ? forcaH(fc, a.dataset.dica) : dicaH(rs(a.dataset.dica ?? (tt?.e === a ? claro(nomeEq(a) + (a.id === 'ativo-card' && ehIni(a) ? 'Clique na foto: abre a ficha\nClique no resto: progresso do AOE e do Z-Move\n' + tt.v.split('\n').slice(1).join('\n') : tt.v)) : '')));
    if (dica._h === h && !dica.hidden) return;
    dica._h = h;
    dica.className = fc ? 'fc' : /dk-v|dk-r/.test(h) ? 'rico' : !a.dataset.dica && tt?.e === a && claro(tt.v).startsWith('@largo') ? 'lg' : '';
    dica.innerHTML = h;
    dica.hidden = false;
    dica.style.zoom = zf === 1 ? '' : zf;
    dica.style.left = '0px';
    const pai = dica.offsetParent,
      P0 = pai.getBoundingClientRect(),
      z = P0.width / pai.offsetWidth || 1,
      R = a.getBoundingClientRect(),
      w = dica.offsetWidth * zf,
      al = dica.offsetHeight * zf,
      cx = (R.left + R.width / 2 - P0.left) / z,
      tp = (R.top - P0.top) / z,
      bt = (R.bottom - P0.top) / z;
    dica.style.left = lim(cx - w / 2, 6, pai.offsetWidth - w - 6) / zf + 'px';
    dica.style.top = (tp - al - 7 > 4 ? tp - al - 7 : lim(bt + 7, 4, pai.offsetHeight - al - 4)) / zf + 'px';
  };
  const garD = a => {
    if (!dica) {
      dica = document.createElement('div');
      dica.id = 'pkp-dica';
      dica.hidden = true;
      dica.setAttribute('aria-hidden', 'true');
    }
    const p = a?.closest?.('dialog[open]') || document.body;
    if (dica.parentElement !== p) p.append(dica);
  };
  let tt = null,
    ttE = 0;
  // Balão nenhum abre com o botão do mouse apertado (arraste) nem logo ao soltar, com o mouse ainda parado no lugar.
  let soltoT = null;
  const pegando = e => {
    if (e.buttons || H.classList.contains('arrastando-equipe')) return true;
    if (soltoT && Math.hypot(e.clientX - soltoT[0], e.clientY - soltoT[1]) < 5) return true;
    soltoT = null;
    return false;
  };
  const soltaT = () => {
      clearTimeout(ttE);
      if (!tt) return;
      const {
        e,
        v,
        eq
      } = tt;
      tt = null;
      delete e.title;
      delete e.dataset.pkpTt;
      if (eq && !e._pjI) delete e.dataset.pkpT;
      if (e.getAttribute('title') === '') {
        if (v && !(eq && e._pjI)) e.setAttribute('title', v);else e.removeAttribute('title');
      }
    },
    prende = e => {
      const v = e.title,
        eq = e.matches('#time .eq-linha') && !e.dataset.pkpT;
      tt = {
        e,
        v,
        eq
      };
      if (eq) e.dataset.pkpT = v;
      e.dataset.pkpTt = '';
      e.setAttribute('title', '');
      Object.defineProperty(e, 'title', {
        configurable: true,
        get: () => v === undefined ? '' : tt?.e === e ? tt.v : v,
        set: n => {
          if (tt?.e === e) {
            tt.v = String(n);
            if (alvoDica === e) pinta();
          }
        }
      });
    },
    sobreT = e => {
      if (morto || e.pointerType === 'touch' || H.classList.contains('mobile') || !e.target.closest) return;
      if (pegando(e)) {
        clearTimeout(ttE);
        if (H.classList.contains('arrastando-equipe')) {
          fechaI();
          some();
        }
        return;
      }
      const T0 = e.target.closest('[title],[data-pkp-tt]'),
        T1 = T0 instanceof HTMLElement && T0.title.trim() ? T0 : null,
        D0 = e.target.closest('[data-dica],[data-lp]'),
        fora = !host?.contains(e.target) && !barra?.contains(e.target);
      if (T1 !== tt?.e) {
        soltaT();
        if (T1) prende(T1);
      }
      clearTimeout(ttE);
      if (D0 && (!T1 || T1.contains(D0))) {
        if (fora) mostra(e);
        return;
      }
      if (!T1) {
        if (fora) some();
        return;
      }
      if (T1 === alvoDica) return;
      some();
      ttE = setTimeout(() => {
        if (tt?.e !== T1 || !T1.isConnected) return;
        alvoDica = T1;
        garD(T1);
        dica._h = null;
        pinta();
      }, 220);
    },
    saiT = () => {
      soltaT();
      some();
    },
    apertaT = () => {
      clearTimeout(ttE);
      if (alvoDica && !host?.contains(alvoDica) && !barra?.contains(alvoDica)) some();
    };
  document.addEventListener('pointerover', sobreT);
  document.documentElement.addEventListener('pointerleave', saiT);
  document.addEventListener('pointerdown', apertaT, true);
  const mostra = e => {
    const a = e.target.closest?.('[data-dica],[data-lp]');
    if (!a) return some();
    if (pegando(e)) return;
    garD(a);
    if (a === alvoDica && !dica.hidden) return;
    alvoDica = a;
    dica._h = null;
    pinta();
  };
  const some = () => {
    alvoDica = null;
    if (dica) dica.hidden = true;
  };
  const ouve = el => {
    el.addEventListener('pointerover', mostra);
    el.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'touch') some();
    });
    el.addEventListener('focusin', e => {
      if (e.target.matches(':focus-visible')) mostra(e);
    });
    el.addEventListener('focusout', some);
    el.addEventListener('keydown', e => {
      if (e.key === 'Escape' && alvoDica) {
        some();
        e.stopPropagation();
        return;
      }
      if (e.target.matches('input,select')) e.stopPropagation();
    });
    el.addEventListener('scroll', e => {
      some();
      clearTimeout(rolA);
      rolA = setTimeout(anima, 90);
      if (e.target.classList?.contains('ml')) rolou();else if (e.target.classList?.contains('bl')) rolouB();else if (e.target.classList?.contains('pl')) rolouL();
    }, {
      passive: true,
      capture: true
    });
  };
  const filtra = () => {
    guarda('pkp-mapas', MF);
    lista(1);
  };
  const recV = {};
  let recS = null;
  const recorta = () => {
    let n = 0;
    for (const c of document.querySelectorAll('#time .eq-linha>canvas,#time .ativo-arte canvas')) {
      const id = c.closest('.eq-linha')?.dataset.id,
        k = id + '|' + c.width + '|' + c.height;
      if (!/^\d+$/.test(id) || recV[id]?.k === k || !c.width) continue;
      try {
        const w = c.width,
          h = c.height,
          d = lerCopia(c).getImageData(0, 0, w, h).data;
        let a = w,
          b = h,
          x = -1,
          y = -1;
        for (let i = 3, p = 0; i < d.length; i += 4, p++) if (d[i] > 20) {
          const u = p % w,
            v = p / w | 0;
          if (u < a) a = u;
          if (u > x) x = u;
          if (v < b) b = v;
          if (v > y) y = v;
        }
        if (x < 0) continue;
        a = Math.max(0, a - 2);
        b = Math.max(0, b - 2);
        x = Math.min(w, x + 3);
        y = Math.min(h, y + 3);
        recV[id] = {
          k,
          r: `#time .eq-linha[data-id="${id}"] canvas{object-view-box:inset(${b}px ${w - x}px ${h - y}px ${a}px)}`
        };
        n++;
      } catch {
        recV[id] = {
          k,
          r: ''
        };
      }
    }
    if (n || !recS?.isConnected && Object.keys(recV).length) {
      if (!recS?.isConnected) {
        recS = document.createElement('style');
        recS.id = 'pkp-rec';
        document.head.append(recS);
      }
      recS.textContent = Object.values(recV).map(a => a.r).join('');
    }
  };
  let eqX = null, eqN = 0;
  const eqD = e => {
      eqX = e.target.closest?.('#time .eq-linha') ? [e.clientX, e.clientY] : null;
    },
    eqS = e => {
      if (eqX) {
        soltoT = [e.clientX, e.clientY];
        if (H.classList.contains('arrastando-equipe') || Math.hypot(e.clientX - eqX[0], e.clientY - eqX[1]) > 6) eqN = Date.now() + 300;
      }
      if (eqX && H.classList.contains('arrastando-equipe') && Math.hypot(e.clientX - eqX[0], e.clientY - eqX[1]) < 40) {
        e.stopImmediatePropagation();
        window.dispatchEvent(new Event('blur'));
      }
      eqX = null;
    };
  addEventListener('pointerdown', eqD, true);
  addEventListener('pointerup', eqS, true);
  let ctI = null, eqA = '',
    eqT = 0,
    eqE = null;
  const eqZ = id => {
      eqA = id || '';
      clearTimeout(eqT);
      if (!eqE?.isConnected) {
        eqE = document.createElement('style');
        eqE.id = 'pkp-okeq';
        document.head.append(eqE);
      }
      const a = `html[data-pkp-on]:not(.mobile,.arrastando-equipe) #time .eq-linha[data-id="${eqA}"]`;
      eqE.textContent = eqA ? `${a}{box-shadow:inset 0 0 0 2px #35c46f!important}${a}>canvas{opacity:.45}${a} .pl-acoes{visibility:hidden}${a}::before{content:"";grid-area:1/1/4/2;place-self:center;position:static;z-index:3;width:38px;height:38px;border-radius:50%;background:#1f9d55 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.500l3.300 3.300L13 5' fill='none' stroke='white' stroke-width='2.400' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/24px no-repeat;box-shadow:0 0 0 2px #fff,0 3px 10px #000a;pointer-events:none;animation:pkp-okeq .18s ease-out}${a}:hover::before{background-color:#27b865}@keyframes pkp-okeq{from{transform:scale(.6);opacity:0}}` : '';
      if (eqA) eqT = setTimeout(eqZ, 6000);
    },
    ehIni = l => !!l && /^(Bulbasaur|Ivysaur|Venusaur|Charmander|Charmeleon|Charizard|Squirtle|Wartortle|Blastoise)/.test(T(q('.pl-nome,.ativo-nome', l))) && /IV\s*162/.test(T(q('.pk-selos', l))) && /Q\s*1[,.]60*(?!\d)/.test(T(q('.pk-selos', l))) || !!l && !!le(INI, {})[l.dataset.id],
    fechaI = () => {
      const w = q('#pkp-ini');
      if (!w) return;
      const m = q('.btn-mega', w);
      if (m) (q('#time>#ativo-card') || q('#p-ativo'))?.append(m);
      w.remove();
    },
    lerI = l => {
      const p = js(() => lerP()), i = le(INI, {})[l.dataset.id], nm = T(q('.pl-nome,.ativo-nome', l)).split(/\s+/)[0],
        ph = p?.c?.ms > 6e5 ? p.c.abates * 36e5 / p.c.ms : 0, tp = /\b(GRASS|FIRE|WATER)\b/.exec(T(q('.ativo-sub', l)) || l.title || l.dataset.pkpT || '')?.[1];
      return { nm, i, ph, fora: /outland/i.test(p?.caca || ''), n: i?.n || 0, tp: { GRASS: 'Planta', FIRE: 'Fogo', WATER: 'Água' }[tp] || { B: 'Planta', I: 'Planta', V: 'Planta', C: 'Fogo', S: 'Água', W: 'Água' }[nm === 'Blastoise' ? 'S' : nm[0]] || 'Planta' };
    },
    prazoI = f => f < 1 ? 'em menos de 1 hora' : f < 24 ? `em ${Math.round(f)} h` : Math.round(f / 24) < 2 ? 'em 1 dia' : `em uns ${pt(Math.round(f / 24))} dias`,
    balaoI = l => {
      const d = lerI(l),
        um = (al, t, ja) => ja || d.n >= al ? `${t}: liberado` : !d.i ? `${t}: aos ${pt(al)} abates` : `${t}: ${Math.floor(d.n / al * 100)}%, faltam ${pt(al - d.n)} abates`; // sem prazo: o ritmo medido é do pokémon que está caçando, não dele
      return [`Habilidades do ${d.nm}: parado`, `Só conta com o ${d.nm} em campo`, um(15e4, 'AOE', d.i?.a), 'Acerta mais 1 selvagem colado. Não vale na Outland', um(3e5, `Z-Move (TM de ${d.tp})`, d.i?.z), 'Vale na Outland', d.i ? `Lido na ficha: ${diQ(d.i.t)}` : 'O jogo só mostra os abates na ficha dele: abra uma vez no botão i'].filter(Boolean).join('\n');
    },
    // Soma ao número da ficha os abates novos da sessão, só com o inicial em campo. Buraco de mais de 5 min não entra: ali outro pode ter caçado.
    contaI = () => {
      const l = q('#time>#ativo-card') || q('#time .eq-linha.ativo'), id = l?.dataset.id, o = le(INI, {}), i = o[id], p = i && js(() => lerP()), ab = p?.c?.abates;
      if (!i) ctI = id || ctI;
      if (!i || !Number.isFinite(ab)) return;
      const ag = Date.now(), u = i.u;
      if (ctI !== null && ctI !== id) delete i.u; // acabou de entrar em campo: começa a contar daqui
      else if (u && ag - u[1] < 3e5 && u[1] >= i.t) i.n += ab >= u[0] ? ab - u[0] : ab;
      ctI = id;
      if (!i.u || i.u[0] !== ab || ag - i.u[1] > 6e4) {
        i.u = [ab, ag];
        guarda(INI, o);
      }
      const w = q('#pkp-ini');
      if (w && w.dataset.id === id) miolI(w, l);
    },
    miolI = (w, l) => { // só os números: o resto da janela e o botão Mega Evoluir ficam onde estão
      const { i, ph, n } = lerI(l);
      [[15e4, i?.a], [3e5, i?.z]].forEach(([al, ja], k) => {
        const h = w.querySelectorAll('.hb')[k], poe = (s, v) => { const e = q(s, h); if (e && T(e) !== v) e.textContent = v; };
        if (!h || !i) return;
        if (ja || n >= al) {
          if (!q('.ok', h)) { q('.n', h).innerHTML = '<span class="ok">liberado</span>'; q('.bar', h)?.remove(); q('.q', h)?.remove(); }
          return;
        }
        if (!q('.bar', h)) return;
        poe('.n', Math.floor(n / al * 100) + '%');
        q('.bar i', h).style.width = lim(n / al * 100, 1, 100) + '%';
        poe('.q span', `${pt(n)} de ${pt(al)} abates`);
        poe('.q b', ph ? prazoI((al - n) / ph) : '');
      });
    },
    abreI = l => {
      const { nm, i, ph, n, fora, tp } = lerI(l),
        hb = (img, t, d, al, ja) => {
          const k = ja || n >= al;
          return `<div class="hb"><img src="${img}" alt=""><b>${t}</b><span class="n">${k ? '<span class="ok">liberado</span>' : i ? Math.floor(n / al * 100) + '%' : ''}</span><span class="d">${d}</span>${k ? '' : i ? `<span class="bar"><i style="width:${lim(n / al * 100, 1, 100)}%"></i></span><span class="q"><span>${pt(n)} de ${pt(al)} abates</span><b>${ph ? prazoI((al - n) / ph) : ''}</b></span>` : `<span class="q"><span>Libera com ${pt(al)} abates</span></span>`}</div>`;
        },
        foto = l.id === 'ativo-card' ? 'clique na foto dele' : 'clique no botão i dele',
        w = document.createElement('div');
      w.id = 'pkp-ini';
      w.dataset.id = l.dataset.id;
      w.setAttribute('role', 'dialog');
      w.setAttribute('aria-label', 'Habilidades do ' + nm);
      w.innerHTML = `<h4><span>Habilidades do ${x(nm)}</span><button type="button" class="fx" aria-label="Fechar">×</button></h4>${hb('/img/itens/zmove/aoe-disco.png', 'AOE', `Cada golpe acerta o alvo e mais 1 colado. Não vale na Outland${fora ? ', onde você está' : ''}.`, 15e4, i?.a)}${hb(`/img/itens/tm/${{
        Planta: 'grass',
        Fogo: 'fire',
        'Água': 'water'
      }[tp]}.png`, `Z-Move (TM de ${tp})`, 'Golpe em área, com metade do dano de um Z-Move de disco. Vale na Outland.', 3e5, i?.z)}<p class="d" style="margin:9px 0 0">${i ? `Conta sozinho enquanto ele caça. Conferido na ficha: ${diQ(i.t)}.` : `<b>Falta o número de abates.</b> O jogo só mostra na ficha: ${foto}, uma vez.`}</p>`;
      const m = q('#btn-mega');
      if (m && !m.classList.contains('hidden')) {
        w.append(m);
      }
      document.body.append(w);
      const r = l.getBoundingClientRect(),
        h = w.offsetHeight;
      w.style.left = r.right + 12 + 'px';
      w.style.top = lim(r.top - 6, 8, innerHeight - h - 8) + 'px';
      q('.fx', w).onclick = fechaI;
      m?.addEventListener('click', () => setTimeout(fechaI, 0), {
        once: true
      });
    },
    eqI = e => {
      const w = q('#pkp-ini');
      if (w && w.contains(e.target)) return false;
      const l = e.target.closest?.('#time :is(.eq-linha.ativo,#ativo-card)');
      if (l && !e.target.closest('button') && !H.classList.contains('mobile') && ehIni(l)) {
        // Foto do pokémon em campo, ou segundo clique no cartão: o clique segue para o jogo, que abre a ficha.
        if (l.id === 'ativo-card' && (w || e.target.closest('.ativo-lado,.ativo-arte,canvas'))) {
          fechaI();
          return false;
        }
        e.stopImmediatePropagation();
        e.preventDefault();
        w ? fechaI() : abreI(l);
        return true;
      }
      if (w) fechaI();
      return false;
    },
    eqK = e => {
      if (Date.now() < eqN) return; // fim de um arraste, não é clique
      if (eqI(e)) return;
      const l = e.target.closest?.('#time .eq-linha');
      if (!l || H.classList.contains('mobile') || !H.hasAttribute('data-pkp-on')) {
        if (eqA) eqZ();
        return;
      }
      if (e.target.closest('button') || l.matches('.ativo,#ativo-card,.pl-bloqueado')) {
        eqZ();
        return;
      }
      const r = l.getBoundingClientRect(),
        no = !e.detail || Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) <= 23,
        id = l.dataset.id;
      if (eqA === id && no) {
        eqZ();
        return;
      }
      e.stopImmediatePropagation();
      e.preventDefault();
      eqZ(eqA === id ? '' : id);
    },
    eqX2 = e => {
      if (e.key === 'Escape') {
        if (eqA) eqZ();
        fechaI();
      }
    };
  addEventListener('click', eqK, true);
  addEventListener('keydown', eqX2, true);
  let mdO = null,
    mdC = null,
    ladoN = '';
  const medeL = () => {
    const c = q('#modal .modal-caixa');
    if (!c || !H.hasAttribute('data-pkp-lado')) return;
    const r = c.getBoundingClientRect();
    if (!r.width) return;
    for (const [k, v] of [['--pkp-lx', r.right + 14], ['--pkp-ly', r.top], ['--pkp-lh', r.height]]) H.style.setProperty(k, Math.round(v) + 'px');
  };
  const veMd = () => {
    try {
      leGU();
    } catch {}
    if (RS) try {
      lojaRS();
    } catch {}
    const m = q('#modal'),
      c = q('.modal-caixa', m || document),
      ab = !!m && !m.classList.contains('hidden'),
      n = ab ? c?.dataset.modal || '' : '';
    if (n !== ladoN) {
      const am = n === 'amigos' && innerWidth >= 1290 && H.hasAttribute('data-pkp-jan');
      if (am) {
        H.setAttribute('data-pkp-lado', '');
        const f = document.activeElement;
        poeChat(true);
        f?.focus?.({
          preventScroll: true
        });
      } else if (H.hasAttribute('data-pkp-lado')) {
        H.removeAttribute('data-pkp-lado');
        poeChat(false, 1);
      }
      ladoN = n;
      if (am) for (const t of [120, 350, 700]) setTimeout(medeL, t);
    }
    medeL();
    if (ab) cfgTM();
    const ul = ab && q('#cfg-corpo #cfg-otimizado')?.closest('.cfg-linha');
    if (ul && AMB.__pkpCena?.opcao && !q('#pkp-cftreme')) {
      const F = [['folga', 'Cena sem travadas', 'A cena passa cerca de 1 segundo depois do jogo, e os atrasos da internet somem. Seu ganho não muda.'], ['treme', 'Tremer a tela', 'A tela balança nos golpes fortes e nos super efetivos.'], ['neve', 'Neve caindo', 'Cai neve por cima da cena em qualquer mapa.'], ['chuva', 'Chuva de vez em quando', 'Chove uns 5 minutos por hora, em média. Não chove onde tem neve.'], ['bichos', 'Bichinhos', 'Borboletas de dia, vaga-lumes à noite e passarinhos que voam quando você chega perto.'], ['borda', 'Bordas desfocadas', 'As pontas da cena ficam embaçadas, para o olho ir para o meio.'], ['luz', 'Luz e sombras', 'Raios de sol, sombra das nuvens e um clarão em volta do seu pokémon à noite. A cor muda com a hora se a “Iluminação pelo horário” do jogo estiver ligada.']],
        par = () => modoP();
      for (const [k, n, d] of F.reverse()) {
        const e = document.createElement('div'),
          b = document.createElement('button'),
          pi = () => {
            const v = AMB.__pkpCena.opcao(k);
            b.classList.toggle('on', v);
            b.setAttribute('aria-checked', v);
          };
        e.className = 'cfg-linha pkp-cfl';
        e.innerHTML = `<span class="cfg-rot"><span class="cfg-nome" id="pkp-cfn-${k}">${n}</span><small>${d}${par() ? ' Parado enquanto um modo de Desempenho estiver ligado.' : ''}</small></span>`;
        b.type = 'button';
        b.id = 'pkp-cf' + k;
        b.className = 'cfg-toggle';
        b.setAttribute('role', 'switch');
        b.setAttribute('aria-labelledby', 'pkp-cfn-' + k);
        b.onclick = v => {
          v.stopPropagation();
          AMB.__pkpCena.opcao(k, !AMB.__pkpCena.opcao(k));
          pi();
        };
        pi();
        e.append(b);
        ul.parentElement.append(e);
      }
    }
    const nv = ab && q('#cfg-corpo .cfg-cats');
    if (nv && !q('#pkp-cfau', nv) && H.hasAttribute('data-pkp-jan')) {
      const b = document.createElement('label'),
        t = T(q('#auto-cnt')),
        al = q('#p-auto')?.hasAttribute('data-pkp-al');
      b.htmlFor = 'btn-auto-abrir';
      b.id = 'pkp-cfau';
      b.className = 'cfg-cat';
      b.title = 'Abre as automações do jogo';
      b.innerHTML = `<span class="cfg-cat-ico">${ic('raio')}</span><span class="cfg-cat-rot">Automações</span>${t ? `<b class="n ${al ? 'al' : ''}">${x(t)}</b>` : ''}`;
      b.onclick = e => e.stopPropagation();
      nv.append(b);
      const g = document.createElement('button'),
        pg = () => {
          g.setAttribute('aria-pressed', RS);
          g.innerHTML = `<span class="cfg-cat-ico"><img src="/img/moeda-gema.png" alt="" width="20" height="20"></span><span class="cfg-cat-rot">Gemas em R$</span><i class="sw"></i>`;
        };
      g.type = 'button';
      g.id = 'pkp-cfrs';
      g.className = 'cfg-cat';
      g.title = dolT();
      g.onpointerenter = () => {
        const v = dolT();
        if (g.title && g.title !== v) g.title = v;
      };
      g.onclick = e => {
        e.stopPropagation();
        viraRS();
        pg();
      };
      pg();
      nv.append(g);
    }
  };
  let eseT = 0;
  const eseF = () => {
    const c = q('#ficha-corpo'),
      a = c && {
        nome: T(q('.fi-nome', c)),
        iv: [...c.querySelectorAll('.fi-stat .fi-iv')].slice(0, 6).map(e => N(T(e).replace(/\D/g, ''))),
        q: Number((/\d,\d+/.exec(T(q('.pk-selo-q', c))) || [''])[0].replace(',', '.'))
      },
      p = js(() => lerP()),
      d = a && p && D?.conta === p.conta && (D.ese || []).find(e => e.nome !== p.pk && e.atual.nome === p.pk && a.nome.includes(e.nome) && e.iv.join() === a.iv.join() && Math.abs(e.q - a.q) < .002),
      v = q('#pkp-ese');
    const ol = !!d && olN(p) != null && olN(p) !== false && olN(p) !== 0;
    if (!d || !ol && d.xp == null) {
      v?.remove();
      return;
    }
    const mi = n => pt(Math.round(n / 1e6)) + ' mi',
      dt = t => new Date(t).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit'
      }),
      lado = (n, xp, t) => `<span class="l">${pk(n, 40)}<span><small>${t}</small><b>${typeof xp == 'string' && xp ? xp : mi(xp)}<i> XP/h</i></b></span></span>`,
      [cedo, tarde] = d.chega || [],
      um = z => `<b>${dt(z[0])}</b> (ele no Nv ${pt(z[1])})`,
      quando = d.vale ? '' : d.longe ? `Rende menos de um quinto do ${x(d.atual.nome)}: está longe demais.` : cedo && tarde ? `Passaria a render como o ${x(d.atual.nome)} de hoje entre ${um(cedo)} e ${um(tarde)}.` : cedo ? `Passaria a render como o ${x(d.atual.nome)} de hoje, no melhor caso, em ${um(cedo)}. Pode levar mais de 60 dias.` : `Não chega ao que o ${x(d.atual.nome)} rende hoje em 60 dias.`,
      [lo, hi] = (d.custo || [0, 0]).map(v => Math.round(v / 10) * 10).map(Math.abs).sort((a, b) => a - b),
      dá = d.custo?.[1] < 0,
      qt = lo === hi ? `uns <b>${pt(hi)} níveis de treinador</b>` : `<b>entre uns ${pt(lo)} e ${pt(hi)} níveis de treinador</b>`,
      custo = !d.custo || !hi ? '' : dá ? `Trocar agora dá ${qt} a mais até ${dt(d.meta)}.` : `Trocar agora custa ${qt} até ${dt(d.meta)}.`,
      h = ol ? `<h4>E se o ${x(d.nome)} caçasse?</h4><p>Você está na Outland, caçando raros: a comparação de XP volta quando sair.</p>` : `<h4>E se o ${x(d.nome)} caçasse?</h4><p class="v ${d.vale ? 'sim' : 'nao'}">${d.vale ? 'Vale trocar agora' : 'Não vale trocar agora'}</p><div class="ls">${lado(d.nome, d.xp, x(d.nome))}${lado(d.atual.nome, T(q('#pkp .aq .sb b')) || semA || d.atual.xp, x(d.atual.nome) + ', caçando')}</div><p class="d">Sem bônus, cada um na melhor caça que aguenta.</p>${quando ? `<p>${quando}</p>` : ''}${custo ? `<p>${custo}</p>` : ''}${d.aoe ? '<p class="d">O ganho do AOE dele ainda não foi medido: a faixa supõe de 15% a 100%.</p>' : ''}`;
    let w = v;
    if (!w) {
      w = document.createElement('div');
      w.id = 'pkp-ese';
      const z = q('.fi-heroi', c);
      z ? z.after(w) : c.prepend(w);
    }
    if (w._h !== h) {
      w._h = h;
      w.innerHTML = h;
    }
    clearTimeout(eseT);
    eseT = setTimeout(eseF, 500);
  }; // com o bloco aberto, acompanha o cartão
  let obE = null;
  const ligaE = () => {
    const c = q('#ficha-corpo');
    if (c && !obE) {
      obE = new MutationObserver(() => eseF());
      obE.observe(c, {
        childList: true
      });
    }
    if (c && !c.closest('.hidden')) eseF();
  };
  const ligaMd = () => {
      const m = q('#modal');
      if (!m || mdO && mdC === m) return;
      tiraMd();
      mdC = m;
      mdO = new MutationObserver(veMd);
      mdO.observe(m, {
        attributes: true,
        attributeFilter: ['class']
      });
      const c = q('.modal-caixa', m);
      if (c) mdO.observe(c, {
        attributes: true,
        attributeFilter: ['data-modal']
      });
      const k = q('#modal-corpo');
      if (k) mdO.observe(k, {
        childList: true,
        subtree: true
      });
      addEventListener('resize', medeL);
    },
    tiraMd = () => {
      mdO?.disconnect();
      mdO = mdC = null;
      removeEventListener('resize', medeL);
      q('#pkp-cfau')?.remove();
      q('#pkp-cfrs')?.remove();
      H.removeAttribute('data-pkp-rs');
      for (const e of document.querySelectorAll('#modal [data-pkp-r]')) delete e.dataset.pkpR;
      H.removeAttribute('data-pkp-lado');
      q('#btn-config')?.removeAttribute('data-pkp-al');
      ladoN = '';
    };
  let jaO = null,
    jaB = null,
    jaV = null;
  const janAt = () => {
      const c = q('#p-chat'),
        m = !estreita() && !H.classList.contains('mobile') && !H.classList.contains('modo-imersivo'),
        v = c && m && !c.classList.contains('recolhida') ? 'chat' : '';
      if (H.getAttribute('data-pkp-jan') !== v) H.setAttribute('data-pkp-jan', v);
      const n = q('#chat-cnt-rail'),
        t = n && !n.classList.contains('hidden') ? T(n) : '',
        i = jaB?.lastChild;
      if (i && i.textContent !== t) i.textContent = t;
      jaB?.setAttribute('aria-expanded', !!v);
    },
    poeChat = (ab, sf) => {
      const c = q('#p-chat');
      if (!c) return;
      try {
        localStorage.setItem('chatRecolhido', ab ? '0' : '1');
      } catch {}
      c.classList.toggle('recolhida', !ab);
      janAt();
      if (ab) {
        const m = q('#chat-msgs');
        if (m) m.scrollTop = m.scrollHeight;
        q('#chat-input')?.focus({
          preventScroll: true
        });
      } else if (!sf) jaB?.focus({
        preventScroll: true
      });
    },
    escJ = e => {
      if (e.key === 'Escape' && !e.defaultPrevented && H.getAttribute('data-pkp-jan') === 'chat' && ![...document.querySelectorAll('.modal:not(.hidden)')].some(vis)) poeChat(false);
    },
    tiraJan = () => {
      tiraMd();
      jaO?.disconnect();
      jaO = null;
      jaB?.remove();
      jaV?.remove();
      jaB = jaV = null;
      document.removeEventListener('keydown', escJ);
      const a = q('#p-auto'),
        d = q('.col.dir');
      if (a && d && a.parentElement !== d) d.prepend(a);
      a?.removeAttribute('data-pkp-al');
      if (H.hasAttribute('data-pkp-jan')) {
        H.removeAttribute('data-pkp-jan');
        window.dispatchEvent(new Event('resize'));
      }
    },
    poeJan = des => {
      ligaE();
      const a = q('#p-auto'),
        c = q('#p-chat'),
        m = q('.menu-topo');
      if (m && !m._fv) {
        m._fv = 1;
        m.addEventListener('focusin', e => m.toggleAttribute('data-pkp-fv', e.target.matches(':focus-visible')));
        m.addEventListener('focusout', () => m.removeAttribute('data-pkp-fv'));
      }
      if (!a || !c || !m || !q('#btn-auto-abrir') || estreita() || H.classList.contains('mobile')) {
        tiraJan();
        return;
      }
      if (a.parentElement !== m) m.append(a);
      if (!jaB?.isConnected) {
        jaO?.disconnect();
        q('#pkp-bchat')?.remove();
        q('#pkp-jan')?.remove();
        jaB = document.createElement('button');
        jaB.type = 'button';
        jaB.id = 'pkp-bchat';
        jaB.title = 'Chat';
        jaB.setAttribute('aria-haspopup', 'dialog');
        jaB.innerHTML = ic('balao') + '<span>Chat</span><i></i>';
        jaB.className = 'tr-quadro';
        jaB.onclick = () => poeChat(H.getAttribute('data-pkp-jan') !== 'chat');
        jaV = document.createElement('div');
        jaV.id = 'pkp-jan';
        jaV.onclick = () => poeChat(false);
        document.body.append(jaV);
        try {
          localStorage.setItem('chatRecolhido', '1');
        } catch {}
        c.classList.add('recolhida');
        document.addEventListener('keydown', escJ);
        jaO = new MutationObserver(janAt);
        jaO.observe(c, {
          attributes: true,
          attributeFilter: ['class']
        });
        const n = q('#chat-cnt-rail');
        if (n) jaO.observe(n, {
          attributes: true,
          childList: true,
          characterData: true,
          subtree: true
        });
        janAt();
        window.dispatchEvent(new Event('resize'));
      }
      {
        const k = q('#btn-amigos');
        if (k && jaB.previousElementSibling !== k) k.after(jaB);
      }
      a.toggleAttribute('data-pkp-al', !!des.length);
      q('#btn-config')?.toggleAttribute('data-pkp-al', !!des.length);
      ligaMd();
      janAt();
    };
  // Nome comprido ao lado do nível, na Equipe: diminui a letra só até caber inteiro.
  let nomeV = '';
  const nomeA = () => {
    const e = q('#ativo-card .ativo-nome'),
      k = e && [T(e), e.clientWidth].join();
    if (!e?.clientWidth || k === nomeV) return;
    nomeV = k;
    for (const n of ['', '14px', '13px', '12px', '11px']) {
      poeV(q('#p-equipe'), '--pkp-nf', n);
      if (e.scrollWidth <= e.clientWidth) break;
    }
  };
  const vida = () => {
    const z = q('#p-equipe'),
      n = c => T(q('#ativo-card .barra.' + c + ' span')).replace(/\s*xp$/i, '').replace(/[\d.]*\d/g, a => {
        const n = +a.replace(/\./g, '');
        return n >= 1e6 ? (n / 1e6).toLocaleString('pt-BR', {
          maximumFractionDigits: 1
        }) + ' mi' : pt(n);
      });
    for (const [k, c] of [['--pkp-hp', 'hp'], ['--pkp-xp', 'xp']]) {
      const v = n(c);
      poeV(z, k, v ? JSON.stringify(v) : '');
    }
    nomeA();
    recorta();
    {
      const l = q('#time :is(.eq-linha.ativo,#ativo-card)');
      if (l && H.hasAttribute('data-pkp-rk')) l.toggleAttribute('data-pkp-ini', ehIni(l));
    }
    for (const l of document.querySelectorAll('#time .eq-linha')) {
      if (!l.matches('.ativo,#ativo-card') && ehIni(l)) {
        if (l.title) {
          l.dataset.pkpT = l.title;
          l.removeAttribute('title');
        }
        const t = balaoI(l) + '\nClique para colocar em campo';
        if (l.dataset.dica !== t) l.dataset.dica = t;
        if (!l._pjI) {
          l._pjI = 1;
          l.addEventListener('mouseenter', mostra);
          l.addEventListener('mouseleave', some);
          l.addEventListener('click', some);
        }
      } else if (l._pjI && l.dataset.dica) delete l.dataset.dica;
    }
    const f = Math.max(0, ...[...(q('#p-ativo')?.children || [])].filter(e => !e.matches('.painel-cab,#ativo-card') && vis(e)).map(e => e.offsetTop + e.offsetHeight - (H.hasAttribute('data-pkp-rk') ? 75 : 33)));
    poeV(z, '--pkp-ev', f ? f + 'px' : '');
  };
  const espia = () => {
    obs?.disconnect();
    const z = q('#time>#ativo-card') ? q('#time') : q('#p-ativo');
    if (!z) return;
    obs = new MutationObserver(() => {
      if (!obsT) obsT = setTimeout(() => {
        obsT = 0;
        if (!document.hidden) vida();
      }, 400);
    });
    obs.observe(z, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['class', 'hidden']
    });
    vida();
  };
  const limpa = () => {
    obE?.disconnect();
    obE = null;
    q('#pkp-ese')?.remove();
    fechaL();
    acoes(true);
    clearInterval(relA);
    relA = 0;
    vivos = [];
    ro?.disconnect();
    ro = null;
    clearTimeout(roT);
    q('#pkp-carr')?.remove();
    host?.remove();
    barra?.remove();
    dica?.remove();
    tiraJan();
    for (const l of document.querySelectorAll('#time .eq-linha[data-pkp-t]')) {
      l.title = l.dataset.pkpT;
      delete l.dataset.pkpT;
      delete l.dataset.dica;
    }
    host = barra = dica = alvoDica = null;
    ant = {};
    mapaK = '';
    H.removeAttribute('data-pkp-aberto');
  };
  const cria = pai => {
    limpa();
    host = document.createElement('div');
    host.id = 'pkp';
    host.setAttribute('role', 'region');
    host.setAttribute('aria-label', 'Painel das ferramentas');
    barra = document.createElement('div');
    barra.id = 'pkp-barra';
    garD();
    barra.innerHTML = `<div class="hr" tabindex="0" role="img" hidden></div><div role="group" aria-label="O que mostrar">${[['geral', 'painel', 'Visão geral'], ['cacas', 'mapa', 'Caças'], ['bestiario', 'livro', 'Bestiário'], ['jogo', 'bola', 'Cofre']].map(b => `<button type="button" data-v="${b[0]}" aria-label="${b[0] === 'jogo' ? 'Capturas e cofre' : b[2]}">${ic(b[1])}<span>${b[2]}</span></button>`).join('')}</div><div><button type="button" class="mts" data-mt aria-haspopup="dialog">${ic('meta')}<span>Metas</span></button><button type="button" class="so" data-fo aria-haspopup="dialog" aria-label="Enquanto você esteve fora" data-dica="Enquanto você esteve fora\nMostra o que mudou na última vez que você ficou 1 hora ou mais sem mexer nesta página.">${ic('sono')}</button></div>${temasH()}`;
    barra.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.v) {
        if (JN) fechaJ();
        const de = q('[data-v][aria-pressed=true]', barra),
          ord = [...barra.querySelectorAll('[data-v]')],
          i0 = ord.findIndex(z => z.dataset.v === abaR()),
          i1 = ord.indexOf(b);
        aba = b.dataset.v;
        guarda('pkp-aba', aba);
        guarda('pkp-cofre', aba === 'jogo');
        host.scrollTop = 0;
        if (i0 !== i1) {
          some();
          marca(b, 'aria-pressed');
          depoisM(() => desliza(de, b), () => {
            ant.h = '';
            passo();
            entra(i1 > i0 ? 1 : -1);
          });
          return;
        }
      } else if (b.dataset.mt !== undefined) {
        some();
        const j = JN?.tipo;
        if (j) fechaJ();
        if (j !== 'metas') abreJ('metas');
        return;
      } else if (b.dataset.au !== undefined) {
        some();
        const j = JN?.tipo;
        if (j) fechaJ();
        if (j !== 'autos') abreJ('autos');
        return;
      } else if (b.dataset.fo !== undefined) {
        some();
        const j = JN?.tipo;
        if (j) fechaJ();
        if (j !== 'fora') abreJ('fora');
        const k = foCh(contaA),
          o = le(k, null);
        if (o?.n && JN?.tipo === 'fora') {
          delete o.n;
          guarda(k, o);
          b.classList.remove('tem');
        }
        return;
      } else {
        if (b.dataset.t !== tmJa()) poeTema(b.dataset.t);
        return;
      }
      ant.h = '';
      some();
      passo();
    };
    host.addEventListener('click', e => {
      const ctl = e.target.closest('select,option,input,label,button,a,[data-in]'),
        fora = n => n && !(ctl && ctl !== n && n.contains(ctl));
      if (ctl?.matches('select,option,input,label')) return;
      const k = e.target.closest('[data-clica]');
      if (fora(k)) {
        some();
        return;
      }
      const fj = e.target.closest('[data-poke]');
      if (fora(fj)) {
        some();
        fichaJ(fj.dataset.poke);
        return;
      }
      if (e.target.closest('[data-bf]')) {
        BF.f = !BF.f;
        filtraB();
        return;
      }
      const b = e.target.closest('.mapas :is([data-o],[data-f])');
      if (!b) return clicou(e);
      if (b.dataset.o) MF.o = b.dataset.o;else MF.f = !MF.f;
      filtra();
    });
    host.addEventListener('change', e => {
      if (e.target.dataset.in) entrou(e);else if (e.target.dataset.b) {
        BF[e.target.dataset.b] = e.target.value;
        filtraB();
      } else if (e.target.matches('.mapas select')) {
        MF.r = e.target.value;
        filtra();
      }
    });
    host.addEventListener('input', e => {
      if (e.target.matches('input[data-in]')) entrou(e);else if (e.target.matches('.bst input')) {
        bsBusca = e.target.value;
        rolouB();
      } else if (e.target.matches('.mapas input')) {
        busq = e.target.value;
        rolou();
      }
    });
    host.addEventListener('pointerdown', pegou);
    host.addEventListener('dragstart', e => e.preventDefault());
    host.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.poke) {
        fichaJ(e.target.dataset.poke);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('div[data-p=passoVer]')) {
        passoVer(e.target.dataset.a);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.key === 'Escape' && (SM.pega || SM.pend || SM.sel) && false) {
        FAZ.larga();
        ant.h = '';
        passo();
        e.stopPropagation();
        return;
      }
      if (MO && e.key === 'Escape' && e.target.closest('.mo')) {
        MO = null;
        ant.h = '';
        passo();
        e.stopPropagation();
        return;
      }
      if (MEP && e.key === 'Escape' && e.target.closest('.meta')) {
        MEP = null;
        ant.h = '';
        passo();
        e.stopPropagation();
        return;
      }
      if (MED && e.key === 'Escape' && e.target.closest('.meta')) {
        MED = null;
        ant.h = '';
        passo();
        e.stopPropagation();
        return;
      }
      if (e.key === 'Enter') {
        const k = e.target.dataset?.in;
        if (/^mo\./.test(k || '')) {
          FAZJ.moOk();
          ant.h = '';
          passo();
        } else if (/^mp\./.test(k || '')) {
          FAZJ.metaPOk();
          ant.h = '';
          passo();
        } else if (/^mg\./.test(k || '')) {
          FAZJ.metaOk();
          ant.h = '';
          passo();
        } else if (k === 'rv') {
          ant.h = '';
          passo();
        } else if (k?.slice(3) in MM0 && k.startsWith('mm.')) {
          clearTimeout(esM);
          pMerc();
        } else if (k === 'novo') FAZ.novoP();
      } else if (e.key === 'Escape' && SM.pega) {
        SM.pega = '';
        passo();
      } else if (e.target.matches('.pl') && /^Arrow(Up|Down)$/.test(e.key) && lutL.length) {
        const i = lim(Math.max(0, lutL.findIndex(l => l[0] === FP.t)) + (e.key === 'ArrowUp' ? -1 : 1), 0, lutL.length - 1),
          p = e.target;
        FP.t = lutL[i][0];
        if (i * HP < p.scrollTop) p.scrollTop = i * HP;else if ((i + 1) * HP > p.scrollTop + p.clientHeight) p.scrollTop = (i + 1) * HP - p.clientHeight;
        e.preventDefault();
        e.stopPropagation();
        passo();
      }
    });
    ouve(host);
    ouve(barra);
    pai.append(host, barra);
    ro = new ResizeObserver(() => {
      clearTimeout(roT);
      roT = setTimeout(passo, 60);
    });
    ro.observe(pai);
  };
  const TEMAS = [['jogo', 'joia', 'Padrão'], ['dia', 'sol', 'Claro'], ['noite', 'lua', 'Escuro']];
  const TMS = [['jogo', 'Padrão', 'jogo'], ['noite', 'Escuro', 'noite'], ['dia', 'Claro', 'dia'], ['oceano', 'Oceano', 'noite', '#04202c', '#0b2f3e', '#113f51', '#eafaff', '#a3cbd8', '#4fe0d0'], ['floresta', 'Floresta', 'noite', '#0d1713', '#15231c', '#1c2c24', '#eefaf0', '#abc4b4', '#a6d65c'], ['vulcao', 'Vulcão', 'noite', '#120f10', '#1f1a1b', '#2a2324', '#fff4ee', '#d3bdb5', '#ff8a4a'], ['fantasma', 'Fantasma', 'noite', '#110e1e', '#1a162c', '#241f3a', '#f5f0ff', '#bcb2d8', '#b99aff'], ['eletrico', 'Elétrico', 'noite', '#121317', '#1c1e23', '#282b32', '#f6f6f2', '#b8bcc8', '#ffdf3d'], ['rocket', 'Rocket', 'noite', '#14070a', '#210f14', '#2f181e', '#fff0f1', '#d8b6bc', '#f3e3e5'], ['preto', 'Preto', 'noite', '#000000', '#0b0b0d', '#17171a', '#f4f4f5', '#b0b0b8', '#e8e8ec'], ['fada', 'Fada', 'dia', '#e6c3d3', '#faf0f5', '#ffffff', '#3a1a2b', '#705060', '#f7a8c8'], ['gelo', 'Gelo', 'dia', '#93ccdb', '#e2f3f8', '#ffffff', '#0f2c36', '#42606a', '#7fdcf0'], ['menta', 'Menta', 'dia', '#b4cfbd', '#edf5ef', '#ffffff', '#16301f', '#4a6352', '#9bdcae'], ['areia', 'Areia', 'dia', '#d8c3a0', '#f6eee0', '#fffdf8', '#33270f', '#67563a', '#f0b548'], ['retro', 'Retrô', 'dia', '#7f8c4c', '#dfe5bf', '#f4f6df', '#20290f', '#4c5730', '#4f6b24'], ['meu', 'Meu tema', '']],
    TMP = {
      jogo: ['#1c2557', '#5b2e3a', '#3a1f2a', '#fff6ef', '#e2c0b4', '#ffd166'],
      noite: ['#090e1a', '#10182b', '#17213a', '#eef3ff', '#a7b6d6', '#6cc6ff'],
      dia: ['#b9cfee', '#eaf0f9', '#ffffff', '#1b2338', '#47536f', '#ffd84d']
    },
    DEST = [['', 'Do tema'], ['#4fb3ff', 'Azul'], ['#3fdcc8', 'Turquesa'], ['#7fd86a', 'Verde'], ['#ffd84d', 'Amarelo'], ['#ff9a4a', 'Laranja'], ['#ff6b7d', 'Vermelho'], ['#ff8fc7', 'Rosa'], ['#b99aff', 'Roxo']];
  let msgT='',antT=null,todosT=false,buscaT='';
  let TM = {
      c: tema,
      ac: '',
      liso: false,
      vid: 0,
      hora: false,
      d: 'dia',
      n: 'noite',
      m: 345,
      cl: false,
      ...le('pkp-tm', {})
    },
    tmH = 0;
  const rgbT = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
    hexT = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''),
    mixT = (a, b, p) => {
      const x = rgbT(a),
        y = rgbT(b);
      return hexT(x.map((v, i) => v + (y[i] - v) * p));
    },
    lumT = h => {
      const [r, g, b] = rgbT(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
      return .2126 * r + .7152 * g + .0722 * b;
    },
    conT = (a, b) => {
      const x = lumT(a),
        y = lumT(b);
      return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
    },
    leT = (c, L, min) => {
      const alvo = lumT(L[0]) > .4 ? '#000000' : '#ffffff';
      for (let p = 0; p <= 1; p += .04) {
        const n = mixT(c, alvo, p);
        if (L.every(f => conT(n, f) >= min)) return n;
      }
      return alvo;
    },
    okT = (L, C, h) => {
      h *= Math.PI / 180;
      const a = C * Math.cos(h),
        b = C * Math.sin(h),
        l = (L + .3963377774 * a + .2158037573 * b) ** 3,
        m = (L - .1055613458 * a - .0638541728 * b) ** 3,
        s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
      return hexT([4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => 255 * ((v = Math.max(0, Math.min(1, v))) <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055)));
    },
    meuT = () => {
      const h = TM.m,
        k = TM.cl;
      return k ? [okT(.85, .07, h), okT(.965, .018, h), '#ffffff', okT(.27, .05, h), okT(.48, .05, h), okT(.82, .13, h)] : [okT(.17, .035, h), okT(.24, .045, h), okT(.31, .055, h), okT(.97, .012, h), okT(.79, .045, h), okT(.82, .13, h)];
    },
    baseT = id => id === 'meu' ? TM.cl ? 'dia' : 'noite' : TMS.find(t => t[0] === id)?.[2] || 'noite',
    coresT = id => id === 'meu' ? meuT() : TMP[id] || TMS.find(t => t[0] === id)?.slice(3) || TMP.noite,
    tmJa = () => {
      if (!TM.hora) return TM.c;
      const h = new Date().getHours();
      return h >= 6 && h < 18 ? TM.d : TM.n;
    },
    escT = (te, fu, ca, tx, di, a, bt) => {
      const al = mixT(ca, tx, .1),
        d = leT(di, [al, ca, fu], 4.6);
      return {
        '--mad-linha': mixT(te, '#000000', .35),
        '--mad-luz': mixT(ca, tx, .3),
        '--mad-luz2': mixT(ca, tx, .2),
        '--mad': ca,
        '--mad-esc': fu,
        '--mad-quente': mixT(ca, tx, .05),
        '--mad-base': mixT(te, '#000000', .2),
        '--vao': mixT(te, ca, .3),
        '--vao2': mixT(fu, ca, .5),
        '--vao-luz': al,
        '--sobre-mad': tx,
        '--sobre-mad-dim': d,
        '--vao-dim': d,
        '--barra-vazia': mixT(te, '#000000', .25),
        '--rx-luz': mixT(a, '#ffffff', .4),
        '--rx-esc': mixT(bt, '#000000', .4),
        '--rx': bt,
        '--rx-clr': mixT(bt, '#ffffff', .14),
        '--rx-rosa': mixT(a, '#ffffff', .2)
      };
    },
    varT = (id, ac) => {
      const [te, fu, ca, tx, di, a0] = coresT(id),
        cl = baseT(id) === 'dia',
        a = ac || a0,
        novo = !TMP[id],
        o = {};
      if (novo) {
        const al = mixT(ca, tx, cl ? .07 : .1),
          it = mixT(ca, tx, cl ? .04 : .06),
          F = [al, ca, fu],
          s = (c, m = 4.6) => leT(c, F, m),
          av = mixT(ca, a, cl ? .22 : .14),
          J = cl ? {
            xp: '#1560ad',
            ok: '#0f5c31',
            ouro: '#966500',
            roxo: '#6a45c4',
            ruim: '#ab2a22',
            av: '#8c4700'
          } : {
            xp: '#6cc6ff',
            ok: '#6fe0a2',
            ouro: '#ffd268',
            roxo: '#bda6ff',
            ruim: '#ff9088',
            av: '#ffbd5e'
          };
        Object.assign(o, {
          '--p-tela': te,
          '--p-fundo': fu,
          '--p-card': ca,
          '--p-alto': al,
          '--p-linha': mixT(ca, tx, cl ? .2 : .22),
          '--p-fio': mixT(ca, tx, cl ? .15 : .13),
          '--p-poco': mixT(ca, cl ? tx : te, cl ? .045 : .5),
          '--p-item': it,
          '--p-ativo': av,
          '--p-ativof': mixT(ca, cl ? mixT(a, tx, .25) : a, .6),
          '--p-txt': s(tx, 7),
          '--p-txt2': s(mixT(tx, di, .25), 6),
          '--p-dim': leT(di, [al, ca, fu, av], 4.6),
          '--p-tri': cl ? mixT(ca, tx, .16) : mixT(te, '#000000', .15),
          '--p-ceu': mixT(te, ca, cl ? .75 : .35)
        });
        for (const k in J) o['--p-' + k] = leT(J[k], [al, ca, fu, av], 4.6);
        Object.assign(o, {
          '--xadrez-esc': te,
          '--xadrez-clr': mixT(te, cl ? '#ffffff' : tx, cl ? .12 : .035)
        });
        const bt = leT(mixT(a, ca, .45), ['#ffffff'], 4.8);
        Object.assign(o, cl ? {
          '--mad-linha': o['--p-linha'],
          '--mad-luz': '#ffffff',
          '--mad-luz2': al,
          '--mad': ca,
          '--mad-esc': fu,
          '--mad-quente': fu,
          '--vao': ca,
          '--vao2': it,
          '--vao-luz': al,
          '--sobre-mad': o['--p-txt'],
          '--sobre-mad-dim': o['--p-dim'],
          '--vao-dim': o['--p-dim'],
          '--barra-vazia': o['--p-tri'],
          '--rx-luz': leT(bt, [ca], 6),
          '--rx-esc': mixT(ca, a, .25),
          '--rx': bt,
          '--rx-clr': mixT(bt, '#ffffff', .12),
          '--rx-rosa': leT(bt, [ca], 5)
        } : escT(te, fu, ca, tx, di, a, bt));
        if (cl) {
          const t = mixT(tx, fu, .05);
          o._j = escT(mixT(t, '#000000', .45), mixT(t, '#000000', .22), t, '#f7f6f7', mixT(t, '#ffffff', .68), a, bt);
        }
      }
      if (novo || ac) Object.assign(o, {
        '--p-sel': a,
        '--p-selt': conT(a, '#10131a') >= conT(a, '#ffffff') ? '#10131a' : '#ffffff'
      });
      if (ac && !novo) Object.assign(o, {
        '--p-ativo': mixT(ca, a, cl ? .22 : .14),
        '--p-ativof': mixT(ca, cl ? mixT(a, tx, .25) : a, .6)
      });
      if (TM.liso) o['--xadrez-clr'] = o['--xadrez-esc'] || te;
      if (TM.vid) o['--p-vic'] = `color-mix(in srgb,${ca} ${TM.vid > 1 ? 50 : 72}%,transparent)`;
      H.toggleAttribute('data-pkp-vid', !!TM.vid);
      if (TM.vid) o['--p-vid'] = `color-mix(in srgb,${fu} ${TM.vid > 1 ? 78 : 89}%,transparent)`;
      return o;
    },
    poeCor = () => {
      const id = tmJa(),
        {
          _j,
          ...o
        } = varT(id, TM.ac),
        jT = L => Object.entries(L).map(([k, v]) => k + ':' + v).join(';'),
        so = _j ? Object.fromEntries(Object.entries(o).filter(([k]) => /^--(p|xadrez)-/.test(k))) : o,
        e = jT({
          ...so,
          ...(_j || {})
        });
      tema = baseT(id);
      H.setAttribute('data-pkp-tema', tema);
      let s = q('#pkp-cor');
      if (!e) {
        s?.remove();
        H.removeAttribute('data-pkp-cor');
        return;
      }
      if (!s) {
        s = document.createElement('style');
        s.id = 'pkp-cor';
        document.head.append(s);
      }
      H.setAttribute('data-pkp-cor', id);
      const r = 'html[data-pkp-on][data-pkp-tema][data-pkp-cor]:not(.mobile)',
        g = Object.entries(o).filter(([k]) => !/^--(p|xadrez)-/.test(k)).map(([k, v]) => k + ':' + v).join(';');
      const n = `${r}{${e}}html[data-pkp-cor].mobile{${e}}${g && tema === 'dia' ? `${r} :is(.app,.idiomas){${g}}` : ''}`;
      if (s.textContent !== n) s.textContent = n;
    },
    tmOn = id => tmJa() === id,
    poeTM = (m, rapido) => {
      TM = {
        ...TM,
        ...m
      };
      guarda('pkp-tm', TM);
      const f = () => {
        poeCor();
        guarda('pkp-tema', tema);
        if (!rapido) {
          ant.h = '';
          some();
          passo();
        }
      };
      pintaTM(rapido);
      if (!rapido && document.startViewTransition && ani && !document.hidden) try {
        const v = document.startViewTransition(f);
        v.ready.catch(() => {});
        v.finished.catch(() => {});
        return;
      } catch {}
      f();
    },
    poeTema = n => poeTM({
      c: n,
      hora: false
    }),
    miniT = (id, ac) => {
      const [te, fu, ca, tx, di, a0] = coresT(id),
        a = ac ? ac : a0,
        cl = baseT(id) === 'dia';
      return `<i class="mi" aria-hidden="true" style="background:${te}"><i style="background:${fu}"></i><i style="background:${ca}"><u style="background:${a}"></u><u style="background:${tx}"></u><u style="background:${cl ? '#1560ad' : '#6cc6ff'}"></u><u style="background:${cl ? '#966500' : '#ffd268'}"></u></i></i>`;
    },
    opT = (k, v, L) => `<span class="tm-op" role="group">${L.map(([a, n]) => `<button type="button" data-tk="${k}" data-tv="${a}" aria-pressed="${String(v) === String(a)}">${n}</button>`).join('')}</span>`,
    liT = (n, d, c) => `<div class="tm-l"><span><b>${n}</b><small>${d}</small></span>${c}</div>`,
    selT = (k, n) => `<label>${n}<select data-tk="${k}">${TMS.map(t => `<option value="${t[0]}"${TM[k] === t[0] ? ' selected' : ''}>${t[1]}</option>`).join('')}</select></label>`,
    bonT = () => {
      const C = AMB.__pkpCena;
      if (!C?.opcao || C.opcao('boneco') === undefined) return '';
      const so = !!C.bonecoSo?.();
      return liT('Boneco na cena', so ? 'Esta skin só tem o desenho original do jogo.' : 'O seu treinador na cena da caça.', so ? '' : opT('boneco', C.opcao('boneco'), [[false, 'Original do jogo'], [true, 'Estilo da cena']]));
    },
    // Trocar temas: o tema vira um código curto, só com cores e opções. Nada da conta entra nele.
    codT=()=>['TEMA1',TM.c,(TM.ac||'x').replace('#',''),[+!!TM.liso,+TM.vid||0,+!!TM.hora,+!!TM.cl].join(''),TM.m,TM.d,TM.n].join('.'),
    leCodT=t=>{const m=/\bTEMA1\.([a-z]{2,20})\.(x|[0-9a-f]{6})\.([01])([012])([01])([01])\.(\d{1,3})\.([a-z]{2,20})\.([a-z]{2,20})\b/i.exec(t);if(!m)return/\bTEMA\d+\./i.test(t)?'novo':null;const[,c,ac,li,v,h,cl,g,d,n]=m.map(x=>x.toLowerCase());return[c,d,n].every(i=>TMS.some(x=>x[0]===i))&&+g<360?{c,ac:ac==='x'?'':'#'+ac,liso:li==='1',vid:+v,hora:h==='1',cl:cl==='1',m:+g,d,n}:'novo'},
    avisaT=t=>{msgT=t;const e=q('#tm-av');if(e)e.innerHTML=t},
    usaT=()=>{const t=(q('#tm-cod')?.value||'').slice(0,2000);if(!t.trim())return avisaT('Cole primeiro o tema que você recebeu.');const n=leCodT(t);if(!n)return avisaT('Não achei um tema aí. Ele começa com TEMA1. Peça para copiar de novo.');if(n==='novo')return avisaT('Este tema veio incompleto ou é de uma versão mais nova do painel.');antT={...TM};poeTM(n);msgT='Tema aplicado! <button type="button" data-tk="volta">Voltar ao meu</button>';pintaTM()},
    copT=async()=>{const c=codT();if(await copiaT(c))return avisaT('Copiado! Agora é só mandar: a pessoa cola nesta mesma tela.');const i=q('#tm-cod');if(i){i.value=c;i.select()}avisaT('O navegador não deixou copiar. Copie o código que está no campo.')},
    // conta sem VIP: botão embaixo de "online" que abre o passo a passo para conseguir o VIP de graça
    // Vou sair: quanto de bola, poção e revive levar para a caça de agora aguentar tantas horas. Só faz a conta; a compra é da pessoa.
    foraC = H => {
      const p = js(() => lerP()) || {}, hs = (p.c?.ms || 0) / 36e5, b = BO(null, null, p), T4 = [['bolas', /ball$/i], ['pocoes', /potion$/i], ['revives', /revive$/i]], R = {};
      if (!p.caca || /^Centro /.test(p.caca)) return { av: 'Entre em uma caça primeiro. A conta usa o gasto dela.' };
      if (gasA?.g) Object.assign(R, gasA.g);
      else if (hs > .15) { for (const [k] of T4) for (const [i, v] of Object.entries(p[k] || {})) { const n = p.itens?.[i]?.[0]; if (n && v) R[n] = v / hs; } }
      else return { av: 'Ainda medindo o gasto desta caça. Volte aqui em uns 10 minutos.' };
      const CH = CHG(p.conta, CHP()), pc = Object.fromEntries(Object.values(p.itens || {}).map(a => [a[0], a[1]])), ar = v => v > 100 ? Math.ceil(v / 10) * 10 : Math.ceil(v);
      const L = Object.keys(R).filter(n => !(b && !b.on && /ball$/i.test(n))).map(n => { const c = CH.find(c => c.n === n), pr = ar(R[n] * 1.25 * H), tem = c ? c.q : null; return { n, i: c?.i, g: R[n], pr, tem, falta: Math.max(0, pr - (tem || 0)), preco: pc[n] || 0 }; }).sort((a, b) => T4.findIndex(t => t[1].test(b.n)) - T4.findIndex(t => t[1].test(a.n)));
      const tot = L.reduce((s, a) => s + a.falta * a.preco, 0), ou = N(T(q('#tr-gold'))) || 0, F = h => L.reduce((s, a) => s + Math.max(0, ar(a.g * 1.25 * h) - (a.tem || 0)) * a.preco, 0);
      let ate = H; if (tot > ou) while (ate > 0 && F(ate) > ou) ate -= .5;
      return { L, tot, ou, ate, caca: p.caca, pk: p.pk, nr: !L.some(a => /revive$/i.test(a.n)), ult: !!gasA?.g };
    },
    abreFora = volta => {
      document.querySelector('#pkp-fora')?.remove();
      const f = document.createElement('div'), oI = '<img src="/assets/site/assets/ui/moeda-ouro.png" alt="de ouro">';
      let H = lim(Math.round(+le('pkp-fora-h', 8)) || 8, 1, 72);
      f.id = 'pkp-fora';
      f.innerHTML = `<section role="dialog" aria-modal="true" aria-label="Quanto levar para sair" tabindex="-1"><header><h3>Vou sair por</h3><button type="button" class="x" aria-label="Fechar">×</button></header>
<div class="fh"><label><input type="text" inputmode="numeric" maxlength="2" value="${H}" aria-label="Horas fora"> horas</label>${[4, 8, 12, 24].map(h => `<button type="button" class="hb" data-h="${h}">${h}h</button>`).join('')}</div><div class="fr" role="status"></div></section>`;
      const pinta = () => {
        for (const b of f.querySelectorAll('.hb')) b.setAttribute('aria-pressed', +b.dataset.h === H);
        const r = foraC(H), o = f.querySelector('.fr');
        if (r.av) return void (o.innerHTML = `<p class="r">${r.av}</p>`);
        const C = r.L.filter(a => a.falta);
        o.innerHTML = `<p class="r">Para a caça de agora, <b>${x(r.caca)}</b>, aguentar ${H} ${H === 1 ? 'hora' : 'horas'}:</p>
${r.L.length ? `<table><thead><tr><th>Item</th><th>Precisa</th><th>Você tem</th><th>Comprar</th></tr></thead><tbody>${r.L.map(a => `<tr><td>${a.i ? `<img src="${x(a.i)}" alt="">` : ''}${x(a.n)}</td><td>${pt(a.pr)}</td><td>${a.tem == null ? 'lendo' : pt(a.tem)}</td><td class="${a.falta ? 'fa' : 'ok'}">${a.falta ? pt(a.falta) : 'nada'}</td></tr>`).join('')}</tbody></table>` : '<p class="r">Esta caça quase não gasta nada. O que você tem basta.</p>'}
${r.nr && r.L.length ? '<p class="fn">Nenhum revive foi usado nesta caça. Leve alguns: se ele desmaiar sem revive, a caça para.</p>' : ''}
${C.length ? `<p class="ft"><span>Vai custar</span><b>${g(r.tot)}${oI}</b></p>${r.tot > r.ou ? `<p class="fn av">Você tem ${g(r.ou)} de ouro. ${r.ate > 0 ? `Isso paga ${String(r.ate).replace('.', ',')} ${r.ate <= 1 ? 'hora' : 'horas'}.` : 'Ainda não dá para completar.'}</p>` : ''}` : r.L.length ? '<p class="ft"><b class="ok">Pode sair: não falta nada.</b></p>' : ''}
<p class="fn">Já tem um quarto a mais, por segurança. A conta usa ${r.ult ? 'a última hora' : 'esta sessão'}: se trocar de caça ou de pokémon, faça de novo. O jogo precisa ficar aberto.</p>`;
      };
      const poe = v => { H = lim(v, 1, 72); guarda('pkp-fora-h', H); pinta(); }, inp = f.querySelector('input');
      const sai = () => { f.remove(); if (volta?.isConnected) volta.focus({ preventScroll: true }); };
      f.addEventListener('click', e => { if (e.target === f || e.target.closest('.x')) return sai(); const b = e.target.closest('.hb'); if (b) { inp.value = b.dataset.h; poe(+b.dataset.h); } });
      inp.addEventListener('input', () => { const v = parseInt(inp.value.replace(/\D/g, ''), 10); if (v) poe(v); });
      inp.addEventListener('change', () => { inp.value = H; });
      f.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') sai(); });
      document.body.append(f); pinta();
      f.firstElementChild.focus({ preventScroll: true });
    },
    poeVip = () => {
      const D = document, on = D.querySelector('#tr-online-box'), b = D.querySelector('#pkp-vip');
      if (!on || D.querySelector('.tr-ativo.vip')) return b?.remove();
      if (b?.isConnected && b._ok === poeVip) return;
      b?.remove();
      const n = D.createElement('button');
      n.type = 'button'; n.id = 'pkp-vip'; n._ok = poeVip; n.textContent = 'Pegar VIP de graça';
      n.addEventListener('click', e => { e.stopPropagation(); abreVip(n); });
      on.after(n);
    },
    abreVip = volta => {
      document.querySelector('#pkp-vipj')?.remove();
      const f = document.createElement('div'), li = (n, t, d, q, x = '') => `<li><i>${n}</i><div><b>${t}</b><p>${d}</p>${x}</div><em>${q}</em></li>`, dm = n => `+${n} 💎`;
      f.id = 'pkp-vipj';
      f.innerHTML = `<section role="dialog" aria-modal="true" aria-label="Como pegar VIP de graça" tabindex="-1"><header><h3>VIP de graça</h3><button type="button" class="x" aria-label="Fechar">×</button></header>
<p class="r">30 dias de VIP custam <b>10 diamantes</b>. O VIP dá <b>+50% de XP</b> e libera todas as automações do jogo.</p>
<ol>${li(1, 'Vote uma vez por dia, por 10 dias', 'Clique na urna, ao lado do seu retrato. A cada 2 votos cai 1 diamante sozinho.', dm(5), '<button type="button" class="o">Mostrar onde votar</button>')}
${li(2, 'Ponha a tag IDLE no seu Discord', 'Entre no Discord do jogo e coloque a tag IDLE no seu perfil. No canal #reedem-codes, clique em "Resgatar Recompensa de TAG" e use o código no chat do jogo: /resgatar código. A conta do Discord precisa ter mais de 1 ano e fica presa a esta conta do jogo.', dm(5), '<p class="ou"><b>Sem Discord?</b> Vote por mais 10 dias e ganhe os mesmos 5.</p>')}
${li(3, 'Compre o VIP na loja', 'Clique em Shop, no menu de cima, e escolha 30 dias de VIP.', '10 💎')}</ol></section>`;
      const sai = () => { f.remove(); if (volta?.isConnected) volta.focus({ preventScroll: true }); };
      f.addEventListener('click', e => {
        if (e.target === f || e.target.closest('.x')) return sai();
        if (e.target.closest('.o')) { f.remove(); AMB.__mostrar?.('voto'); }
      });
      f.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); sai(); } });
      document.body.append(f);
      f.firstElementChild.focus({ preventScroll: true });
    },
    semAc=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),
    listaT=()=>{const o=semAc(buscaT);if(o){const N=TMS.filter(t=>semAc(t[1]).includes(o));return[...N,...(o.length>2?TMS.filter(t=>!N.includes(t)&&(baseT(t[0])==='dia'?'claro':'escuro').startsWith(o)):[])]}if(todosT||TMS.length<9)return TMS;const L=TMS.slice(0,8),a=TMS.find(t=>tmOn(t[0]));if(a&&!L.includes(a))L[7]=a;return L},
    maisT=()=>semAc(buscaT)?listaT().length?'':'<p class="tm-nada">Nenhum tema com esse nome.</p>':TMS.length<9?'':`<button type="button" class="tm-mais" data-tk="mais" aria-expanded="${todosT}">${todosT?'Mostrar menos':`Ver todos os ${TMS.length} temas`}</button>`,
    trocaT=()=>`${liT('Trocar temas',`<span id="tm-av" role="status">${msgT||'Copie o seu e mande para alguém, ou cole o que você recebeu.'}</span>`,'<span class="tm-op tm-cp"><button type="button" data-tk="copia">Copiar meu tema</button></span>')}<div class="tm-cl"><input id="tm-cod" type="text" placeholder="Cole aqui o tema que você recebeu" aria-label="Tema que você recebeu" autocomplete="off" spellcheck="false"><button type="button" data-tk="usa">Usar</button></div>`,
    htmlTM = () => `<div class="tm-g" role="group" aria-label="Escolha o tema">${listaT().map(([id, n]) => `<button type="button" data-tk="c" data-tv="${id}" aria-pressed="${tmOn(id)}">${miniT(id)}<span>${n}${id === 'meu' ? ' ✎' : ''}</span></button>`).join('')}</div>${maisT()}${tmOn('meu') ? liT('Cor do Meu tema', 'Arraste até achar a cor que você gosta.', `<span class="tm-m"><input type="range" min="0" max="359" value="${TM.m}" aria-label="Cor do seu tema">${opT('cl', TM.cl, [[false, 'Escuro'], [true, 'Claro']])}</span>`) : ''}
      ${trocaT()}${bonT()}${liT('Cor de destaque', 'Pinta a aba aberta e o que está escolhido.', `<span class="tm-c" role="group" aria-label="Cor de destaque">${DEST.map(([c, n]) => `<button type="button" data-tk="ac" data-tv="${c}" aria-pressed="${TM.ac === c}" aria-label="${n}" title="${n}" style="--c:${c || coresT(tmJa())[5]}${c ? '' : `;color:${lumT(coresT(tmJa())[5]) > .18 ? '#10131a' : '#fff'}`}">${c ? '' : 'Do tema'}</button>`).join('')}</span>`)}
      ${liT('Fundo da página', 'O desenho que fica atrás de tudo.', opT('liso', TM.liso, [[false, 'Quadriculado'], [true, 'Liso']]))}
      ${liT('Nível de transparência', 'O quanto a cena aparece por trás dos menus.', opT('vid', TM.vid, [[0, 'Opaco'], [1, 'Leve'], [2, 'Transparente']]))}
      ${liT('Trocar com a hora', 'Um tema das 6h às 18h e outro à noite.', opT('hora', TM.hora, [[false, 'Não'], [true, 'Sim']]))}${TM.hora ? `<div class="tm-h">${selT('d', 'De dia')}${selT('n', 'De noite')}</div>` : ''}
      <div class="tm-f"><button type="button" data-tk="zera">Desfazer tudo e voltar ao Escuro</button></div>`,
    pintaTM = arr => {
      const b = q('#cfg-painel-pjtema .cfg-linhas');
      if (!b) return;
      const a = document.activeElement,
        f = b.contains(a) ? a.dataset.tk ? `[data-tk="${a.dataset.tk}"]${a.dataset.tv !== undefined ? `[data-tv="${a.dataset.tv}"]` : ''}` : a.id?'#'+a.id:'input[type=range]' : '';
      if (arr === true) {
        for (const e of b.querySelectorAll('.tm-g [data-tv=meu]>.mi')) e.outerHTML = miniT('meu');
        return;
      }
      const r = b.scrollTop;
      b.innerHTML = htmlTM();
      b.scrollTop = r;
      if (f) b.querySelector(f)?.focus({
        preventScroll: true
      });
    },
    cfgTM = () => {
      const nv = q('#cfg-corpo .cfg-cats'),
        pn = q('#cfg-corpo .cfg-paineis');
      if (!nv || !pn || q('#cfg-aba-pjtema')) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cfg-cat';
      b.id = 'cfg-aba-pjtema';
      b.dataset.cfgCat = 'pjtema';
      b.tabIndex = -1;
      for (const [k, v] of [['role', 'tab'], ['aria-selected', 'false'], ['aria-controls', 'cfg-painel-pjtema']]) b.setAttribute(k, v);
      b.innerHTML = `<span class="cfg-cat-ico">${ic('tinta')}</span><span class="cfg-cat-rot">Tema</span>`;
      nv.prepend(b);
      const s = document.createElement('section');
      s.className = 'cfg-painel';
      s.id = 'cfg-painel-pjtema';
      s.dataset.cfgCat = 'pjtema';
      s.hidden = true;
      s.setAttribute('role', 'tabpanel');
      s.setAttribute('aria-labelledby', b.id);
      s.innerHTML = `<header class="cfg-cab"><span class="cfg-cab-ico">${ic('tinta')}</span><h3>Tema</h3><input id="tm-busca" type="search" placeholder="Buscar tema" aria-label="Buscar tema" autocomplete="off" spellcheck="false" maxlength="40"></header><div class="cfg-linhas"></div>`;
      pn.append(s);
      s.addEventListener('click', e => {
        const t = e.target.closest('button[data-tk]');
        if (!t) return;
        e.stopPropagation();
        const k = t.dataset.tk,
          v = t.dataset.tv;
        msgT = '';
        if(k==='mais'){todosT=!todosT;return pintaTM()}if (k === 'copia') return copT();
        if (k === 'usa') return usaT();
        if (k === 'volta') return antT && poeTM(antT);
        if (k === 'zera') return poeTM({
          c: 'noite',
          ac: '',
          liso: false,
          vid: 0,
          hora: false
        });
        if (k === 'boneco') {
          AMB.__pkpCena?.opcao('boneco', v === 'true');
          return pintaTM();
        }
        if (k === 'c') return poeTM({
          c: v,
          hora: false
        });
        poeTM({
          [k]: k === 'ac' ? v : k === 'vid' ? +v : v === 'true'
        });
      });
      buscaT='';const poeBusca=v=>{buscaT=v;pintaTM();const l=q('#cfg-painel-pjtema .cfg-linhas');if(l)l.scrollTop=0};
      s.addEventListener('paste',e=>{if(e.target.id==='tm-cod'){e.stopPropagation();setTimeout(usaT)}});s.addEventListener('keydown',e=>{const i=e.target;if(i.id==='tm-busca'){if(e.key==='Escape'){if(!i.value)return;e.preventDefault();i.value='';poeBusca('')}return e.stopPropagation()}if(i.id!=='tm-cod'||e.key==='Escape')return;e.stopPropagation();if(e.key==='Enter'){e.preventDefault();usaT()}});
      s.addEventListener('change', e => {
        const t = e.target;
        if (t.matches('select[data-tk]')) {
          e.stopPropagation();
          poeTM({
            [t.dataset.tk]: t.value
          });
        } else if (t.type === 'range') {
          e.stopPropagation();
          poeTM({
            m: +t.value
          });
        }
      });
      s.addEventListener('input', e => {if(e.target.id==='tm-busca'){e.stopPropagation();return poeBusca(e.target.value)}
        if (e.target.type === 'range') {
          e.stopPropagation();
          poeTM({
            m: +e.target.value
          }, true);
        }
      });
      pintaTM();
    };
  tmH = setInterval(() => {
    if (TM.hora && !morto && H.getAttribute('data-pkp-cor') !== tmJa() && !(TMP[tmJa()] && tema === tmJa())) poeTM({});
  }, 6e4);
  const temasH = () => `<div class="tms" role="group" aria-label="Tema">${TEMAS.map(b => `<button type="button" class="so" data-t="${b[0]}" aria-label="Tema ${b[2]}" data-dica="Tema ${b[2]}">${ic(b[1])}</button>`).join('')}</div>`;
  let acR = null;
  const acoes = volta => {
    const pl = q('.eco-placar-topo'),
      nv = pl && q('.eco-placar-acoes', pl);
    if (nv && nv !== acR) {
      acR?.remove();
      acR = nv;
    }
    if (!acR || !pl) return;
    const h = volta ? null : q('.c.ritmo>h4', host),
      d = h || pl;
    if (acR.parentElement !== d) {
      acR._livre = 1;
      d.append(acR);
    }
  };
  const poeBarra = (ar, d) => {
    acoes();
    q('[data-fo]', barra)?.classList.toggle('tem', !!(contaA && le(foCh(contaA), null)?.n));
    const pai = barra.offsetParent;
    if (!pai) return;
    const tms = barra.querySelectorAll('[data-t]');
    for (const b of barra.querySelectorAll('[data-v]')) {
      b.setAttribute('aria-pressed', b.dataset.v === abaR());
    }
    for (const b of tms) b.setAttribute('aria-pressed', b.dataset.t === tmJa());
    const li = d && (lidoT(d) || d.em),
      vel = !d || Date.now() - d.em > 9e6 || !!vLido(d),
      hr = barra.firstChild,
      tx = d ? vLido(d).replace(/^de (.*) atrás$/, 'há $1') || hm(li) : '–',
      ch = tx + vel;
    if (ant.hr !== ch) {
      ant.hr = ch;
      hr.innerHTML = ic('tempo') + (vel ? 'dados ' + x(tx) : '');
      const z = d ? `Dados do jogo lidos: ${hora(li)}\nPrevisões, metas e melhores caças usam estes dados.` : 'Cálculos ainda não chegaram\nPrevisões e melhores caças aparecem em alguns minutos.';
      hr.dataset.dica = z;
      hr.setAttribute('aria-label', z);
      hr.classList.toggle('velho', vel);
    }
    const P0 = pai.getBoundingClientRect(),
      z = P0.width / pai.offsetWidth || 1,
      rl = q('.eco-relogio'),
      pl = q('.eco-placar-topo'),
      R = rl?.getBoundingClientRect(),
      pR = pl?.getBoundingClientRect(),
      A = R && pR ? {
        left: pR.right - (parseFloat(getComputedStyle(pl).paddingRight) || 0) * z + 10 * z,
        top: R.top,
        height: R.height,
        width: 0
      } : null;
    const bt = [...document.querySelectorAll('.eco-topo button:not(.eco-onde)')].filter(vis).map(b => b.getBoundingClientRect()),
      x1 = bt.length ? Math.min(...bt.map(b => b.left)) : P0.right,
      x2 = bt.length ? Math.max(...bt.map(b => b.right)) : P0.right,
      bw = Math.round((x2 - x1) / z) + 14,
      cab = pl && A && R ? (R.right - (q('.bxp-host', pl) || rl).getBoundingClientRect().left + A.width) / z + 40 : 9e9,
      lin = cab <= pl?.getBoundingClientRect().width / z - bw;
    if (H.hasAttribute('data-pkp-lin') !== lin) {
      H.toggleAttribute('data-pkp-lin', lin);
      ant.lg = '';
      ant.h = '';
      setTimeout(passo);
    }
    poeV(pl, '--pkp-ac', lin ? bw + 'px' : '');
    const livre = A && R ? (A.left - R.right) / z - 20 : 0,
      c = [Math.round(livre), pai.offsetWidth, ch, lin].join();
    if (ant.lg !== c) {
      ant.lg = c;
      barra.classList.remove('mini', 'curta');
      if (livre < barra.offsetWidth) barra.classList.add('curta');
      if (livre < barra.offsetWidth) {
        barra.classList.add('mini');
        if (livre < barra.offsetWidth) barra.classList.remove('mini');
      }
    }
    const w = barra.offsetWidth;
    const cabe = livre >= w,
      E = cabe ? [Math.round((A.left - P0.left) / z - w - 10), Math.round((A.top + A.height / 2 - P0.top) / z - 11)] : [ar.l + 4, ar.t + 2];
    if (!!ant.faixa === cabe) {
      ant.faixa = !cabe;
      setTimeout(passo);
    }
    barra.style.left = E[0] + 'px';
    barra.style.top = E[1] + 'px';
  };
  let faixa = null;
  const cena = () => {
    const P = q('#palco');
    if (!P || !vis(P) || H.classList.contains('mobile')) {
      tiraJan();
      return;
    }
    colhe();
    const m = leTela(),
      {
        p
      } = m;
    poeJan(m.des);
    if (H.classList.contains('modo-imersivo') || H.classList.contains('modo-economia')) return;
    if (!faixa?.isConnected) {
      faixa = document.createElement('div');
      faixa.id = 'pkp-faixa';
      faixa.innerHTML = '<div role="group" aria-label="Sessão"></div>' + temasH();
      faixa.lastChild.onclick = e => {
        const b = e.target.closest('[data-t]');
        if (b && b.dataset.t !== tmJa()) poeTema(b.dataset.t);
      };
      P.append(faixa);
    }
    pk(m.cn, 28);
    const c = SP.get(m.cn);
    poeV(P, '--pkp-caca', c ? `url("${c.u}")` : '');
    const l = lucro(p),
      ms = p.c?.ms || 0,
      hs = ms / 36e5,
      it = (o, ic0) => {
        const e = Object.entries(o || {}).filter(a => a[1] > 0).sort((a, b) => b[1] - a[1])[0],
          n = e && p.itens?.[e[0]]?.[0],
          c = n && CHP().find(a => a.n === n);
        if (!c) return '';
        const h = hs > .2 && c.q ? c.q / (e[1] / hs) : c.q ? 9 : 0;
        return `<span class="${h < .5 ? 'ruim' : h < 1.5 ? 'av' : ''}">${c.i ? `<img src="${x(c.i)}" alt="${x(n)}">` : ic(ic0)}<b>${pt(c.q)}</b></span>`;
      },
      u = v => g(v).replace(/ (\S+)$/, '</b><i>$1</i>'),
      nu = (i, cor, v) => {
        const s = u(v);
        return `<span style="--cor:var(--p-${cor})">${ic(i)}<b>${s.includes('</b>') ? s.replace('</i>', ' /h</i>') : s + '</b><i>/h</i>'}</span>`;
      };
    const c0 = p.c || {},
      ab = c0.abates || 0,
      bo = Object.values(p.bolas || {}).reduce((a, v) => a + v, 0),
      nO = olN(p),
      ol = !!nO && H.hasAttribute('data-pkp-tela') && !H.classList.contains('mobile'),
      rt = bo && hs > .2 ? 24e3 / (bo / hs) : 0,
      ex = nO ? '' : `<span class="sc shi" style="--cor:var(--p-ouro)" data-dica="Shiny nesta sessão\nApareceram: ${c0.shiniesVistos || 0}\nVocê pegou: ${c0.shinies || 0}">${ic('estrela')}<b>${c0.shiniesVistos || 0}</b><i>${c0.shiniesVistos === 1 ? 'visto' : 'vistos'}</i><b>${c0.shinies || 0}</b><i>${c0.shinies === 1 ? 'pego' : 'pegos'}</i></span>`,
      ey = nO ? '' : `<span class="sc shj" data-dica="Chance de aparecer um shiny\nBolas lançadas: ${pt(bo)}\nMédia do jogo: 1 shiny a cada 24.000${rt ? `\n24.000 bolas levam: ${rt < 48 ? pt(Math.max(1, rt)) + ' horas' : pt(rt / 24) + ' dias'}` : ''}\n@nao É sorte: pode vir antes ou depois"><b>${bo < 1e3 ? pt(bo) : (bo / 1e3).toLocaleString('pt-BR', {
        maximumFractionDigits: bo < 1e4 ? 1 : 0
      }) + 'k'}</b><i>/ 24k bolas${rt ? ` (${rt < 48 ? pt(Math.max(1, rt)) + ' h' : pt(rt / 24) + ' dias'})` : ''}</i></span>`;
    faixa.classList.toggle('ol', ol);
    P.toggleAttribute('data-pkp-ol', ol);
    const FO = {
        bossTokens: ['boss-token', 'Boss Token', 'Serve para lutar contra um boss.'],
        fragChave: ['fragmento-chave', 'Chave', 'Junte 10 para fazer uma Casa.'],
        fragShiny: ['fragmento-shiny-stone', 'Shiny Stone', 'Junte 10 para poder evoluir um shiny.'],
        fragBicicleta: ['fragmento-bicicleta', 'Bicicleta', 'Junte 10 para fazer uma Bicicleta.'],
        ossoSacrificio: ['rare-bone', 'Osso', 'Ajuda a encher a barra do Sacrifício.']
      },
      cel = (f, v, n, t = '', k = '') => `<span class="cel ${k}"${t ? ` data-dica="${t}"` : ''}>${f}<span><b>${v}</b><i>${n}</i></span></span>`,
      ip = (o, n, i0) => {
        const s = it(o, i0),
          v = /<b>.*?<\/b>/.exec(s)?.[0].slice(3, -4) || '0',
          f = /<img[^>]*>/.exec(s)?.[0] || ic(i0);
        return cel(f, v, n, '', /class="(ruim|av)"/.exec(s)?.[1] || '');
      },
      bh = hs > .05 && ab ? 1 / (1 / 1e4 + 4 / 25e4) / OUM[nO - 1] / (ab / hs) : 0,
      hO = () => [cel(ic('raio'), m.xh ? g(m.xh) : '–', 'XP /h', '', 'cx'), cel(ic('moeda'), l ? g(l.total / l.h) : '–', 'ouro /h', '', 'co'), cel(ic('espada'), hs > .02 ? pt(ab / hs) : '–', 'kills /h'), cel(ic('tempo'), ms ? dur(ms) : '–', 'de caça'), ip(p.bolas, 'bolas', 'bola'), ip(p.pocoes, 'poções', 'pocao'), ...Object.entries(FO).map(([k, [a, n, us]]) => cel(`<img src="/img/itens/${a}.png" alt="">`, pt(c0[k] || 0), n, `${OUW[k]}\n@foto /img/itens/${a}.png\nCaiu nesta sessão: ${pt(c0[k] || 0)}\n${us}`, c0[k] ? 'tem' : 'z')), cel(ic('tempo'), '1 drop', bh ? `a cada ${bh < 48 ? `${pt(Math.max(1, bh))} h` : `${pt(bh / 24)} dias`}` : 'medindo', `Quando cai o próximo item raro?\n${bh ? `No seu ritmo: 1 a cada ${bh < 48 ? `${pt(Math.max(1, bh))} ${Math.round(bh) > 1 ? 'horas' : 'hora'}` : `${pt(bh / 24)} dias`}` : 'Ainda medindo o seu ritmo.'}\nQuase sempre é: Boss Token\nBem mais difíceis: Chave, Shiny Stone, Bicicleta e Osso\n@nao É sorte: pode vir antes ou depois`)].join('');
    const h = ol ? hO() : [m.xh ? nu('raio', 'xp', m.xh) : '<span class="sc"></span>', l ? nu('moeda', 'ouro', l.total / l.h) : '<span class="sc"></span>', `<span class="sc" data-dica="Pokémon derrotados por hora\nQuanto mais, mais XP, ouro e chance de item.">${ic('espada')}<b>${hs > .02 ? pt(ab / hs) : '–'}</b><i>kills/h</i></span>`, ex, ms ? `<span>${ic('tempo')}<b>${dur(ms)}</b></span>` : '<span class="sc"></span>', it(p.bolas, 'bola') || '<span class="sc"></span>', it(p.pocoes, 'pocao') || '<span class="sc"></span>', ey].join('');
    if (faixa._h !== h) {
      const F = faixa.firstChild,
        i = alvoDica && F.contains(alvoDica) ? [...F.children].indexOf(alvoDica) : -1;
      faixa._h = h;
      const T = document.createElement('template');
      T.innerHTML = h;
      const N = [...T.content.children],
        V = [...F.children];
      if (N.length !== V.length) F.replaceChildren(...N);else N.forEach((n, j) => {
        if (!n.isEqualNode(V[j])) V[j].replaceWith(n);
      });
      if (i >= 0) {
        const n = F.children[i];
        if (n?.dataset.dica) {
          alvoDica = n;
          pinta();
        } else some();
      }
    }
    const fx = (P.offsetWidth < 900 ? 'n ' : '') + (faixa.classList.contains('b') ? 'b' : '');
    if (H.getAttribute('data-pkp-fx') !== fx) H.setAttribute('data-pkp-fx', fx);
    const n = q('#hud-hunt'),
      z = P.getBoundingClientRect(),
      E = z.width / P.offsetWidth || 1,
      R = ['#hunt-saida', '#arena-saida'].map(s => q(s)).filter(vis)[0]?.getBoundingClientRect().left ?? z.right,
      li = (R - z.left) / E;
    poeV(P, '--pkp-nm', Math.max(120, Math.round(li - 14)) + 'px');
    const a = vis(n) ? (n.getBoundingClientRect().right - z.left) / E + 22 : 12,
      b = H.classList.contains('mobile') || a + faixa.firstChild.offsetWidth + 104 > li;
    for (const e of faixa.lastChild.children) e.setAttribute('aria-pressed', e.dataset.t === tmJa());
    if (faixa.classList.contains('b') !== b) {
      faixa.classList.toggle('b', b);
      H.setAttribute('data-pkp-fx', (P.offsetWidth < 900 ? 'n ' : '') + (b ? 'b' : ''));
    }
    const w = Math.round(a) + 'px';
    if (faixa.firstChild.style.left !== w) faixa.firstChild.style.left = w;
    anima();
  };
  const abaR = () => aba === 'auto' ? 'geral' : aba;
  const PRECO_ID = {
    70000: 'bossTokens',
    70011: 'fragChave',
    70012: 'fragShiny',
    70013: 'fragBicicleta',
    70014: 'fragMega',
    59194: 'tmPeca',
    40530: 'tmPecaAoe'
  };
  const doAn = (txt, nome, nv) => {
    const t = String(txt || '');
    return t.includes(nome) && (!nv || new RegExp('(N[vi]|Lv)\\.? ?0*' + nv + '(?!\\d)').test(t.replace(/(\d)\.(?=\d{3})/g, '$1')));
  };
  const anuncios = d => {
    const ag = Date.now(),
      MV = le('pkp-mercado-ev', []),
      eq = [...document.querySelectorAll('#p-equipe .eq-linha .pl-nome')].map(e => {
        const l = e.querySelector('.pl-lv')?.textContent || '';
        return {
          n: e.textContent.replace(l, '').trim(),
          nv: +l.replace(/\D/g, '')
        };
      });
    return (d?.vendas || []).map(a => {
      const m = /^(.*) Nv ([\d.]+)$/.exec(a[0]),
        nome = m ? m[1] : a[0],
        nv = m ? +m[2].replace(/\./g, '') : 0,
        q = Date.parse(String(a[2] || d.vendasEm || '').replace(' ', 'T')) || 0,
        ev = MV.filter(e => doAn(e.d, nome, nv) && !(q && e.t < q - 36e5)),
        mais = ev.filter(e => e.k === 'marketEstendido' && e.x).at(-1),
        fim = mais && +new Date(mais.x) || (q ? q + 2592e5 : 0),
        venceu = fim && ag >= fim,
        na = nv && eq.some(k => k.nv === nv && k.n.endsWith(nome)),
        co = venceu && undefined > fim && undefined,
        st = ev.some(e => e.k === 'marketVendido') || ach.some(y => y[1].includes('VENDEU ') && (!q || y[0] > q - 36e5) && doAn(y[1], nome, nv)) ? 'vendido' : na ? 'equipe' : ev.some(e => /Expirou|Devolvido/.test(e.k)) ? 'voltou' : co ? 'colecao' : venceu ? 'venceu' : 'aberto';
      return {
        nome: a[0],
        p: a[1],
        fim,
        st
      };
    });
  };
  const abertos = d => anuncios(d).filter(a => a.st === 'aberto').map(a => [a.nome, a.p]);
  const txAn = a => {
    if (a.st === 'equipe') return ['voltou para a equipe', 'Ele está na sua equipe, então não está mais à venda'];
    if (a.st === 'voltou') return ['voltou para você', 'O jogo avisou: o anúncio acabou e ele voltou para você'];
    if (a.st === 'colecao') return ['voltou para você', 'O prazo acabou e ele está na sua Coleção de novo'];
    const q = a.fim ? `${dia(a.fim)} às ${hm(a.fim)}` : '';
    if (a.st === 'venceu') return ['venceu, confira', `O prazo do anúncio acabou ${q}\nNão vi aviso de venda nem de volta\nConfira no Mercado, em Meus anúncios`];
    const z = a.fim - Date.now();
    return [!a.fim ? 'à venda' : z < 36e5 ? `vence em ${Math.max(1, Math.floor(z / 6e4))} min` : z < 1728e5 ? `vence em ${Math.round(z / 36e5)} h` : `vence em ${Math.round(z / 864e5)} dias`, `À venda por ${a.p}${q ? `\nVence ${q}` : ''}`];
  };
  let SD = null,
    SO = null,
    SR = 0;
  const cofreSelos = d => {
    SD = d;
    const k = q('#eco-cofre');
    if (morto || !k) return;
    if (SO?.k !== k) {
      SO?.o.disconnect();
      SO = {
        k,
        o: new MutationObserver(() => {
          if (morto) return SO.o.disconnect();
          if (!SR) SR = setTimeout(() => {
            SR = 0;
            try {
              cofreSelos(SD);
            } catch {}
          }, 250);
        })
      };
      SO.o.observe(k, {
        childList: true,
        subtree: true
      });
    }
    const vip = !!q('.tr-ativo.vip'),
      cat = k.querySelector('.eco-cat[aria-selected=true]')?.dataset.ecoCat,
      PRc = precoG(),
      novo = !!PRc.t,
      V = abertos(d);
    const poe = (el, v, p, dica) => {
      const base = el.title.split('\n')[0],
        tt = [base, dica].filter(Boolean).join('\n');
      if (el.title !== tt) el.title = tt;
      for (const [n, z] of [['pkpV', v], ['pkpP', p]]) if ((el.dataset[n] || '') !== z) {
        if (z) el.dataset[n] = z;else delete el.dataset[n];
      }
    };
    for (const el of k.querySelectorAll('.eco-item[data-chave]')) {
      const id = /^i(\d+)$/.exec(el.dataset.chave)?.[1],
        val = PRc.p[PRECO_ID[id]] || 0;
      if (vip && cat === 'raros' && val) poe(el, 'Vender', novo ? String(val) : '', `Vender: anuncie à mão, em gemas, pelo preço do meio do dia.${novo ? `\nPreço do meio: ${val} gemas cada (vendas dos últimos 7 dias, até ${PRc.d}).` : ''}`);else if (el.dataset.pkpV) poe(el, '', '', '');
    }
    for (const el of k.querySelectorAll('.eco-pk[data-chave]')) {
      const pk = poteJ({
          id: +el.dataset.chave.replace(/\D/g, '')
        }),
        a = pk && V.find(a => {
          const z = /^(.*?) Nv ([\d.]+)/.exec(a[0]);
          return z ? z[1] === pk.nome && +z[2].replace(/\./g, '') === +pk.nivel : a[0] === pk.nome;
        });
      if (a) {
        const gm = /gema/.test(a[1]);
        poe(el, 'Parado', gm ? String(parseInt(a[1], 10)) : '', `Parado: anunciado por ${a[1]}, ainda sem comprador.`);
      } else if (pk && (pk.shiny || pk.nota >= 3.5)) poe(el, 'Guardar', '', `Guardar: ${pk.shiny ? 'é shiny' : 'nota 3,5 ou mais'}.`);else if (el.dataset.pkpV) poe(el, '', '', '');
    }
  };
  const guCA = o => {
    if (!o?.pk || !o.L?.length) return;
    const a = le('pkp-cacas-pk', {});
    a[o.conta + '|' + o.pk] = o;
    for (const k of Object.keys(a).sort((x, y) => a[y].em - a[x].em).slice(6)) delete a[k];
    guarda('pkp-cacas-pk', a);
  };
  let pkV = '';
  const trocaCA = () => {
    const p = js(() => lerP()),
      k = p?.pk || '';
    if (!k || !CA || k === CA.pk || CA.conta !== p.conta) {
      pkV = '';
      return;
    }
    if (pkV === k) return;
    pkV = k;
    const g = le('pkp-cacas-pk', {})[p.conta + '|' + k];
    if (g) {
      guCA(CA);
      CA = {
        ...g,
        velha: Date.now()
      };
      guarda('pkp-cacas', CA);
      mapaK = '';
    }
  };
  let carT = 0,
    carK = '';
  const carrega = () => {
    const k = js(() => lerP())?.pk || '',
      sem = !!k && !!CA && k !== CA.pk && CA.conta === contaA,
      on = !!host?.isConnected && !host.hidden && (sem || !!CA?.velha);
    if (!on || k !== carK) {
      carT = on ? Date.now() : 0;
      carK = k;
    }
    const vê = on && Date.now() - carT < 12e4 && ['geral', 'cacas'].includes(aba);
    host?.classList.toggle('pkp-rfz', vê && sem);
    host?.classList.toggle('pkp-rfg', vê && sem && aba === 'geral');
    let e = q('#pkp-carr');
    if (!vê) {
      e?.remove();
      return;
    }
    if (!e) {
      e = document.createElement('div');
      e.id = 'pkp-carr';
      e.setAttribute('role', 'status');
      host.after(e);
    }
    const t = (sem ? '1' : '0') + k;
    if (e.dataset.k !== t) {
      e.dataset.k = t;
      e.innerHTML = `<i></i>${pk(k, 40)}<span><b>${sem ? 'Calculando' : 'Atualizando'} as caças do ${x(k)}</b><small>${sem ? 'Leva cerca de 30 segundos' : 'Esta é a última lista dele, a nova já vem'}</small></span>`;
    }
    e.style.zoom = zf === 1 ? '' : zf;
    e.style.left = parseFloat(host.style.left) + parseFloat(host.style.width) / 2 + 'px';
    e.style.top = parseFloat(host.style.top) + (sem && aba === 'cacas' ? 90 : parseFloat(host.style.height) - e.offsetHeight - 14) + 'px';
  };
  let sono = false;
  const dorme = () => {
      if (sono) return;
      sono = true;
      fechaL();
      clearInterval(relA);
      relA = 0;
      vivos = [];
      acoes(true);
      clearTimeout(roT);
      dica?.classList.remove('on');
      alvoDica = null;
      H.removeAttribute('data-pkp-aberto');
    },
    acorda = () => {
      if (!sono) return;
      sono = false;
      H.setAttribute('data-pkp-aberto', aba === 'jogo' ? 'topo' : 'tudo');
    };
  let morto = false;
  const passo = () => {
    js(leSlots);
    js(nomeA);
    if (morto) return;
    veAni();
    pulso();
    try {
      qAnota();
    } catch {}
    try {
      try {
        trocaCA();
        carrega();
      } catch {}
      try {} catch {}
      if (document.hidden) return;
      const k = H.classList.contains('mobile') && window !== top ? null : q('#eco-cofre');
      js(leDex);
      js(ouveC); // com a cena ligada e nas contas pequenas do Multi a ficha também é lida
      if (!k || !vis(k)) {
        if (host?.isConnected && barra?.isConnected && !H.classList.contains('modo-economia') && !H.classList.contains('mobile')) dorme();else if (host) {
          sono = false;
          limpa();
        }
        cena();
        return;
      }
      acorda();
      const nasce = !host?.isConnected || !barra?.isConnected;
      if (nasce) cria(k.offsetParent);
      const fora = aba === 'jogo';
      const ab = fora ? 'topo' : 'tudo';
      if (H.getAttribute('data-pkp-aberto') !== ab) H.setAttribute('data-pkp-aberto', ab);
      poeJan(ant.des || []);
      const P0 = host.offsetParent.getBoundingClientRect(),
        z = P0.width / host.offsetParent.offsetWidth || 1,
        R = s => {
          const e = q(s);
          return e && !e.hidden && vis(e) ? e.getBoundingClientRect() : null;
        },
        cm = [R('#eco-placar .eco-kpis'), R('#eco-achados'), R('#eco-dia')].filter(Boolean),
        bx = [R('#eco-capturas'), R('#eco-cofre')].filter(Boolean),
        to = fora && cm.length ? cm : [...cm, ...bx],
        y0 = Math.min(...to.map(r => r.top)),
        y1 = Math.max(...to.map(r => r.bottom)),
        x0 = Math.min(...to.map(r => r.left)),
        x1 = Math.max(...to.map(r => r.right)),
        ar = {
          l: Math.round((x0 - P0.left) / z),
          t: Math.round((y0 - P0.top) / z),
          w: Math.round((x1 - x0) / z),
          h: Math.round((y1 - y0) / z)
        },
        fx = ant.faixa ? 28 : 0;
      zf = zoomTela(innerWidth, innerHeight);
      zl = 1 + (zf - 1) / 2;
      if (H.hasAttribute('data-pkp-larga') !== zf > 1) {
        H.toggleAttribute('data-pkp-larga', zf > 1);
        ant.lg = '';
        setTimeout(passo);
      }
      poeV(H, '--pkp-zl', zf > 1 ? String(zl) : '');
      zf = fora ? 1 : zf / zl; // o painel fica dentro de .eco-painel, que já cresceu zl
      const LW = ar.w / zf, AH = innerHeight / (zl * zf);
      host.classList.toggle('alta', LW <= 1040 && AH >= 1250);
      if (H.hasAttribute('data-pkp-alta') !== (LW <= 1040 && AH >= 1250)) {
        H.toggleAttribute('data-pkp-alta', LW <= 1040 && AH >= 1250);
        setTimeout(passo);
      }
      const qd = LW > 1040 && LW < 1700 && AH >= 1120; // metade de uma ultrawide: quase quadrada
      if (H.hasAttribute('data-pkp-quadra') !== qd) {
        H.toggleAttribute('data-pkp-quadra', qd);
        ant.lg = '';
        setTimeout(passo);
      }
      Object.assign(host.style, {
        zoom: zf === 1 ? '' : zf,
        left: ar.l / zf + 'px',
        top: (ar.t + fx) / zf + 'px',
        width: ar.w / zf + 'px',
        height: (ar.h - fx) / zf + 'px'
      });
      let m = {
          des: ant.des,
          av: []
        },
        vA = abaR(),
        falha = null,
        leu = false;
      for (const k in ERC) delete ERC[k];
      try {
        colhe();
        m = leTela();
        try {
          cofreSelos(m.d);
          poeRS();
        } catch {}
        ant.des = m.des;
        ouveC();
        vA = abaR();
        leu = true;
        {
          host.classList.toggle('semvip', !q('.tr-ativo.vip'));poeVip();
          host.classList.toggle('aperta', (ar.h - fx) / zf < (m.av.length ? 605 : 570));
          for (let i = 0, z = 0; i < 2 && z < 12; i++, z++) {
            const c = vA === 'cacas' ? cacas(m) : vA === 'bestiario' ? bestiario(m) : geral(m, fora),
              h = (Object.keys(ERC).length ? '<div data-k="erro" role="alert" style="flex:none;font-size:12.5px;line-height:1.3;text-align:center;color:var(--p-av)"><b>Uma parte desta aba deu erro.</b> O resto continua funcionando.</div>' : '') + rs(grade(c));
            if (h === ant.h) {
              if (cabe(vA)) {
                i = -1;
                continue;
              }
              break;
            }
            const novo = !ant.h;
            ant.h = h;
            const t = document.createElement('template');
            t.innerHTML = h;
            morfa(host, t.content);
            if (cabe(vA)) i = -1;else if (!novo) break;
          }
          if (vA === 'cacas') lista(1);else if (vA === 'bestiario') listaB(1);
        }
      } catch (e) {
        falha = String(e?.stack || e);
        const a = leu ? avisoE('Esta aba deu erro.', 'As outras continuam funcionando. Ela volta sozinha quando o erro passar.') : avisoE('O painel deu erro.', 'Ele tenta de novo sozinho.');
        const t = document.createElement('template');
        t.innerHTML = a;
        if (host.querySelector(':scope>[data-k=erro] b')?.textContent !== t.content.querySelector('b').textContent) {
          for (const n of [...host.childNodes]) if (!n._livre) n.remove();
          host.prepend(t.content);
        }
        ant.h = '';
        mapaK = '';
      }
      veJ();
      acertaA();
      {
        const c = SP.get(cacaAg);
        poeV(q('#palco'), '--pkp-caca', c ? `url("${c.u}")` : '');
      }
      poeBarra(ar, m.d);
      anima();
      if (nasce) entra(0);
      if (alvoDica) pinta();
      const er = falha || JN && eJ || (Object.keys(ERC).length ? 'parte da aba: ' + JSON.stringify(ERC) : null);
      if (er) AMB.__pkpErro = er;else if (AMB.__pkpErro === PE || AMB.__pkpErro === undefined) AMB.__pkpErro = null;
      PE = er;
    } catch (e) {
      AMB.__pkpErro = PE = String(e?.stack || e);
    }
  };
  const FOR = ['bossTokens', 'fragChave', 'fragShiny', 'fragBicicleta', 'fragMega', 'tmPeca', 'tmPecaAoe', 'ossoSacrificio'],
    FOL = new Set([144, 145, 146, 150, 151, 243, 244, 245, 249, 250, 251, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 480, 481, 482, 483, 484, 485, 486, 487, 488, 489, 490, 491, 492, 493, 494, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649, 716, 717, 718, 719, 720, 721, 772, 773, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800, 801, 802, 803, 804, 805, 806, 807, 808, 809, 888, 889, 890, 891, 892, 893, 894, 895, 896, 897, 898, 905, 1001, 1002, 1003, 1004, 1007, 1008, 1009, 1010, 1014, 1015, 1016, 1017, 1020, 1021, 1022, 1023, 1024, 1025]);
  const foN = (b, iv, qu, p, sh) => {
    if (!b || iv?.length !== 6 || iv.some(v => !v) || !qu) return null;
    const EX = [.95, .8, .8, .8, .8, .95],
      s = (b, iv, qu, p, sh) => b.reduce((t, v, k) => t + Math.round((v + 2 * iv[k]) * qu ** EX[k] * (1 + [0, .05, .1, .25, 1][p - 1]) * (sh ? 3 : 1)), 0),
      lo = b => s(b, Array(6).fill(1), .8, 1, 0),
      hi = b => s(b, Array(6).fill(32), 1.8, 5, 1),
      R = Array(6).fill(80),
      a = Math.log(lo(R)),
      z = Math.log(hi(R)),
      e = v => lim((Math.log(v) - a) / (z - a), 0, 1),
      m = e(lo(b)),
      M = e(hi(b));
    return Math.round(1e4 * (e(s(b, iv, lim(qu, .8, 1.8), lim(Math.round(p) || 1, 1, 5), sh)) - m) / (M - m)) / 1e3;
  };
  const foF = (p, t) => ({
      t,
      tn: p.tn,
      f: p.tx / (p.tnx || 1e18),
      pk: p.pk || '',
      pn: p.pn || 0,
      fi: p.fins || null
    }),
    foI = p => {
      const m = {};
      for (const [i, v] of [...Object.entries(p.bolas || {}), ...Object.entries(p.pocoes || {}), ...Object.entries(p.revives || {})]) {
        const a = p.itens?.[i];
        m[i] = [v, a?.[0] || '', a?.[1] || 0];
      }
      return m;
    },
    foU = (p, t) => {
      const c = p.c || {};
      return {
        t,
        ms: c.ms || 0,
        ab: c.abates || 0,
        gd: c.gold || 0,
        ca: c.capturas || 0,
        it: Object.fromEntries(Object.entries(foI(p)).map(([i, a]) => [i, a[0]])),
        r: Object.fromEntries([...FOR, 'shinies', 'shiniesVistos'].filter(k => c[k]).map(k => [k, c[k]])),
        k: p.caca || '',
        pk: p.pk || '',
        pn: p.pn || 0
      };
    },
    foC = p => js(() => localStorage.getItem('capturas-hist:' + String(p.conta).toLowerCase())) || [],
    foV = () => +le('pkp-rotina-vendas', {}).ouro || 0,
    foNova = (p, t) => {
      const k = p.caca || '';
      return {
        i: foF(p, t),
        u: foU(p, t),
        g: 0,
        v: 0,
        vd: foV(),
        x: {},
        r: {},
        ca: 0,
        cp: [],
        em: Math.max(t, ...foC(p).map(c => +c.em || 0)),
        tr: [[t, /^Centro /.test(k) ? '' : k]],
        ps: /^Centro /.test(k) || !(p.c?.ms > 0) ? t : 0,
        at: t,
        pa: [],
        bu: [],
        ab: 0
      };
    },
    foSoma = (S, p, t) => {
      const u = S.u,
        n = foU(p, t),
        z = n.ms < u.ms - 5e3 || n.ab < u.ab || n.gd < u.gd,
        vao = t - u.t,
        d = (a, b) => Math.max(0, (a || 0) - (z ? 0 : b || 0)),
        da = d(n.ab, u.ab);
      if (vao > 9e5 && (z || !da)) S.bu = [...S.bu, [u.t, t]].slice(-8);
      if (z && vao > 3e5 && u.ms) S.par = 1; // zerou longe dos olhos: o pedaço antes do Reset não foi visto
      S.g += d(n.gd, u.gd);
      S.ab += da;
      const dc1 = d(n.ca, u.ca);
      S.ca += dc1;
      for (const [i, a] of Object.entries(foI(p))) {
        const v = d(a[0], u.it[i]);
        if (v > 0) {
          const o = S.x[i] || [0, '', 0, 0];
          S.x[i] = [o[0] + v, a[1] || o[1], a[2] || o[2], t];
        }
      }
      for (const k in n.r) {
        const v = d(n.r[k], u.r[k]);
        if (v > 0) S.r[k] = (S.r[k] || 0) + v;
      }
      const H = foC(p),
        L = H.filter(c => c.em > S.em);
      if (L.length < dc1) S.pc = 1;
      for (const c of L) {
        S.v += +c.vendido || 0;
        const iv = c.ivs && ['hp', 'atk', 'def', 'spAtk', 'spDef', 'speed'].map(k => +c.ivs[k] || 0),
          no = foN(AMB.__pkpFichas?.n?.[c.speciesId]?.[0], iv, +c.quality, +c.potencia, !!c.shiny);
        if (c.shiny || c.potencia >= 5 || FOL.has(+c.speciesId) || no >= 3.5) {
          S.cp.push([c.em, c.nome, c.level || 0, no, c.shiny ? 's' : FOL.has(+c.speciesId) ? 'l' : c.potencia >= 5 ? '5' : '', +c.vendido || 0]);
          S.np = (S.np || 0) + 1;
        } else if (no == null) S.sn = (S.sn || 0) + 1;
      }
      S.vi = (S.vi || 0) + L.length;
      if (L.length) S.em = Math.max(...L.map(c => c.em));
      if (S.cp.length > 12) S.cp = S.cp.sort((a, b) => !!b[4] - !!a[4] || (b[3] || 0) - (a[3] || 0)).slice(0, 12);
      const ce = /^Centro /.test(n.k);
      if (n.pk && u.pk && n.pk !== u.pk) S.tp = [...(S.tp || []), [t, u.pk, u.pn]].slice(-6);
      if (n.k && !ce && n.k !== S.tr.at(-1)[1]) {
        if (!S.tr.at(-1)[1]) S.tr.at(-1)[1] = n.k;else S.tr = [...S.tr, [t, n.k]].slice(-9);
      }
      if (da > 0) {
        if (S.ps) {
          if (t - S.ps >= 6e5) S.pa = [...S.pa, [S.ps, t]].slice(-8);
          S.ps = 0;
        }
        S.at = t;
      } else if (!S.ps && (ce || t - S.at >= 6e5)) S.ps = S.at;
      if (!n.k) n.k = u.k;
      S.u = n;
      return S;
    };
  const foPasso = (p, t, mexeu, O, zero) => {
    O = O || {};
    if (!O.S || t < O.S.u.t) return {
      ...O,
      S: foNova(p, t)
    };
    const S = foSoma(O.S, p, t);
    if (!mexeu) return {
      ...O,
      S
    };
    if (t - S.i.t >= 36e5) {
      const vd = foV();
      S.f = foF(p, t);
      if (vd > S.vd) S.v += vd - S.vd;
      S.fimCa = S.u.k;
      S.z = zero ? zero() : [];
      return {
        U: S,
        n: 1,
        S: foNova(p, t)
      };
    }
    return {
      ...O,
      S: foNova(p, t)
    };
  };
  let foX = null,
    foM = 0,
    foT = 0,
    foUl = 0;
  const foCh = c => 'pkp-fora:' + c,
    foTic = () => {
      const p = js(() => lerP());
      if (morto || !p?.conta || !p.tn || !p.c) return;
      try {
        ouConta(p);
      } catch {}
      try {} catch {}
      const k = foCh(p.conta),
        t = Date.now(),
        O = le(k, null),
        m = foM;
      foM = 0;
      foUl = t;
      const R = foPasso(p, t, !!m, O, () => CHG(p.conta, CHP()).filter(c => c.q === 0).map(c => c.n));
      guarda(k, R);
      foT = R.S.i.t;
      if (R.n && !O?.n && host) {
        ant.h = '';
        setTimeout(passo, 0);
      }
    },
    foOuve = e => {
      if (!e.isTrusted) return;
      if (e.type === 'pointermove') {
        const a = foX;
        foX = [e.screenX, e.screenY];
        if (!a || a[0] === foX[0] && a[1] === foX[1]) return;
      }
      foM = 1;
      if (foT && Date.now() - foT >= 36e5 && Date.now() - foUl > 1e3) foTic();
    },
    FOE = ['pointermove', 'pointerdown', 'keydown', 'wheel'];
  for (const e of FOE) addEventListener(e, foOuve, {
    capture: true,
    passive: true
  });
  const foR = setInterval(foTic, 6e4);
  setTimeout(foTic, 4e3);
  const foraH = () => {
    const O = contaA ? le(foCh(contaA), null) : null,
      S = O?.U,
      cab = s => `<div class="rcp-c">${ic('sono')}<span>Enquanto você esteve fora</span>${s ? `<small>${s}</small>` : ''}<button type="button" class="rcp-ib" data-p="jnF" aria-label="Fechar">×</button></div>`;
    if (!S) return cab('') + `<div class="qz"><p class="d">Ainda não há nada para contar. Fique 1 hora ou mais sem mexer no mouse nem no teclado nesta página, com o jogo aberto. Ao voltar, o resumo aparece aqui e o botão ganha um ponto.</p></div>`;
    const a = S.i,
      b = S.f,
      X = Object.values(S.x),
      gas = X.reduce((s, i) => s + i[0] * i[2], 0),
      semP = X.filter(i => !i[2]).map(i => i[1] || 'um item'),
      tot = S.g + S.v - gas,
      mi = S.par ? 'pelo menos ' : '',
      nomeK = k => String(k || '').split(' · ')[0],
      qdo = t => dia(t) === dia(b.t) ? hm(t) : `${dia(t)} ${hm(t)}`,
      as = (t, p = '') => dia(t) === dia(b.t) ? `${p}às ${hm(t)}` : `${dia(t)} ${p}às ${hm(t)}`,
      das = (a, b) => `${dia(a) === dia(b) ? '' : 'de '}${dia(a) === dia(S.f.t) ? dia(a) === dia(b) ? 'das ' : '' : dia(a) + ', '}${hm(a)} às ${hm(b)}`,
      bl = (im, t, v, s, d, cl = '') => `<div class="fo-b ${cl}" ${dc(d)}>${im}<div><h5>${t}</h5><p class="fo-n">${v}</p><p>${s}</p></div></div>`,
      dn = b.tn - a.tn,
      mesmo = a.pk === b.pk && !S.tp?.length,
      dp = b.pn - a.pn,
      nv = n => n > 0 ? `subiu <b class="ok">${pt(n)}</b> ${n === 1 ? 'nível' : 'níveis'}` : n < 0 ? 'nível menor que antes' : 'mesmo nível',
      par = !S.ab || S.ps && b.t - S.ps >= 6e5,
      Cz = !nomeK(S.fimCa) || /^Centro /.test(S.fimCa),
      TR = S.tr.filter(t => t[1]).slice(1),
      pau = S.pa.reduce((s, v) => s + v[1] - v[0], 0),
      est = par ? ['ruim', 'aviso', !S.ab || S.ps <= a.t + 6e4 ? 'A caça ficou parada o tempo todo' : `A caça parou ${as(S.ps)}`, Cz ? 'Seu pokémon estava no Centro quando você voltou.' : S.ab ? 'Nenhum selvagem vencido depois disso.' : 'Nenhum selvagem vencido.'] : S.pa.length ? ['av', 'aviso', S.pa.length === 1 ? `A caça ficou parada ${das(...S.pa[0])}` : `A caça parou ${S.pa.length} vezes, ${dur(pau)} no total`, 'Depois voltou sozinha ou alguém ligou de novo.'] : ['ok', 'certo', 'A caça não parou', `${mi}${pt(S.ab)} selvagens vencidos`],
      foto = k => q(`#eco-achados .eco-slot[data-campo="${k}"] img`)?.getAttribute('src'),
      FN = {
        bossTokens: 'Boss Token',
        fragChave: 'Fragmento de Chave',
        fragShiny: 'Fragmento de Shiny Stone',
        fragBicicleta: 'Fragmento de Bicicleta',
        fragMega: 'Fragmento de Mega',
        tmPeca: 'Peça de TM',
        tmPecaAoe: 'Peça de TM em área',
        ossoSacrificio: 'Osso do Sacrifício'
      },
      RA = FOR.filter(k => S.r[k]),
      CP = S.cp.slice().sort((x, y) => !!y[4] - !!x[4] || (y[3] || 0) - (x[3] || 0)),
      nCP = S.np || 0,
      CH = CHG(contaA, CHP()),
      acab = X.filter(i => i[1] && (S.z || []).includes(i[1])),
      BN = {
        vip: 'VIP',
        boostXp: 'XP Boost Trainer',
        boostPokexp: 'XP Boost Pokemon',
        guildBoost: 'Boost da guild',
        sacrificio: 'Sacrifício',
        evento: 'Evento de XP'
      },
      bon = Object.entries(a.fi || {}).filter(([k, v]) => BN[k] && v[0] > a.t && v[0] <= b.t && !(b.fi?.[k]?.[0] > v[0] + 6e4)),
      p = js(() => lerP()) || {},
      rec = Date.now() - b.t < 36e5,
      noi = rec ? noiteH(p, CH, false, [], Date.now()) : '';
    return cab(`${dia(a.t)} ${hm(a.t)} até ${qdo(b.t)} · ${dur(b.t - a.t)}`) + `<div class="fo rol" data-k="fo"><div class="fo-e ${est[0]}">${ic(est[1])}<span><b>${est[2]}</b><small>${est[3]}</small></span></div>
<div class="fo-g">${bl(ic('pessoa'), 'Treinador', `Nv ${pt(b.tn)}`, nv(dn), `Treinador\nQuando você saiu: Nv ${pt(a.tn)}\nQuando voltou: Nv ${pt(b.tn)}`)}${bl(pk(b.pk, 44), x(b.pk || 'Pokémon'), b.pn ? `Nv ${pt(b.pn)}` : 'não vi', mesmo ? a.pn && b.pn ? nv(dp) : 'não vi o nível de antes' : S.tp?.length ? `entrou ${as(S.tp.at(-1)[0])}, no lugar do ${x(S.tp.at(-1)[1])}` : `antes era o ${x(a.pk || 'outro')}`, mesmo ? `${b.pk}\nQuando você saiu: Nv ${pt(a.pn)}\nQuando voltou: Nv ${pt(b.pn)}` : `Pokémon que estava caçando\n${(S.tp || []).map(t => `Até ${qdo(t[0])}: ${t[1]}, Nv ${pt(t[2])}`).join('\n')}`)}
${bl('<img class="fo-m" src="/assets/site/assets/ui/moeda-ouro.png" alt="">', tot < 0 ? 'Ouro: gastou mais do que ganhou' : 'Ouro que sobrou', `<span class="${tot < 0 ? 'ruim' : ''}">${mi && '<small>pelo menos</small> '}${nu(tot)}</span>`, 'já sem bolas e poções', `Ouro da caça\nSelvagens: ${pt(S.g)}\nCapturas vendidas: ${pt(S.v)}\nBolas, poções e revives usados: −${pt(gas)}\nSobrou: ${pt(tot)}${semP.length ? `\nSem preço, fora da conta: ${semP.join(', ')}` : ''}${S.pc ? '\nFaltam capturas na lista do jogo: a venda pode ser maior.' : ''}\n@nao Não é o saldo da conta\nCompras e vendas feitas por você não entram.`)}
</div>
<section><h5>Capturas que valem <small ${dc('Contam aqui: nota 3,5 ou mais, shiny, lendário e P5\nA nota é calculada pela regra do jogo.\nEvoluído pode ter até 0,1 a mais no jogo.')}>nota 3,5 ou mais e raros</small></h5>${CP.length ? `<div class="fo-c">${CP.slice(0, 6).map(c => `<span ${dc(`${c[4] === 's' ? 'Shiny ' : ''}${c[1]}, Nv ${pt(c[2])}\nCapturado: ${qdo(c[0])}${c[3] != null ? `\nNota: ${dec(r1(Math.floor(c[3] * 10 + 1e-6) / 10))}` : ''}${c[5] ? `\nO jogo vendeu sozinho por ${pt(c[5])} de ouro` : ''}`)}>${pk((c[4] === 's' ? 'Shiny ' : '') + c[1], 38)}<b>${x(c[1])}</b><small class="${c[4] ? 'av1' : ''}">${c[4] === 's' ? 'shiny' : c[4] === 'l' ? 'lendário' : c[4] === '5' ? 'P5' : `nota ${dec(Math.floor(c[3] * 10 + 1e-6) / 10)}`}${c[5] ? ', vendido' : ''}</small></span>`).join('')}</div>` : `<p>${S.ca && !S.vi ? 'Não vi as capturas' : S.pc || S.sn ? 'Nenhuma entre as que eu vi' : 'Nenhuma desta vez'}</p>`}<p class="d">${nCP > 6 ? `E mais ${pt(nCP - 6)} que ${nCP === 7 ? 'vale' : 'valem'}. ` : ''}${pt(S.ca)} ${S.ca === 1 ? 'captura' : 'capturas'} ao todo${S.pc ? '. Não vi todas: a lista do jogo guarda só as últimas 100' : S.sn ? `. De ${pt(S.sn)} não sei a nota` : ''}</p>
${RA.length || S.r.shiniesVistos ? `<div class="fo-c">${RA.map(k => `<span>${foto(k) ? `<img src="${x(foto(k))}" alt="">` : ic('estrela')}<b>${FN[k]}</b><small class="av1">veio ${pt(S.r[k])}</small></span>`).join('')}${S.r.shiniesVistos ? `<span>${ic('estrela')}<b>Shiny</b><small>${pt(S.r.shiniesVistos)} ${S.r.shiniesVistos === 1 ? 'apareceu' : 'apareceram'}, ${pt(S.r.shinies || 0)} ${S.r.shinies === 1 ? 'pego' : 'pegos'}</small></span>` : ''}</div>` : ''}</section>
<div class="fo-2">${acab.length || bon.length || noi ? `<section><h5>O que acabou ou vai acabar</h5>${acab.map(i => `<p class="fo-l">${ic('aviso')}<span><b>${x(i[1])}</b> acabou${b.t - i[3] > 3e5 ? ` ${as(i[3], 'perto d').replace('perto dàs', 'perto das')}` : ''}</span></p>`).join('')}${bon.map(([k, v]) => `<p class="fo-l">${ic('tempo')}<span><b>${BN[k]}</b> acabou ${as(v[0])}</span></p>`).join('')}${noi}</section>` : ''}
${TR.length || S.bu.length ? `<section><h5>${TR.length ? 'Trocas de caça' : 'O que eu não vi'}</h5>${TR.map((t, i) => `<p class="fo-l">${pk(nomeK(t[1]), 22)}<span>${qdo(t[0])}: <b>${x(nomeK(t[1]))}</b></span></p>`).slice(-4).join('')}${S.bu.length ? `<p class="fo-l">${ic('aviso')}<span>Não vi ${S.bu.slice(0, 2).map(v => das(...v)).join(' e ')}${S.bu.length > 2 ? ` e mais ${S.bu.length - 2} ${S.bu.length === 3 ? 'vez' : 'vezes'}` : ''}: a página ficou fechada ou parada.</span></p>` : ''}</section>` : ''}</div></div>`;
  };
  let sesP = null,
    sesO = null;
  const sesU = () => {
      if (!sesP || !sesP.getClientRects().length) return;
      const L = [...sesP.querySelectorAll('.ss-linha b,.ss-hora>span,.ss-chip b')];
      for (const e of L) {
        const t = e.textContent.trim(),
          n = +t.replace(/\D/g, ''),
          c = n >= 1e3 && /^[−-]?[\d.]+$/.test(t) ? (/^[−-]/.test(t) ? '−' : '') + g(n) : null;
        if (c && c !== t) {
          if (e.dataset.cu !== c) e.dataset.cu = c;
          if (!e.closest('[title]:not([data-cu]),[data-pkp-tt]') && e.title !== t) e.title = t;
        } else if (e.dataset.cu) {
          delete e.dataset.cu;
          e.removeAttribute('title');
        }
      }
      const h = k => +(q(k, sesP)?.textContent || '').replace(/\D/g, ''),
        a = h('#sessao-xp-treinador-h'),
        b = h('#sessao-xp-pokemon-h');
      for (const [k, v] of [['#sessao-xp-treinador-h', a], ['#sessao-xp-pokemon-h', b === a ? b : 0]]) {
        const l = q(k, sesP)?.closest('.ss-linha'),
          s = l && v ? SBn(v) : '';
        if (l) {
          if (s) {
            const z = `sem bônus ${s}/h`;
            if (l.dataset.sb !== z) l.dataset.sb = z;
          } else delete l.dataset.sb;
        }
      }
    },
    sesL = () => {
      const e = q('#sessao-painel');
      if (e && e !== sesP) {
        sesO?.disconnect();
        sesP = e;
        sesO = new MutationObserver(sesU);
        sesO.observe(e, {
          childList: true,
          characterData: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'aria-hidden']
        });
        sesU();
      }
    },
    sesI = setInterval(() => { sesL(); js(contaI); }, 2e3),
    sesF = () => {
      clearInterval(sesI);
      sesO?.disconnect();
      for (const e of sesP?.querySelectorAll('[data-cu],[data-sb]') || []) {
        if (e.dataset.cu) e.removeAttribute('title');
        delete e.dataset.cu;
        delete e.dataset.sb;
      }
      sesP = null;
    };
  sesL();
  let dnvP = null,
    dnvE = null,
    dnvO = null,
    dnvI = null,
    dnvU = 0,
    dnvR = 0,
    dnvN = 0;
  const dnvL = () => {
    if (!dnvI) return;
    dnvN += dnvI.flutuantes.length + dnvI.efeitos.length;
    dnvI.flutuantes.length = dnvI.efeitos.length = 0;
    const t = performance.now();
    for (let i = dnvI.bolas.length - 1; i >= 0; i--) if (t - dnvI.bolas[i].t0 > 4e3) dnvI.bolas.splice(i, 1);
  };
  import(location.origin+'/campo.mjs').then(m => {
    const p = m.Campo?.prototype;
    if (morto || typeof p?.quadro !== 'function') return;
    dnvP = p;
    dnvO = p.quadro;
    dnvE = function (t) {
      if (!morto && this.flutuantes && this.efeitos && this.bolas) {
        const g = performance.now();
        if (dnvI !== this || g - dnvU > 1e3) {
          dnvI = this;
          dnvL();
        }
        dnvU = g;
        const B = this.bolas.filter(b => b.sucesso !== true),
          F = this.flutuantes,
          E = F.filter(f => f.txt === 'escapou...');
        for (const b of B.slice(0, -3)) this.bolas.splice(this.bolas.indexOf(b), 1);
        for (const f of E.slice(0, -2)) F.splice(F.indexOf(f), 1);
        if (F.length > 24) F.splice(0, F.length - 24);
      }
      return dnvO.call(this, t);
    };
    p.quadro = dnvE;
    dnvR = setInterval(() => {
      if (performance.now() - dnvU > 2e3) dnvL();
    }, 3e4);
  }).catch(() => {});
  const dnvF = () => {
    clearInterval(dnvR);
    if (dnvP && dnvP.quadro === dnvE) dnvP.quadro = dnvO;
    dnvI = null;
  };
  const poupa = (() => {
    const CALA = new Map(),
      V = new WeakSet();
    let sp = null,
      gl = null,
      fim = false,
      n = 0;
    const cala = c => {
        if (CALA.has(c)) return;
        let g = null;
        try {
          g = c.getContext('2d');
        } catch {}
        if (!g) return;
        const o = {
          g,
          L: [],
          m: 0
        };
        CALA.set(c, o);
        g.clearRect = (...a) => {
          o.L = [['clearRect', a]];
          o.m = 0;
        };
        g.drawImage = (...a) => {
          n++;
          if (o.L.length < 24) o.L.push(['drawImage', a]);else o.m = 1;
        };
      },
      solta = c => {
        const o = CALA.get(c);
        if (!o) return;
        CALA.delete(c);
        delete o.g.clearRect;
        delete o.g.drawImage;
        if (!o.m && c.isConnected) try {
          o.g.imageSmoothingEnabled = false;
          for (const [k, a] of o.L) o.g[k](...a);
        } catch {}
      },
      io = new IntersectionObserver(es => {
        if (fim) return;
        for (const e of es) {
          const c = e.target;
          if (!c.isConnected) {
            io.unobserve(c);
            V.delete(c);
            solta(c);
          } else if (e.isIntersecting) solta(c);else cala(c);
        }
      }),
      olha = () => {
        for (const c of document.querySelectorAll('canvas')) if (!V.has(c) && !c.closest('#pkp,#palco>.cena,[id^="pkp-"]')) {
          V.add(c);
          io.observe(c);
        }
        for (const c of CALA.keys()) if (!c.isConnected) solta(c);
        const p = q('#golpes-painel');
        if (p && gl !== p.classList) {
          gl = p.classList;
          gl.contains = k => k === 'hidden' && document.hidden || DOMTokenList.prototype.contains.call(p.classList, k);
        }
      },
      pausa = () => {
        H.toggleAttribute('data-pkp-esc', !fim && document.hidden);
        sp?.pausarSpritesAnimados?.(!fim && document.hidden || H.classList.contains('modo-ultra'));
      };
    import(location.origin+'/sprites.mjs').then(m => {
      sp = m;
      pausa();
    }).catch(() => {});
    document.addEventListener('visibilitychange', pausa);
    const r = setInterval(() => {
      if (!document.hidden) olha();
    }, 2000);
    olha();
    return {
      fim() {
        fim = true;
        clearInterval(r);
        io.disconnect();
        document.removeEventListener('visibilitychange', pausa);
        pausa();
        for (const c of [...CALA.keys()]) solta(c);
        if (gl) delete gl.contains;
      },
      n: () => [CALA.size, n]
    };
  })();
  let ecoV = H.classList.contains('modo-economia');
  const ecoM = new MutationObserver(() => {
    const e = H.classList.contains('modo-economia');
    if (e === ecoV) return;
    ecoV = e;
    if (document.hidden || !rel) return;
    if (!host?.isConnected) {
      passo();
      return;
    }
    if (e) {
      acorda();
      if (!modoP()) for (const [el, y] of [[host, 10], [barra, -6]]) try {
        el?.animate([{
          opacity: 0,
          transform: `translateY(${y}px)`
        }, {
          opacity: 1,
          transform: 'none'
        }], {
          duration: 220,
          easing: 'cubic-bezier(.2,.8,.2,1)'
        });
      } catch {}
    } else dorme();
    setTimeout(() => {
      if (!morto) passo();
    }, 300);
  });
  ecoM.observe(H, {
    attributes: true,
    attributeFilter: ['class']
  });
  const liga = () => {
    clearInterval(rel);
    rel = 0;
    if (document.hidden) {
      clearInterval(relA);
      relA = 0;
      vivos = [];
    }
    veuL();
    if (!document.hidden) {
      vida();
      rel = setInterval(() => {
        passo();
      }, 2000);
      passo();
    }
  };
  const recebe = o => {
    if (o && !o.curva && D?.curva && D.conta === o.conta) {
      o.curva = D.curva;
      o.curvaPk = D.curvaPk;
    }
    D = o;
    guarda('pkp-dados', o);
    try {
      sobeP();
    } catch {}
    if (o?.tipos) {
      TP = {
        ...TP,
        ...o.tipos
      };
      guarda('pkp-tipos', TP);
    }
    if (o?.rot) {
      ROT = {
        ...ROT,
        ...o.rot
      };
      guarda('pkp-rotulos', ROT);
    }
    if (o?.hist?.length) {
      const u = o.hist[o.hist.length - 1][0],
        m = HI.conta === o.conta ? HI.L.filter(a => a[4] && a[0] > u + 3e5) : [];
      HI = {
        conta: o.conta,
        L: [...o.hist, ...m]
      };
      guarda('pkp-hist', HI);
    }
  };
  const sairB = on => {
    const b = q('#btn-sair'),
      c = q('#btn-config');
    if (!b || !c) return;
    if (on && !H.classList.contains('mobile')) {
      if (b.previousElementSibling !== c) {
        c.after(b);
        b.classList.add('tr-quadro');
      }
    } else if (b.previousElementSibling === c) {
      b.classList.remove('tr-quadro');
      q('.idiomas')?.prepend(b);
    }
  };
  sairB(true);
  const PGS = `#pkp .pyl{margin-top:6px;padding:5px 10px;border-radius:8px;background:var(--p-card);font-size:12.5px;display:flex;align-items:center;gap:8px;flex:none}#pkp .pyl .av1{color:var(--p-av)}#pkp .pyl>span:last-child{margin-left:auto;text-align:right}
[data-pkp-bom]{outline:2px solid #4fd68a!important;outline-offset:-2px;background:#1f8f5340!important;opacity:1!important;filter:none!important}.pry-c-pk[data-pkp-bom]{position:relative}.pry-c-pk[data-pkp-bom]::after{content:attr(data-pkp-bom);position:absolute;left:2px;top:2px;padding:1px 4px;border-radius:5px;background:#12763f;color:#fff;font:700 10.5px/14px Barlow,sans-serif;pointer-events:none}
#pkp-prey{position:fixed;z-index:5;box-sizing:border-box;overflow:auto;scrollbar-width:thin;padding:14px;border-radius:12px;background:var(--p-fundo);box-shadow:var(--p-mold),0 8px 30px #0006;color:var(--p-txt);font:500 13px/1.35 Barlow,"Segoe UI",sans-serif;text-align:left}#pkp-prey :is(ul,p,h5){margin:0;padding:0;list-style:none}#pkp-prey h5{margin:14px 0 6px;font:700 13px/1.2 Barlow,sans-serif;color:var(--p-txt)}#pkp-prey small{font-size:12px;color:var(--p-dim)}
#pkp-prey .pg-t{padding:10px 12px;border-radius:9px;background:var(--p-card);border-left:4px solid var(--p-linha)}#pkp-prey .pg-t b{display:block;font-size:16px;line-height:1.2;margin-bottom:3px}#pkp-prey .pg-t.ok{border-color:var(--p-ok)}#pkp-prey .pg-t.ok b{color:var(--p-ok)}#pkp-prey .pg-t.av{border-color:var(--p-av)}#pkp-prey .pg-t.av b{color:var(--p-av)}#pkp-prey .pg-t.ruim{border-color:var(--p-ruim)}#pkp-prey .pg-t.ruim b{color:var(--p-ruim)}
#pkp-prey .pg-l,#pkp-prey .pg-g{display:grid;gap:6px}#pkp-prey li{padding:8px 10px;border-radius:9px;background:var(--p-card)}#pkp-prey .pg-l li{display:flex;align-items:center;gap:10px}#pkp-prey .pg-l li.tem{box-shadow:inset 0 0 0 2px var(--p-ok)}#pkp-prey .pg-l li>div{flex:1;min-width:0}#pkp-prey .pg-l b small{margin-left:6px;font-weight:500}#pkp-prey .pg-l p{display:grid;grid-template-columns:52px 1fr;color:var(--p-dim)}#pkp-prey .pg-l p b{color:var(--p-ok)}#pkp-prey .pg-l i{font-style:normal;color:var(--p-ouro)}
#pkp-prey .pg-g li>div{display:flex;align-items:center;gap:8px}#pkp-prey .pg-g em{margin-left:auto;font-style:normal;font-weight:700}#pkp-prey .pg-g .ok em{color:var(--p-ok)}#pkp-prey .pg-g .nao em{color:var(--p-ruim)}#pkp-prey .pg-p{display:flex;align-items:center;gap:4px;color:var(--p-ouro);font-weight:600}#pkp-prey .pg-p img{width:14px;height:14px}#pkp-prey .pg-d{margin-top:8px;font-size:12.5px;color:var(--p-dim)}#pkp-prey .pg-d b{color:var(--p-txt)}#pkp-prey .pg-f{margin-top:10px;font-size:11.5px;color:var(--p-dim)}
`;
  AMB.__lucro = lucroJ;
  {
    const s = document.createElement('style');
    s.id = 'pkp-css';
    s.textContent = css + PGS + '#pkp .g img.mo-i{width:12px;height:12px;display:inline-block;vertical-align:-2px;margin:0 2px 0 0;position:static;filter:none}#pkp .me-l{display:flex;flex-wrap:wrap;align-items:center;column-gap:8px;font-size:12.5px}#pkp .me-l>b{max-width:100%}#pkp .me-l .d{margin:0}#pkp .pss h4 span,#pkp .pss h4 p{margin-left:auto}#pkp .pss{min-height:max-content;min-width:0}#pkp .g.tem-pss{flex-shrink:0;min-height:max-content}#pkp .pss-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;justify-content:space-evenly;flex:1;gap:3px}#pkp .pss-l li{display:flex;align-items:center;gap:10px;min-width:0;padding:3px 8px;border-radius:8px;background:#8881}#pkp .pss-l li:first-child{background:#8883}#pkp .pss-l.n2,#pkp .pss-l.n3{justify-content:stretch;gap:6px;padding-top:4px}#pkp .pss-l.n2 li,#pkp .pss-l.n3 li{flex:1 1 auto}#pkp .pss-l.n2 li{padding:3px 12px;gap:12px}#pkp .pss-l.n2 li.op{align-content:center}#pkp .pss-l.n2 .pss-t>b{font-size:16px}#pkp .pss-l.n2 .pss-t p{font-size:13px;margin-top:2px}#pkp .pss-i{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--p-roxo) 18%,transparent);color:var(--p-roxo)}#pkp .pss-l.n2 .pss-i{width:52px;height:52px}#pkp .pss-i>svg,#pkp .pss-i>.ic{width:20px;height:20px}#pkp .pss-l.n2 .pss-i>svg,#pkp .pss-l.n2 .pss-i>.ic{width:28px;height:28px}#pkp .pss-l li.op>.pss-i{grid-area:1/2/4/3}#pkp .pss-n{font-size:20px;opacity:.7;width:13px;flex:none}#pkp .pss-t{flex:1;min-width:0}#pkp .pss-t>b{display:block;font-size:14px;line-height:1.2}#pkp .pss-t p{line-height:1.3;margin:0;display:flex;flex-wrap:wrap;column-gap:12px;font-size:12px}#pkp .pss-t p span+span{opacity:.75}#pkp .pss-t .ok{color:var(--p-ok)}#pkp .pss-b{flex:none;width:118px;padding:5px 0;border-radius:7px;border:1px solid var(--p-roxo);background:color-mix(in srgb,var(--p-roxo) 18%,transparent);color:inherit;font-weight:700;font-size:12.5px;cursor:pointer}#pkp .pss-b:hover{background:color-mix(in srgb,var(--p-roxo) 34%,transparent)}#pkp .pss-x{flex:none;width:22px;height:22px;border:1px solid #8885;border-radius:6px;background:none;color:inherit;opacity:.75;font-size:15px;line-height:1;cursor:pointer}#pkp .pss-x:hover,#pkp .pss-x:focus-visible{opacity:1;background:#8883}@container pkp (max-width:1040px){#pkp .g.s1{height:auto!important}#pkp .s1>.meta .me-g{display:none}#pkp .s1>.meta{grid-template-columns:minmax(0,1fr) auto;gap:8px}#pkp .g.s2>.ritmo{grid-column:auto}#pkp .g.s2:not(.gs2):not(.tem-ritmo)>.lucro:last-child{grid-column:1/-1}}#pkp .pss-1{flex:1;display:flex;align-items:center;justify-content:center;gap:26px;min-width:0;padding:4px 10px}#pkp .pss-p{display:flex;align-items:center;gap:10px;flex:none}#pkp .pss-p>svg,#pkp .pss-p>.ic{width:18px;height:18px;opacity:.6}#pkp .pss-p .ant{opacity:.55}#pkp .mo{margin-top:7px;padding-top:7px;border-top:1px solid var(--p-linha);flex:none}#pkp .mo-l{display:flex;justify-content:space-between;align-items:center;gap:10px;min-width:0}#pkp .mo-l>b{font-size:15px;white-space:nowrap}#pkp .mo-l>b.ok{color:var(--p-ok)}#pkp .mo-l>b.ruim{color:var(--p-ruim)}#pkp .mo-l small{margin:0;font-size:11.5px;color:var(--p-dim);white-space:nowrap}#pkp .mo .med{margin-left:0;min-width:0;font-weight:600;font-size:13px}#pkp .mo .med>.ic{flex:none;width:13px;height:13px}#pkp .mo-b{height:7px;border-radius:4px;background:var(--p-tri2);overflow:hidden;margin:6px 0 4px}#pkp .mo-b i{display:block;height:100%;min-width:3px;border-radius:4px;background:var(--p-ouro)}#pkp .mo-v{display:flex;justify-content:center}#pkp .mo .bt{height:26px;padding:0 10px;font-size:12px;margin:0;gap:5px}#pkp .mo-e{display:flex;flex-wrap:wrap;gap:6px;align-items:center}#pkp .mo-e label{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--p-dim)}#pkp .mo-e input{width:74px;height:26px;padding:0 7px;font-size:13px;min-width:0;border-radius:7px;border:1px solid var(--p-linha);background:var(--p-alto);color:var(--p-txt)}#pkp .mo-e .mo-g{flex:1 1 90px;min-width:0}#pkp .mo-e .mo-g input{flex:1;width:40px}#pkp .mo-a{flex:1 0 100%;display:flex;gap:6px;justify-content:flex-end}#pkp .mo-a .bt{height:30px;min-width:76px;padding:0 12px;font-size:12.5px;border-radius:8px;justify-content:center}#pkp .mo-a .tira{margin-right:auto;background:none;border-color:transparent;box-shadow:none;color:var(--p-ruim)}#pkp .mo-a .tira:hover{background:color-mix(in srgb,var(--p-ruim) 16%,transparent)}#pkp .mo-e input{height:30px!important}#pkp .mo-e p{flex:1 0 100%;margin:0;font-size:12px;line-height:1.3}#pkp .pss-1 .larg{flex:1 1 0;max-width:560px}#pkp .larg .ok{color:var(--p-ok)}#pkp .larg .ct-n{color:var(--p-av)}#pkp .cqs{display:grid;gap:6px;margin-top:7px}#pkp .cq,#pkp .cq-c{display:grid;grid-template-columns:minmax(0,1.25fr) repeat(var(--n),minmax(0,1fr));gap:12px;align-items:center;padding:0 10px}#pkp .cq-c{align-items:end;font-size:12px}#pkp .cq-c>span:first-child{opacity:.75}#pkp .cq-c b{display:block;font-size:13px}#pkp .cqs small{display:block;margin:0;font-size:12px;line-height:1.3;white-space:normal;overflow:hidden;text-overflow:ellipsis}#pkp .cq-c small{opacity:.75}#pkp .cq{--k:#ff8fc7;padding-top:5px;padding-bottom:5px;border-radius:8px;background:color-mix(in srgb,var(--k) 12%,transparent)}#pkp .cq.ou{--k:var(--p-ouro)}html[data-pkp-tema=dia] #pkp .cq.gm{--k:#b3226f}#pkp .cq-p{display:flex;align-items:center;gap:9px;min-width:0}#pkp .cq-p>div{min-width:0}#pkp .cq img{width:22px;height:22px;object-fit:contain;flex:none}#pkp .cq b{display:block;font-size:16px;line-height:1.2;white-space:nowrap}#pkp .cq-p b{font-size:14.5px;color:var(--k);white-space:normal}#pkp .cq-p{gap:6px}#pkp .cq-p img{width:18px;height:18px}@container pkp (max-width:1300px){#pkp .pss-1:has(.larg){gap:14px}#pkp .pss-1:has(.larg) .ant,#pkp .pss-1:has(.larg) .pss-s{display:none}#pkp .pss-1:has(.larg) .nov{width:84px;height:84px}#pkp .pss-1:has(.larg){padding:4px 0}#pkp .cq,#pkp .cq-c{gap:8px;padding-left:8px;padding-right:8px}#pkp .cq b{font-size:14.5px}#pkp .cq-p b{font-size:13.5px}}@container pkp (min-width:1041px) and (max-width:1300px){#pkp .g.g3{display:grid;grid-template-columns:var(--cols)}}@container pkp (min-width:781px) and (max-width:1040px){#pkp .g.g1{grid-template-columns:repeat(2,minmax(0,1fr))}#pkp .g.g3{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#pkp .g3>:last-child:nth-child(odd):not(.passos){grid-column:1/-1}#pkp .gs2:not(.tem-ritmo)>.cacas{order:1}#pkp .gs2.tem-ritmo>.prx{grid-column:1/-1}}#pkp .pss .pc,#pkp .pss .pc-t{opacity:1}#pkp .pss-1 p:has(.pc){align-items:center}#pkp .pc{display:inline-flex;align-items:center;gap:5px;font-weight:700;--k:#ff8fc7}#pkp .pc.ou{--k:var(--p-ouro)}#pkp .pc{color:var(--k)}#pkp .pc img{width:16px;height:16px;object-fit:contain;flex:none}#pkp .pss-l .pss-t>b small{display:inline-block;margin:0;font-size:12px;font-weight:400;opacity:.75;white-space:nowrap}@container pkp (max-width:1499px){#pkp .pss-l li.op{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto auto;align-items:center;row-gap:0}#pkp .pss-l li.op>.pss-n{grid-area:1/1/4/2}#pkp .pss-l li.op>.pk{grid-area:1/2/4/3}#pkp .pss-l li.op>.pss-t{display:contents}#pkp .pss-l li.op .pss-t>b{grid-area:1/3}#pkp .pss-l li.op .po{grid-column:3/-1}#pkp .pss-l li.op>.pss-b{grid-area:1/4}#pkp .pss-l li.op>.pss-x{grid-area:1/5}}#pkp .me-t .me-oq{display:block;margin:0;font-size:12px;font-weight:400;opacity:.75}#pkp .oq:not(.c){font-size:11.5px;font-weight:400;opacity:.75;text-transform:none;letter-spacing:0;white-space:nowrap}#pkp .dia .d.oq{display:block;margin-top:-2px;line-height:14px}#pkp .ax-h .tt b.com{line-height:13px}#pkp .ax-h .tt .oq{display:block;font-size:11px;line-height:11px}#pkp-dica .dk-g svg{display:inline-block;width:12px;height:12px;vertical-align:-2px}#pkp .me-c .me-se{margin-top:5px;max-width:190px;margin-left:auto;font-size:11.5px;line-height:1.25;color:var(--p-dim)}#pkp .po{display:flex;flex-wrap:wrap;align-items:center;column-gap:8px;font-size:12px;line-height:17px}#pkp .po>.pc-ou{width:13px;margin-right:-4px;opacity:.75}#pkp .po>b{display:flex;align-items:center;gap:4px;min-width:96px;white-space:nowrap}#pkp .po>em{font-style:normal;white-space:nowrap}#pkp .pss-1 .pc{font-size:15px;padding:2px 10px;border-radius:9px;background:color-mix(in srgb,var(--k) 16%,transparent)}#pkp .pc-t{font-weight:600;align-self:center}#pkp .pc-t.falta{color:var(--p-av)}#pkp .pc-t.tem{color:var(--p-ok)}#pkp .pss-1 .pss-t p:has(.pc){opacity:1;margin-top:7px}html[data-pkp-tema=dia] #pkp .pc.gm{--k:#b3226f}#pkp .pss-s{font-size:22px;opacity:.6}#pkp .pss-p .nov{width:112px;height:112px;border-radius:16px;display:grid;place-items:center;background:radial-gradient(circle,color-mix(in srgb,var(--p-roxo) 34%,transparent),transparent 74%),var(--p-alto)}#pkp .pss-p .nov>.ic,#pkp .pss-p .nov>svg{width:48px;height:48px;color:var(--p-roxo)}#pkp .pss-1 .pss-t{flex:0 1 auto}#pkp .pss-1 .pss-t>b{font-size:19px}#pkp .pss-1 .pss-t p{font-size:13px;margin-top:3px;opacity:.85}#pkp .pss-1 .pss-t .gr{font-size:16px;font-weight:700;color:var(--p-ok);opacity:1}#pkp .pss-1 .pss-t .av1{color:var(--p-av)}#pkp .pss-a{display:flex;align-items:center;gap:8px;margin-top:10px}#pkp .pss-a .pss-b{width:148px;padding:7px 0}@container pkp (min-width:1200px) and (max-width:1349px){#pkp .pss .pss-1:has(>.larg){display:grid;grid-template-columns:104px minmax(0,560px);grid-template-rows:auto auto minmax(0,1fr);align-content:center;justify-content:center;align-items:start;column-gap:12px;row-gap:0;padding:0}#pkp .pss .pss-1:has(>.larg)>.larg{display:contents}#pkp .pss .pss-1:has(>.larg)>.larg>b{grid-area:1/2}#pkp .pss .pss-1:has(>.larg)>.larg>.cqs{grid-area:2/2/4/3}#pkp .pss .pss-1:has(>.larg)>.pss-p{grid-area:1/1/3/2;justify-self:center;align-self:center}#pkp .pss .pss-1:has(>.larg)>.larg>.pss-a{grid-area:3/1;justify-self:stretch;align-self:start;flex-direction:column;gap:4px;margin-top:8px}#pkp .pss .pss-1:has(>.larg)>.larg>.pss-a>.pss-b{width:100%}}@container pkp (min-width:1350px){#pkp .pss .pss-1:has(>.larg){display:grid;grid-template-columns:auto minmax(0,560px);grid-template-rows:auto auto minmax(0,1fr);align-content:center;align-items:start;column-gap:14px;row-gap:0;padding:0}#pkp .pss .pss-1:has(>.larg)>.larg{display:contents}#pkp .pss .pss-1:has(>.larg)>.larg>b{grid-area:1/2}#pkp .pss .pss-1:has(>.larg)>.larg>.cqs{grid-area:2/2/4/3}#pkp .pss .pss-1:has(>.larg)>.pss-p{grid-area:1/1/3/2;justify-self:center;align-self:center}#pkp .pss .pss-1:has(>.larg)>.larg>.pss-a{grid-area:3/1;justify-self:center;align-self:start;margin-top:8px}}@container pkp (min-width:1500px){#pkp.semvip .pss-l{gap:2px}#pkp.semvip .pss-l li{padding-top:0;padding-bottom:0}}#pkp.semvip .lucro .og-g{min-height:0}#pkp.semvip .lucro .og-g>div{min-height:14px;margin-top:3px}@container lcx (max-width:318px){#pkp.semvip .lucro .og{grid-template-rows:auto minmax(32px,1fr);row-gap:2px}}#pkp .pss-ok{flex:none;display:flex;justify-content:flex-end;padding:2px 8px}#pkp .pss-u{margin:0 0 0 auto;font-size:12px;font-weight:500;text-transform:none}#pkp .pss-u button{border:0;background:none;color:var(--p-roxo);font-weight:700;text-decoration:underline;cursor:pointer}@container agx (max-width:360px){#pkp .g.g3 .ax:not(.po,.so){grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:4px}#pkp .g.g3 .ax:not(.po,.so) .ax-h{flex-direction:row;flex-wrap:wrap;justify-content:flex-start;align-items:baseline;gap:1px 8px;padding:4px 8px}#pkp .g.g3 .ax:not(.po,.so) .ax-h .tt{flex:1 0 100%}#pkp .g.g3 .ax:not(.po,.so) .ax-h .n{font-size:20px}#pkp .g.g3 .ax:not(.po,.so) .ax-l{grid-template-columns:auto auto minmax(0,1fr);column-gap:7px;align-content:start;grid-auto-rows:minmax(24px,max-content)}#pkp .g.g3 .ax:not(.po,.so) .ax-l>div>:not(.dl,.hr,.ti){display:none}#pkp .g.g3 .ax:not(.po,.so) .ax-l .ti{white-space:normal;line-height:1.15;padding:2px 0}}';
    const m = document.createElement('style');
    m.id = 'pkp-mov';
    const NOTE = '@media (max-height:800px){@container pkp (min-width:781px) and (max-width:1040px){#pkp.aperta{gap:4px;padding-top:4px;padding-bottom:4px}#pkp .g.g3{gap:4px 6px}#pkp .g3>.c{padding-top:5px;padding-bottom:5px}#pkp .g.g2>.ritmo{grid-column:1/-1}#pkp .g.g2.tem-ritmo.tem-cacas:not(.tem-lg,.tem-prx,.tem-lucro,.tem-rota,.tem-mapas,.tem-agora)>.ritmo{grid-column:auto}#pkp .pss .pss-1{gap:10px;padding:0}#pkp .pss .pss-p{gap:4px}#pkp .g.g2>.prx{order:-1;grid-column:1/-1;min-height:0}#pkp .prx .px{flex-direction:row;align-items:stretch}#pkp .prx .px-a{flex:0 0 40%;min-width:0}#pkp .prx .px-r{flex:1 1 0;min-width:0}#pkp .prx .px-r>div{display:grid;grid-template-columns:auto minmax(0,auto);justify-content:center;align-content:center;justify-items:start;column-gap:8px;text-align:left}#pkp .prx .px-r>div>*{grid-column:2;min-width:0}#pkp .prx .px-r>div>.pk{grid-column:1;grid-row:1/span 5;align-self:center}#pkp .g.g3{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}#pkp .g3>*{min-width:0}#pkp .g3>.passos{order:-1;grid-column:1/-1}#pkp .g3>:is(.achado,.eqp){grid-column:span 2}#pkp .g3>.dura:nth-child(2){grid-column:span 2}#pkp .g.g3.tem-curta{grid-template-columns:minmax(0,2.15fr) 150px minmax(0,1.65fr) minmax(0,1.35fr)}#pkp .g3>.passos.curta{grid-column:span 2}#pkp .g3>.dia~.curta{grid-column:span 1}#pkp .g3.tem-curta>:is(.dura,.achado){grid-column:span 1}#pkp .g3.tem-curta .sh p{white-space:normal}@container pkp (min-width:960px){#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta){grid-template-columns:calc((100% - 8px)*.5) minmax(232px,1.2fr) minmax(0,1fr);column-gap:8px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)[style*="ks:dia "]{grid-template-columns:138px calc((100% - 8px)*.5 - 146px) minmax(232px,1.2fr) minmax(0,1fr)}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>:is(.agd,.dura,.achado){order:0;grid-column:auto}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia .co{gap:7px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia .co img{width:32px;height:32px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia .n{font-size:16px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia{padding-left:9px;padding-right:9px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.achado .so-s .sh{gap:10px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.achado .so-s .sh-p{width:54px;height:54px}@container agx (max-width:440px){#pkp .g3 .ax:not(.po,.so){grid-template-columns:128px minmax(0,1fr);gap:8px}#pkp .g3 .ax:not(.po) .ax-h{padding-left:8px;padding-right:8px}#pkp .g3 .ax-l{grid-template-columns:auto minmax(0,1fr);column-gap:7px}#pkp .g3 .ax-l>div{grid-template-rows:auto auto;align-content:center}#pkp .g3 .ax-l .dl{grid-area:1/1}#pkp .g3 .ax-l .hr{grid-area:2/1}#pkp .g3 .ax-l .hr .ap{display:inline;font-size:inherit;line-height:inherit}#pkp .g3 .ax-l .dl:empty+.hr{grid-area:1/1/3/2;align-self:center}#pkp .g3 .ax-l .ti{grid-area:1/2/3/3;white-space:normal;line-height:1.15}#pkp .g3 .ax-l>div>:not(.dl,.hr,.ti){display:none}}}@container pkp (min-width:900px) and (max-width:959.9px){#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta){grid-template-columns:minmax(0,1fr) 236px 172px;column-gap:8px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)[style*="ks:dia "]{grid-template-columns:138px minmax(0,1fr) 236px 172px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]{grid-template-columns:minmax(0,1fr) 138px 236px 172px;column-gap:8px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>:is(.agd,.dura,.achado){order:0;grid-column:auto}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia .co{gap:7px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia .co img{width:32px;height:32px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia .n{font-size:16px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.dia{padding-left:9px;padding-right:9px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.achado .so-s .sh{gap:10px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)>.achado .so-s .sh-p{width:54px;height:54px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]>.dia .co{gap:7px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]>.dia .co img{width:32px;height:32px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]>.dia .n{font-size:16px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]>.dia{padding-left:9px;padding-right:9px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]>.achado .so-s .sh{gap:10px}#pkp .g.g3.tem-curta:not(.tem-venda)[style*="ks:dia "]>.achado .so-s .sh-p{width:54px;height:54px}@container agx (max-width:440px){#pkp .g3 .ax:not(.po,.so){grid-template-columns:128px minmax(0,1fr);gap:8px}#pkp .g3 .ax:not(.po) .ax-h{padding-left:8px;padding-right:8px}#pkp .g3 .ax-l{grid-template-columns:auto minmax(0,1fr);column-gap:7px}#pkp .g3 .ax-l>div{grid-template-rows:auto auto;align-content:center}#pkp .g3 .ax-l .dl{grid-area:1/1}#pkp .g3 .ax-l .hr{grid-area:2/1}#pkp .g3 .ax-l .hr .ap{display:inline;font-size:inherit;line-height:inherit}#pkp .g3 .ax-l .dl:empty+.hr{grid-area:1/1/3/2;align-self:center}#pkp .g3 .ax-l .ti{grid-area:1/2/3/3;white-space:normal;line-height:1.15}#pkp .g3 .ax-l>div>:not(.dl,.hr,.ti){display:none}}#pkp div.g.g1.tem-pss.tem-meta:not(.tem-ritmo){grid-template-columns:minmax(0,1fr) 416px!important}}#pkp .g.g2>.cacas.lg{min-height:0}#pkp .cacas .pod>div{display:grid;grid-template-columns:auto minmax(0,auto);justify-content:center;align-content:center;justify-items:start;column-gap:8px;min-height:0;padding:5px 8px;text-align:left}#pkp .cacas .pod>div>*{grid-column:2;min-width:0}#pkp .cacas .pod>div>.tp{grid-column:1/-1;justify-self:stretch}#pkp .cacas .pod>div>.pk{grid-column:1;grid-row:2/span 4;align-self:center}#pkp .cacas .pod .nm{justify-content:flex-start}#pkp .cacas .pod .n{margin:0 0 2px}#pkp .cacas .pod .sb{margin:0 0 2px}#pkp .cacas .pod .bar{justify-self:stretch}#pkp .meta>.me-g>svg.cv{height:0;min-height:100%}#pkp .meta .me-n{padding-top:5px}#pkp .g.g1>.meta:only-child{grid-column:1/-1}}}@media (max-height:750px){@container pkp (min-width:1041px) and (max-width:1300px){#pkp .g.g2>.prx:only-child{min-height:0}#pkp .g2>.prx:only-child .px{flex-direction:row;align-items:stretch}#pkp .g2>.prx:only-child .px-a{flex:0 0 40%;min-width:0}#pkp .g2>.prx:only-child .px-r{flex:1 1 0;min-width:0}#pkp .g2>.prx:only-child .px-r>div{display:grid;grid-template-columns:auto minmax(0,auto);justify-content:center;align-content:center;justify-items:start;column-gap:8px;text-align:left}#pkp .g2>.prx:only-child .px-r>div>*{grid-column:2;min-width:0}#pkp .g2>.prx:only-child .px-r>div>.pk{grid-column:1;grid-row:1/span 5;align-self:center}#pkp .g.g2>.cacas.lg{min-height:0}#pkp .cacas .pod>div{display:grid;grid-template-columns:auto minmax(0,auto);justify-content:center;align-content:center;justify-items:start;column-gap:8px;min-height:0;padding:5px 8px;text-align:left}#pkp .cacas .pod>div>*{grid-column:2;min-width:0}#pkp .cacas .pod>div>.tp{grid-column:1/-1;justify-self:stretch}#pkp .cacas .pod>div>.pk{grid-column:1;grid-row:2/span 4;align-self:center}#pkp .cacas .pod .nm{justify-content:flex-start}#pkp .cacas .pod .n{margin:0 0 2px}#pkp .cacas .pod .sb{margin:0 0 2px}#pkp .cacas .pod .bar{justify-self:stretch}#pkp .meta>.me-g>svg.cv{height:0;min-height:100%}#pkp .meta .me-n{padding-top:5px}#pkp .g.g1>.meta:only-child{grid-column:1/-1}#pkp .pss .pss-1{padding:0}#pkp .g.g2{flex-basis:auto}#pkp .g.g2.tem-prx:not(.tem-cacas){flex-basis:100px}#pkp .pss .pss-p .nov{width:84px;height:84px}#pkp .g.g3{gap:4px 6px}#pkp.aperta{gap:4px;padding-top:4px;padding-bottom:4px}#pkp .g3>.c{padding-top:5px;padding-bottom:5px}#pkp>.g+.g{margin-top:-2px}#pkp .g>.c{padding-top:5px;padding-bottom:5px}#pkp .prx .px{gap:3px;margin-top:2px}#pkp .g2>.prx:not(:only-child) .px-a{padding-top:0;padding-bottom:0;min-height:56px}#pkp .g2>.prx:not(:only-child) .px-r>div{padding-top:0;padding-bottom:0}}}@media (max-height:660px){@container pkp (min-width:781px) and (max-width:1040px){#pkp .pss .pss-1{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto auto;align-content:center;column-gap:10px}#pkp .pss .pss-t{display:contents}#pkp .pss .pss-t>*{grid-column:2;margin:0}#pkp .pss .pss-p{grid-column:1;grid-row:1/span 2;justify-content:center;align-self:center}#pkp .pss .pss-t>.pss-a{grid-column:1;grid-row:3;justify-content:center;margin-top:4px}#pkp .g.g1.tem-ritmo{height:168px!important}#pkp .g.g1.tem-meta:not(.tem-ritmo){height:auto!important}#pkp .g.g1.tem-pss.tem-meta{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)!important}@container pkp (min-width:960px){#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta){grid-template-columns:calc((100% - 8px)*.5745) minmax(232px,1.2fr) minmax(0,1fr);column-gap:8px}#pkp .g.g3.tem-agd:not(.tem-venda,.tem-curta)[style*="ks:dia "]{grid-template-columns:138px calc((100% - 8px)*.5745 - 146px) minmax(232px,1.2fr) minmax(0,1fr)}}#pkp .pss .pss-p .nov{width:84px;height:84px}#pkp .pss .pss-t p{line-height:1.25}#pkp .pss .pss-t b{line-height:1.15}#pkp>.g+.g{margin-top:-2px}#pkp .prx .px.so .px-r>div{grid-template-columns:auto auto auto;column-gap:6px}#pkp .prx .px.so .px-r>div>.pk{grid-area:1/1/span 2}#pkp .prx .px.so .px-r>div>b{grid-area:1/2}#pkp .prx .px.so .px-r>div>.px-n{grid-area:1/3;justify-self:start}#pkp .prx .px.so .px-r>div>.n{grid-area:2/2}#pkp .prx .px.so .px-r>div>.sb{grid-area:3/2/auto/4}#pkp .prx .px.so .px-r>div>small.e:last-child{grid-area:2/3}}}';
    m.textContent = cssM;
    s.textContent += NOTE;
    document.head.append(s, m);
    m.disabled = !ani;
  }
  H.toggleAttribute('data-pkp-par', !ani);
  H.setAttribute('data-pkp-on', '');
  H.setAttribute('data-pkp-tema', tema);
  poeCor();
  q('#pkp-veu')?.remove();
  {
    const v = document.createElement('div');
    v.id = 'pkp-veu';
    v.setAttribute('aria-hidden', 'true');
    document.body.append(v);
  }
  addEventListener('pointerdown', tocou, {
    capture: true,
    passive: true
  });
  espia();
  document.addEventListener('visibilitychange', liga);
  liga();
  const PGC = [.55, .3, .1, .045, .005],
    PGR = {
      kanto: 'Kanto',
      johto: 'Johto',
      hoenn: 'Hoenn',
      sinnoh: 'Sinnoh',
      unova: 'Unova',
      kalos: 'Kalos',
      alola: 'Alola',
      galar: 'Galar',
      paldea: 'Paldea'
    };
  const preyConta = (G0, c, horas) => {
    const E = new Map(G0.L.map(a => [a[0], a])),
      v = (k, b, e) => {
        const a = E.get(k);
        return a ? Math.max(0, b === 'spawn' ? a[5][e - 1] : b === 'dano' ? a[6][e - 1] : a[4]) : 0;
      },
      teto = a => Math.max(a[5][4], a[6][4]),
      bons = G0.L.filter(a => teto(a) >= 5).sort((a, b) => teto(b) - teto(a));
    const f = (b, e) => c.pk ? v(c.pk, b, e) : Math.max(0, ...c.lista.map(k => v(k, b, e))),
      ja = c.bonus && c.est ? f(c.bonus, c.est) : 0,
      N = r => (r.length ? r : Object.keys(G0.N)).reduce((s, k) => s + (G0.N[k] || 0), 0),
      n = N(c.reg),
      min = x => x / 100 * horas * 60,
      O = {};
    if (c.bonus && c.est) {
      let r = 1,
        m = 0,
        ch = 1;
      for (const x of G0.L.map(a => v(a[0], c.bonus, c.est)).sort((a, b) => b - a)) {
        const p = Math.min(1, 9 / n);
        m += r * p * x;
        r *= 1 - p;
        if (x > ja + 1) ch *= 1 - p;
      }
      O.pokemon = [1 - ch, min(m - ja)];
      const B = ['dano', 'defesa', 'captura', 'spawn'].map(b => f(b, c.est));
      O.bonus = [B.filter(x => x > ja + 1).length / 4, min(B.reduce((a, b) => a + b) / 4 - ja)];
      const S = PGC.map((p, i) => [p, f(c.bonus, i + 1)]);
      O.estrelas = [S.reduce((a, [p, x]) => a + (x > ja + 1 ? p : 0), 0), min(S.reduce((a, [p, x]) => a + p * x, 0) - ja)];
    }
    let par = null;
    if (bons[0]) {
      const r = bons[0][2],
        o = Object.keys(G0.N).filter(k => k !== r).sort((a, b) => G0.N[a] - G0.N[b])[0];
      if (o && N([r, o]) < n * .95) par = [r, o, 9 / N([r, o]), c.reg.length && !c.reg.includes(r) ? 0 : 9 / n];
    }
    return {
      ja,
      bons,
      O,
      par,
      teto,
      v
    };
  };
  let pgE = null,
    pgK = '',
    pgO = null,
    pgP = null;
  const pgSai = () => {
      pgE?.remove();
      pgE = null;
      pgK = '';
      pgO?.disconnect();
      pgO = pgP = null;
    },
    preyG = () => {
      const P = q('#pry'),
        cx = P?.closest('.modal-caixa'),
        G0 = CA?.preyG,
        s = P?.querySelector('.pry-cartela[data-cartela="0"]');
      if (!s || !cx || !P.getClientRects().length || !G0?.L) {
        if (pgE) pgSai();
        return;
      }
      if (pgP !== P) {
        pgO?.disconnect();
        pgP = P;
        pgO = new MutationObserver(() => {
          clearTimeout(pgO.t);
          pgO.t = setTimeout(preyG, 60);
        });
        pgO.observe(P, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'data-assinatura']
        });
      }
      const p = js(() => lerP()) || {};
      if (p.conta && p.conta !== CA.conta) return pgSai();
      const L = [...s.querySelectorAll('.pry-c-pk[data-pk]')],
        on = (c, k) => s.querySelector(c + '.on')?.dataset[k],
        c = {
          lista: L.map(e => +e.dataset.pk),
          pk: +on('.pry-c-pk', 'pk') || 0,
          bonus: on('.pry-c-bonus', 'bonus') || '',
          est: +(on('.pry-c-est', 'i') ?? -1) + 1,
          reg: (s.dataset.assinatura || '').split('|').pop().split('.').filter(k => PGR[k])
        };
      const preco = k => {
          const b = s.querySelector(`.pry-re[data-cat="${k}"]`);
          return b ? NR((/([\d.]+)\s*Coins/i.exec(b.title) || [])[1] || '') : 0;
        },
        d = new Date();
      d.setHours(18, 0, 0, 0);
      if (d <= Date.now()) d.setDate(d.getDate() + 1);
      const horas = (d - Date.now()) / 36e5,
        K = preyConta(G0, c, horas),
        oh = G0.ref[2] * 1e3 || 1,
        nm = k => G0.L.find(a => a[0] === k)?.[1] || (L.find(e => +e.dataset.pk === k)?.title || '').split(' · ')[0],
        ref = G0.ref[0];
      const marca = (e, t) => {
        if ((e.getAttribute('data-pkp-bom') || '') !== t) t ? e.setAttribute('data-pkp-bom', t) : e.removeAttribute('data-pkp-bom');
      };
      for (const e of L) {
        const a = K.bons.find(b => b[0] === +e.dataset.pk);
        marca(e, a ? `até +${Math.round(K.teto(a))}%` : '');
      }
      for (const e of s.querySelectorAll('.pry-c-bonus')) marca(e, c.pk && K.bons.some(b => b[0] === c.pk) && K.v(c.pk, e.dataset.bonus, c.est || 5) >= 2 ? 'bom' : '');
      const naL = K.bons.filter(a => c.lista.includes(a[0])),
        r = cx.getBoundingClientRect(),
        dir = innerWidth - r.right - 24,
        esq = r.left - 24,
        w = Math.min(340, Math.max(dir, esq));
      const topo = !c.lista.length ? ['', 'Gire a grátis do dia', 'Ela mostra os 9 pokémon, o bônus e as estrelas.'] : K.ja >= 2 ? ['ok', c.pk ? `Boa cartela: cace ${nm(c.pk)}` : `Escolha ${nm(c.lista.reduce((a, b) => K.v(b, c.bonus, c.est) > K.v(a, c.bonus, c.est) ? b : a))}`, `Rende ${Math.round(K.ja)}% mais XP até as 18:00.`] : naL.length && (!c.pk || naL.some(a => a[0] === c.pk)) ? ['av', `${naL[0][1]} é bom, falta o bônus`, 'Com o bônus e as estrelas de agora ele não passa da sua melhor caça.'] : ['ruim', 'Esta cartela não ajuda hoje', `Cace ${ref}: rende mais XP que os 9, ou quase igual ao melhor deles.`];
      const mi = (a, i) => {
        const k = a[i].findIndex(x => x >= 2);
        return k < 0 ? `<span class="n0">não ajuda</span>` : `<span><i>${'★'.repeat(k + 1)}</i>${k < 4 ? ' ou mais' : ''} <b>+${Math.round(a[i][k])}%</b></span>`;
      };
      const du = m => m < 1 ? 'menos de 1 min' : m < 90 ? Math.round(m) + ' min' : dec(Math.round(m / 6) / 10) + ' h',
        pct = x => x <= 0 ? 'nenhuma' : x < .01 ? 'menos de 1%' : Math.round(x * 100) + '%';
      const gira = [['pokemon', 'Trocar os 9'], ['bonus', 'Trocar o bônus'], ['estrelas', 'Trocar as estrelas']].map(([k, t]) => {
        const o = K.O[k],
          v = preco(k);
        if (!o || !v) return '';
        const cu = v / oh * 60,
          vale = o[1] > cu && (!p.ouro || p.ouro >= v),
          nd = o[0] <= 0;
        return `<li class="${vale ? 'ok' : 'nao'}"><div><b>${t}</b><span class="pg-p"><img src="/assets/site/assets/ui/moeda-ouro.png" alt="ouro">${g(v)}</span><em>${vale ? 'compensa' : 'não compensa'}</em></div><small>${nd ? 'Nenhum resultado melhora a sua caça.' : `Chance de melhorar: ${pct(o[0])}. ${o[1] > 0 ? `Rende em média ${du(o[1])} de caça e custa ${du(cu)} de ouro.` : 'Na média, piora o que você já tem.'}`}</small></li>`;
      }).join('');
      const ht = `<div class="pg-t ${topo[0]}"><b>${x(topo[1])}</b><small>${x(topo[2])}</small></div><h5>Vale pegar hoje</h5>${K.bons.length ? `<ul class="pg-l">${K.bons.slice(0, 4).map(a => `<li class="${c.lista.includes(a[0]) ? 'tem' : ''}">${pk(a[1], 40)}<div><b>${x(a[1])}<small>Nv ${pt(a[3])}${c.lista.includes(a[0]) ? ' · na sua lista' : ''}</small></b><p><span>Spawn</span>${mi(a, 5)}</p><p><span>Dano</span>${mi(a, 6)}</p></div></li>`).join('')}</ul>` : '<p class="pg-d">Nenhum pokémon rende bem mais que a sua melhor caça hoje, nem com 5 estrelas.</p>'}<p class="pg-d">O + é quanto rende a mais de XP que ${x(ref)} sem bônus. Defensivo e Capture Boost não aumentam o XP.</p>${gira ? `<h5>Vale girar de novo?</h5><ul class="pg-g">${gira}</ul>` : ''}${K.par ? `<p class="pg-d"><b>Mais chance de vir ${x(K.bons[0][1])}:</b> marque só ${PGR[K.par[0]]} e ${PGR[K.par[1]]} nas regiões, antes de girar. ${K.par[3] ? `Vai de ${dec(Math.round(K.par[3] * 1e3) / 10)}% para ${dec(Math.round(K.par[2] * 1e3) / 10)}%.` : ''}</p>` : ''}<p class="pg-f">Estimado para ${x(CA.pk)} no Nv ${pt(CA.pn)}. Só orienta, não clica em nada.</p>`;
      if (w < 250) {
        pgE?.remove();
        pgE = null;
        pgK = '';
        return;
      }
      if (pgE && pgE.parentElement !== cx.parentElement) {
        pgE.remove();
        pgE = null;
        pgK = '';
      }
      if (!pgE) {
        pgE = document.createElement('aside');
        pgE.id = 'pkp-prey';
        pgE.setAttribute('aria-label', 'Guia da Prey');
        for (const t of ['click', 'pointerdown', 'mousedown']) pgE.addEventListener(t, e => e.stopPropagation());
        cx.parentElement.append(pgE);
      }
      pgE.style.cssText = `width:${w}px;left:${dir >= w ? r.right + 12 : r.left - w - 12}px;top:${Math.max(12, r.top)}px;max-height:${innerHeight - Math.max(12, r.top) - 12}px`;
      if (ht !== pgK) {
        pgK = ht;
        pgE.innerHTML = ht;
      }
    };
  const pgI = setInterval(() => {
      if (!document.hidden) try {
        preyG();
      } catch (e) {
        AMB.__pkpErro = String(e?.stack || e).slice(0, 300);
      }
    }, 1500),
    pgC = () => {
      setTimeout(() => {
        try {
          preyG();
        } catch {}
      }, 120);
    };
  addEventListener('click', pgC, true);
  addEventListener('resize', pgC);
  const pgFim = () => {
    clearInterval(pgI);
    removeEventListener('click', pgC, true);
    removeEventListener('resize', pgC);
    pgSai();
    document.querySelectorAll('[data-pkp-bom]').forEach(e => e.removeAttribute('data-pkp-bom'));
  };
  return{passo,farm(){const p=js(()=>lerP());if(!p?.conta||!p.tn)return null;const c=p.c||{},ch='pkp-mshiny:'+p.conta,V=+c.shiniesVistos||0,P=+c.shinies||0,ms=c.ms||0;let S=le(ch,null);if(!S)S={v:V,p:P,de:Date.now()-ms};else{const z=ms<S.ms-5e3||V<S.uv||P<S.up;S={...S,v:S.v+(z?V:V-S.uv),p:S.p+(z?P:P-S.up)}}S={...S,uv:V,up:P,ms};const j=JSON.stringify(S);if(!p.c)return null;if(j!==localStorage.getItem(ch))guarda(ch,S);const{L,A}=diTudo(p.conta),T=[...L,...(A?[A]:[])],i=OUK.map((k,n)=>T.reduce((s,a)=>s+(a.i?.[n]||0),0)),g=precoG().p,d=T.map(a=>a.de).filter(Boolean);return{c:p.conta,sv:S.v,sp:S.p,sde:S.de,i,pg:OUK.map(k=>(g[k]||0)*.85),g:i.reduce((s,n,k)=>s+n*(g[OUK[k]]||0),0)*.85,ode:d.length?Math.min(...d):0}},tema:()=>{TM={...TM,...le('pkp-tm',{})};pintaTM(true);poeCor();ant.h='';passo()},resumo(){colhe();const m=leTela();let ps=[];try{ps=passosC(m).t||[]}catch{}const v=f=>{try{return f()}catch{return null}},p=m.p,hs=(p.c?.ms||0)/36e5;return{p,xh:m.xh,l:lucro(p),av:m.av,ps,g,pt,dur,sb:SBn(m.xh),bx:bxT(),mt:v(()=>{const z=m.d&&p.tn?metaN(m.d,p):null;return z?{alvo:z.alvo,t:z.prev?dia(z.prev[1]).replace(/^\S+ (?=\d)/,''):'',h:z.prev&&/^(hoje|amanhã)$/.test(dia(z.prev[1]))?hm(z.prev[1]):'',n:z.titulo||''}:null}),es:v(()=>{const uso={};for(const[k,n]of[...Object.entries(p.bolas||{}),...Object.entries(p.pocoes||{}),...Object.entries(p.revives||{})]){const o=p.itens?.[k]?.[0];if(o)uso[o]=n}const r=n=>gasA?.g?gasA.g[n]||0:hs>.2?(uso[n]||0)/hs:0;return CHG(p.conta,CHP()).filter(c=>!c.z&&c.q&&r(c.n)>0).map(c=>({n:c.n,q:c.q,h:c.q/r(c.n)})).sort((a,b)=>a.h-b.h)[0]||null}),di:v(()=>{const z=q('#eco-dia'),k=[...(q('.tipo',z)?.classList||[])].find(a=>NT[a]);return z&&!z.hidden&&k?{n:NT[k],f:T(q('.eco-dia-tempo',z)).replace(/^.* em /,'')}:null}),ou:v(()=>p.ouro??N(T(q('#tr-gold')))),ge:v(()=>T(q('#tr-gemas'))),xs:p.c?.xpTreinador||0,se:v(()=>{const ag=Date.now(),a=(agenda(m.d,p,ag),AGL).filter(a=>a.quando>ag).sort((a,b)=>a.quando-b.quando)[0];return a?{n:a.titulo,t:dur(a.quando-ag)}:null}),mc:v(()=>{if(G().foco==='ouro')return null;const L=(m.d?.cacas||[]).map(a=>{const z=/^(.*?) \(Nv ([\d.]+)\)$/.exec(a[0]);return{n:z?z[1]:a[0],nv:z?z[2]:'',v:a[1]}}).filter(a=>a.n!==m.cn);return L.sort((a,b)=>b.v-a.v)[0]||null})}},foco:()=>G().foco||'xp',
    dados(o) {
      recebe(o);
      passo();
      return 'recebido';
    },
    cacas(o, so) {
      for (const h of o?.L || []) h[7] ??= idE(h[0]);
      guCA(o);
      if (so) return 'guardado';
      CA = o;
      pkV = '';
      guarda('pkp-cacas', o);
      mapaK = '';
      passo();
      return 'recebido';
    },
    pausado: () => !ani,
    metas,
    temCacas: () => !!CA?.L?.some(h => h[7]),
    desligar() {
      morto = true;
      soltaT();
      document.removeEventListener('pointerover', sobreT);
      document.documentElement.removeEventListener('pointerleave', saiT);
      document.removeEventListener('pointerdown', apertaT, true);
      pgFim();
      poupa.fim();
      ecoM.disconnect();
      AMB.__pkpCena?.desligar?.();
      dnvF();
      sesF();
      clearInterval(foR);
      for (const e of FOE) removeEventListener(e, foOuve, true);
      removeEventListener('click', eqK, true);
      removeEventListener('keydown', eqX2, true);
      clearTimeout(eqT);
      eqE?.remove();
      fechaI();
      recS?.remove();
      removeEventListener('pointerdown', eqD, true);
      removeEventListener('pointerup', eqS, true);
      sairB(false);
      fechaR();
      if (JN) {
        JN.fim = 1;
        fechaJ();
      }
      clearInterval(rel);
      clearTimeout(avisa);
      clearTimeout(paradoT);
      rel = 0;
      document.removeEventListener('visibilitychange', liga);
      limpa();
      soltaF();
      tiraMn();
      q('#pkp-esp')?.remove();
      q('#pkp-nicks')?.remove();
      clearTimeout(parL);
      obs?.disconnect();
      clearTimeout(obsT);
      for (const s of ['#pkp', '#pkp-barra', '#pkp-dica']) q(s)?.remove();
      H.removeAttribute('data-pkp-aberto');
      H.removeAttribute('data-pkp-on');
      H.removeAttribute('data-pkp-tema');
      H.removeAttribute('data-pkp-cor');
      q('#pkp-cor')?.remove();
      clearInterval(tmH);
      H.removeAttribute('data-pkp-fx');
      H.removeAttribute('data-pkp-lin');
      for (const k of ['larga', 'quadra', 'alta']) H.removeAttribute('data-pkp-' + k);
      poeV(H, '--pkp-zl', '');
      poeV(q('.eco-placar-topo'), '--pkp-ac', '');
      tiraJan();
      faixa?.remove();
      faixa = null;
      for (const k of ['--pkp-caca', '--pkp-nm']) poeV(q('#palco'), k, '');
      for (const k of ['--pkp-hp', '--pkp-xp', '--pkp-ev']) poeV(q('#p-equipe'), k, '');
      q('#pkp-css')?.remove();
      q('#pkp-mov')?.remove();
      q('#pkp-veu')?.remove();
      removeEventListener('pointerdown', tocou, {
        capture: true
      });
      return 'desligado';
    },
    estado: () => JSON.stringify({
      poupa: poupa.n(),
      danos: {
        ouve: !!dnvI,
        fora: dnvN
      },
      ligado: !!rel || document.hidden,
      visivel: !!host,
      aba,
      cofre: aba === 'jogo',
      janela: JN && {
        tipo: JN.tipo,
        i: JN.i
      },
      tema,
      dados: D && D.em,
      cacas: CA && CA.em,
      cartoes: ERC,
      erro: AMB.__pkpErro || null
    })
  };
})();
