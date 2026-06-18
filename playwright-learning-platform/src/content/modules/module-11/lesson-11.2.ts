import type { Lesson } from "../../../renderer/types";
export const lesson11_2: Lesson = {
  id: "11.2", moduleId: 11, title: "GitLab CI/CD Integration", duration: "90 min",
  description: ".gitlab-ci.yml, stages, cache, parallel, artifacts, GitLab Pages, MR pipelines", order: 2, difficulty: "advanced", tags: ["GitLab","CI/CD","stages","parallel","artifacts","pages","cache"],
  content: {
    objective: `Po lekcji: tworzysz .gitlab-ci.yml z stages, cache, parallel execution, artifacts, JUnit reports, GitLab Pages hosting.`,
    theory: `# 11.2: GitLab CI/CD Integration

## Dlaczego GitLab CI?

GitLab ma wbudowany CI/CD bez potrzeby zewnętrznych narzędzi. \`parallel\` pozwala na natywne shardowanie, \`needs\` tworzy DAG (Directed Acyclic Graph) dla optymalnej kolejności jobów, a GitLab Pages hostuje raporty HTML za darmo.

## .gitlab-ci.yml — struktura

\`\`\`yaml
stages:
  - install
  - test
  - report

cache:
  key: $CI_COMMIT_REF_SLUG
  paths:
    - node_modules/
    - pw-browsers/

install:
  stage: install
  image: node:20
  script:
    - npm ci
    - npx playwright install --with-deps chromium
  artifacts:
    paths: [node_modules/, pw-browsers/]

test:
  stage: test
  image: mcr.microsoft.com/playwright:v1.60.0-focal
  needs: [install]          # DAG — czeka na install
  parallel: 4               # 4 równoległe joby!
  script:
    - npx playwright test --shard=$CI_NODE_INDEX/$CI_NODE_TOTAL
  artifacts:
    when: always
    paths: [playwright-report/]
    reports:
      junit: junit.xml      # Automatyczne test results w MR!

pages:
  stage: report
  needs: [test]
  script:
    - npx playwright merge-reports --reporter=html ./blob-reports
    - mv playwright-report public
  artifacts:
    paths: [public]
  only: [main]              # Tylko na main branchu
\`\`\`

## Kluczowe elementy

- **stages**: install → test → report (sekwencyjne etapy)
- **parallel: 4**: 4 równoległe joby, \`$CI_NODE_INDEX/$CI_NODE_TOTAL\` do shardingu
- **needs**: DAG — report nie czeka na wszystkie testy, tylko na ich zakończenie
- **artifacts:reports:junit**: Automatyczne wykrywanie wyników w Merge Request
- **pages**: Raport HTML dostępny pod \`https://<grupa>.gitlab.io/<projekt>/\`

## Merge Request pipelines

\`\`\`yaml
test:
  rules:
    - if: $CI_PIPELINE_SOURCE == 'merge_request_event'  # tylko na MR
    - if: $CI_COMMIT_BRANCH == 'main'                   # lub na main
\`\`\`

## Cache vs Artifacts

- **cache**: dla zależności (node_modules, browsers) — współdzielone między jobami
- **artifacts**: dla wyników (reports, screenshots) — przekazywane między stages`,
    codeExamples: [`stages: [install, test, report]
test:
  stage: test
  image: mcr.microsoft.com/playwright:v1.60.0-focal
  parallel: 4
  needs: [install]
  script:
    - npx playwright test --shard=$CI_NODE_INDEX/$CI_NODE_TOTAL
  artifacts:
    when: always
    reports:
      junit: junit.xml`], exercises: [{ id: "ex-11-2-1", title: "Basic pipeline", description: "Stwórz .gitlab-ci.yml z stages." },{ id: "ex-11-2-2", title: "Parallel execution", description: "Skonfiguruj parallel: 4." },{ id: "ex-11-2-3", title: "JUnit reports", description: "Dodaj artifacts:reports:junit." },{ id: "ex-11-2-4", title: "GitLab Pages", description: "Hostuj raport HTML." },{ id: "ex-11-2-5", title: "MR pipeline", description: "Dodaj rules dla merge_request_event." },{ id: "ex-11-2-6", title: "Cache", description: "Skonfiguruj cache dla node_modules." }], quiz: [{ id: "q11-2-1", question: "GitLab stages?", options: ["Nic", "Sekwencyjne etapy pipeline (install, test, report)", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-2-2", question: "parallel keyword?", options: ["Nic", "Uruchamia N równoległych jobów z $CI_NODE_INDEX", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-2-3", question: "needs?", options: ["Nic", "Job dependency — DAG zamiast sekwencyjnych stages", "Nowy", "Plugin"], correctAnswer: 1 },{ id: "q11-2-4", question: "GitLab Pages?", options: ["Nic", "Darmowy hosting statycznych stron — idealny dla HTML raportów", "Nowy", "Plugin"], correctAnswer: 1 }],
    references: [{ title: "GitLab CI Docs", url: "https://docs.gitlab.com/ee/ci/" },{ title: "Playwright CI Guide", url: "https://playwright.dev/docs/ci" }], tipsAndTricks: ["💡 parallel + $CI_NODE_INDEX to natywny sharding w GitLab.","💡 needs tworzy DAG — szybsze niż sekwencyjne stages.","💡 GitLab Pages za darmo hostuje raporty HTML.","💡 artifacts:reports:junit automatycznie pokazuje wyniki w MR."], commonMistakes: [{ mistake: "Brak cache", solution: "Wolne runy — zawsze cacheuj node_modules." },{ mistake: "Brak artifacts przy fail", solution: "when: always — raport potrzebny nawet gdy testy failną." }],
  },
};
