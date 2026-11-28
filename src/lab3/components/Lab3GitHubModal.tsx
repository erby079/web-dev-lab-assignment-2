import { useMemo, useState } from 'react';
import { Check, Copy, Download, FolderArchive, Terminal, X } from 'lucide-react';
import {
  downloadLab3RepoZip,
  downloadLab3TextFile,
  generateLab3PushScript,
  getLab3RepoFiles,
  type Lab3RepoConfig,
} from '../lab3RepoGenerator';

interface Lab3GitHubModalProps {
  isOpen: boolean;
  config: Lab3RepoConfig;
  onUpdateConfig: (patch: Partial<Lab3RepoConfig>) => void;
  onClose: () => void;
}

export function Lab3GitHubModal({
  isOpen,
  config,
  onUpdateConfig,
  onClose,
}: Lab3GitHubModalProps) {
  const [selectedPath, setSelectedPath] = useState<string>('index.html');
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [downloadingZip, setDownloadingZip] = useState<boolean>(false);

  const files = useMemo(() => getLab3RepoFiles(config), [config]);
  const pushScript = useMemo(() => generateLab3PushScript(config), [config]);

  if (!isOpen) return null;

  const previewTabs = files.filter(
    (f) =>
      f.path === 'index.html' ||
      f.path === 'style.css' ||
      f.path === 'README.md' ||
      f.path === 'images/profile-avatar.svg'
  );
  const activeFile =
    files.find((f) => f.path === selectedPath) ?? previewTabs[0];
  const repoUrl = `https://github.com/${config.githubUsername}/${config.repoName}`;
  const scriptFilename = `create_and_push_${config.repoName}.sh`;

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(pushScript);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      setCopiedScript(false);
    }
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      await downloadLab3RepoZip(config);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab3-github-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="lab3-github-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              Export &amp; Push Lab Assignment 3 to GitHub
            </h2>
            <p className="text-xs font-mono text-slate-500 mt-0.5">
              {repoUrl} · {files.length} pure HTML5/CSS3 files ready
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close GitHub export modal"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Repo Configuration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="lab3-student"
                className="block text-xs font-semibold text-slate-700"
              >
                Student Name
              </label>
              <input
                id="lab3-student"
                type="text"
                value={config.studentName}
                onChange={(e) => onUpdateConfig({ studentName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="lab3-user"
                className="block text-xs font-semibold text-slate-700"
              >
                GitHub Username
              </label>
              <input
                id="lab3-user"
                type="text"
                value={config.githubUsername}
                onChange={(e) =>
                  onUpdateConfig({ githubUsername: e.target.value.trim() })
                }
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="lab3-repo"
                className="block text-xs font-semibold text-slate-700"
              >
                Repository Name
              </label>
              <input
                id="lab3-repo"
                type="text"
                value={config.repoName}
                onChange={(e) =>
                  onUpdateConfig({ repoName: e.target.value.trim() })
                }
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          {/* Single-row primary actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadLab3TextFile(scriptFilename, pushScript)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Push Script (.sh)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={downloadingZip}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <FolderArchive className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{downloadingZip ? 'Packaging ZIP...' : 'Download ZIP'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyScript}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedScript ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{copiedScript ? 'Copied Script' : 'Copy Push Script'}</span>
            </button>
          </div>

          {/* Terminal Command Box */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Terminal className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span>Push index.html, style.css, images/, and README.md in one command</span>
            </div>
            <pre className="text-xs font-mono text-blue-300 overflow-x-auto">
              <code>{`bash ${scriptFilename}`}</code>
            </pre>
            <p className="text-xs text-slate-400">
              Or download the ZIP above and upload <code className="font-mono text-slate-200">index.html</code>,{' '}
              <code className="font-mono text-slate-200">style.css</code>,{' '}
              <code className="font-mono text-slate-200">images/</code>, and{' '}
              <code className="font-mono text-slate-200">README.md</code> directly on GitHub.
            </p>
          </div>

          {/* File Inspector */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 flex items-center justify-between gap-4 overflow-x-auto">
              <div
                className="flex items-center gap-1"
                role="tablist"
                aria-label="Lab 3 repository files"
              >
                {previewTabs.map((file) => {
                  const active = file.path === activeFile.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedPath(file.path)}
                      className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {file.path}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadLab3TextFile(
                    activeFile.path.split('/').pop() ?? activeFile.path,
                    activeFile.content
                  )
                }
                className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Download {activeFile.path.split('/').pop()}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-800 bg-white overflow-x-auto max-h-64 leading-relaxed">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
