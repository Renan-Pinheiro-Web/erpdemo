// ══ MOCK DATA ══
const CLIENTES = [
  { id:'c1', nome:'Ana Beatriz Silva',  telefone:'88991234567', localidade:'Quixadá, CE' },
  { id:'c2', nome:'Carlos Eduardo Lima',telefone:'88997654321', localidade:'Fortaleza, CE' },
  { id:'c3', nome:'Mariana Costa',      telefone:'85998887766', localidade:'Sobral, CE' },
  { id:'c4', nome:'Roberto Fernandes',  telefone:'88993334455', localidade:'Quixeramobim, CE' },
  { id:'c5', nome:'Fernanda Oliveira',  telefone:'88996665544', localidade:'Quixadá, CE' },
  { id:'c6', nome:'Diego Martins',      telefone:'88994443322', localidade:'Russas, CE' },
];

const PRODUTOS = [
  { id:'p1', nome:'Camiseta Oversized Preta', preco_venda:89.90,  custo_unitario:35.00, estoque_atual:12, estoque_minimo:5,  ativo:true },
  { id:'p2', nome:'Calça Slim Azul',          preco_venda:149.90, custo_unitario:62.00, estoque_atual:3,  estoque_minimo:5,  ativo:true },
  { id:'p3', nome:'Tênis Casual Branco',       preco_venda:199.90, custo_unitario:88.00, estoque_atual:8,  estoque_minimo:3,  ativo:true },
  { id:'p4', nome:'Boné Aba Reta Preto',       preco_venda:49.90,  custo_unitario:18.00, estoque_atual:2,  estoque_minimo:5,  ativo:true },
  { id:'p5', nome:'Moletom Canguru Cinza',     preco_venda:179.90, custo_unitario:74.00, estoque_atual:6,  estoque_minimo:3,  ativo:true },
  { id:'p6', nome:'Bermuda Tactel Verde',      preco_venda:79.90,  custo_unitario:30.00, estoque_atual:0,  estoque_minimo:4,  ativo:true },
];

const VENDAS = [
  { id:'v1', cliente_id:'c1', cliente_nome:'Ana Beatriz Silva',    detalhes:'2x Camiseta Oversized Preta', valor_total:179.80, metodo_pagamento:'pix',           parcelas:1, status:'pago',     created_at:'2026-03-08', cliente_tel:'88991234567' },
  { id:'v2', cliente_id:'c2', cliente_nome:'Carlos Eduardo Lima',  detalhes:'1x Calça Slim Azul',          valor_total:149.90, metodo_pagamento:'dinheiro_prazo', parcelas:3, status:'pendente', created_at:'2026-03-07', cliente_tel:'88997654321' },
  { id:'v3', cliente_id:'c3', cliente_nome:'Mariana Costa',        detalhes:'1x Tênis Casual Branco',      valor_total:199.90, metodo_pagamento:'cartao',         parcelas:2, status:'pago',     created_at:'2026-03-07', cliente_tel:'85998887766' },
  { id:'v4', cliente_id:'c4', cliente_nome:'Roberto Fernandes',    detalhes:'1x Moletom Canguru Cinza',    valor_total:179.90, metodo_pagamento:'dinheiro',       parcelas:1, status:'pago',     created_at:'2026-03-06', cliente_tel:'88993334455' },
  { id:'v5', cliente_id:'c5', cliente_nome:'Fernanda Oliveira',    detalhes:'3x Boné Aba Reta Preto',      valor_total:149.70, metodo_pagamento:'dinheiro_prazo', parcelas:2, status:'pendente', created_at:'2026-03-05', cliente_tel:'88996665544' },
  { id:'v6', cliente_id:'c6', cliente_nome:'Diego Martins',        detalhes:'1x Bermuda Tactel Verde',     valor_total:79.90,  metodo_pagamento:'pix',           parcelas:1, status:'pago',     created_at:'2026-03-04', cliente_tel:'88994443322' },
  { id:'v7', cliente_id:'c1', cliente_nome:'Ana Beatriz Silva',    detalhes:'1x Tênis Casual Branco',      valor_total:199.90, metodo_pagamento:'cartao',         parcelas:3, status:'pago',     created_at:'2026-03-03', cliente_tel:'88991234567' },
  { id:'v8', cliente_id:'c2', cliente_nome:'Carlos Eduardo Lima',  detalhes:'1x Camiseta Oversized Preta', valor_total:89.90,  metodo_pagamento:'dinheiro_prazo', parcelas:2, status:'pendente', created_at:'2026-03-01', cliente_tel:'88997654321' },
];

