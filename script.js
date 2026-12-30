'use strict';

/*
 * Lian Portal browser app. Sample listings remain local fixtures; published jobs, accounts,
 * authentication, and job images are managed by the Cloudflare Pages API.
 */

// -------------------- Sample data --------------------
const companies = [
  {
    id: 'vodacom', name: 'Vodacom Tanzania', badge: 'VT', color: 'bg-[#0B1F3A]',
    industry: 'Technology', location: 'Dar es Salaam, TZ', size: '1000+', website: 'vodacom.co.tz',
    revenue: 'Not specified', founded: '1999', rating: '4.6',
    description: 'A telecommunications and mobile money business connecting customers through digital financial services, mobile networks and enterprise solutions.'
  },
  {
    id: 'crdb', name: 'CRDB Bank Plc', badge: 'CB', color: 'bg-[#1D4ED8]',
    industry: 'Finance', location: 'Dar es Salaam, TZ', size: '1000+', website: 'crdbbank.co.tz',
    revenue: 'Not specified', founded: '1996', rating: '4.5',
    description: 'A commercial banking institution providing banking services to individuals, businesses and institutions.'
  },
  {
    id: 'adobe', name: 'Adobe', badge: 'AD', color: 'bg-[#0A0A0A]',
    industry: 'Design', location: 'San Jose, US', size: '1000+', website: 'adobe.com',
    revenue: 'Not specified', founded: '1982', rating: '4.8',
    description: 'A software company whose products support creative work, digital documents, marketing and customer experience.'
  },
  {
    id: 'google', name: 'Google', badge: 'GO', color: 'bg-[#1D4ED8]',
    industry: 'Technology', location: 'Remote / Global', size: '1000+', website: 'google.com',
    revenue: 'Not specified', founded: '1998', rating: '4.7',
    description: 'A technology company working across online information, digital services, artificial intelligence, cloud computing and productivity tools.'
  },
  {
    id: 'greengrid', name: 'GreenGrid Energy (Sample)', badge: 'GG', color: 'bg-[#0B1F3A]',
    industry: 'Energy', location: 'Arusha, TZ', size: '200-1000', website: 'example.com',
    revenue: 'Not specified', founded: '2015', rating: '4.4',
    description: 'A sample renewable-energy employer profile used to demonstrate the company directory layout.'
  },
  {
    id: 'afyacare', name: 'AfyaCare Digital (Sample)', badge: 'AC', color: 'bg-[#0A0A0A]',
    industry: 'Healthcare', location: 'Dar es Salaam, TZ', size: '50-200', website: 'example.com',
    revenue: 'Not specified', founded: '2019', rating: '4.6',
    description: 'A sample digital-health employer profile used to demonstrate the company directory layout.'
  }
];

let jobs = [
  {
    id: 1, title: 'Technical Program Manager, Mobile Engineering', companyId: 'adobe', company: 'Adobe',
    location: 'Remote', type: 'Remote', category: 'IT, Technology and Telecoms', degree: "Bachelor's", salary: 5800, postedDays: 1,
    overview: 'Lead cross-functional mobile engineering programmes delivering creative apps to global users.',
    minQuals: ["Bachelor's degree in Computer Science or a related field", '4+ years of programme management experience', 'Knowledge of iOS and Android release cycles'],
    prefQuals: ['Experience with Agile or Scrum', 'Excellent stakeholder communication'],
    responsibilities: ['Coordinate engineering milestones across teams', 'Identify delivery risks and agree mitigation actions', 'Drive regular project status reviews']
  },
  {
    id: 2, title: 'Senior Software Engineer (Cloud APIs)', companyId: 'vodacom', company: 'Vodacom Tanzania',
    location: 'Dar es Salaam, TZ', type: 'Full-Time', category: 'IT, Technology and Telecoms', degree: "Bachelor's", salary: 3400, postedDays: 2,
    overview: 'Design and scale reliable software services for mobile money integrations and enterprise digital platforms.',
    minQuals: ["Bachelor's in Software Engineering or equivalent", '3+ years with Node.js, Java or Go', 'Experience with databases and Docker'],
    prefQuals: ['Cloud certification', 'Experience in financial technology'],
    responsibilities: ['Build and maintain application APIs', 'Support code reviews and technical guidance', 'Improve monitoring and automated testing']
  },
  {
    id: 3, title: 'Digital Finance Analyst', companyId: 'crdb', company: 'CRDB Bank Plc',
    location: 'Dar es Salaam, TZ', type: 'Full-Time', category: 'Banking, Economics and Financial Services', degree: "Master's", salary: 2600, postedDays: 3,
    overview: 'Analyse banking performance indicators and prepare data-driven insights for digital financial products.',
    minQuals: ["Bachelor's or Master's in Finance, Economics or a related field", 'Proficiency in Excel and data analysis', 'Strong financial analysis skills'],
    prefQuals: ['Banking analytics experience', 'Professional finance qualification in progress'],
    responsibilities: ['Prepare periodic performance reports', 'Analyse portfolio and product performance', 'Work with teams on pricing and reporting']
  },
  {
    id: 4, title: 'Sales Engineer, Healthcare Cloud', companyId: 'google', company: 'Google',
    location: 'Remote', type: 'Remote', category: 'Sales & Business Development', degree: "Bachelor's", salary: 6200, postedDays: 1,
    overview: 'Work with sales teams to explain cloud solutions to hospitals and health-technology organisations.',
    minQuals: ["Bachelor's in Engineering, Computer Science or a related field", 'Experience presenting technical solutions', 'Understanding of cloud security'],
    prefQuals: ['Cloud architecture certification', 'Experience in digital health'],
    responsibilities: ['Lead technical discovery sessions', 'Prepare solution demonstrations', 'Share customer feedback with product teams']
  },
  {
    id: 5, title: 'Renewable Systems Engineer', companyId: 'greengrid', company: 'GreenGrid Energy (Sample)',
    location: 'Arusha, TZ', type: 'Full-Time', category: 'Engineering and Construction', degree: "Bachelor's", salary: 2200, postedDays: 4,
    overview: 'Support the design and commissioning of renewable-energy installations for communities and businesses.',
    minQuals: ["Bachelor's in Electrical or Energy Engineering", 'Experience with solar PV systems', 'Willingness to travel when required'],
    prefQuals: ['Battery storage experience', 'Relevant professional registration'],
    responsibilities: ['Conduct site energy assessments', 'Coordinate installation activities', 'Monitor system performance']
  },
  {
    id: 6, title: 'Marketing Associate Director', companyId: 'google', company: 'Google',
    location: 'Remote', type: 'Full-Time', category: 'Marketing, Media, Brand and Communications', degree: "Master's", salary: 5400, postedDays: 5,
    overview: 'Coordinate brand campaigns and growth marketing initiatives across digital channels.',
    minQuals: ['6+ years in marketing', 'Strong analytical and communication skills'],
    prefQuals: ['Experience managing distributed teams', 'English and Swahili language skills'],
    responsibilities: ['Manage campaign plans', 'Coordinate marketing activities', 'Review campaign performance']
  },
  {
    id: 7, title: 'Clinical Product Coordinator', companyId: 'afyacare', company: 'AfyaCare Digital (Sample)',
    location: 'Dar es Salaam, TZ', type: 'Part-Time', category: 'Healthcare, Medical and Pharmaceutical', degree: 'Diploma', salary: 1200, postedDays: 2,
    overview: 'Coordinate service-provider onboarding, scheduling and customer feedback workflows.',
    minQuals: ['Diploma or degree in Health Sciences, Business or a related field', 'Strong communication skills'],
    prefQuals: ['Experience in service operations', 'Familiarity with customer relationship tools'],
    responsibilities: ['Support provider onboarding', 'Collect customer feedback', 'Assist with operational documentation']
  },
  {
    id: 8, title: 'Brand & UI Designer', companyId: 'adobe', company: 'Adobe',
    location: 'Remote', type: 'Temporary', category: 'Creative and Design', degree: "Bachelor's", salary: 3100, postedDays: 6,
    overview: 'Create digital designs, web page layouts and visual assets for marketing campaigns.',
    minQuals: ['A strong UI/UX or graphic design portfolio', 'Experience with Figma or comparable design software'],
    prefQuals: ['Motion graphics skills', 'Basic HTML and CSS knowledge'],
    responsibilities: ['Design responsive page layouts', 'Collaborate with content and development teams', 'Maintain visual consistency']
  }
];

