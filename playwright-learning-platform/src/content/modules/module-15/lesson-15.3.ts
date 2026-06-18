import type { Lesson } from "../../../renderer/types";
export const lesson15_3: Lesson = {
  id: "15.3", moduleId: 15, title: "Complete Project Setup z CI/CD", duration: "180 min",
  description: "Repo setup, CI/CD, quality gates, conventional commits, conventions, documentation", order: 3, difficulty: "expert",
  tags: ["project-setup","CI/CD","quality-gates","conventional-commits","documentation"],
  content: {
    objective: `Po lekcji: zakladasz repo, konfigurujesz CI/CD, quality gates, conventional commits, dokumentacje, monitoring.`,
    theory: `# 15.3: Complete Project Setup z CI/CD i Best Practices

## Git repository setup

\`\`\`bash
git init
echo "node_modules/\ndist/\n.env\n.DS_Store" > .gitignore
echo "* text=auto" > .gitattributes
npm init -y
npm install -D @playwright/test typescript eslint prettier husky lint-staged
\`\`\`

## Conventional commits

\`\`\`bash
npm install -D @commitlint/cli @commitlint/config-conventional
echo "module.exports = { extends: ['@commitlint/config-conventional'] };" > commitlint.config.js
npx husky add .husky/commit-msg 'npx --no -- commitlint --edit $1'
\`\`\`

## Complete CI/CD (GitHub Actions)

\`\`\`yaml
name: Playwright Tests
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
  schedule: [{ cron: '0 3 * * *' }]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npx eslint . && npx prettier --check .

  test:
    needs: [lint]
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
        browser: [chromium, firefox]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npx playwright install --with-deps \${{ matrix.browser }}
      - run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }} --project=\${{ matrix.browser }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: blob-\${{ matrix.browser }}-\${{ matrix.shardIndex }}
          path: blob-report/

  merge-reports:
    if: always()
    needs: [test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with: { path: all-blobs, pattern: 'blob-*', merge-multiple: true }
      - run: npx playwright merge-reports --reporter=html ./all-blobs
      - uses: actions/upload-artifact@v4
        with: { name: html-report, path: playwright-report }

  notify:
    if: failure()
    needs: [merge-reports]
    runs-on: ubuntu-latest
    steps:
      - uses: slackapi/slack-github-action@v1
        with: { payload: '{"text":"Tests FAILED"}' }
        env: { SLACK_WEBHOOK_URL: '\${{ secrets.SLACK_WEBHOOK }}' }
\`\`\`

## Quality gates

\`\`\`bash
# Gate: success rate > 95%
PASSED=$(grep -c 'passed' results.json)
TOTAL=$(grep -c '"status"' results.json)
SUCCESS_RATE=$((PASSED * 100 / TOTAL))
if [ $SUCCESS_RATE -lt 95 ]; then
  echo "Quality gate FAILED: $SUCCESS_RATE% < 95%"
  exit 1
fi
echo "Quality gate PASSED: $SUCCESS_RATE%"
\`\`\`

## Project structure checklist

- [ ] playwright.config.ts (base + env variants)
- [ ] tsconfig.json (strict mode)
- [ ] .eslintrc.json (plugin-playwright)
- [ ] .prettierrc
- [ ] .husky/pre-commit (lint-staged)
- [ ] commitlint.config.js
- [ ] .github/workflows/ci.yml
- [ ] .github/CODEOWNERS
- [ ] .github/PULL_REQUEST_TEMPLATE.md
- [ ] README.md (setup, running, architecture)
- [ ] CONTRIBUTING.md
- [ ] CHANGELOG.md
- [ ] SECURITY.md
- [ ] .env.example
- [ ] .gitignore`,
    codeExamples: [`// Quality gate check
const results = JSON.parse(fs.readFileSync("results.json","utf8"));
const passed = results.suites.flatMap(s=>s.specs).filter(t=>t.ok).length;
const total = results.suites.flatMap(s=>s.specs).length;
const rate = (passed/total*100).toFixed(1);
if (rate < 95) { console.error("Gate FAILED: "+rate+"%"); process.exit(1); }
console.log("Gate PASSED: "+rate+"%");`],
    exercises: [{id:"ex-15-3-1",title:"Repo setup",description:"git init + config."},{id:"ex-15-3-2",title:"CI/CD",description:"GitHub Actions."},{id:"ex-15-3-3",title:"Quality gates",description:"Success>95%."},{id:"ex-15-3-4",title:"Conventions",description:"Commits+PRs."},{id:"ex-15-3-5",title:"Documentation",description:"Full set."},{id:"ex-15-3-6",title:"Secrets",description:"GitHub Secrets."}],
    quiz: [{id:"q15-3-1",question:"Conventional commits?",options:["Nic","feat/fix/docs standard","Nowy","Plugin"],correctAnswer:1},{id:"q15-3-2",question:"Quality gates?",options:["Nic","Kryteria przejscia","Nowy","Plugin"],correctAnswer:1},{id:"q15-3-3",question:"Dependabot?",options:["Nic","Auto-update zaleznosci","Nowy","Plugin"],correctAnswer:1},{id:"q15-3-4",question:"Semantic versioning?",options:["Nic","MAJOR.MINOR.PATCH","Nowy","Plugin"],correctAnswer:1}],
    references: [{title:"Conventional Commits",url:"https://www.conventionalcommits.org/"},{title:"GitHub Actions",url:"https://docs.github.com/en/actions"}],
    tipsAndTricks: ["Quality gates = confidence.","Conventional commits = auto changelog.","Dependabot/Renovate for security updates.","Comprehensive README = faster onboarding."],
    commonMistakes: [{mistake:"No quality gates",solution:"Broken code slips through."},{mistake:"Missing .gitignore",solution:"node_modules in repo."}],
  },
};
