import type { Lesson } from "../../../renderer/types";
export const lesson11_4: Lesson = {
  id: "11.4", moduleId: 11, title: "Azure DevOps i inne platformy CI/CD", duration: "90 min",
  description: "Azure Pipelines, CircleCI, Bitbucket, GitLab CI, Jenkins, cloud testing BrowserStack, SauceLabs, matrix strategy, parallelism, cross-browser cloud",
  order: 4, difficulty: "advanced",
  tags: ["Azure-DevOps","CircleCI","Bitbucket","cloud-testing","BrowserStack","SauceLabs","GitLab-CI","Jenkins"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Tworzysz pelna konfigurację Azure Pipelines z stages, jobs i matrix strategy
- Konfigurujesz CircleCI z parallelism i shardingiem
- Tworzysz Bitbucket Pipelines z parallel steps
- Integrujesz cloud testing: BrowserStack i SauceLabs
- Rozumiesz różnice miedzy platformami i wybierasz odpowiednia dla projektu
- Znasz GitLab CI i Jenkins jako alternatywy`,
    theory: `# 11.4: Azure DevOps i inne platformy CI/CD

## Dlaczego Azure DevOps?

GitHub Actions dominuje w open-source, ale w enterprise korporacjach czesto spotkasz Azure DevOps, GitLab CI, Bitbucket Pipelines czy Jenkins. Znajomosc roznych platform to kluczowa umiejetnosc full-stack testera.

**Kiedy która platforma?**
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

## Cloud Testing - testy na prawdziwych urządzeniach

**Dlaczego cloud testing?** Lokalnie masz 1-2 przeglądarki. W chmurze masz dostęp do setek kombinacji: przeglądarka + OS + urządzenie. Testy mobilne na prawdziwych iPhone i Android.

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

*Jenkins: darmowy, ale koszt utrzymania własnego serwera

## Podsumowanie

Nie ma jednej "najlepszej" platformy CI/CD. Wybierz dopasowana do stacku firmy. GitHub Actions dla open-source, Azure DevOps dla Microsoft enterprise, CircleCI dla najprostszego parallelism. Cloud testing (BrowserStack/SauceLabs) jest konieczny dla poważnego cross-browser testowania. Lokalnie nie przetestujesz wszystkich kombinacji.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Azure DevOps i inne platformy CI/CD** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **CI/CD**, a więc koncentruje się na włączaniu testów w proces dostarczania oprogramowania i budowaniu bramek jakości.

Zakres lekcji można streścić następująco: Azure Pipelines, CircleCI, Bitbucket, GitLab CI, Jenkins, cloud testing BrowserStack, SauceLabs, matrix strategy, parallelism, cross-browser cloud.

### Definicja i podstawy teoretyczne

W sensie inżynierskim omawiane zagadnienie jest sposobem ograniczania niepewności. Test nie jest jedynie skryptem, który „klika” albo „wysyła żądanie”; jest sformalizowaną hipotezą o zachowaniu systemu. Gdy hipoteza zostaje spełniona, zyskujemy uzasadnione zaufanie. Gdy zostaje obalona, otrzymujemy sygnał diagnostyczny, który powinien prowadzić do przyczyny problemu.

Dlatego każde rozwiązanie testowe powinno zawierać trzy warstwy:

1. **Warstwę intencji** – jasno sformułowane ryzyko lub wymaganie, które chcemy sprawdzić.
2. **Warstwę wykonania** – kod, dane i środowisko potrzebne do przeprowadzenia sprawdzenia.
3. **Warstwę obserwacji** – asercje, logi, raporty, zrzuty ekranu, ślady wykonania i metryki pozwalające zrozumieć wynik.

Dopiero połączenie tych trzech warstw tworzy test wartościowy. Sam kod bez intencji jest trudny w utrzymaniu; sama intencja bez obserwowalności nie pomaga w diagnozie; obserwowalność bez poprawnego scenariusza generuje szum.

### Stopniowanie złożoności

Na początku wystarcza proste sprawdzenie szczęśliwej ścieżki. Następnie należy dodać przypadki brzegowe, scenariusze negatywne i kontrolę zachowania w warunkach niepełnej dostępności zależności. W dojrzałym projekcie dochodzi jeszcze wymiar utrzymaniowy: koszt uruchomienia, stabilność w CI, czytelność raportu i zgodność z przyjętą strategią testów.

Dobry tester nie pyta wyłącznie: „czy potrafię to zautomatyzować?”. Pyta raczej: „na którym poziomie testu uzyskam najwięcej informacji przy najmniejszym koszcie utrzymania?”. Czasem odpowiedzią będzie test jednostkowy, czasem kontraktowy, czasem eksploracja manualna, a czasem pełny scenariusz end-to-end.

### Praktyczny przykład

Poniższy przykład pokazuje styl, do którego warto dążyć: nazwy opisują intencję, kroki porządkują narrację, a asercje weryfikują rezultat istotny z punktu widzenia użytkownika lub kontraktu systemu.

\`\`\`yaml
name: quality-gate
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report
\`\`\`

Zwróć uwagę, że przykład nie próbuje ukryć znaczenia testu w przypadkowych helperach. Najpierw widzimy cel, potem działanie, a na końcu kryterium oceny. Taka struktura ułatwia code review i pozwala nowej osobie w zespole zrozumieć sens testu bez długiego śledzenia implementacji.

### Studium przypadku

Wyobraź sobie zespół rozwijający platformę sprzedażową. Po wdrożeniu nowej wersji aplikacji klienci zgłaszają, że część zamówień znika z widoku historii, choć płatność została pobrana. Zespół ma test end-to-end sprawdzający złożenie zamówienia, ale test kończy się na komunikacie „Dziękujemy za zakup”. Nie weryfikuje zapisu w bazie, zdarzenia wysłanego do kolejki ani spójności odpowiedzi API.

W takiej sytuacji test daje fałszywe poczucie bezpieczeństwa. Profesjonalne podejście polegałoby na rozbiciu ryzyka na kilka warstw: kontrakt API, integralność danych, zdarzenie domenowe, widoczność w interfejsie i obserwowalność przepływu. Dzięki temu awaria nie jest tajemniczym „flakiem”, lecz konkretną niezgodnością na jednym z poziomów systemu.

### Najlepsze praktyki

- Formułuj nazwy testów językiem domeny, nie językiem implementacji.
- Zaczynaj od ryzyka, a dopiero potem wybieraj narzędzie.
- Utrzymuj testy niezależne od kolejności wykonania i współdzielonego stanu.
- Zastępuj stałe opóźnienia oczekiwaniem na znaczący stan systemu.
- Dodawaj diagnostykę proporcjonalną do kosztu awarii: trace, logi, identyfikatory korelacyjne, załączniki i metryki.
- Uzgadniaj konwencje w zespole: nazewnictwo, strukturę katalogów, sposób przygotowania danych i kryteria review.

### Typowe pułapki

Najczęstszą pułapką jest utożsamienie automatyzacji z jakością. Automatyczny test może być szybki, elegancki i całkowicie bezużyteczny, jeżeli sprawdza niewłaściwe ryzyko. Drugą pułapką jest nadmierna abstrakcja: helpery i obiekty stron powinny upraszczać lekturę, a nie tworzyć labirynt zależności. Trzecią jest brak obserwowalności — test, który tylko informuje, że „coś nie działa”, nie jest narzędziem inżynierskim, lecz alarmem bez mapy.

### Powiązania z innymi zagadnieniami

Ten temat łączy się bezpośrednio z projektowaniem przypadków testowych, zarządzaniem danymi, architekturą frameworka, CI/CD oraz diagnostyką. W zależności od kontekstu może wymagać znajomości TypeScriptu, HTTP, SQL, kontenerów, kontraktów API albo narzędzi obserwowalności. Full stack tester nie musi być ekspertem od wszystkiego naraz, ale powinien rozumieć, gdzie przebiega granica odpowiedzialności każdego poziomu systemu.

### Podsumowanie

Kluczowa myśl tej lekcji jest prosta: wartościowy test to kontrolowany eksperyment. Ma cel, warunki, działanie, obserwację i wniosek. Jeżeli którykolwiek z tych elementów jest niejasny, test będzie trudny w utrzymaniu i mało pomocny przy awarii.

### Pytania kontrolne

1. Jakie ryzyko biznesowe lub techniczne jest najważniejsze w tym zagadnieniu?
2. Czy wybrany poziom testu jest najtańszym poziomem, który daje wiarygodną informację?
3. Jakie dane testowe są potrzebne i jak zostaną posprzątane?
4. Co zobaczy osoba analizująca awarię w CI?
5. Jak ten temat łączy się z API, bazą danych, infrastrukturą albo obserwowalnością?
`,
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
      { id: "q11-4-3", question: "BrowserStack daje:", options: ["Nic", "Testy na prawdziwych urządzeniach w chmurze", "Szybsze testy", "CI"], correctAnswer: 1 },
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
      "Azure: matrix to najpotezniejsze narzędzie - testuj 3 przeglądarki x 2 OS.",
      "CircleCI: parallelism dziala od razu, nie musisz konfigurowac shardow recznie.",
      "Cloud testing: BrowserStack ma najlepsza integracje z Playwright.",
      "condition: always() przy publikacji wynikow - nawet failujace testy maja rezultaty.",
      "Nie przeplacaj za cloud testing - używaj tylko dla krytycznych sciezek cross-browser.",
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