const JOB_CATEGORIES = [
  'Accounting and Auditing',
  'ACSE',
  'Agricultural and Natural Resources',
  'Banking, Economics and Financial Services',
  'Climate Change',
  'Construction & Real Estate',
  'Creative and Design',
  'CSE',
  "Driver's",
  'Education and Training',
  'Engineering and Construction',
  'Environmental Sciences and Geography',
  'Farming and Livestock',
  'Government & Public Policy',
  'Healthcare, Medical and Pharmaceutical',
  'Hospitality, Tourism and Travel',
  'HR & Administration',
  'International Relations',
  'IT, Technology and Telecoms',
  'Land Management',
  'Legal',
  'Linguistics',
  'Manufacturing & Production',
  'Marketing, Media, Brand and Communications',
  'NGO & Social Services',
  'Physical & Natural Sciences',
  'Procurement & Logistic Management',
  'Project, Planning and Policy Management',
  'Religious Studies',
  'Research, Science and Biotech',
  'Sales & Business Development',
  'Security & Safety',
  'Sociology, Political Science, Community and Social Sciences',
  'Statistics and Mathematics',
  'Taxation and Social Protection',
  'Trades and Services',
  'Transport and Logistics',
  'Water, Mining and Natural Resources'
];

const savedJobIds = new Set();
const followedCompanies = new Set();
let persistedJobs = [];
let publishedEmployers = [];
let currentUser = null;
let editingJobId = null;
let removeImageRequested = false;
let currentBilling = 'quarterly';
let heroSearchMode = 'jobs';

// -------------------- Helpers --------------------
const byId = (id) => document.getElementById(id);
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const money = (value) => Number(value || 0).toLocaleString('en-US');
const salaryLabel = (value) => Number(value) > 0 ? `TSH ${money(value)}/mo` : 'Salary not specified';

function getHttpApplicationUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch (error) {
    if (error instanceof TypeError) return '';
    throw error;
  }
}

function showToast(message) {
  const toast = byId('toast');
  if (!toast) return;
  byId('toastText').textContent = message;
  toast.classList.remove('hidden');
  requestAnimationFrame(() => toast.classList.remove('translate-y-3', 'opacity-0'));
  clearTimeout(window.__lianToastTimer);
  window.__lianToastTimer = setTimeout(() => {
    toast.classList.add('translate-y-3', 'opacity-0');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 3000);
}

function openModal(id) {
  const modal = byId(id);
  if (!modal) return;
  if (id === 'postJobModal' && !currentUser) {
    openModal('signInModal');
    showToast('Sign in with an authorized account to post a job.');
    return;
  }
  if (id === 'postJobModal' && !['admin', 'cohost'].includes(currentUser.role)) {
    showToast('Only administrators and invited co-hosts can post jobs.');
    return;
  }
  if (id === 'teamModal' && currentUser?.role !== 'admin') {
    showToast('Only administrators can manage co-host accounts.');
    return;
  }
  if (id === 'postJobModal') {
    if (!editingJobId) resetJobForm();
    else byId('postJobTitleModal').textContent = 'Edit Job Posting';
    setPostJobTab('manual');
    byId('aiAnalysisStatus').textContent = '';
  }
  if (id === 'signInModal') setAuthView('signin');
  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
  const firstInput = modal.querySelector('input, textarea, select, button');
  if (firstInput) setTimeout(() => firstInput.focus(), 0);
  if (id === 'teamModal') loadTeamAccounts();
}

function closeModal(id) {
  const modal = byId(id);
  if (!modal) return;
  modal.classList.add('hidden');
  if (id === 'postJobModal') {
    editingJobId = null;
    removeImageRequested = false;
    byId('editJobId').value = '';
  }
  if (!document.querySelector('[role="dialog"]:not(.hidden)')) document.body.classList.remove('overflow-hidden');
}

async function apiRequest(path, options = {}) {
  const response = await fetch(path, {
    credentials: 'same-origin',
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers
    }
  });
  if (response.status === 405 && path.startsWith('/api/')) {
    throw new Error('HTTP 405: API routes are unavailable on a static preview. Run start-dev.cmd and open http://127.0.0.1:8788.');
  }
  const contentType = response.headers.get('Content-Type') || '';
  const result = contentType.includes('application/json') ? await response.json() : null;
  if (!response.ok) throw new Error(result?.error || `Request failed (${response.status}).`);
  return result;
}

function setAuthView(view) {
  const signingIn = view === 'signin';
  byId('signInForm').classList.toggle('hidden', !signingIn);
  byId('registerForm').classList.toggle('hidden', signingIn);
  byId('signInTitle').textContent = signingIn ? 'Sign In to Lian Portal' : 'Create Your Account';
  ['signInError', 'registerError'].forEach((id) => {
    byId(id).textContent = '';
    byId(id).classList.add('hidden');
  });
}

function updateAuthControls() {
  const signedIn = Boolean(currentUser);
  byId('signInButton').classList.toggle('hidden', signedIn);
  byId('mobileSignInButton').classList.toggle('hidden', signedIn);
  byId('signOutButton').classList.toggle('hidden', !signedIn);
  byId('mobileSignOutButton').classList.toggle('hidden', !signedIn);
  byId('adminTeamButton').classList.toggle('hidden', currentUser?.role !== 'admin');
  byId('mobileAdminTeamButton').classList.toggle('hidden', currentUser?.role !== 'admin');
  const roleLabel = currentUser?.role === 'admin' ? 'Admin' : currentUser?.role === 'cohost' ? 'Co-host' : 'User';
  byId('signedInLabel').textContent = signedIn ? `${currentUser.name} (${roleLabel})` : '';
  byId('signedInLabel').classList.toggle('hidden', !signedIn);
}

function replacePersistedJobs(nextJobs) {
  const oldIds = new Set(persistedJobs.map((job) => job.id));
  jobs = jobs.filter((job) => !oldIds.has(job.id));
  persistedJobs = nextJobs.map((job) => ({ ...job, companyId: getPublishedEmployerId(job.company) }));
  const employersByName = new Map();
  persistedJobs.forEach((job) => {
    const key = job.company.trim().toLowerCase();
    if (employersByName.has(key)) return;
    employersByName.set(key, {
      id: getPublishedEmployerId(job.company),
      name: job.company,
      badge: job.company.substring(0, 2).toUpperCase(),
      color: 'bg-[#0B1F3A]',
      industry: 'Others',
      location: job.location,
      size: 'Not specified',
      website: 'Not provided',
      revenue: 'Not disclosed',
      founded: 'Not specified',
      rating: '—',
      description: `Employer profile for ${job.company}, with published opportunities on Lian Portal.`
    });
  });
  publishedEmployers = [...employersByName.values()];
  jobs.unshift(...persistedJobs);
}

async function refreshPersistedJobs() {
  const result = await apiRequest('/api/jobs');
  replacePersistedJobs(result.jobs || []);
  renderHomeFeatured();
  renderJobsList();
  renderEmployersList();
}