const COBRANCAS = [
  { id:'cb1', venda_id:'v2', cliente_nome:'Carlos Eduardo Lima',  valor_parcela:49.97,  parcela_numero:1, parcela_total:3, data_vencimento:'2026-02-20', status:'PENDENTE' },
  { id:'cb2', venda_id:'v2', cliente_nome:'Carlos Eduardo Lima',  valor_parcela:49.97,  parcela_numero:2, parcela_total:3, data_vencimento:'2026-03-20', status:'PENDENTE' },
  { id:'cb3', venda_id:'v2', cliente_nome:'Carlos Eduardo Lima',  valor_parcela:49.96,  parcela_numero:3, parcela_total:3, data_vencimento:'2026-04-20', status:'PENDENTE' },
  { id:'cb4', venda_id:'v5', cliente_nome:'Fernanda Oliveira',    valor_parcela:74.85,  parcela_numero:1, parcela_total:2, data_vencimento:'2026-02-15', status:'PENDENTE' },
  { id:'cb5', venda_id:'v5', cliente_nome:'Fernanda Oliveira',    valor_parcela:74.85,  parcela_numero:2, parcela_total:2, data_vencimento:'2026-03-15', status:'PAGO'     },
  { id:'cb6', venda_id:'v8', cliente_nome:'Carlos Eduardo Lima',  valor_parcela:44.95,  parcela_numero:1, parcela_total:2, data_vencimento:'2026-03-08', status:'PENDENTE' },
  { id:'cb7', venda_id:'v8', cliente_nome:'Carlos Eduardo Lima',  valor_parcela:44.95,  parcela_numero:2, parcela_total:2, data_vencimento:'2026-04-08', status:'PENDENTE' },
];

const GASTOS = [
  { id:'g1', descricao:'Conta de Energia',   valor:185.40, categoria:'fixo',      data_gasto:'2026-03-05' },
  { id:'g2', descricao:'Frete Fornecedor',   valor:95.00,  categoria:'variavel',  data_gasto:'2026-03-04' },
  { id:'g3', descricao:'Compra de Estoque',  valor:620.00, categoria:'mercadoria',data_gasto:'2026-03-03' },
  { id:'g4', descricao:'Aluguel',            valor:800.00, categoria:'fixo',      data_gasto:'2026-03-01' },
  { id:'g5', descricao:'Internet',           valor:99.90,  categoria:'fixo',      data_gasto:'2026-03-01' },
  { id:'g6', descricao:'Sacolas e Etiquetas',valor:45.00,  categoria:'variavel',  data_gasto:'2026-02-28' },
  { id:'g7', descricao:'Reposição Calças',   valor:310.00, categoria:'mercadoria',data_gasto:'2026-02-25' },
];

// ══ TOAST ══
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast');
  if (!container) return;
  const icons = { success:'✓', error:'✕', info:'ℹ' };
  const el = document.createElement('div');
  el.className = `toast-item ${type}`;
  el.innerHTML = `<span style="font-size:1rem">${icons[type]||'✓'}</span> ${msg}`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ══ NAV ACTIVE ══
function setActiveNav(page) {
  document.querySelectorAll('.sidebar-nav a, .mobile-nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
}

// ══ FORMAT ══
function fmtBRL(v) { return 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}); }
function fmtDate(d) { return new Date(d).toLocaleDateString('pt-BR'); }
function escHtml(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

// ══ SIDEBAR HTML ══
function renderSidebar(activePage) {
  const links = [
    { page:'dashboard', href:'dashboard.html', icon:`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`, label:'Painel' },
    { page:'estoque',   href:'estoque.html',   icon:`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>`, label:'Estoque' },
    { page:'vendas',    href:'vendas.html',    icon:`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`, label:'Vendas' },
    { page:'cobrancas', href:'cobrancas.html', icon:`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`, label:'Cobrar' },
    { page:'gastos',    href:'gastos.html',    icon:`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 17H5a2 2 0 00-2 2"/><path d="M15 17h4a2 2 0 012 2"/><rect x="7" y="3" width="10" height="14" rx="2"/></svg>`, label:'Gastos' },
    { page:'clientes',  href:'clientes.html',  icon:`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`, label:'Clientes' },
  ];
  const nav = links.map(l => `<a href="${l.href}" data-page="${l.page}" class="${l.page===activePage?'active':''}">${l.icon}<span>${l.label}</span></a>`).join('');
  const mobileNav = links.map(l => `<a href="${l.href}" data-page="${l.page}" class="${l.page===activePage?'active':''}"><div class="icon-wrap">${l.icon}</div><span>${l.label}</span></a>`).join('');
  return `
  <aside class="sidebar">
    <div class="sidebar-logo"><h2>RENATO ERP</h2><p>Gestão Comercial</p></div>
    <nav class="sidebar-nav">${nav}</nav>
    <div class="sidebar-footer"><button onclick="window.location.href='index.html'"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg><span>Sair do Sistema</span></button></div>
  </aside>
  <nav class="mobile-nav">${mobileNav}<button onclick="window.location.href='index.html'" style="display:flex;flex-direction:column;align-items:center;gap:4px;min-width:52px;background:none;border:none;cursor:pointer;color:#94a3b8;font-family:'Inter',sans-serif;transition:color 0.15s"><div class="icon-wrap"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg></div><span style="font-size:.55rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em">Sair</span></button></nav>`;
}

// ══ PREVIEW BANNER ══
function renderPreviewBanner() {
  return `<div class="preview-banner"><span class="tag">Preview Demo</span><p>Sistema de demonstração — dados mockados, nenhuma ação é salva.</p></div>`;
}

// ══ DELETE CONFIRM ══
let _delCallback = null;
function askDelete(msg, cb) {
  _delCallback = cb;
  document.getElementById('del-name').textContent = msg;
  document.getElementById('del-confirm').style.display = 'block';
}
function cancelDelete() { document.getElementById('del-confirm').style.display = 'none'; _delCallback = null; }
function confirmDelete() { if(_delCallback) _delCallback(); document.getElementById('del-confirm').style.display='none'; _delCallback=null; }
