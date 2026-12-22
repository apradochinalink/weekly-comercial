/* Runtime mínimo que reproduz a API "dash" do artefato, lendo os arquivos de ../dados (somente leitura). */
(function () {
  const BASE = 'dados/';
  const SRC = {
    tarefas: ['tarefas.json', 'json'],
    atribuicoes: ['atribuicoes_comercial.csv', 'csv'],
    times: ['times_comercial.csv', 'csv'],
    viabilidade: ['viabilidade.csv', 'csv'],
    pdfs: ['pdfs.csv', 'csv'],
    atas: ['atas.json', 'json'],
  };
  const ds = {}, calcs = {}, drawers = {}, listeners = [], cache = {};
  for (const id of Object.keys(SRC)) ds[id] = { status: 'loading', data: [], columns: [], message: '', refreshing: false, truncated: false, meta: {} };
  let version = 0, scheduled = false;

  function resolve(id) {
    if (ds[id]) return ds[id];
    const c = calcs[id];
    if (!c) return { status: 'missing', data: [], columns: [] };
    const ins = c.inputs.map((i) => resolve(i));
    if (ins.some((x) => x.status === 'error')) return { status: 'error', data: [], columns: [], message: 'erro numa fonte' };
    if (ins.some((x) => x.status !== 'ok')) return { status: 'loading', data: null, columns: [] };
    if (cache[id] && cache[id].v === version) return cache[id].r;
    let r;
    try {
      const data = c.fn(...ins.map((x) => x.data));
      r = { status: 'ok', data, columns: Array.isArray(data) && data[0] ? Object.keys(data[0]) : [], meta: {} };
    } catch (e) { console.error('calc', id, e); r = { status: 'error', data: null, columns: [], message: String(e) }; }
    cache[id] = { v: version, r };
    return r;
  }

  function redraw(name) {
    const fn = drawers[name]; if (!fn) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => { try { fn(el); } catch (e) { console.error('draw', name, e); } });
  }
  function notify() {
    version++;
    if (scheduled) return; scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      listeners.forEach((f) => { try { f(); } catch (e) { console.error('onData', e); } });
      Object.keys(drawers).forEach(redraw);
    });
  }

  window.dash = {
    data: resolve,
    onData(fn) { listeners.push(fn); try { fn(); } catch (e) { console.error(e); } },
    calc(id, spec) { calcs[id] = spec; },
    loader() {},
    draw(name, fn) { if (fn) drawers[name] = fn; redraw(name); },
    refresh() {}, params: () => ({}), setParams() {}, resetParams() {},
    setLink(name) { try { history.replaceState(null, '', '#' + name); } catch (e) {} },
    colors: ['#001489', '#E10600', '#1C52BD', '#8EA8DE', '#C6D4EF'],
  };
  /* Atas são somente leitura neste espelho. */
  window.claude = { use: (n) => n === 'db' ? Promise.reject(new Error('somente leitura')) : Promise.reject(new Error('indisponível')) };

  const parseCsv = (t) => d3.csvParse(t.replace(/^\uFEFF/, ''));
  Object.entries(SRC).forEach(([id, [file, fmt]]) => {
    fetch(BASE + file + '?v=' + Date.now()).then((r) => { if (!r.ok) throw new Error(r.status); return fmt === 'json' ? r.json() : r.text(); })
      .then((x) => { const rows = fmt === 'json' ? x : parseCsv(x); ds[id].data = Array.isArray(rows) ? rows : []; ds[id].columns = ds[id].data[0] ? Object.keys(ds[id].data[0]) : []; ds[id].status = 'ok'; })
      .catch((e) => { console.error(id, e); ds[id].status = id === 'atas' ? 'ok' : 'error'; ds[id].message = String(e); })
      .finally(notify);
  });
  window.addEventListener('resize', () => notify());
})();