async function initializeAccess() {
  const [sessionResult, jobsResult] = await Promise.allSettled([
    apiRequest('/api/auth'),
    apiRequest('/api/jobs')
  ]);
  if (sessionResult.status === 'fulfilled') {
    currentUser = sessionResult.value.user || null;
    updateAuthControls();
  } else {
    showToast(`Could not verify sign-in status: ${sessionResult.reason.message}`);
  }
  if (jobsResult.status === 'fulfilled') {
    replacePersistedJobs(jobsResult.value.jobs || []);
    renderHomeFeatured();
    renderJobsList();
    renderEmployersList();
  } else {
    showToast(`Could not load published job posts: ${jobsResult.reason.message}`);
  }
}

function resetJobForm() {
  byId('postJobForm').reset();
  byId('editJobId').value = '';
  byId('postJobTitleModal').textContent = 'Post a New Job';
  const preview = byId('postImagePreview');
  if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
  delete preview.dataset.objectUrl;
  preview.removeAttribute('src');
  preview.classList.add('hidden');
  byId('removePostImageButton').classList.add('hidden');
  byId('postManualPanel').querySelectorAll('[data-user-edited]').forEach((field) => { delete field.dataset.userEdited; });
  removeImageRequested = false;
}

function editJob(jobId) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job || !canManageJob(job)) {
    showToast('You do not have permission to edit this job.');
    return;
  }
  editingJobId = jobId;
  byId('editJobId').value = String(jobId);
  byId('postTitle').value = job.title;
  byId('postCompany').value = job.company;
  byId('postLocation').value = job.location;
  byId('postType').value = job.type;
  byId('postSalary').value = job.salary || '';
  byId('postDegree').value = job.degree;
  byId('postCategory').value = job.category;
  byId('postDeadline').value = job.deadline || '';
  byId('postResponsibilities').value = (job.responsibilities || []).join('\n');
  byId('postQualifications').value = [...(job.minQuals || []), ...(job.prefQuals || [])].join('\n');
  byId('postApplicationEmail').value = job.applicationEmail || '';
  byId('postApplicationUrl').value = job.applicationUrl || '';
  byId('postApplicationInstructions').value = job.applicationInstructions || '';
  byId('postOverview').value = job.overview || '';
  byId('postImage').value = '';
  const preview = byId('postImagePreview');
  if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
  delete preview.dataset.objectUrl;
  if (job.imageUrl) {
    preview.src = job.imageUrl;
    preview.classList.remove('hidden');
    byId('removePostImageButton').classList.remove('hidden');
  } else {
    preview.removeAttribute('src');
    preview.classList.add('hidden');
    byId('removePostImageButton').classList.add('hidden');
  }
  openModal('postJobModal');
}

function canManageJob(job) {
  return Boolean(job.ownerId && currentUser && (currentUser.role === 'admin' || job.ownerId === currentUser.id));
}

async function deleteJob(jobId) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job || !canManageJob(job)) {
    showToast('You do not have permission to remove this job.');
    return;
  }
  if (!window.confirm(`Remove "${job.title}"? This cannot be undone.`)) return;
  try {
    await apiRequest(`/api/jobs?id=${encodeURIComponent(jobId)}`, { method: 'DELETE' });
    await refreshPersistedJobs();
    showToast('Job posting removed.');
  } catch (error) {
    showToast(error instanceof Error ? error.message : 'Could not remove the job.');
  }
}

async function signOut() {
  try {
    await apiRequest('/api/auth', { method: 'DELETE' });
    currentUser = null;
    updateAuthControls();
    renderJobsList();
    closeModal('teamModal');
    showToast('You have signed out.');
  } catch (error) {
    showToast(error instanceof Error ? error.message : 'Could not sign out.');
  }
}

async function loadTeamAccounts() {
  const list = byId('teamAccountsList');
  list.innerHTML = '<p class="text-sm text-gray-500">Loading team…</p>';
  try {
    const result = await apiRequest('/api/team');
    list.innerHTML = result.accounts.length
      ? result.accounts.map((account) => `<div class="flex items-center justify-between gap-3 rounded-lg border border-gray-100 p-3"><div><p class="text-sm font-semibold">${escapeHTML(account.name)}</p><p class="text-xs text-gray-500">${escapeHTML(account.email)}</p></div><button type="button" onclick="removeTeamAccount('${escapeHTML(account.id)}')" class="text-xs font-semibold text-red-600 hover:underline">Remove</button></div>`).join('')
      : '<p class="text-sm text-gray-500">No active co-host accounts.</p>';
  } catch (error) {
    list.innerHTML = `<p class="text-sm text-red-600">${escapeHTML(error.message || 'Could not load team accounts.')}</p>`;
  }
}

