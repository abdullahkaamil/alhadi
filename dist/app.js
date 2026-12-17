const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open menu');
}));
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open menu'); }
});
const regions = {
  central: ['Access through understanding.', 'Market intelligence, partner identification and regulatory coordination to help manufacturers navigate the CIS region and build a sustainable presence.', '.label-ca'],
  south: ['Strong connections at the source.', 'Connecting manufacturing networks in India, Bangladesh and Pakistan with regional demand. Our experience in Afghanistan brings practical distribution knowledge to every partnership.', '.label-sa'],
  middle: ['A bridge to new opportunities.', 'Connecting verified global suppliers with emerging markets in the Middle East, with support across sourcing, market entry planning and supply chain coordination.', '.label-me']
};
const tabs = [...document.querySelectorAll('[data-region]')];
function selectRegion(tab) {
  tabs.forEach(t => { t.setAttribute('aria-selected', String(t === tab)); t.tabIndex = t === tab ? 0 : -1; });
  const [title, description, label] = regions[tab.dataset.region];
  const panel = document.querySelector('#region-panel');
  panel.setAttribute('aria-labelledby', tab.id); panel.querySelector('h3').textContent = title; panel.querySelector('p').textContent = description;
  document.querySelectorAll('.orbit-label').forEach(el => el.classList.remove('active')); document.querySelector(label).classList.add('active');
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectRegion(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if(event.key === 'ArrowRight') next = (index+1)%tabs.length;
    if(event.key === 'ArrowLeft') next = (index+tabs.length-1)%tabs.length;
    if(event.key === 'Home') next = 0;
    if(event.key === 'End') next = tabs.length-1;
    if(next !== undefined) { event.preventDefault(); selectRegion(tabs[next]); tabs[next].focus(); }
  });
});
const services = {
  market: {title:'Market entry & global sourcing', intro:'A clear path from manufacturing capability to regional opportunity.', items:['Market intelligence and go-to-market strategy for the CIS region and Afghanistan.','Identification of reliable local partners and verified global suppliers.','Sourcing from facilities with WHO-GMP, EU-GMP or equivalent certifications, supported by batch-specific Certificates of Analysis.','Coordination across commercial, regulatory and supply chain requirements.']},
  label: {title:'European private labelling', intro:'Build your food supplement and nutraceutical range through our network of European manufacturing partners.', items:['Formulation and product development coordination with EU-based CDMOs.','Capsules, powders and effervescent tablets.','Artwork compliance and private label packaging coordination.','Commercial pricing, production coordination and delivery support.']},
  regulatory: {title:'Regulatory affairs & compliance', intro:'Practical regulatory support to help prepare your products for market.', items:['Compilation and submission coordination for CTD and ACTD dossiers.','Liaison with local Ministries of Health.','Product registration and renewal coordination.','Support with local import requirements and GxP compliance.']}
};
const dialog = document.querySelector('#service-dialog');
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
  const data = services[button.dataset.service];
  document.querySelector('#dialog-title').textContent = data.title;
  document.querySelector('#dialog-intro').textContent = data.intro;
  document.querySelector('#dialog-list').replaceChildren(...data.items.map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
  dialog.showModal();
}));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-contact').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if(event.target === dialog) { const rect=dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
document.querySelector('#year').textContent = new Date().getFullYear();
