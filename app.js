/* GoloCentro - Stock viewer (no prices) */
(function(){
  const state = {
    data: [],
    branch: 'Huaraz',
    query: ''
  };

  const els = {
    year: document.getElementById('year'),
    grid: document.getElementById('grid'),
    summary: document.getElementById('summary'),
    cardTpl: document.getElementById('card-template'),
    search: document.getElementById('search'),
    branchBtns: Array.from(document.querySelectorAll('.branch-btn')),
  };

  // Init
  els.year.textContent = new Date().getFullYear();
  hydrateFromURL();
  wireEvents();
  loadData();

  function hydrateFromURL(){
    const u = new URL(location.href);
    const fromParam = u.searchParams.get('sucursal');
    if (fromParam) state.branch = fromParam;
    updateBranchButtons();
  }

  function wireEvents(){
    els.search.addEventListener('input', (e)=>{
      state.query = e.target.value.trim().toLowerCase();
      render();
    });

    els.branchBtns.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const b = btn.dataset.branch;
        if (b !== state.branch){
          state.branch = b;
          updateBranchButtons();
          const u = new URL(location.href);
          u.searchParams.set('sucursal', state.branch);
          history.replaceState(null,'',u);
          render();
        }
      })
    })
  }

  async function loadData(){
    try{
      const res = await fetch('data/stock.json', {cache: 'no-store'});
      if(!res.ok) throw new Error('No se pudo cargar el stock');
      const json = await res.json();
      state.data = json.items || [];
      render();
    }catch(err){
      console.error(err);
      els.grid.innerHTML = `<div class="error">Error al cargar datos. Revisa data/stock.json</div>`;
    }
  }

  function updateBranchButtons(){
    els.branchBtns.forEach(b=>{
      const active = b.dataset.branch === state.branch;
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function render(){
    const items = filterByBranchAndQuery(state.data, state.branch, state.query);
    els.summary.textContent = `${items.length} producto(s) en ${state.branch}`;
    els.grid.setAttribute('aria-busy','true');

    if(items.length === 0){
      els.grid.innerHTML = `<div class="empty">No hay resultados</div>`;
      els.grid.setAttribute('aria-busy','false');
      return;
    }

    // Build cards
    const frag = document.createDocumentFragment();
    for(const it of items){
      const node = els.cardTpl.content.cloneNode(true);
      node.querySelector('[data-name]').textContent = it.name;
      node.querySelector('[data-category]').textContent = it.category;
      node.querySelector('[data-sku]').textContent = it.sku || '';
      node.querySelector('[data-qty]').textContent = it.stock[state.branch] ?? 0;
      frag.appendChild(node);
    }
    els.grid.innerHTML = '';
    els.grid.appendChild(frag);
    els.grid.setAttribute('aria-busy','false');
  }

  function filterByBranchAndQuery(data, branch, q){
    const list = [];
    for(const it of data){
      const qty = it?.stock?.[branch] ?? 0;
      if(qty <= 0) continue; // show only items with stock
      if(!q) { list.push(it); continue; }
      const haystack = `${it.name} ${it.category} ${it.sku||''}`.toLowerCase();
      if(haystack.includes(q)) list.push(it);
    }
    return list;
  }
})();
