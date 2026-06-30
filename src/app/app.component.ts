import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';

interface Project {
  label: string;
  name: string;
  desc: string;
  bullets?: string[];
  stack: string[];
  icon: string;
  featured?: boolean;
  category: string;
  url?: string;
}

interface ProjectFilter {
  label: string;
  value: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {

  /* ── THEME ── */
  isDark = true;

  /* ── NAV ── */
  menuOpen = false;
  activeSection = 'hero';

  /* ── TYPEWRITER ── */
  typedText = '';
  private readonly _titles = [
    'Junior Software Developer',
    'Angular • ASP.NET • SQL Server',
    'Web & ERP Systems',
    'Remote-Ready Developer',
    'Adaptive Learner'
  ];
  private _tIdx = 0;
  private _cIdx = 0;
  private _del = false;
  private typeTimer: ReturnType<typeof setTimeout> | undefined;

  /* ── SCROLL ── */
  showScrollTop = false;
  scrollProgress = 0;

  /* ── CONTACT ── */
  contactForm = { name: '', email: '', message: '' };
  contactStatus: '' | 'success' | 'error' | 'sending' = '';
  contactLoading = false;

  /* ── PROJECT FILTER ── */
  carouselIndex = 0;
  isMobile = false;
  isSliding = false;
  slideDirection: 'left' | 'right' = 'left';
  selectedProjectFilter = 'all';

  readonly projectFilters: ProjectFilter[] = [
    { label: 'All', value: 'all' },
    { label: 'ERP / .NET', value: 'erp' },
    { label: 'Angular', value: 'angular' },
    { label: 'Python', value: 'python' },
    { label: 'Web Apps', value: 'web' }
  ];

  private readonly contactDbKey = 'zlb-contact-drafts-v1';

  navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'CV', href: '#cv' },
    { label: 'Contact', href: '#contact' }
  ];

  skills = [
    { name: 'HTML / CSS', pct: 90 },
    { name: 'Angular', pct: 85 },
    { name: 'Bootstrap', pct: 85 },
    { name: 'TypeScript', pct: 82 },
    { name: 'ASP.NET', pct: 80 },
    { name: 'SQL Server', pct: 78 },
    { name: 'DevExtreme', pct: 75 },
    { name: 'Python', pct: 65 }
  ];

  techTags = ['Angular', 'TypeScript', '.NET', 'SQL Server', 'DevExtreme', 'Bootstrap', 'HTML/CSS', 'Python', 'Git'];

  experiences = [
    {
      role: 'Software Engineer', company: 'N-PAX Cebu Corporation',
      type: 'Full-time · On-site', location: 'Cebu City',
      period: 'Aug 2024 – Present', current: true,
      desc: 'Developing and maintaining enterprise-grade ERP web applications for a technology solutions company serving large-scale clients across the region.',
      bullets: [
        'Building and maintaining NXpert Icone — a full-scale ERP for enterprise resource management',
        'Migrating legacy .NET Framework 4.5 services to a modern .NET 10 architecture',
        'Implementing DevExtreme UI components for complex business modules',
        'Diagnosing bugs, validating report output, and improving system stability'
      ],
      stack: ['ASP.NET', '.NET 10', 'Angular', 'TypeScript', 'DevExtreme', 'Bootstrap', 'SQL Server']
    },
    {
      role: 'IT Technician Support', company: 'Mandaue City Hall – MISO',
      type: 'Internship', location: 'Mandaue City',
      period: '2024', current: false,
      desc: 'Provided technical support at the Management Information Systems Office — maintaining IT infrastructure and helpdesk operations for government personnel.',
      bullets: [
        'Assisted in hardware and software troubleshooting for city hall departments',
        'Supported the team in maintaining network and system uptime',
        'Gained hands-on exposure to enterprise IT operations in a government setting'
      ],
      stack: ['IT Support', 'Networking', 'Hardware', 'Windows']
    }
  ];

  projects: Project[] = [
    {
      label: 'Professional Work',
      category: 'erp',
      name: 'NXpert Icone — ERP System',
      desc: 'Enterprise ERP web application at N-PAX Cebu Corporation, built and maintained as part of the core development team.',
      bullets: [
        'Migrating NxpertOne Services from .NET Framework 4.5 to .NET 10',
        'Converting legacy Crystal Reports workflows to DevExpress report generation',
        'Working on business modules for inventory, reporting, finance, and operations'
      ],
      stack: ['.NET 10', 'Angular', 'SQL Server', 'DevExtreme', 'DevExpress'],
      icon: '◈'
    },
    {
      label: 'Deployed Project',
      category: 'web',
      name: 'Mercy\'s Boarding House',
      desc: 'Responsive landing and rental showcase site for boarding house rooms, property details, and inquiry calls-to-action.',
      bullets: [
        'Presents room information, photos, location context, and contact prompts in a clean landing-page flow',
        'Built as a public-facing property website with mobile-responsive layouts',
        'Deployed on Vercel for fast static hosting'
      ],
      stack: ['Angular', 'TypeScript', 'HTML/CSS', 'Vercel'],
      icon: '▣',
      featured: true,
      url: 'https://mb-house.vercel.app/'
    },
    {
      label: 'Deployed Project',
      category: 'web',
      name: 'Note Flow',
      desc: 'Modern notes/productivity web app with a deployed frontend and backend-oriented application structure.',
      bullets: [
        'Designed for creating and managing notes through a simple web interface',
        'Uses a REST-style application flow for data-backed features',
        'Frontend deployed publicly on Vercel'
      ],
      stack: ['Angular', 'TypeScript', 'REST API', 'C# / ASP.NET', 'Vercel'],
      icon: '✧',
      featured: true,
      url: 'https://note-flow-tau-one.vercel.app/'
    },
    {
      label: 'Thesis Project',
      category: 'python',
      name: 'Self-Service Library System',
      desc: 'Automated library book borrowing and returning system with inventory tracking and a clean digital interface.',
      bullets: [
        'Automated borrow and return workflows to reduce manual librarian workload',
        'Tracked inventory using a relational SQL database',
        'Built a Python back-end with a simple HTML/CSS front-end'
      ],
      stack: ['Python', 'HTML', 'CSS', 'SQL'],
      icon: '◆'
    },
    { featured: false, category: 'web', label: 'Web App', name: 'Task Application', desc: 'Productivity task management app for personal and team use.', stack: ['JavaScript', 'HTML', 'CSS'], icon: '✦' },
    { featured: false, category: 'web', label: 'Web App', name: 'LevelUp', desc: 'Gamified self-improvement app turning personal goals into challenges.', stack: ['JavaScript', 'HTML', 'CSS'], icon: '▲' },
    { featured: false, category: 'web', label: 'Web App', name: 'Quizlet Clone', desc: 'Interactive flashcard and quiz app for studying and knowledge retention.', stack: ['JavaScript', 'HTML', 'CSS'], icon: '◉' },
    { featured: false, category: 'web', label: 'Web App', name: 'Music Library', desc: 'Personal music library for organizing and browsing a track collection.', stack: ['JavaScript', 'HTML', 'CSS'], icon: '♦' }
  ];

  ngOnInit() {
    this.updateViewport();
    this.applyTheme();
    this._typeLoop();
    this._observe();
  }

  ngOnDestroy() {
    if (this.typeTimer) clearTimeout(this.typeTimer);
  }

  /* ─── THEME ─── */
  toggleTheme() {
    this.isDark = !this.isDark;
    this._applyBodyClass();
    localStorage.setItem('zlb-theme', this.isDark ? 'dark' : 'light');
  }

  applyTheme() {
    const saved = localStorage.getItem('zlb-theme');
    if (saved) this.isDark = saved === 'dark';
    this._applyBodyClass();
  }

  private _applyBodyClass() {
    const body = document.body;
    if (this.isDark) {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
    }
  }

  /* ─── SCROLL ─── */
  @HostListener('window:scroll')
  onScroll() {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = total > 0 ? scrolled / total : 0;
    this.showScrollTop = scrolled > 400;
  }

  @HostListener('window:resize')
  onResize() {
    this.updateViewport();
  }

  private updateViewport() {
    const nextIsMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    if (nextIsMobile !== this.isMobile) {
      this.isMobile = nextIsMobile;
      this.carouselIndex = Math.min(this.carouselIndex, this.totalPages - 1);
    }
  }

  scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  get ringDash() {
    const r = 20;
    const c = 2 * Math.PI * r;
    return `${c * this.scrollProgress} ${c}`;
  }

  /* ─── NAV ─── */
  scrollTo(href: string) {
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
    this.menuOpen = false;
  }

  isActive(href: string) { return this.activeSection === href.replace('#', ''); }

  _observe() {
    const ids = ['hero', 'about', 'experience', 'projects', 'cv', 'contact'];
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) this.activeSection = entry.target.id;
      }),
      { threshold: 0.3 }
    );
    setTimeout(() => ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }), 600);
  }

  /* ─── TYPEWRITER ─── */
  _typeLoop() {
    const cur = this._titles[this._tIdx];
    if (!this._del && this._cIdx <= cur.length) {
      this.typedText = cur.substring(0, this._cIdx++);
      this.typeTimer = setTimeout(() => this._typeLoop(), 75);
    } else if (this._del && this._cIdx >= 0) {
      this.typedText = cur.substring(0, this._cIdx--);
      this.typeTimer = setTimeout(() => this._typeLoop(), 38);
    } else if (!this._del) {
      this._del = true;
      this.typeTimer = setTimeout(() => this._typeLoop(), 2000);
    } else {
      this._del = false;
      this._tIdx = (this._tIdx + 1) % this._titles.length;
      this._cIdx = 0;
      this.typeTimer = setTimeout(() => this._typeLoop(), 300);
    }
  }

  /* ─── PROJECTS ─── */
  get filteredProjects() {
    if (this.selectedProjectFilter === 'all') return this.projects;
    if (this.selectedProjectFilter === 'angular') {
      return this.projects.filter(project => project.stack.some(stack => stack.toLowerCase().includes('angular')));
    }
    return this.projects.filter(project => project.category === this.selectedProjectFilter);
  }

  get CARDS_PER_PAGE() {
    return this.isMobile ? 1 : 3;
  }

  get totalPages() {
    return Math.max(1, Math.ceil(this.filteredProjects.length / this.CARDS_PER_PAGE));
  }

  get visibleProjects() {
    const start = this.carouselIndex * this.CARDS_PER_PAGE;
    return this.filteredProjects.slice(start, start + this.CARDS_PER_PAGE);
  }

  setProjectFilter(value: string) {
    this.selectedProjectFilter = value;
    this.carouselIndex = 0;
  }

  prevPage() {
    if (this.carouselIndex > 0 && !this.isSliding) {
      this.slideDirection = 'right';
      this.isSliding = true;
      setTimeout(() => {
        this.carouselIndex--;
        this.isSliding = false;
      }, 350);
    }
  }

  nextPage() {
    if (this.carouselIndex < this.totalPages - 1 && !this.isSliding) {
      this.slideDirection = 'left';
      this.isSliding = true;
      setTimeout(() => {
        this.carouselIndex++;
        this.isSliding = false;
      }, 350);
    }
  }

  /* ─── CONTACT ─── */
  sendContact() {
    if (!this.contactForm.name.trim() || !this.isValidEmail(this.contactForm.email) || !this.contactForm.message.trim()) {
      this.contactStatus = 'error';
      return;
    }

    this.contactLoading = true;
    this.contactStatus = 'sending';
    const payload = {
      name: this.contactForm.name.trim(),
      email: this.contactForm.email.trim(),
      message: this.contactForm.message.trim(),
      submittedAt: new Date().toISOString()
    };

    this.storeContactMessage(payload);

    const subject = encodeURIComponent(`Portfolio inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
    );
    window.location.href = `mailto:bihagzach22@gmail.com?subject=${subject}&body=${body}`;

    this.contactLoading = false;
    this.contactStatus = 'success';
    this.contactForm = { name: '', email: '', message: '' };
    setTimeout(() => this.contactStatus = '', 6000);
  }

  private isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  private storeContactMessage(payload: Record<string, string>) {
    try {
      const existing = JSON.parse(localStorage.getItem(this.contactDbKey) || '[]') as Record<string, string>[];
      existing.unshift(payload);
      localStorage.setItem(this.contactDbKey, JSON.stringify(existing.slice(0, 25)));
    } catch {
      localStorage.setItem(this.contactDbKey, JSON.stringify([payload]));
    }
  }
}
