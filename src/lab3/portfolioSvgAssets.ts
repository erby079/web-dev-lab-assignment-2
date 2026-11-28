export type PortfolioAssetKey =
  | 'profile-avatar'
  | 'project-foodie'
  | 'project-quizzer'
  | 'project-portfolio'
  | 'project-api';

export interface PortfolioSvgAsset {
  filename: string;
  alt: string;
  svg: string;
}

export const PORTFOLIO_SVG_ASSETS: Record<PortfolioAssetKey, PortfolioSvgAsset> = {
  'profile-avatar': {
    filename: 'images/profile-avatar.svg',
    alt: 'Editorial geometric portrait card for Bablu Kumar, Full Stack Developer',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 520" role="img" aria-label="Bablu Kumar Developer Portrait">
  <defs>
    <linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="640" height="520" rx="24" fill="url(#heroBg)"/>
  <g opacity="0.35" stroke="#93C5FD" stroke-width="1">
    <line x1="0" y1="80" x2="640" y2="80"/>
    <line x1="0" y1="160" x2="640" y2="160"/>
    <line x1="0" y1="240" x2="640" y2="240"/>
    <line x1="0" y1="320" x2="640" y2="320"/>
    <line x1="0" y1="400" x2="640" y2="400"/>
    <line x1="128" y1="0" x2="128" y2="520"/>
    <line x1="256" y1="0" x2="256" y2="520"/>
    <line x1="384" y1="0" x2="384" y2="520"/>
    <line x1="512" y1="0" x2="512" y2="520"/>
  </g>
  <circle cx="320" cy="245" r="165" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <path d="M188 395 C208 318, 432 318, 452 395 L452 430 L188 430 Z" fill="url(#shirtGrad)"/>
  <path d="M292 325 L320 360 L348 325 Z" fill="#EFF6FF"/>
  <rect x="296" y="274" width="48" height="56" rx="18" fill="#E6B89C"/>
  <ellipse cx="320" cy="212" rx="68" ry="78" fill="#F1C7A8"/>
  <path d="M250 198 C252 132, 388 128, 390 198 C374 166, 344 156, 316 158 C286 160, 264 176, 250 198 Z" fill="#0F172A"/>
  <circle cx="294" cy="214" r="5" fill="#0F172A"/>
  <circle cx="346" cy="214" r="5" fill="#0F172A"/>
  <rect x="276" y="200" width="36" height="26" rx="8" fill="none" stroke="#1E293B" stroke-width="3"/>
  <rect x="328" y="200" width="36" height="26" rx="8" fill="none" stroke="#1E293B" stroke-width="3"/>
  <line x1="312" y1="212" x2="328" y2="212" stroke="#1E293B" stroke-width="3"/>
  <path d="M300 250 Q320 264 340 250" fill="none" stroke="#7C4A33" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="44" y="38" width="166" height="44" rx="10" fill="#0F172A"/>
  <text x="62" y="65" fill="#93C5FD" font-family="monospace" font-size="14" font-weight="600">&lt;Portfolio /&gt;</text>
  <rect x="434" y="428" width="168" height="54" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="452" y="451" fill="#0F172A" font-family="sans-serif" font-size="13" font-weight="700">Bablu Kumar</text>
  <text x="452" y="470" fill="#475569" font-family="monospace" font-size="11">Roll 2601730322</text>
</svg>`,
  },
  'project-foodie': {
    filename: 'images/project-foodie.svg',
    alt: 'Foodie responsive food delivery interface preview',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" role="img" aria-label="Foodie Food Delivery Preview">
  <rect width="600" height="360" fill="#FFF4F2"/>
  <rect x="28" y="26" width="544" height="308" rx="14" fill="#FFFFFF" stroke="#FECACA" stroke-width="1.5"/>
  <rect x="28" y="26" width="544" height="42" rx="14" fill="#FFFFFF"/>
  <text x="52" y="53" fill="#E5483F" font-family="sans-serif" font-size="17" font-weight="800">Foodie</text>
  <rect x="470" y="37" width="76" height="22" rx="6" fill="#E5483F"/>
  <rect x="52" y="88" width="240" height="18" rx="4" fill="#18181B"/>
  <rect x="52" y="116" width="196" height="10" rx="3" fill="#71717A"/>
  <rect x="52" y="140" width="96" height="28" rx="6" fill="#E5483F"/>
  <rect x="336" y="84" width="210" height="114" rx="12" fill="#18181B"/>
  <circle cx="441" cy="141" r="40" fill="#F97316"/>
  <circle cx="441" cy="141" r="28" fill="#FDE047"/>
  <rect x="52" y="220" width="154" height="90" rx="10" fill="#F8FAFC" stroke="#E4E4E7"/>
  <rect x="223" y="220" width="154" height="90" rx="10" fill="#F8FAFC" stroke="#E4E4E7"/>
  <rect x="394" y="220" width="152" height="90" rx="10" fill="#F8FAFC" stroke="#E4E4E7"/>
</svg>`,
  },
  'project-quizzer': {
    filename: 'images/project-quizzer.svg',
    alt: 'Prompt Quizzer browser console game preview',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" role="img" aria-label="Prompt Quizzer Console Preview">
  <rect width="600" height="360" fill="#EFF6FF"/>
  <rect x="32" y="28" width="536" height="304" rx="14" fill="#0F172A"/>
  <rect x="32" y="28" width="536" height="38" rx="14" fill="#1E293B"/>
  <text x="54" y="52" fill="#93C5FD" font-family="monospace" font-size="13">DevTools Console · quiz.js</text>
  <rect x="58" y="88" width="484" height="128" rx="10" fill="#FFFFFF"/>
  <text x="78" y="114" fill="#64748B" font-family="monospace" font-size="11">Browser prompt() · Question 1 of 8</text>
  <text x="78" y="142" fill="#0F172A" font-family="sans-serif" font-size="15" font-weight="700">What does HTML stand for?</text>
  <rect x="78" y="158" width="444" height="34" rx="6" fill="#F8FAFC" stroke="#2563EB" stroke-width="2"/>
  <text x="58" y="252" fill="#60A5FA" font-family="monospace" font-size="12">&gt; runQuiz()</text>
  <text x="58" y="276" fill="#34D399" font-family="monospace" font-size="12">Q1: Correct ("hypertext markup language") | score = 1</text>
  <text x="58" y="300" fill="#FBBF24" font-family="monospace" font-size="12">=== Final Score: 8 / 8 (Best: 8) ===</text>
</svg>`,
  },
  'project-portfolio': {
    filename: 'images/project-portfolio.svg',
    alt: 'DeveloperPortfolio editorial responsive showcase preview',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" role="img" aria-label="DeveloperPortfolio Preview">
  <rect width="600" height="360" fill="#F1F5F9"/>
  <rect x="30" y="26" width="540" height="308" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="54" y="48" width="120" height="14" rx="4" fill="#1D4ED8"/>
  <rect x="54" y="80" width="290" height="22" rx="4" fill="#0F172A"/>
  <rect x="54" y="114" width="240" height="10" rx="3" fill="#64748B"/>
  <rect x="54" y="150" width="150" height="156" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
  <rect x="224" y="150" width="150" height="156" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
  <rect x="394" y="150" width="150" height="156" rx="10" fill="#EFF6FF" stroke="#BFDBFE"/>
  <rect x="72" y="172" width="84" height="12" rx="3" fill="#0F172A"/>
  <rect x="242" y="172" width="94" height="12" rx="3" fill="#0F172A"/>
  <rect x="412" y="172" width="90" height="12" rx="3" fill="#1D4ED8"/>
</svg>`,
  },
  'project-api': {
    filename: 'images/project-api.svg',
    alt: 'Linux CLI and REST API automation workflow preview',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" role="img" aria-label="Systems Toolkit Preview">
  <rect width="600" height="360" fill="#F8FAFC"/>
  <rect x="34" y="30" width="532" height="300" rx="14" fill="#0F172A"/>
  <text x="60" y="72" fill="#38BDF8" font-family="monospace" font-size="13">$ ./deploy_check.sh --env production</text>
  <text x="60" y="106" fill="#94A3B8" font-family="monospace" font-size="12">[1/3] Checking git working tree... clean</text>
  <text x="60" y="136" fill="#94A3B8" font-family="monospace" font-size="12">[2/3] Validating HTTP 200 /api/health... ok (18ms)</text>
  <text x="60" y="166" fill="#34D399" font-family="monospace" font-size="12">[3/3] Build verified · 0 warnings</text>
  <rect x="60" y="200" width="480" height="94" rx="10" fill="#1E293B"/>
  <text x="80" y="232" fill="#E2E8F0" font-family="monospace" font-size="12">{"status":"healthy","branch":"main","checks":5}</text>
  <text x="80" y="264" fill="#60A5FA" font-family="monospace" font-size="12">Ready to push to GitHub Pages</text>
</svg>`,
  },
};

export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
