const fs = require('fs');
const path = require('path');
const navigation = require('../src/data/navigation');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function linkAttributes(href) {
  return /^https?:/.test(href) ? ` href="${escapeHtml(href)}" rel="noopener"` : ` href="${escapeHtml(href)}"`;
}

function desktopDropdown(dropdown) {
  return `<button class="dropdown-toggle" type="button" aria-expanded="false" aria-controls="dropdown-${dropdown.id}" data-dropdown-toggle="${dropdown.id}">${dropdown.label}<i class="fa-solid fa-angle-down text-xs" aria-hidden="true"></i></button>`;
}

function dropdownPanel(dropdown) {
  const columns = dropdown.columns.map(column => `<div><h2 class="mb-3 px-2 text-xs font-semibold uppercase tracking-widest text-gray-500">${column.title}</h2><ul>${column.items.map(item => {
    const [label, href, description, icon] = item;
    return `<li><a class="dropdown-link"${linkAttributes(href)}>${icon ? `<span class="dropdown-icon"><i class="fa-solid ${icon}" aria-hidden="true"></i></span>` : ''}<span><span class="block">${label}</span>${description ? `<span class="mt-0.5 block text-xs font-normal text-gray-500">${description}</span>` : ''}</span></a></li>`;
  }).join('')}</ul></div>`).join('');
  const grid = { intelligence: 'grid-cols-6', product: 'grid-cols-5', solutions: 'grid-cols-4', learn: 'grid-cols-4' }[dropdown.id];
  return `<div id="dropdown-${dropdown.id}" class="dropdown-panel" data-dropdown="${dropdown.id}"><div class="mx-auto grid max-w-[1400px] ${grid} gap-6 px-8 py-7">${columns}</div></div>`;
}

function mobileGroup(dropdown) {
  return `<div class="py-1"><button class="flex min-h-14 w-full items-center justify-between text-left text-2xl font-semibold" type="button" aria-expanded="false" aria-controls="mobile-${dropdown.id}" data-mobile-submenu>${dropdown.label}<i class="fa-solid fa-angle-right text-base" aria-hidden="true"></i></button><div id="mobile-${dropdown.id}" class="hidden pb-4" data-mobile-panel>${dropdown.columns.map(column => `<div class="mb-4"><h2 class="mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">${column.title}</h2>${column.items.map(item => `<a class="flex min-h-11 items-center py-2 text-base font-medium text-gray-700"${linkAttributes(item[1])}>${item[0]}</a>`).join('')}</div>`).join('')}</div></div>`;
}

function footerColumn(column) {
  return `<div><h2 class="mb-2 px-1 font-semibold text-black">${column.title}</h2><ul>${column.items.map(item => `<li><a class="flex min-h-8 items-center rounded-lg px-1 py-1 text-sm font-medium text-gray-600 hover:bg-white hover:text-black"${linkAttributes(item[1])}>${item[0]}</a></li>`).join('')}</ul></div>`;
}

function copyDirectory(source, destination) {
  if (!fs.existsSync(source)) return;
  fs.cpSync(source, destination, { recursive: true });
}

function renderPage(page) {
  const base = fs.readFileSync(path.join(root, 'src/layouts/base.html'), 'utf8');
  const header = fs.readFileSync(path.join(root, 'src/partials/header.html'), 'utf8');
  const footer = fs.readFileSync(path.join(root, 'src/partials/footer.html'), 'utf8');
  const values = {
    title: page.title,
    description: page.description,
    header: page.chrome === false ? '' : header,
    content: page.content,
    footer: page.chrome === false ? '' : footer,
    desktopDropdowns: navigation.dropdowns.map(desktopDropdown).join('\n'),
    desktopPanels: navigation.dropdowns.map(dropdownPanel).join('\n'),
    mobileNavigation: navigation.dropdowns.map(mobileGroup).join('\n'),
    footerColumns: navigation.footer.map(footerColumn).join('\n'),
    year: new Date().getFullYear()
  };
  let html = base;
  for (const [key, value] of Object.entries(values)) html = html.replaceAll(`{{${key}}}`, value);
  html = html.replace(/{{cta}}/g, fs.readFileSync(path.join(root, 'src/partials/cta.html'), 'utf8'));
  const destination = page.route === '/404.html' ? path.join(dist, '404.html') : path.join(dist, page.route, 'index.html');
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, html);
}

function build() {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(path.join(dist, 'assets/css'), { recursive: true });
  copyDirectory(path.join(root, 'src/assets'), path.join(dist, 'assets'));
  copyDirectory(path.join(root, 'src/js'), path.join(dist, 'assets/js'));
  fs.copyFileSync(path.join(root, '_redirects'), path.join(dist, '_redirects'));
  renderPage({
    route: '/',
    title: 'ClickUp™ | The everything app for work',
    description: 'One app for projects, knowledge, conversations, and more. Get more done faster together.',
    content: fs.readFileSync(path.join(root, 'src/pages/home.html'), 'utf8')
  });
  renderPage({
    route: '/404.html',
    title: 'Page not found | ClickUp',
    description: 'The requested page could not be found.',
    content: fs.readFileSync(path.join(root, 'src/pages/404.html'), 'utf8')
  });
  console.log('Generated homepage and 404 page in dist/.');
}

module.exports = { build, renderPage, escapeHtml, linkAttributes, copyDirectory, root, dist };

if (require.main === module) build();
