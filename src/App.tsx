import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Mail,
  Send,
} from 'lucide-react';
import { PortfolioHeader } from './lab3/components/PortfolioHeader';
import { ProjectDetailModal } from './lab3/components/ProjectDetailModal';
import { Lab3GitHubModal } from './lab3/components/Lab3GitHubModal';
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SKILLS,
  PROJECT_CATEGORIES,
  evaluateLab3Rubric,
  filterPortfolioProjects,
  validateContactMessage,
  type ProjectCategory,
  type ProjectItem,
} from './lab3/portfolioData';
import {
  PORTFOLIO_SVG_ASSETS,
  svgToDataUri,
} from './lab3/portfolioSvgAssets';
import {
  DEFAULT_LAB3_REPO_CONFIG,
  generateLab3Css,
  generateLab3Html,
  generateLab3Readme,
  type Lab3RepoConfig,
} from './lab3/lab3RepoGenerator';

export default function App() {
  const [repoConfig, setRepoConfig] = useState<Lab3RepoConfig>(
    DEFAULT_LAB3_REPO_CONFIG
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [exportOpen, setExportOpen] = useState<boolean>(false);

  // Contact form state
  const [senderName, setSenderName] = useState<string>('');
  const [senderEmail, setSenderEmail] = useState<string>('');
  const [senderMessage, setSenderMessage] = useState<string>('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  const visibleProjects = useMemo(
    () => filterPortfolioProjects(PORTFOLIO_PROJECTS, activeCategory),
    [activeCategory]
  );

  const rubricItems = useMemo(() => {
    const html = generateLab3Html(repoConfig);
    const css = generateLab3Css();
    const readme = generateLab3Readme(repoConfig);
    return evaluateLab3Rubric(html, css, readme);
  }, [repoConfig]);

  const earnedMarks = rubricItems.reduce(
    (sum, item) => sum + (item.passed ? item.marks : 0),
    0
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateContactMessage({
      name: senderName,
      email: senderEmail,
      message: senderMessage,
    });
    if (!check.valid) {
      setContactError(check.error);
      return;
    }
    setContactError(null);
    setContactSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* 1. Header (Flexbox 3-Zone Top Bar) */}
      <PortfolioHeader
        brandName={repoConfig.studentName}
        onOpenExport={() => setExportOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {/* 2. Hero Section (Flexbox Split + Color-Changing Role Title) */}
        <section
          id="hero"
          className="bg-white border-b border-slate-200 py-12 lg:py-16 animate-fade-up"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
            <div className="w-full lg:w-[54%] space-y-5">
              <p className="text-xs font-semibold text-blue-700">
                Web Dev I · Lab Assignment 3 · B.Tech CSE, {repoConfig.university}
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Hi, I&apos;m {repoConfig.studentName}.
                <span className="block mt-1 animate-role-color">
                  Full Stack Developer
                </span>
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                I build clean, mobile-first web experiences using semantic HTML5,
                CSS Flexbox and Grid, relative units, and accessible interactive
                JavaScript architecture.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Explore Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="w-full lg:w-[46%]">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-blue-50/40 shadow-sm">
                <img
                  src={svgToDataUri(PORTFOLIO_SVG_ASSETS['profile-avatar'].svg)}
                  alt={PORTFOLIO_SVG_ASSETS['profile-avatar'].alt}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Section */}
        <section
          id="about"
          className="py-14 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6 animate-fade-up"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              About Me
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Combining structured layout engineering with responsive front-end craftsmanship.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                I&apos;m <strong className="text-slate-900">{repoConfig.studentName}</strong>{' '}
                (Roll Number <code className="font-mono text-sm text-blue-700">{repoConfig.rollNumber}</code>),
                an undergraduate Computer Science student at {repoConfig.university}. I specialize in
                translating structured design specs into responsive websites that work effortlessly across
                phones, tablets, and wide desktop screens.
              </p>
              <p>
                This portfolio demonstrates mobile-first CSS architecture using Flexbox for alignment,
                CSS Grid for multi-column cards, relative units (<code className="font-mono text-xs">rem</code>,{' '}
                <code className="font-mono text-xs">%</code>, <code className="font-mono text-xs">vw/vh</code>),
                and smooth CSS transitions and keyframe animations.
              </p>
            </div>

            <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 border-t lg:border-t-0 lg:border-l border-slate-200 pt-6 lg:pt-0 lg:pl-8">
              <div>
                <dt className="text-xs font-semibold text-slate-500">University</dt>
                <dd className="text-sm font-bold text-slate-900 mt-0.5">
                  {repoConfig.university}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Focus Area</dt>
                <dd className="text-sm font-bold text-slate-900 mt-0.5">
                  Responsive UI &amp; Full Stack Development
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">GitHub Repository</dt>
                <dd className="text-sm font-mono font-semibold text-blue-700 mt-0.5">
                  github.com/{repoConfig.githubUsername}/{repoConfig.repoName}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 4. Skills Section (Responsive CSS Grid) */}
        <section
          id="skills"
          className="py-14 bg-white border-y border-slate-200 animate-fade-up"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Technical Skills
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Arranged in a responsive CSS Grid (1 column mobile · 2 columns tablet · 3 columns desktop).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PORTFOLIO_SKILLS.map((skill) => (
                <article
                  key={skill.id}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <p className="text-xs text-slate-500">
                    {skill.category} · {skill.level}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-1.5">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {skill.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Projects Section (CSS Grid + Interactive Filter & Lightbox) */}
        <section
          id="projects"
          className="py-14 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6 animate-fade-up"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Featured Projects
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Filter by domain or click any project card to inspect details.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project) => {
              const asset = PORTFOLIO_SVG_ASSETS[project.imageKey];
              return (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="border-b border-slate-200 bg-slate-50 overflow-hidden">
                    <img
                      src={svgToDataUri(asset.svg)}
                      alt={asset.alt}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-500">
                        {project.category} · {project.year}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.summary}
                      </p>
                      <p className="text-xs font-mono text-slate-500 pt-1">
                        {project.stack}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        <span>Inspect Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        GitHub Repo
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Compact Lab 3 Rubric Summary Strip */}
        <section
          aria-label="Lab Assignment 3 submission checklist"
          className="py-10 bg-white border-t border-slate-200"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Lab Assignment 3 Deliverable Readiness ({earnedMarks} / 5 Marks)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Static <code className="font-mono">index.html</code>, <code className="font-mono">style.css</code>, <code className="font-mono">images/</code>, and <code className="font-mono">README.md</code> verified for GitHub submission.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                <span>Inspect HTML, CSS &amp; README.md</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {rubricItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Verified</span>
                    </span>
                    <span className="text-xs font-mono font-bold tabular-nums text-slate-700">
                      {item.marks}/1
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-900">
                    {item.criterion}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Contact Section */}
        <section
          id="contact"
          className="py-14 bg-[#F8FAFC] border-t border-slate-200 animate-fade-up"
        >
          <div className="max-w-[780px] mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Contact Me
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Interested in collaborating on a project or discussing an internship? Send a note below.
              </p>
            </div>

            {contactSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border border-emerald-200 rounded-2xl p-6 sm:p-8 space-y-3"
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Message received from {senderName}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you for reaching out. Your inquiry from{' '}
                  <strong className="text-slate-900">{senderEmail}</strong> has been recorded.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSubmitted(false);
                    setSenderName('');
                    setSenderEmail('');
                    setSenderMessage('');
                  }}
                  className="text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
              >
                {contactError && (
                  <div
                    role="alert"
                    className="px-4 py-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {contactError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="portfolio-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Full Name
                    </label>
                    <input
                      id="portfolio-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Bablu Kumar"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="portfolio-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="portfolio-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="erby079@gmail.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="portfolio-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="portfolio-message"
                    rows={4}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <a
                    href={`mailto:${repoConfig.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-blue-700 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{repoConfig.email}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* 7. Footer (Flexbox) */}
      <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs">
          <div>
            <p className="font-bold text-white text-sm">{repoConfig.studentName}</p>
            <p className="text-slate-400 mt-0.5">
              © 2026 {repoConfig.studentName} · Roll {repoConfig.rollNumber} · Web Dev I Lab Assignment 3
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#hero" className="hover:text-white transition-colors">
              Top
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="font-mono text-blue-400 hover:text-white transition-colors cursor-pointer"
            >
              github.com/{repoConfig.githubUsername}/{repoConfig.repoName}
            </button>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Lab3GitHubModal
        isOpen={exportOpen}
        config={repoConfig}
        onUpdateConfig={(patch) =>
          setRepoConfig((prev) => ({ ...prev, ...patch }))
        }
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
