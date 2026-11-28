import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_PROJECTS,
  evaluateLab3Rubric,
  filterPortfolioProjects,
  validateContactMessage,
} from './portfolioData';
import {
  DEFAULT_LAB3_REPO_CONFIG,
  generateLab3Css,
  generateLab3Html,
  generateLab3PushScript,
  generateLab3Readme,
} from './lab3RepoGenerator';
import { PORTFOLIO_SVG_ASSETS, type PortfolioAssetKey } from './portfolioSvgAssets';

test('filterPortfolioProjects returns all or filtered category items cleanly', () => {
  assert.equal(filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All').length, PORTFOLIO_PROJECTS.length);
  const frontend = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Frontend');
  assert.ok(frontend.length >= 1);
  assert.ok(frontend.every((p) => p.category === 'Frontend'));
});

test('validateContactMessage rejects empty/invalid inputs and accepts valid submissions', () => {
  assert.equal(validateContactMessage({ name: 'A', email: 'a@b.com', message: 'Long enough text' }).valid, false);
  assert.equal(validateContactMessage({ name: 'Bablu', email: 'not-an-email', message: 'Long enough text' }).valid, false);
  assert.equal(validateContactMessage({ name: 'Bablu', email: 'erby079@gmail.com', message: 'Short' }).valid, false);
  assert.equal(
    validateContactMessage({
      name: 'Bablu Kumar',
      email: 'erby079@gmail.com',
      message: 'Let us collaborate on a responsive web app.',
    }).valid,
    true
  );
});

test('generated HTML, CSS, and README satisfy all 5 Lab Assignment 3 rubric criteria', () => {
  const html = generateLab3Html(DEFAULT_LAB3_REPO_CONFIG);
  const css = generateLab3Css();
  const readme = generateLab3Readme(DEFAULT_LAB3_REPO_CONFIG);

  const rubric = evaluateLab3Rubric(html, css, readme);
  assert.equal(rubric.length, 5);
  for (const item of rubric) {
    assert.equal(item.passed, true, `Rubric failed: ${item.criterion}`);
  }

  assert.match(html, /Full Stack Developer/);
  assert.match(readme, /https:\/\/github\.com\/erby079\/web-dev-assignment-lab-3/);
  assert.match(readme, /390px/);
  assert.match(readme, /768px/);
  assert.match(readme, /1440px/);
});

test('generated push script targets erby079/web-dev-assignment-lab-3 and includes all files', () => {
  const script = generateLab3PushScript(DEFAULT_LAB3_REPO_CONFIG);
  assert.match(script, /https:\/\/github\.com\/erby079\/web-dev-assignment-lab-3\.git/);
  assert.match(script, /index\.html/);
  assert.match(script, /style\.css/);
  assert.match(script, /README\.md/);
});

test('all SVG illustrations are well-formed with zero duplicate attributes', () => {
  const keys = Object.keys(PORTFOLIO_SVG_ASSETS) as PortfolioAssetKey[];
  for (const key of keys) {
    const svg = PORTFOLIO_SVG_ASSETS[key].svg;
    assert.ok(svg.startsWith('<svg') && svg.trim().endsWith('</svg>'), `${key} invalid svg tags`);
    const tagMatches = svg.matchAll(/<([a-zA-Z][\w:-]*)\s+([^>]+)>/g);
    for (const match of tagMatches) {
      const attrs = match[2];
      const names = new Set<string>();
      for (const attr of attrs.matchAll(/([a-zA-Z_:][\w:.-]*)\s*=/g)) {
        const name = attr[1];
        assert.equal(
          names.has(name),
          false,
          `Duplicate SVG attribute "${name}" in ${key}`
        );
        names.add(name);
      }
    }
  }
});
