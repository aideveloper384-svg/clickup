const fs = require('fs');
const path = require('path');
const navigation = require('../src/data/navigation');
const features = require('../src/data/features');
const aiPages = require('../src/data/ai-pages');
const solutions = require('../src/data/solutions');
const collections = require('../src/data/collections');
const core = require('../src/templates/core');
const catalog = require('../src/templates/catalog');
const { collectionPage } = require('../src/templates/collections');
const comparisons = require('../src/data/comparisons');
const { detailPage, comparisonPage } = require('../src/templates/details');
const companyData = require('../src/data/company');
const company = require('../src/templates/company');
const { legalPages, legalPage, accessibilityPage } = require('../src/templates/legal');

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
    route: '/404.html', title: 'Page not found | ClickUp', description: 'The requested page could not be found.',
    content: fs.readFileSync(path.join(root, 'src/pages/404.html'), 'utf8')
  });

  renderPage({ route: '/brain/', title: 'ClickUp Brain² | One AI to Replace them All', description: 'The best AI is your AI. Meet the converged AI workspace.', content: core.brainPage() });
  renderPage({ route: '/features/', title: 'ClickUp™ Product Features', description: 'Explore connected ClickUp products and features.', content: core.featuresPage(features) });
  renderPage({ route: '/pricing/', title: 'ClickUp Pricing and Plans', description: 'Current Free Forever, Core, Business, Enterprise, and Max plan pricing.', content: core.pricingPage() });
  renderPage({ route: '/plans/enterprise/', title: 'ClickUp Enterprise', description: 'AI infrastructure for enterprise teams, systems, and business-critical workflows.', content: core.enterprisePage() });
  renderPage({ route: '/contact/contact-sales/', title: 'Contact our sales team | ClickUp™', description: 'Contact Sales frontend demonstration.', content: core.formPage('contact') });
  renderPage({ route: '/login/', title: 'Login demo | ClickUp', description: 'Frontend-only ClickUp login demonstration.', content: core.formPage('login') });
  renderPage({ route: '/signup/', title: 'Signup demo | ClickUp', description: 'Frontend-only ClickUp signup demonstration.', content: core.formPage('signup') });
  renderPage({ route: '/on-demand-demo/', title: 'Get a ClickUp demo', description: 'Request a tailored ClickUp walkthrough in this frontend demonstration.', content: core.formPage('demo') });
  renderPage({ route: '/download/', title: 'Download ClickUp for every device', description: 'Official ClickUp mobile, desktop, and Brain MAX download destinations.', content: catalog.downloadPage() });

  for (const feature of features) renderPage({ route: `/features/${feature.slug}/`, title: feature.sourceTitle, description: feature.description, content: catalog.featurePage(feature, features) });
  for (const page of aiPages) renderPage({ route: page.route, title: `${page.title} | ClickUp Brain²`, description: page.description, content: catalog.aiPage(page, aiPages) });
  for (const page of solutions) {
    if (page.path === '/plans/enterprise') continue;
    renderPage({ route: page.route, title: `${page.title} | ClickUp`, description: page.description || `ClickUp for ${page.title}`, content: catalog.solutionPage(page, solutions) });
  }
  renderPage({ route: '/teams/', title: 'Project Management Solutions for Every Team | ClickUp™', description: 'The everything app, for every team.', content: catalog.solutionsIndex(solutions) });
  renderPage({ route: '/industries/', title: 'ClickUp Solutions by Industry', description: 'Explore ClickUp solutions by industry.', content: catalog.solutionsIndex(solutions, true) });

  const collectionConfigs = [
    { route: '/templates/', type: 'templates', title: 'Jumpstart productivity with ready-made templates', eyebrow: '1,000+ TEMPLATES', description: 'Start off on the right foot with ClickUp project templates for any kind of team.', items: collections.templates, sourceUrl: 'https://clickup.com/templates' },
    { route: '/integrations/', type: 'integrations', title: 'Connect over 1,000+ tools to ClickUp for free', eyebrow: 'INTEGRATIONS', description: 'Connect your tools, break down silos, and move work forward—all inside ClickUp.', items: collections.integrations, sourceUrl: 'https://clickup.com/integrations' },
    { route: '/blog/', type: 'blog', title: 'Project management tips & trends, delivered.', eyebrow: 'THE CLICKUP BLOG', description: 'Original content from the creators of ClickUp.', items: collections.articles, sourceUrl: 'https://clickup.com/blog', newsletter: true },
    { route: '/customers/', type: 'customers', title: 'Software replaced. Results delivered.', eyebrow: 'CUSTOMER STORIES', description: 'Discover how businesses use ClickUp to streamline workflows and achieve results.', items: collections.customers, sourceUrl: 'https://clickup.com/customers' },
    { route: '/videos/', type: 'videos', title: 'ClickUp’s Video Library', eyebrow: 'LEARN CLICKUP', description: 'A collection of videos to help you get started and customize your setup.', items: collections.videos, sourceUrl: 'https://clickup.com/videos' },
    { route: '/webinars/', type: 'webinars', title: 'Watch us build it, then go build yours.', eyebrow: 'CLICKUP WEBINARS', description: 'Live sessions and on-demand replays with ClickUp experts.', items: collections.webinars, sourceUrl: 'https://clickup.com/webinars' },
    { route: '/general-resources/guides-and-reports/', type: 'guides', title: 'ClickUp Guides & Playbooks', eyebrow: 'GUIDES & REPORTS', description: 'Actionable guides, playbooks, and productivity insights.', items: collections.guides, sourceUrl: 'https://clickup.com/general-resources/guides-and-reports' },
    { route: '/partners/', type: 'partners', title: 'Connect with verified ClickUp partners', eyebrow: 'PARTNER DIRECTORY', description: 'Find consultants and solution partners who can help you unlock more value with ClickUp.', items: collections.partners, sourceUrl: 'https://clickup.com/partners' },
    { route: '/resources/', type: 'resources', title: 'Learn, build, and get more done', eyebrow: 'CLICKUP RESOURCES', description: 'Explore articles, templates, videos, guides, and customer stories in one local resource library.', items: collections.resources, sourceUrl: 'https://clickup.com/blog' },
    { route: '/compare/', type: 'comparisons', title: 'Why teams are switching to ClickUp', eyebrow: 'COMPARE CLICKUP', description: 'One converged platform for all your work, powered by context-aware AI across projects, knowledge, and communication.', items: comparisons, sourceUrl: 'https://clickup.com/compare' }
  ];
  collectionConfigs.push(
    { route: '/events/', type: 'events', title: 'ClickUp Events', eyebrow: 'CLICKUP COMMUNITY EVENTS', description: 'Sharper conversations on productivity, collaboration, AI, and the future of work.', items: companyData.events, sourceUrl: 'https://clickup.com/events' },
    { route: '/press/', type: 'press', title: 'ClickUp in the press', eyebrow: 'PRESS & NEWS', description: 'Stories, shoutouts, and spotlights on ClickUp.', items: companyData.press, sourceUrl: 'https://clickup.com/press' },
    { route: '/research/', type: 'research', title: 'Workplace Productivity Research', eyebrow: 'ORIGINAL RESEARCH', description: 'Original workplace research on AI, meetings, communication, apps, and productivity.', items: companyData.research, sourceUrl: 'https://clickup.com/research' }
  );
  for (const config of collectionConfigs) renderPage({ route: config.route, title: `${config.title} | ClickUp`, description: config.description, content: collectionPage(config) });
  for (const [type, items] of Object.entries({ articles: collections.articles, templates: collections.templates, integrations: collections.integrations, customers: collections.customers })) {
    for (const item of items) renderPage({ route: item.href, title: `${item.detail.sourceTitle || item.title}`, description: item.detail.description || item.description, content: detailPage(item, type, items) });
  }
  for (const page of comparisons) renderPage({ route: page.route, title: page.sourceTitle, description: page.description, content: comparisonPage(page, comparisons) });
  renderPage({ route: '/professional-services/', title: 'Professional Services | ClickUp', description: 'Hands-on onboarding, integration, consulting, and training help.', content: catalog.referenceLanding('/professional-services', { eyebrow: 'PROFESSIONAL SERVICES', icon: 'fa-graduation-cap' }) });
  renderPage({ route: '/support-services/', title: 'Support Services | ClickUp', description: 'Explore ClickUp support services.', content: catalog.referenceLanding('/support-services', { eyebrow: 'PREMIUM SUPPORT', icon: 'fa-headset' }) });
  renderPage({ route: '/v4/', title: 'ClickUp 4.0 | The Future of Work', description: 'Explore the next era of convergence in ClickUp 4.0.', content: catalog.referenceLanding('/v4', { eyebrow: 'NEW · CLICKUP 4.0', image: '/assets/images/Projects.png', icon: 'fa-wand-magic-sparkles' }) });
  renderPage({ route: '/brain/compare/', title: 'Brain² vs. ChatGPT, Claude & Gemini | ClickUp', description: 'Compare Brain² with general-purpose AI tools using verified current content.', content: catalog.referenceLanding('/brain/compare', { eyebrow: 'BRAIN² COMPARISON', image: '/assets/images/clickup-brain-2.png', icon: 'fa-brain' }) });
  renderPage({ route: '/about/', title: 'About ClickUp', description: 'The convergence of software, AI, and humans.', content: company.aboutPage() });
  renderPage({ route: '/careers/', title: 'Careers | ClickUp', description: 'Change your life with ClickUp.', content: company.careersPage() });
  renderPage({ route: '/partners/affiliates/', title: 'ClickUp Affiliate Program', description: 'Join the ClickUp affiliate and referral program.', content: catalog.referenceLanding('/partners/affiliates', { eyebrow: 'AFFILIATES & REFERRALS', icon: 'fa-handshake' }) });
  renderPage({ route: '/reviews/', title: 'ClickUp Reviews', description: 'People love ClickUp, based on 10,000+ reviews.', content: company.reviewsPage() });
  renderPage({ route: '/brand/', title: 'ClickUp Brand Assets & Guidelines', description: 'ClickUp brand principles, assets, and references.', content: company.brandPage() });
  renderPage({ route: '/community/', title: 'ClickUp Community', description: 'Join the global ClickUp community.', content: company.communityPage() });
  renderPage({ route: '/import/', title: 'Import any tool into ClickUp', description: 'Explore current ClickUp import destinations.', content: company.importPage() });
  for (const route of Object.keys(legalPages)) renderPage({ route: `${route}/`, title: `${legalPages[route].title} | ClickUp`, description: `Captured public ClickUp ${legalPages[route].title} with an authoritative source link.`, content: legalPage(route) });
  renderPage({ route: '/terms/accessibility/', title: 'Accessibility statement | Website replica', description: 'Accessibility commitments and verification notes for this static website replica.', content: accessibilityPage() });
  console.log('Static pages generated in dist/.');
}

module.exports = { build, renderPage, escapeHtml, linkAttributes, copyDirectory, root, dist };

if (require.main === module) build();
