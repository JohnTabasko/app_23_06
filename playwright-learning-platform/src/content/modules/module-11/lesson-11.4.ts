import type { Lesson } from "../../../renderer/types";
export const lesson11_4: Lesson = {
  id: "11.4", moduleId: 11, title: "Azure DevOps i inne platformy CI/CD", duration: "90 min",
  description: "Azure Pipelines, CircleCI, Bitbucket, GitLab CI, Jenkins, cloud testing BrowserStack, SauceLabs, matrix strategy, parallelism, cross-browser cloud",
  order: 4, difficulty: "advanced",
  tags: ["Azure-DevOps","CircleCI","Bitbucket","cloud-testing","BrowserStack","SauceLabs","GitLab-CI","Jenkins"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Tworzysz pelna konfiguracje Azure Pipelines z stages, jobs i matrix strategy
- Konfigurujesz CircleCI z parallelism i shardingiem
- Tworzysz Bitbucket Pipelines z parallel steps
- Integrujesz cloud testing: BrowserStack i SauceLabs
- Rozumiesz roznice miedzy platformami i wybierasz odpowiednia dla projektu
- Znasz GitLab CI i Jenkins jako alternatywy`,
    theory: `# 11.4: Azure DevOps i inne platformy CI/CD

## Dlaczego Azure DevOps?

GitHub Actions dominuje w open-source, ale w enterprise korporacjach czesto spotkasz Azure DevOps, GitLab CI, Bitbucket Pipelines czy Jenkins. Znajomosc roznych platform to kluczowa umiejetnosc full-stack testera.

**Kiedy ktora platforma?**
| Platforma | Dla kogo | Wyrozniajaca cecha |
|-----------|----------|-------------------|
| GitHub Actions | Open-source, startupy | Najlepsza integracja z GitHub |
| Azure DevOps | Enterprise Microsoft | Matrix strategy, test plans |
| GitLab CI | Enterprise gitlab | Auto DevOps, wbudowane security |
| CircleCI | Mid-size firmy | Parallelism za 1 klik |
| Bitbucket | Atlassian stack | Integracja Jira + CI |
| Jenkins | Legacy enterprise | Pelna kontrola, dowolny plugin |

## Azure Pipelines - od zera do bohatera

### Podstawowa konfiguracja
\`\`\`yaml
# azure-pipelines.yml
trigger:
  branches:
    include: [main, develop]
  paths:
    include: [tests/**, src/pom/**]

pool:
  vmImage: ubuntu-latest

stages:
  - stage: Install
    jobs:
      - job: Dependencies
        steps:
          - task: NodeTool@0
            inputs: { versionSpec: "20.x" }
          - script: npm ci
          - script: npx playwright install --with-deps

  - stage: Test
    dependsOn: Install
    jobs:
      - job: Playwright
        strategy:
          matrix:
            chromium:
              browser: chromium
              project: chromium
            firefox:
              browser: firefox
              project: firefox
            webkit:
              browser: webkit
              project: webkit
        steps:
          - script: npx playwright test --project=$(project)
            displayName: "Test $(browser)"
          - task: PublishTestResults@2
            condition: always()
            inputs:
              testResultsFormat: JUnit
              testResultsFiles: junit.xml
\`\`\`

**Kluczowe koncepty Azure Pipelines:**
- **Stages**: Fazy pipeline (Install, Test, Deploy)
- **Jobs**: Zbiory krokow wykonywane na tym samym agencie
- **Strategy/Matrix**: Rownolegle uruchamianie na wielu konfiguracjach
- **dependsOn**: Kontrola kole jnosci miedzy stages
- **condition: always()**: Wykonaj nawet jesli testy failuja (zeby opublikowac wyniki)

## CircleCI - parallelism i orb

**Dlaczego CircleCI?** Najlepsze wsparcie dla rownoleglego uruchamiania testow. \`parallelism: 4\` i CircleCI automatycznie dzieli testy na 4 maszyny.

\`\`\`yaml
# .circleci/config.yml
version: 2.1
orbs:
  playwright: saucelabs/playwright-docker@1.2.1

jobs:
  test:
    executor:
      name: playwright/playwright-focal
      browser: chrome
    parallelism: 4
    steps:
      - checkout
      - run:
          command: |
            npx playwright test \
              --shard=$(circleci node index)/$(circleci node total)
      - store_test_results:
          path: junit.xml

workflows:
  test-workflow:
    jobs:
      - test
\`\`\`

**Kluczowe:** \`--shard=$(circleci node index)/$(circleci node total)\` - CircleCI automatycznie ustawia te zmienne dla kazdego workera rownoleglego.

## Bitbucket Pipelines

\`\`\`yaml
# bitbucket-pipelines.yml
image: mcr.microsoft.com/playwright:v1.60.0-focal

pipelines:
  pull-requests:
    "**":
      - parallel:
          - step:
              name: Chromium
              script:
                - npx playwright test --project=chromium
          - step:
              name: Firefox
              script:
                - npx playwright test --project=firefox
\`\`\`

## Cloud Testing - testy na prawdziwych urzadzeniach

**Dlaczego cloud testing?** Lokalnie masz 1-2 przegladarki. W chmurze masz dostep do setek kombinacji: przegladarka + OS + urzadzenie. Testy mobilne na prawdziwych iPhone i Android.

### BrowserStack integration
\`\`\`typescript
// playwright.config.ts
export default defineConfig({
  projects: [
    {
      name: "chrome@latest:Windows 11",
      use: {
        connectOptions: {
          wsEndpoint: "wss://cdp.browserstack.com/pw?token=" + process.env.BROWSERSTACK_TOKEN,
        },
        capabilities: {
          "browser": "chrome",
          "browser_version": "latest",
          "os": "Windows",
          "os_version": "11",
        },
      },
    },
  ],
});
\`\`\`

### SauceLabs integration
\`\`\`typescript
{
  name: "sauce",
  use: {
    connectOptions: {
      wsEndpoint: "wss://ondemand.us-west-1.saucelabs.com/playwright?token=" + process.env.SAUCE_TOKEN,
    },
  },
}
\`\`\`

## Porownanie platform - wybierz madrze

| Platforma | Sharding | Cloud Testing | Koszt | Krzywa uczenia |
|-----------|----------|--------------|-------|---------------|
| GitHub Actions | matrix strategy | BrowserStack | $-$$ | Niska |
| Azure DevOps | matrix strategy | BrowserStack | $$ | Srednia |
| CircleCI | parallelism | SauceLabs | $$ | Niska |
| GitLab CI | parallel | Nie natywnie | $-$$ | Srednia |
| Bitbucket | parallel steps | Nie natywnie | $ | Niska |
| Jenkins | parallel | Plugin | Free* | Wysoka |

*Jenkins: darmowy, ale koszt utrzymania wlasnego serwera

## Podsumowanie

Nie ma jednej "najlepszej" platformy CI/CD. Wybierz dopasowana do stacku firmy. GitHub Actions dla open-source, Azure DevOps dla Microsoft enterprise, CircleCI dla najprostszego parallelism. Cloud testing (BrowserStack/SauceLabs) jest konieczny dla powaznego cross-browser testowania. Lokalnie nie przetestujesz wszystkich kombinacji.`,
    codeExamples: [
      `// Azure Pipelines - matrix strategy
strategy:
  matrix:
    chromium: { browser: chromium }
    firefox: { browser: firefox }
steps:
  - script: npx playwright test --project=$(browser)
  - task: PublishTestResults@2
    condition: always()
    inputs: { testResultsFormat: JUnit, testResultsFiles: junit.xml }`,
      `// CircleCI - parallelism
parallelism: 4
steps:
  - run: npx playwright test --shard=$(circleci node index)/$(circleci node total)`,
      `// BrowserStack integration
{
  name: "chrome:Windows 11",
  use: {
    connectOptions: {
      wsEndpoint: "wss://cdp.browserstack.com/pw?token=" + process.env.BROWSERSTACK_TOKEN,
    },
  },
}`,
      `// Bitbucket Pipelines
pipelines:
  pull-requests:
    "**":
      - parallel:
          - step: { script: [npx playwright test --project=chromium] }
          - step: { script: [npx playwright test --project=firefox] }`
    ],
    exercises: [
      { id: "ex-11-4-1", title: "Azure Pipeline", description: "Stworz azure-pipelines.yml z stages: Install i Test. Uzyj matrix strategy dla 3 przegladarek." },
      { id: "ex-11-4-2", title: "CircleCI + sharding", description: "Skonfiguruj .circleci/config.yml z parallelism: 4. Uruchom testy z shardingiem." },
      { id: "ex-11-4-3", title: "BrowserStack", description: "Zaloz konto BrowserStack (free tier). Podepnij wsEndpoint. Uruchom 1 test na Windows + Chrome." },
      { id: "ex-11-4-4", title: "Bitbucket Pipeline", description: "Stworz bitbucket-pipelines.yml z parallel steps dla Chromium i Firefox." },
      { id: "ex-11-4-5", title: "Porownanie platform", description: "Porownaj 3 platformy CI/CD dla swojego projektu. Ktora najlepsza? Uzasadnij wybor." }
    ],
    quiz: [
      { id: "q11-4-1", question: "Azure Pipelines - matrix strategy sluzy do:", options: ["Nic", "Rownolegle testy na wielu konfiguracjach", "Cache", "Deploy"], correctAnswer: 1 },
      { id: "q11-4-2", question: "CircleCI parallelism ustawia sie przez:", options: ["Nic", "parallelism: N", "workers: N", "shard: N"], correctAnswer: 1 },
      { id: "q11-4-3", question: "BrowserStack daje:", options: ["Nic", "Testy na prawdziwych urzadzeniach w chmurze", "Szybsze testy", "CI"], correctAnswer: 1 },
      { id: "q11-4-4", question: "condition: always() w Azure:", options: ["Nic", "Wykonaj krok nawet przy fail", "Tylko przy pass", "Nigdy"], correctAnswer: 1 },
      { id: "q11-4-5", question: "Bitbucket uzywa do rownoleglosci:", options: ["matrix", "parallel steps", "shard", "workers"], correctAnswer: 1 },
      { id: "q11-4-6", question: "Co NIE jest platforma CI?", options: ["GitHub Actions", "Azure DevOps", "ESLint", "Jenkins"], correctAnswer: 2 },
      { id: "q11-4-7", question: "SauceLabs to:", options: ["Narzedzie lint", "Platforma cloud testing", "Baza danych", "Framework"], correctAnswer: 1 },
      { id: "q11-4-8", question: "Ktora platforma jest darmowa?", options: ["CircleCI", "Jenkins (self-hosted)", "Azure DevOps", "BrowserStack"], correctAnswer: 1 }
    ],
    references: [
      { title: "Azure Pipelines", url: "https://learn.microsoft.com/en-us/azure/devops/pipelines/" },
      { title: "CircleCI Playwright Orb", url: "https://circleci.com/developer/orbs/orb/saucelabs/playwright-docker" },
      { title: "BrowserStack Playwright", url: "https://www.browserstack.com/docs/automate/playwright" },
      { title: "SauceLabs Playwright", url: "https://docs.saucelabs.com/web-apps/automated-testing/playwright/" },
      { title: "Bitbucket Pipelines", url: "https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/" }
    ],
    tipsAndTricks: [
      "Azure: matrix to najpotezniejsze narzedzie - testuj 3 przegladarki x 2 OS.",
      "CircleCI: parallelism dziala od razu, nie musisz konfigurowac shardow recznie.",
      "Cloud testing: BrowserStack ma najlepsza integracje z Playwright.",
      "condition: always() przy publikacji wynikow - nawet failujace testy maja rezultaty.",
      "Nie przeplacaj za cloud testing - uzywaj tylko dla krytycznych sciezek cross-browser.",
      "Self-hosted Jenkins jest darmowy, ale koszt utrzymania czesto przewyzsza koszt SaaS."
    ],
    commonMistakes: [
      { mistake: "Uzywanie jednej platformy wszedzie", solution: "Kazda firma ma swoj stack. Naucz sie minimum 3 platform." },
      { mistake: "Brak cloud testing dla krytycznych sciezek", solution: "Lokalne testy nie pokrywaja mobile. BrowserStack dla sciezek purchase/login." },
      { mistake: "condition: always() pominiety", solution: "Pipeline failuje przed opublikowaniem wynikow. Trace tracona." },
      { mistake: "Zbyt duzo rownoleglych workerow", solution: "Koszt rosnie wykladniczo. 4-8 workerow to optimum dla wiekszosci suit." }
    ],
  },
};