async function removeTeamAccount(id) {
  if (!window.confirm('Remove this co-host account? Their existing job posts will remain published.')) return;
  try {
    await apiRequest(`/api/team?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadTeamAccounts();
    showToast('Co-host account removed.');
  } catch (error) {
    showToast(error instanceof Error ? error.message : 'Could not remove the co-host account.');
  }
}

function toggleMobileMenu(force) {
  const menu = byId('mobileMenu');
  const openIcon = byId('menuIconOpen');
  const closeIcon = byId('menuIconClose');
  const button = byId('mobileMenuBtn');
  if (!menu) return;
  const shouldShow = typeof force === 'boolean' ? force : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !shouldShow);
  openIcon?.classList.toggle('hidden', shouldShow);
  closeIcon?.classList.toggle('hidden', !shouldShow);
  button?.setAttribute('aria-expanded', String(shouldShow));
}

function navigateTo(view) {
  const target = byId(`view-${view}`);
  if (!target) return;
  document.querySelectorAll('.view-section').forEach((section) => section.classList.add('hidden'));
  target.classList.remove('hidden');

  document.querySelectorAll('.nav-link').forEach((link) => {
    const active = link.dataset.nav === view ||
      (view === 'job-detail' && link.dataset.nav === 'jobs') ||
      (view === 'company' && link.dataset.nav === 'employers');
    link.classList.toggle('text-[#0B1F3A]', active);
    link.classList.toggle('font-semibold', active);
    link.classList.toggle('text-gray-600', !active);
  });

  if (view === 'home') renderHomeFeatured();
  if (view === 'jobs') renderJobsList();
  if (view === 'employers') renderEmployersList();
  if (view === 'pricing') renderPricingCards();
  toggleMobileMenu(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setHeroSearchTab(mode) {
  heroSearchMode = mode;
  const jobsTab = byId('heroTabJobs');
  const employersTab = byId('heroTabEmployers');
  const button = byId('heroSearchBtn');
  const keyword = byId('heroKeyword');
  if (!jobsTab || !employersTab || !button || !keyword) return;

  if (mode === 'jobs') {
    jobsTab.className = 'pb-3 text-xs font-bold tracking-wider uppercase border-b-2 border-[#0B1F3A] text-[#0B1F3A] transition-colors';
    employersTab.className = 'pb-3 text-xs font-bold tracking-wider uppercase border-b-2 border-transparent text-gray-400 hover:text-[#0A0A0A] transition-colors';
    button.textContent = 'Find Job';
    keyword.placeholder = 'Job title or keyword';
  } else {
    employersTab.className = 'pb-3 text-xs font-bold tracking-wider uppercase border-b-2 border-[#0B1F3A] text-[#0B1F3A] transition-colors';
    jobsTab.className = 'pb-3 text-xs font-bold tracking-wider uppercase border-b-2 border-transparent text-gray-400 hover:text-[#0A0A0A] transition-colors';
    button.textContent = 'Find Employer';
    keyword.placeholder = 'Company name or sector';
  }
}

function quickSearch(term) {
  byId('jobsKeywordInput').value = term;
  byId('jobsLocationInput').value = '';
  navigateTo('jobs');
}

function getCompany(id, fallbackName) {
  return companies.find((company) => company.id === id) ||
    publishedEmployers.find((company) => company.id === id) || {
    id: 'custom', name: fallbackName || 'Employer', badge: (fallbackName || 'E').substring(0, 2).toUpperCase(),
    color: 'bg-[#0B1F3A]', industry: 'Other', location: 'Not specified', size: 'Not specified',
    website: 'Not provided', revenue: 'Not disclosed', founded: 'Not specified', rating: '—',
    description: 'An employer profile added as a sample listing on Lian Portal.'
  };
}

function getPublishedEmployerId(name) {
  const normalized = name.trim().toLowerCase();
  const slug = normalized.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'company';
  let hash = 2166136261;
  for (let index = 0; index < normalized.length; index += 1) {
    hash = Math.imul(hash ^ normalized.charCodeAt(index), 16777619);
  }
  return `employer-${slug}-${(hash >>> 0).toString(36)}`;
}

// -------------------- Home cards --------------------
function renderHomeFeatured() {
  const container = byId('homeFeaturedJobs');
  if (!container) return;
  container.innerHTML = jobs.slice(0, 6).map((job) => {
    const company = getCompany(job.companyId, job.company);
    return `
      <article onclick="openJobDetail(${Number(job.id)})" class="group cursor-pointer bg-white rounded-2xl border border-gray-200 p-5 hover:border-[#1D4ED8] hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2 mb-4">
            <div class="w-11 h-11 rounded-xl ${company.color} text-white font-display font-bold text-sm flex items-center justify-center shrink-0">${escapeHTML(company.badge)}</div>
            <span class="px-2.5 py-1 rounded-full bg-[#F4F6F9] text-[#0B1F3A] text-[11px] font-semibold">${escapeHTML(job.type)}</span>
          </div>
          <h3 class="font-display font-bold text-base text-[#0A0A0A] group-hover:text-[#1D4ED8] transition-colors">${escapeHTML(job.title)}</h3>
          <p class="text-xs text-gray-500 mt-1">${escapeHTML(job.company)} &bull; ${escapeHTML(job.location)}</p>
          <p class="text-xs text-gray-600 mt-3 line-clamp-2 leading-relaxed">${escapeHTML(job.overview)}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <span class="text-xs font-bold text-[#0B1F3A]">${escapeHTML(salaryLabel(job.salary))}</span>
          <span class="text-xs font-semibold text-[#1D4ED8]">View Details &rarr;</span>
        </div>
      </article>`;
  }).join('');
}

// -------------------- Jobs listing and filters --------------------
function renderJobsList() {
  const keyword = byId('jobsKeywordInput').value.trim().toLowerCase();
  const location = byId('jobsLocationInput').value.trim().toLowerCase();
  const selectedTypes = [...document.querySelectorAll('.job-type-filter:checked')].map((input) => input.value);
  const selectedLocation = byId('locationFilter').value.trim().toLowerCase();
  const selectedCategory = byId('jobCategoryFilter').value;
  const sort = byId('jobsSortSelect').value;

  let filtered = jobs.filter((job) => {
    const keywordText = `${job.title} ${job.company} ${job.overview}`.toLowerCase();
    const matchKeyword = !keyword || keywordText.includes(keyword);
    const matchLocation = !location || job.location.toLowerCase().includes(location);
    const matchSelectedLocation = !selectedLocation || job.location.toLowerCase().includes(selectedLocation);
    const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
    const matchCategory = !selectedCategory || job.category === selectedCategory;
    return matchKeyword && matchLocation && matchSelectedLocation && matchType && matchCategory;
  });

  if (sort === 'newest') filtered.sort((a, b) => a.postedDays - b.postedDays);
  if (sort === 'salary') filtered.sort((a, b) => b.salary - a.salary);

  byId('jobsCountLabel').textContent = `Showing ${filtered.length} job${filtered.length === 1 ? '' : 's'}`;
  const list = byId('jobsListingResults');
  if (!filtered.length) {
    list.innerHTML = `<div class="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center"><p class="font-semibold text-[#0A0A0A]">No jobs match your filters.</p><p class="text-sm text-gray-500 mt-1">Try different keywords or clear the filters.</p><button type="button" onclick="clearJobFilters()" class="mt-4 px-5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold">Clear Filters</button></div>`;
    return;
  }

  list.innerHTML = filtered.map((job) => {
    const company = getCompany(job.companyId, job.company);
    const isSaved = savedJobIds.has(job.id);
    const managementButtons = canManageJob(job)
      ? `<button type="button" onclick="editJob(${Number(job.id)})" class="px-3 py-2 rounded-lg border border-[#0B1F3A] text-[#0B1F3A] text-xs font-semibold">Edit</button><button type="button" onclick="deleteJob(${Number(job.id)})" class="px-3 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold">Remove</button>`
      : '';
    return `
      <article class="bg-white rounded-2xl border border-gray-200 p-5 hover:border-[#1D4ED8] hover:shadow-md transition-all">
        ${job.imageUrl ? `<img src="${escapeHTML(job.imageUrl)}" alt="${escapeHTML(job.company)}" class="w-full h-40 object-cover rounded-xl mb-4" loading="lazy" />` : ''}
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="flex items-start gap-4 cursor-pointer min-w-0" onclick="openJobDetail(${Number(job.id)})">
            <div class="w-12 h-12 rounded-xl ${company.color} text-white font-display font-bold text-sm flex items-center justify-center shrink-0">${escapeHTML(company.badge)}</div>
            <div class="min-w-0"><h3 class="font-display font-bold text-lg text-[#0A0A0A] hover:text-[#1D4ED8] transition-colors">${escapeHTML(job.title)}</h3><p class="text-sm text-gray-600 mt-0.5">${escapeHTML(job.company)} &bull; ${escapeHTML(job.location)}</p>
              <div class="flex flex-wrap items-center gap-2 mt-2.5"><span class="px-2.5 py-0.5 rounded-full bg-[#F4F6F9] text-[#0B1F3A] text-xs font-semibold">${escapeHTML(job.type)}</span><span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8] text-xs font-semibold">${escapeHTML(job.category)}</span><span class="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">${escapeHTML(job.degree)}</span><span class="text-xs font-bold text-[#0A0A0A]">${escapeHTML(salaryLabel(job.salary))}</span><span class="text-xs text-gray-400">&bull; ${Number(job.postedDays)}d ago</span></div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">${managementButtons}<button type="button" onclick="toggleSaveJob(${Number(job.id)})" class="px-3 py-2 rounded-lg border ${isSaved ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]' : 'border-gray-200 text-gray-600 hover:border-[#0B1F3A]'} text-xs font-semibold transition-colors">${isSaved ? 'Saved' : 'Save'}</button><button type="button" onclick="openJobDetail(${Number(job.id)})" class="px-4 py-2 rounded-lg bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors">View Job</button></div>
        </div>
      </article>`;
  }).join('');
}

function clearJobFilters() {
  byId('jobsKeywordInput').value = '';
  byId('jobsLocationInput').value = '';
  document.querySelectorAll('.job-type-filter').forEach((input) => { input.checked = false; });
  byId('locationFilter').value = '';
  byId('jobCategoryFilter').value = '';
  byId('jobsSortSelect').value = 'relevance';
  renderJobsList();
}

function toggleSaveJob(jobId, refreshDetail = false) {
  if (savedJobIds.has(jobId)) {
    savedJobIds.delete(jobId);
    showToast('Removed from saved jobs.');
  } else {
    savedJobIds.add(jobId);
    showToast('Job saved in this browser session.');
  }
  if (refreshDetail) openJobDetail(jobId);
  else renderJobsList();
}

// -------------------- Employer directory --------------------
function renderEmployersList() {
  const keyword = byId('employersKeywordInput').value.trim().toLowerCase();
  const searchLocation = byId('employersLocationInput').value.trim().toLowerCase();
  const selectedLocation = byId('employerLocationFilter').value.trim().toLowerCase();
  const selectedCategory = byId('employerJobCategoryFilter').value;
  const sectors = [...document.querySelectorAll('.sector-filter:checked')].map((input) => input.value);
  const listedSectors = [...document.querySelectorAll('.sector-filter:not([value="Others"])')].map((input) => input.value);

  const allCompanies = [...companies, ...publishedEmployers];
  const filtered = allCompanies.filter((company) => {
    const matchKeyword = !keyword || company.name.toLowerCase().includes(keyword) || company.industry.toLowerCase().includes(keyword);
    const companyLocation = company.location.toLowerCase();
    const matchLocation = (!searchLocation || companyLocation.includes(searchLocation)) &&
      (!selectedLocation || companyLocation.includes(selectedLocation));
    const matchSector = sectors.length === 0 || sectors.includes(company.industry) ||
      (sectors.includes('Others') && !listedSectors.includes(company.industry));
    const matchCategory = !selectedCategory ||
      jobs.some((job) => (job.companyId === company.id || job.company.toLowerCase() === company.name.toLowerCase()) && job.category === selectedCategory);
    return matchKeyword && matchLocation && matchSector && matchCategory;
  });

  byId('employersCountLabel').textContent = `Showing ${filtered.length} employer${filtered.length === 1 ? '' : 's'}`;
  const list = byId('employersListingResults');
  if (!filtered.length) {
    list.innerHTML = `<div class="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center text-sm text-gray-500">No employers match your criteria.</div>`;
    return;
  }

  list.innerHTML = filtered.map((company) => {
    const openCount = jobs.filter((job) => job.companyId === company.id || job.company.toLowerCase() === company.name.toLowerCase()).length;
    return `
      <article onclick="openCompanyProfile('${escapeHTML(company.id)}')" class="cursor-pointer bg-white rounded-2xl border border-gray-200 p-5 hover:border-[#1D4ED8] hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-start gap-4"><div class="w-12 h-12 rounded-xl ${company.color} text-white font-display font-bold text-sm flex items-center justify-center shrink-0">${escapeHTML(company.badge)}</div><div><h3 class="font-display font-bold text-lg text-[#0A0A0A]">${escapeHTML(company.name)}</h3><p class="text-xs text-gray-500 mt-0.5">${escapeHTML(company.industry)} &bull; ${escapeHTML(company.location)} &bull; ${escapeHTML(company.size)} employees</p><p class="text-xs text-gray-600 mt-2 line-clamp-2 max-w-2xl">${escapeHTML(company.description)}</p></div></div>
        <div class="flex sm:flex-col items-center sm:items-end gap-2 shrink-0"><span class="px-3 py-1 rounded-full bg-blue-50 text-[#1D4ED8] text-xs font-bold">${openCount} job${openCount === 1 ? '' : 's'}</span><span class="text-xs font-semibold text-[#0B1F3A]">View Profile &rarr;</span></div>
      </article>`;
  }).join('');
}

function populateFilterOptions() {
  const options = JOB_CATEGORIES.map((category) =>
    `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`
  ).join('');
  byId('jobCategoryFilter').insertAdjacentHTML('beforeend', options);
  byId('employerLocationFilter').innerHTML = byId('locationFilter').innerHTML;
  byId('employerJobCategoryFilter').insertAdjacentHTML('beforeend', options);
  byId('postCategory').insertAdjacentHTML('beforeend', `<option value="">Select a category</option>${options}`);
}

function clearEmployerFilters() {
  byId('employersKeywordInput').value = '';
  byId('employersLocationInput').value = '';
  document.querySelectorAll('.sector-filter').forEach((input) => { input.checked = false; });
  byId('employerLocationFilter').value = '';
  byId('employerJobCategoryFilter').value = '';
  renderEmployersList();
}

// -------------------- Job detail --------------------
function openJobDetail(jobId) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job) return;
  const company = getCompany(job.companyId, job.company);
  const isSaved = savedJobIds.has(job.id);
  const listItems = (items) => items.map((item) => `<li>${escapeHTML(item)}</li>`).join('');
  const applicationEmail = String(job.applicationEmail || '').trim();
  const applicationUrl = getHttpApplicationUrl(job.applicationUrl);
  const applicationInstructions = String(job.applicationInstructions || '').trim();
  const applicationDeadline = String(job.deadline || '').trim();
  const managementButton = canManageJob(job)
    ? `<button type="button" onclick="editJob(${Number(job.id)})" class="px-4 py-2.5 rounded-xl border border-[#0B1F3A] text-[#0B1F3A] text-xs font-semibold">Edit Post</button>`
    : '';
  const applicationMethods = [
    applicationEmail && `<a href="mailto:${encodeURIComponent(applicationEmail).replace(/%40/gi, '@')}?subject=${encodeURIComponent(`Application for ${job.title}`)}" class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white text-sm font-semibold transition-colors">Apply via Email</a>`,
    applicationUrl && `<a href="${escapeHTML(applicationUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors">Apply Online</a>`
  ].filter(Boolean).join('');
  const hasApplicationDetails = Boolean(applicationMethods || applicationInstructions || applicationDeadline);

  byId('jobDetailContainer').innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-8 space-y-6">
        ${job.imageUrl ? `<img src="${escapeHTML(job.imageUrl)}" alt="${escapeHTML(job.company)}" class="w-full max-h-80 object-cover rounded-2xl" />` : ''}
        <div class="bg-white rounded-2xl border border-gray-200 p-6"><div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="flex items-start gap-4"><div class="w-14 h-14 rounded-2xl ${company.color} text-white font-display font-bold text-lg flex items-center justify-center shrink-0">${escapeHTML(company.badge)}</div><div><h1 class="font-display font-bold text-2xl text-[#0A0A0A]">${escapeHTML(job.title)}</h1><p class="text-sm text-gray-600 mt-1">${escapeHTML(job.company)} &bull; ${escapeHTML(job.location)}</p><div class="flex flex-wrap items-center gap-2 mt-3"><span class="px-3 py-1 rounded-full bg-[#F4F6F9] text-[#0B1F3A] text-xs font-semibold">${escapeHTML(job.type)}</span><span class="px-3 py-1 rounded-full bg-blue-50 text-[#1D4ED8] text-xs font-semibold">${escapeHTML(job.degree)}</span><span class="px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold">${escapeHTML(salaryLabel(job.salary))}</span></div></div></div>
          <div class="flex items-center gap-2 shrink-0">${managementButton}<button type="button" onclick="toggleSaveJob(${Number(job.id)}, true)" class="px-4 py-2.5 rounded-xl border ${isSaved ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]' : 'border-gray-300 text-[#0A0A0A]'} text-xs font-semibold transition-colors">${isSaved ? 'Saved' : 'Save Job'}</button></div>
        </div></div>
        <div class="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
          <div><h2 class="font-display font-bold text-lg text-[#0A0A0A] mb-2">Job Overview</h2><p class="text-sm text-gray-600 leading-relaxed">${escapeHTML(job.overview)}</p></div>
          <div><h2 class="font-display font-bold text-lg text-[#0A0A0A] mb-2">Key Responsibilities</h2><ul class="list-disc pl-5 space-y-1.5 text-sm text-gray-600">${listItems(job.responsibilities)}</ul></div>
          <div><h2 class="font-display font-bold text-lg text-[#0A0A0A] mb-2">Qualification &amp; Experience</h2><ul class="list-disc pl-5 space-y-1.5 text-sm text-gray-600">${listItems([...job.minQuals, ...job.prefQuals])}</ul></div>
          <div><h2 class="font-display font-bold text-lg text-[#0A0A0A] mb-2">How to Apply</h2>${hasApplicationDetails ? `${applicationInstructions ? `<p class="text-sm text-gray-600 leading-relaxed whitespace-pre-line">${escapeHTML(applicationInstructions)}</p>` : ''}${applicationDeadline ? `<p class="text-sm text-gray-600 mt-2"><strong>Application deadline:</strong> ${escapeHTML(applicationDeadline)}</p>` : ''}${applicationMethods ? `<div class="flex flex-wrap gap-3 mt-4">${applicationMethods}</div>` : ''}` : '<p class="text-sm text-gray-600 leading-relaxed">The employer has not provided application instructions or a contact method for this listing.</p>'}</div>
        </div>
      </div>
      <aside class="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-6 space-y-4"><div class="flex items-center gap-3"><div class="w-11 h-11 rounded-xl ${company.color} text-white font-display font-bold text-sm flex items-center justify-center">${escapeHTML(company.badge)}</div><div><h3 class="font-display font-bold text-base text-[#0A0A0A]">${escapeHTML(company.name)}</h3><p class="text-xs text-gray-500">${escapeHTML(company.industry)} &bull; ${escapeHTML(company.size)} employees</p></div></div><p class="text-xs text-gray-600 leading-relaxed">${escapeHTML(company.description)}</p><button type="button" onclick="openCompanyProfile('${escapeHTML(company.id)}')" class="w-full py-2.5 rounded-xl border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white text-xs font-semibold transition-colors">View Company Profile</button><p class="text-[11px] text-gray-400">Sample listing: verify the employer and vacancy independently before applying.</p></aside>
    </div>`;

  const similar = jobs.filter((item) => item.id !== job.id).slice(0, 3);
  byId('similarJobsGrid').innerHTML = similar.map((item) => {
    const similarCompany = getCompany(item.companyId, item.company);
    return `<article onclick="openJobDetail(${Number(item.id)})" class="cursor-pointer bg-white rounded-2xl border border-gray-200 p-5 hover:border-[#1D4ED8] transition-all"><div class="flex items-center gap-3 mb-3"><div class="w-9 h-9 rounded-lg ${similarCompany.color} text-white font-bold text-xs flex items-center justify-center">${escapeHTML(similarCompany.badge)}</div><span class="text-xs font-semibold text-[#1D4ED8]">${escapeHTML(item.type)}</span></div><h3 class="font-display font-bold text-sm text-[#0A0A0A]">${escapeHTML(item.title)}</h3><p class="text-xs text-gray-500 mt-1">${escapeHTML(item.company)} &bull; ${escapeHTML(item.location)}</p></article>`;
  }).join('');
  navigateTo('job-detail');
}

// -------------------- Company profile --------------------
function openCompanyProfile(companyId) {
  const company = getCompany(companyId);
  const isFollowing = followedCompanies.has(company.id);
  const companyJobs = jobs.filter((job) => job.companyId === company.id || job.company.toLowerCase() === company.name.toLowerCase());
  const isPublishedEmployer = publishedEmployers.some((item) => item.id === company.id);

  byId('companyProfileContainer').innerHTML = `
    <div class="geo-banner h-44 sm:h-52 w-full"></div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
      <div class="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"><div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4"><div class="flex items-center gap-4"><div class="w-20 h-20 rounded-2xl ${company.color} text-white font-display font-extrabold text-2xl flex items-center justify-center ring-4 ring-white shadow-md">${escapeHTML(company.badge)}</div><div><h1 class="font-display font-extrabold text-2xl sm:text-3xl text-[#0A0A0A]">${escapeHTML(company.name)}</h1><p class="text-sm text-gray-500 mt-0.5">${escapeHTML(company.industry)} &bull; ${escapeHTML(company.location)}${isPublishedEmployer ? '' : ' &bull; Sample profile'}</p></div></div><div class="flex items-center gap-2"><button type="button" onclick="toggleFollowCompany('${escapeHTML(company.id)}')" class="px-4 py-2.5 rounded-xl border ${isFollowing ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]' : 'border-gray-300 text-[#0A0A0A]'} text-xs font-semibold">${isFollowing ? 'Following' : '+ Follow'}</button><button type="button" onclick="showToast('Company reviews are not connected yet.')" class="px-4 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white text-xs font-semibold">Write a Review</button></div></div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8 pt-6 border-t border-gray-100 text-xs"><div><p class="text-gray-400 font-medium">Industry</p><p class="font-bold text-[#0A0A0A] mt-0.5">${escapeHTML(company.industry)}</p></div><div><p class="text-gray-400 font-medium">Headquarters</p><p class="font-bold text-[#0A0A0A] mt-0.5">${escapeHTML(company.location)}</p></div><div><p class="text-gray-400 font-medium">Website</p><p class="font-bold text-[#1D4ED8] mt-0.5">${escapeHTML(company.website)}</p></div><div><p class="text-gray-400 font-medium">Company Size</p><p class="font-bold text-[#0A0A0A] mt-0.5">${escapeHTML(company.size)}</p></div><div><p class="text-gray-400 font-medium">Revenue</p><p class="font-bold text-[#0A0A0A] mt-0.5">${escapeHTML(company.revenue)}</p></div><div><p class="text-gray-400 font-medium">Founded</p><p class="font-bold text-[#0A0A0A] mt-0.5">${escapeHTML(company.founded)}</p></div></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6"><div class="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 h-fit"><h2 class="font-display font-bold text-lg text-[#0A0A0A] mb-3">Company Description</h2><p class="text-sm text-gray-600 leading-relaxed">${escapeHTML(company.description)}</p></div><div class="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-6"><h2 class="font-display font-bold text-lg text-[#0A0A0A] mb-4">Jobs (${companyJobs.length})</h2><div class="space-y-3">${companyJobs.length === 0 ? '<p class="text-sm text-gray-500">No current job listings.</p>' : companyJobs.map((job) => `<div onclick="openJobDetail(${Number(job.id)})" class="cursor-pointer p-4 rounded-xl border border-gray-200 hover:border-[#1D4ED8] flex items-center justify-between gap-3 transition-colors"><div><h3 class="font-bold text-sm text-[#0A0A0A]">${escapeHTML(job.title)}</h3><p class="text-xs text-gray-500 mt-0.5">${escapeHTML(job.location)} &bull; ${escapeHTML(job.type)} &bull; ${escapeHTML(salaryLabel(job.salary))}</p></div><span class="text-xs font-semibold text-[#1D4ED8]">View &rarr;</span></div>`).join('')}</div></div></div>
    </div>`;
  navigateTo('company');
}

function toggleFollowCompany(companyId) {
  if (followedCompanies.has(companyId)) {
    followedCompanies.delete(companyId);
    showToast('Company unfollowed.');
  } else {
    followedCompanies.add(companyId);
    showToast('Company followed in this browser session.');
  }
  openCompanyProfile(companyId);
}

// -------------------- Employer pricing --------------------
const plans = [
  { name: 'Starter', quarterly: 155, monthly: 185, featured: false, features: ['3 Active Job Posts', 'Standard Company Page', 'Basic Applicant Tracking', 'Email Support'] },
  { name: 'Growth', quarterly: 299, monthly: 349, featured: true, features: ['10 Active Job Posts', 'Featured Search Boost', 'Team Collaboration (5 seats)', 'Analytics Dashboard'] },
  { name: 'Business', quarterly: 399, monthly: 469, featured: false, features: ['25 Active Job Posts', 'Custom Branded Profile', 'Unlimited Team Seats', 'Priority Support'] },
  { name: 'Enterprise', quarterly: 699, monthly: 799, featured: false, features: ['Unlimited Job Posts', 'Dedicated Account Manager', 'API & ATS Integration', 'Custom Service Agreement'] }
];

function setBillingCycle(cycle) {
  currentBilling = cycle;
  const quarterlyButton = byId('billQuarterlyBtn');
  const monthlyButton = byId('billMonthlyBtn');
  if (cycle === 'quarterly') {
    quarterlyButton.className = 'px-5 py-2 rounded-lg text-xs font-bold bg-[#0B1F3A] text-white transition-colors';
    monthlyButton.className = 'px-5 py-2 rounded-lg text-xs font-bold text-gray-600 hover:text-[#0A0A0A] transition-colors';
  } else {
    monthlyButton.className = 'px-5 py-2 rounded-lg text-xs font-bold bg-[#0B1F3A] text-white transition-colors';
    quarterlyButton.className = 'px-5 py-2 rounded-lg text-xs font-bold text-gray-600 hover:text-[#0A0A0A] transition-colors';
  }
  renderPricingCards();
}

function renderPricingCards() {
  const container = byId('pricingCardsGrid');
  if (!container) return;
  container.innerHTML = plans.map((plan) => {
    const price = currentBilling === 'quarterly' ? plan.quarterly : plan.monthly;
    const cardClass = plan.featured ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-xl' : 'bg-white text-[#0A0A0A] border-gray-200';
    const buttonClass = plan.featured ? 'bg-[#1D4ED8] hover:bg-blue-600 text-white' : 'bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white';
    return `<div class="rounded-2xl border p-6 flex flex-col justify-between ${cardClass}"><div><div class="flex items-center justify-between mb-3"><h3 class="font-display font-bold text-lg">${escapeHTML(plan.name)}</h3>${plan.featured ? '<span class="px-2.5 py-0.5 rounded-full bg-white/15 text-blue-200 text-[10px] font-bold uppercase">Popular</span>' : ''}</div><div class="flex items-baseline gap-1 my-4"><span class="font-display font-extrabold text-4xl">$${price}</span><span class="text-xs ${plan.featured ? 'text-slate-300' : 'text-gray-500'}">/ month</span></div><ul class="space-y-2.5 text-sm ${plan.featured ? 'text-slate-200' : 'text-gray-600'} mt-5">${plan.features.map((feature) => `<li class="flex items-center gap-2"><span class="text-[#1D4ED8] font-bold">&#10003;</span>${escapeHTML(feature)}</li>`).join('')}</ul></div><button type="button" onclick="selectPlan('${escapeHTML(plan.name)}')" class="w-full mt-7 py-2.5 rounded-xl font-semibold text-sm transition-colors ${buttonClass}">Choose Plan</button></div>`;
  }).join('');
}

function selectPlan(planName) {
  showToast(`${planName} plan selected. Payment setup is not connected yet.`);
}

// -------------------- Forms --------------------
function setPostJobTab(tab) {
  const showAI = tab === 'ai';
  byId('postAiPanel').classList.toggle('hidden', !showAI);
  byId('postManualPanel').classList.toggle('hidden', showAI);
  byId('postAiTab').setAttribute('aria-selected', String(showAI));
  byId('postManualTab').setAttribute('aria-selected', String(!showAI));
  byId('postAiTab').className = showAI
    ? 'px-4 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold'
    : 'px-4 py-2.5 rounded-lg bg-[#F4F6F9] text-gray-600 text-sm font-semibold';
  byId('postManualTab').className = showAI
    ? 'px-4 py-2.5 rounded-lg bg-[#F4F6F9] text-gray-600 text-sm font-semibold'
    : 'px-4 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold';
}

function fillJobFormFromAI(job) {
  const fillIfBlank = (id, value) => {
    const field = byId(id);
    if (field && field.dataset.userEdited !== 'true' && value !== null && value !== undefined && !String(field.value).trim()) {
      field.value = String(value);
    }
  };
  const fillSelectIfUntouched = (id, value) => {
    const field = byId(id);
    if (!field || field.dataset.userEdited === 'true' || typeof value !== 'string') return;
    if ([...field.options].some((option) => option.value === value)) field.value = value;
  };
  const fillLinesIfBlank = (id, value) => {
    if (!Array.isArray(value)) return;
    fillIfBlank(id, value.filter((item) => typeof item === 'string' && item.trim()).join('\n'));
  };

  fillIfBlank('postTitle', job.title);
  fillIfBlank('postCompany', job.company);
  fillIfBlank('postLocation', job.location);
  fillSelectIfUntouched('postType', job.jobType);
  fillSelectIfUntouched('postDegree', job.degree);
  fillSelectIfUntouched('postCategory', job.category);
  if (typeof job.salary === 'number' && Number.isFinite(job.salary) && job.salary >= 0) {
    fillIfBlank('postSalary', job.salary);
  }
  fillIfBlank('postDeadline', job.deadline);
  fillIfBlank('postOverview', job.overview);
  fillLinesIfBlank('postResponsibilities', job.responsibilities);
  fillLinesIfBlank('postQualifications', job.qualifications);
  fillIfBlank('postApplicationEmail', job.applicationEmail);
  const applicationUrl = getHttpApplicationUrl(job.applicationUrl);
  fillIfBlank('postApplicationUrl', applicationUrl);
  fillIfBlank('postApplicationInstructions', job.applicationInstructions);
}

async function analyzeJobAdvertisement() {
  const advertisement = byId('jobAdvertisementInput').value.trim();
  const status = byId('aiAnalysisStatus');
  const button = byId('analyzeJobButton');
  if (!advertisement) {
    status.textContent = 'Paste a job advertisement before analyzing.';
    status.className = 'text-sm text-red-600';
    return;
  }

  button.disabled = true;
  button.textContent = 'Analyzing advertisement...';
  status.textContent = 'Sending the advertisement to Gemini for analysis...';
  status.className = 'text-sm text-gray-600';
  try {
    const response = await fetch('/api/analyze-job', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ advertisement })
    });
    const responseText = await response.text();
    let result;
    try {
      result = JSON.parse(responseText);
    } catch (error) {
      if (response.status === 405) {
        throw new Error('HTTP 405 means this server does not handle API POST routes. Stop using the static preview on port 5500; run "npx wrangler pages dev ." from the project folder and open the URL Wrangler prints (usually http://localhost:8788).');
      }
      throw new Error(`The /api/analyze-job endpoint returned a non-JSON response (HTTP ${response.status}). This proxy requires Cloudflare Pages Functions. For local testing, run "npx wrangler pages dev ." from the project folder instead of opening index.html or using a static-only server.`);
    }
    if (!response.ok) {
      const message = result && typeof result.error === 'string' ? result.error : `Gemini analysis failed (${response.status}).`;
      throw new Error(message);
    }
    if (!result.job || typeof result.job !== 'object' || Array.isArray(result.job)) {
      throw new Error('The AI service did not return extracted job details.');
    }

    fillJobFormFromAI(result.job);
    status.textContent = 'Details extracted. Review the fields before publishing.';
    status.className = 'text-sm text-green-700';
    setPostJobTab('manual');
    showToast('AI filled the blank fields. Review the details before publishing.');
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      if (window.location.protocol === 'file:') {
        status.textContent = 'This page was opened as a local file. Run start-dev.cmd from the project folder, then open http://127.0.0.1:8788.';
      } else if (window.location.port === '5500') {
        status.textContent = 'This is the static preview on port 5500, which cannot run the API. Open http://127.0.0.1:8788 and keep the Wrangler terminal running.';
      } else {
        status.textContent = `Could not reach ${window.location.origin}/api/analyze-job. Keep the Wrangler server running and reload this page at http://127.0.0.1:8788.`;
      }
    } else {
      status.textContent = error instanceof Error ? error.message : 'Gemini analysis failed. Please try again.';
    }
    status.className = 'text-sm text-red-600';
  } finally {
    button.disabled = false;
    button.textContent = 'Analyze with Gemini AI';
  }
}

