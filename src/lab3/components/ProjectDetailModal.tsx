import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../portfolioData';
import { PORTFOLIO_SVG_ASSETS, svgToDataUri } from '../portfolioSvgAssets';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const asset = PORTFOLIO_SVG_ASSETS[project.imageKey];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500">
              {project.category} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src={svgToDataUri(asset.svg)}
              alt={asset.alt}
              className="w-full h-auto block"
            />
          </div>

          <div className="space-y-2.5">
            <p className="text-sm text-slate-700 leading-relaxed">
              {project.details}
            </p>
            <p className="text-xs font-mono text-slate-600 pt-1">
              {project.stack}
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-200">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
            >
              <span>Open GitHub Repository</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