function initialiseEvents() {
  byId('mobileMenuBtn').addEventListener('click', () => toggleMobileMenu());

  byId('heroSearchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const keyword = byId('heroKeyword').value.trim();
    const location = byId('heroLocation').value.trim();
    if (heroSearchMode === 'jobs') {
      byId('jobsKeywordInput').value = keyword;
      byId('jobsLocationInput').value = location;
      navigateTo('jobs');
    } else {
      byId('employersKeywordInput').value = keyword;
      byId('employersLocationInput').value = location;
      navigateTo('employers');
    }
  });

  byId('jobsSearchForm').addEventListener('submit', (event) => { event.preventDefault(); renderJobsList(); });
  document.querySelectorAll('.job-type-filter, #locationFilter, #jobCategoryFilter, #jobsSortSelect').forEach((element) => element.addEventListener('change', renderJobsList));
  byId('employersSearchForm').addEventListener('submit', (event) => { event.preventDefault(); renderEmployersList(); });
  document.querySelectorAll('.sector-filter, #employerLocationFilter, #employerJobCategoryFilter').forEach((element) => element.addEventListener('change', renderEmployersList));

  // Close modal when clicking the backdrop, and support Escape.
  ['signInModal', 'postJobModal', 'teamModal'].forEach((id) => {
    const modal = byId(id);
    modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(id); });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') ['signInModal', 'postJobModal', 'teamModal'].forEach(closeModal);
  });

  byId('signInForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const errorLabel = byId('signInError');
    errorLabel.textContent = '';
    errorLabel.classList.add('hidden');
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await apiRequest('/api/auth', {
        method: 'POST',
        body: JSON.stringify({
          email: byId('signInEmail').value.trim(),
          password: byId('signInPassword').value
        })
      });
      currentUser = result.user;
      updateAuthControls();
      form.reset();
      closeModal('signInModal');
      renderJobsList();
      const roleLabel = currentUser.role === 'admin' ? 'administrator' : currentUser.role === 'cohost' ? 'co-host' : 'user';
      showToast(`Signed in as ${roleLabel}.`);
    } catch (error) {
      errorLabel.textContent = error instanceof Error ? error.message : 'Sign-in failed.';
      errorLabel.classList.remove('hidden');
    } finally {
      button.disabled = false;
    }
  });

  byId('registerForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const errorLabel = byId('registerError');
    errorLabel.textContent = '';
    errorLabel.classList.add('hidden');
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await apiRequest('/api/register', {
        method: 'POST',
        body: JSON.stringify({
          name: byId('registerName').value.trim(),
          email: byId('registerEmail').value.trim(),
          password: byId('registerPassword').value
        })
      });
      currentUser = result.user;
      updateAuthControls();
      form.reset();
      closeModal('signInModal');
      renderJobsList();
      showToast('Account created. You are signed in as a user.');
    } catch (error) {
      errorLabel.textContent = error instanceof Error ? error.message : 'Account creation failed.';
      errorLabel.classList.remove('hidden');
    } finally {
      button.disabled = false;
    }
  });

  document.querySelectorAll('[data-auth-view]').forEach((button) => {
    button.addEventListener('click', () => setAuthView(button.dataset.authView));
  });

  byId('teamForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const errorLabel = byId('teamError');
    errorLabel.textContent = '';
    errorLabel.classList.add('hidden');
    try {
      await apiRequest('/api/team', {
        method: 'POST',
        body: JSON.stringify({
          name: byId('teamName').value.trim(),
          email: byId('teamEmail').value.trim(),
          password: byId('teamPassword').value
        })
      });
      form.reset();
      await loadTeamAccounts();
      showToast('Co-host account added.');
    } catch (error) {
      errorLabel.textContent = error instanceof Error ? error.message : 'Could not add the co-host.';
      errorLabel.classList.remove('hidden');
    }
  });

  byId('postJobForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const title = byId('postTitle').value.trim();
    const companyName = byId('postCompany').value.trim();
    const applicationEmail = byId('postApplicationEmail').value.trim();
    const applicationUrlInput = byId('postApplicationUrl').value.trim();
    const applicationUrl = getHttpApplicationUrl(applicationUrlInput);
    const applicationInstructions = byId('postApplicationInstructions').value.trim();
    if (applicationUrlInput && !applicationUrl) {
      showToast('Enter a valid online application link beginning with http:// or https://.');
      return;
    }
    if (!applicationEmail && !applicationUrl) {
      showToast('Add an application email or online application link.');
      return;
    }
    const responsibilities = byId('postResponsibilities').value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
    const qualifications = byId('postQualifications').value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
    if (!responsibilities.length || !qualifications.length) {
      showToast('Add at least one responsibility and one qualification or experience item.');
      return;
    }
    const payload = {
      title,
      company: companyName,
      location: byId('postLocation').value.trim(),
      type: byId('postType').value,
      category: byId('postCategory').value,
      degree: byId('postDegree').value,
      salary: Number(byId('postSalary').value) || 0,
      applicationEmail,
      applicationUrl,
      applicationInstructions,
      deadline: byId('postDeadline').value,
      overview: byId('postOverview').value.trim(),
      minQuals: qualifications,
      responsibilities
    };
    const submitButton = event.currentTarget.querySelector('button[type="submit"]');
    const isEditing = Boolean(editingJobId);
    submitButton.disabled = true;
    submitButton.textContent = isEditing ? 'Saving Changes…' : 'Publishing…';
    try {
      const result = isEditing
        ? await apiRequest('/api/jobs', { method: 'PATCH', body: JSON.stringify({ ...payload, id: editingJobId }) })
        : await apiRequest('/api/jobs', { method: 'POST', body: JSON.stringify(payload) });
      const savedJob = result.job;
      const imageFile = byId('postImage').files[0];
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        await apiRequest(`/api/job-images?id=${encodeURIComponent(savedJob.id)}`, { method: 'POST', body: formData });
      } else if (removeImageRequested && savedJob.imageUrl) {
        await apiRequest(`/api/job-images?id=${encodeURIComponent(savedJob.id)}`, { method: 'DELETE' });
      }
      await refreshPersistedJobs();
      closeModal('postJobModal');
      resetJobForm();
      setPostJobTab('manual');
      showToast(isEditing ? `“${title}” updated.` : `“${title}” published.`);
      navigateTo('jobs');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Could not save the job posting.');
      if (editingJobId) await refreshPersistedJobs().catch((refreshError) => showToast(refreshError.message));
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Publish Job';
    }
  });

  byId('postImage').addEventListener('change', () => {
    const file = byId('postImage').files[0];
    if (!file) return;
    const preview = byId('postImagePreview');
    if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
    preview.dataset.objectUrl = URL.createObjectURL(file);
    preview.src = preview.dataset.objectUrl;
    preview.classList.remove('hidden');
    byId('removePostImageButton').classList.remove('hidden');
    removeImageRequested = false;
  });
  byId('removePostImageButton').addEventListener('click', () => {
    byId('postImage').value = '';
    const preview = byId('postImagePreview');
    if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
    delete preview.dataset.objectUrl;
    preview.removeAttribute('src');
    preview.classList.add('hidden');
    byId('removePostImageButton').classList.add('hidden');
    removeImageRequested = true;
  });

  document.querySelectorAll('[data-post-tab]').forEach((tab) => {
    tab.addEventListener('click', () => setPostJobTab(tab.dataset.postTab));
  });
  byId('analyzeJobButton').addEventListener('click', analyzeJobAdvertisement);
  ['input', 'change'].forEach((eventName) => {
    byId('postManualPanel').addEventListener(eventName, (event) => {
      if (event.target.matches('input, select, textarea')) event.target.dataset.userEdited = 'true';
    });
  });

  byId('newsletterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const email = byId('newsletterEmail').value.trim();
    event.target.reset();
    showToast(`Demo subscription recorded for ${email}; no email was sent.`);
  });
}

// -------------------- App start --------------------
document.addEventListener('DOMContentLoaded', () => {
  byId('currentYear').textContent = new Date().getFullYear();
  populateFilterOptions();
  initialiseEvents();
  renderHomeFeatured();
  renderJobsList();
  renderEmployersList();
  renderPricingCards();
  initializeAccess();
});

// Functions called by inline HTML event handlers are intentionally global.
Object.assign(window, {
  navigateTo, openModal, closeModal, toggleMobileMenu, setHeroSearchTab, quickSearch,
  clearJobFilters, clearEmployerFilters, openJobDetail, toggleSaveJob,
  openCompanyProfile, toggleFollowCompany, setBillingCycle,
  selectPlan, showToast, signOut, editJob, deleteJob, removeTeamAccount
});
