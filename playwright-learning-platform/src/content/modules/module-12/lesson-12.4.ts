import type { Lesson } from "../../../renderer/types";
export const lesson12_4: Lesson = {
  id: "12.4", moduleId: 12, title: "Wspolpraca zespolowa i standardy", duration: "75 min",
  description: "Conventional commits, PR templates, CODEOWNERS, ADR, knowledge sharing, branching strategy, code review, pair programming, DoD",
  order: 4, difficulty: "advanced",
  tags: ["team", "standards", "conventional-commits", "PR-template", "ADR", "branching", "code-review", "pair-programming", "DoD"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Znasz format Conventional Commits i stosujesz go w codziennej pracy
- Tworzysz pull request template przyspieszajacy code review
- Konfigurujesz plik CODEOWNERS do automatycznego przypisywania reviewerow
- Dokumentujesz decyzje architektoniczne za pomoca ADR
- Rozumiesz różne strategie branchingowe i wybierasz odpowiednia dla zespolu
- Stosujesz techniki knowledge sharing
- Definiujesz Definition of Done dla testow automatycznych`,
    theory: `# 12.4: Wspolpraca zespolowa i standardy

## Dlaczego standardy zespolowe sa kluczowe?

W projektach z 3+ testerami automatyzujacymi, **brak standardow = chaos**. Kazdy pisze inaczej, nikt nie wie co robi drugi, onboarding trwa tygodnie. Standardy to nie biurokracja - to **wspolny jezyk**, który pozwala zespolowi skalowac sie bez utraty jakości.

**Konkretny przyklad z zycia**: Zespol 5 testerow, kazdy uzywa innego formatu commit message. Podczas awarii na produkcji probujecie znalezc commit, który wprowadzil test regresji. Z Conventional Commits zajmuje to 30 sekund. Bez standardu - pol godziny przegladania diffow.

## Conventional Commits - format i automatyzacja

Standardowy format: typ(zakres): opis

| Typ | Znaczenie | Kiedy uzyc |
|-----|-----------|------------|
| feat | Nowa funkcjonalnosc | Nowy test, nowy helper, nowy fixture |
| fix | Poprawka | Fix flaky testu, fix selektóra |
| docs | Dokumentacja | README, ADR, komentarze |
| refactor | Refaktóryzacja | Poprawa POM, extract method |
| test | Testy | Dodanie/modyfikacja test case |
| chore | Narzedzia | ESLint, dependencies, CI config |
| perf | Wydajnosc | Optymalizacja testow |

**Dlaczego to dziala?** Bo umozliwia automatyczny changelog, semantic versioning i filtrowanie historii.

\`\`\`
git commit -m "feat(tests): add smoke test for checkout flow"
git commit -m "fix(selectors): update login button selector after redesign"
git commit -m "refactor(POM): extract TableComponent from AdminPage"
git commit -m "chore(deps): bump @playwright/test to 1.60"
\`\`\`

## PR Template - struktura eliminujaca błędy

**Kiedy stosowac:** Kazdy pull request do glownego brancha. Template wymusza samokontrole przed poproszeniem o review.

**Dlaczego?** 30-40% komentarzy w code review to powtarzalne uwagi typu "zapomniales usunac test.only()". Template eliminuje ten szum.

\`\`\`markdown
## Opis zmian
<!-- Krotki opis co zmieniasz i dlaczego -->

## Checklist
- [ ] Wszystkie testy przechodza lokalnie
- [ ] Usunieto wszystkie test.only() i test.skip()
- [ ] ESLint i Prettier nie zglaszaja błędow
- [ ] Dodano testy dla nowej funkcjonalnosci
- [ ] Zaktualizowano dokumentacje
- [ ] Sprawdzono na minimum 2 przeglądarkach

## Screenshots / Trace

## Breaking changes
- [ ] Nie
- [ ] Tak (opis):
\`\`\`

## CODEOWNERS - automatyczni reviewerzy

**Dlaczego?** Bez CODEOWNERS: "Kto powinien zreviewowac testy checkoutu?" - 15 minut na Slacku. Z CODEOWNERS: GitHub/GitLab automatycznie przypisuje reviewerow.

\`\`\`
# .github/CODEOWNERS
tests/e2e/auth/          @team-frontend
tests/e2e/checkout/      @team-payments
tests/e2e/admin/         @team-backoffice
src/pom/CheckoutPage.ts  @team-payments
src/pom/LoginPage.ts     @team-frontend
.github/workflows/       @devops-team
playwright.config.ts     @qa-lead @devops-team
src/fixtures/            @qa-lead
src/utils/               @qa-lead
\`\`\`

**Zasady CODEOWNERS:**
- Kazdy plik musi miec wlasciciela
- Wlasciciel to **zespol** nie osoba (osoby odchodza)
- Minimum 2 osoby w zespole CODEOWNERS (bus factor)
- Chronione branche wymagaja zgody CODEOWNER przed mergem

## ADR (Architecture Decision Records) - pamiec zespolu

**Problem:** Podjales decyzje ze uzywamy POM z kompozycja zamiast dziedziczenia. 6 miesiecy pozniej nowy czlonek zespolu pyta "dlaczego nie uzywamy BasePage?". Bez ADR - nikt nie pamieta. Z ADR - link do dokumentu i odpowiedz w 30 sekund.

**Kiedy pisac ADR:** Kazda decyzja architektoniczna która:
- Wplywa na strukture projektu (POM pattern, folder structure)
- Wybiera miedzy narzędziami (Playwright vs Cypress, Allure vs HTML)
- Definiuje konwencje (naming, organizacja testow)
- Ma dlugoterminowe konsekwencje

\`\`\`markdown
# ADR-003: Wybor Playwright jako frameworka E2E

## Status
Zaakceptowane (2025-03-15)

## Kontekst
Potrzebujemy frameworka do testow E2E dla aplikacji React + Node.js.
Wymagania: cross-browser, auto-wait, parallel execution, API testing, tracing.

## Rozwazane opcje
1. Cypress - dojrzaly, ale brak multi-tab, slaby parallel (platny)
2. Playwright - natywny multi-browser, auto-wait, darmowy parallel
3. Selenium - legacy, wolny, brak auto-wait

## Decyzja
Wybieramy Playwright 1.60 poniewaz:
- Auto-wait eliminuje 80% flaky testow
- Tracing + Trace Viewer daja pelny debugging
- Darmowy sharding w CI (vs Cypress Dashboard)
- API testing wbudowany

## Konsekwencje
- Zespol musi nauczyc sie async/await
- Rezygnujemy z Cypress Dashboard - budujemy własny reporting
- Potrzebny Node.js 18+ na CI
\`\`\`

## Knowledge Sharing - jak budowac wiedze zespolowa

**Dlaczego?** "Tylko Kasia zna testy platnosci" to ogromne ryzyko. Gdy Kasia zachoruje, nikt nie moze ruszyc krytycznej sciezki.

| Metoda | Czestotliwosc | Czas | Dla kogo |
|--------|--------------|------|----------|
| Brown bag session | Co 2 tygodnie | 45 min | Caly zespol |
| Code review | Daily | 15-30 min / PR | Rotacja reviewerow |
| Pair programming | 2-3x / tydzien | 2-4h | Rotacja par |
| Mob programming | 1x / miesiac | 4h | Trudne tematy |
| Tech wiki | Cigle | Async | Onboarding |
| Onboarding checklist | Per new hire | 2 tygodnie | Nowi czlonkowie |

### Onboarding Checklist:
\`\`\`markdown
# Onboarding - Tester Automatyzujacy (2 tygodnie)

## Tydzien 1: Fundamenty
- [ ] Przeczytaj ADR-y
- [ ] Przejdz 5 lekcji wprowadzajacych do Playwright
- [ ] Uruchom lokalnie cala Cuite (npm test)
- [ ] Sparuj z seniorem przy 2 taskach (pair programming)

## Tydzien 2: Samodzielnosc
- [ ] Napisz pierwszy samodzielny test (z code review)
- [ ] Popraw jeden flaky test (z mentoringiem)
- [ ] Dodaj test do CI pipeline
- [ ] Wez udzial w brown bag session
\`\`\`

## Branching Strategy

**Dlaczego to ważne?** Zla strategia branchingowa = konflikty merge, dlugie zyjace branche, trudny code review.

| Strategia | Opis | Dla kogo |
|-----------|------|----------|
| Trunk-based | Wszyscy commit na main, feature flags | Dojrzale zespoly |
| GitHub Flow | Feature branch - PR - main | Wiekszosc zespolow |
| GitFlow | develop + feature + release + hotfix | Rzadkie releasy |

**Rekomendacja (2026):** GitHub Flow z krotkimi branchami (max 2 dni).

## Code Review - jak robic to dobrze

### Review checklist dla testow:
- [ ] Czy test jest niezalezny?
- [ ] Czy test jest deterministyczny?
- [ ] Czy selektóry sa odporne na zmiany? (data-testid > CSS)
- [ ] Czy test jest czytelny bez kontekstu?
- [ ] Czy nazwa testu mowi CO testuje?
- [ ] Czy nie ma test.only() bez powodu?
- [ ] Czy dodano odpowiednie znaczniki?

## Pair Programming

**Kiedy robic pair programming na testach:**
1. Nowy typ testu (pierwszy test API, wizualny)
2. Skomplikowany scenariusz (wieloetapowy flow)
3. Flaky test - dwie pary oczu znajduja race condition szybciej
4. Onboarding - najlepszy sposob na poznanie projektu

## Definition of Done (DoD) dla testow

\`\`\`markdown
# DoD - Test Automatyczny
Test jest GOTOWY gdy:
- [ ] Przechodzi lokalnie 10/10 razy
- [ ] Przechodzi w CI na wszystkich przeglądarkach
- [ ] Ma jasna nazwe opisujaca scenariusz
- [ ] Uzywa data-testid lub role-based selektorow
- [ ] Ma odpowiednie tagi
- [ ] Zostal zreviewowany przez min. 1 osobe
- [ ] Nie ma test.only() ani test.skip() bez komentarza
- [ ] Nowe POM-y maja JSDoc
- [ ] Czas wykonania <30s dla testu UI
\`\`\`

## Podsumowanie

Zespol bez standardow to jak orkiestra bez dyrygenta. Zainwestuj czas w standardy na poczatku projektu - zwroci sie stokrotnie przy onboardingu, debugowaniu i skalowaniu zespolu.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Wspolpraca zespolowa i standardy** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **dobrych praktyk inżynierskich**, a więc koncentruje się na czytelności, standaryzacji, pracy zespołowej i trwałości rozwiązań testowych.

Zakres lekcji można streścić następująco: Conventional commits, PR templates, CODEOWNERS, ADR, knowledge sharing, branching strategy, code review, pair programming, DoD.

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

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('Wspolpraca zespolowa i standardy: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
  await test.step('Przygotowanie danych i kontekstu', async () => {
    testInfo.annotations.push({ type: 'risk', description: 'opis ryzyka biznesowego' });
  });

  await test.step('Wykonanie działania użytkownika', async () => {
    await page.goto('/');
  });

  await test.step('Weryfikacja rezultatu', async () => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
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
      `// Conventional Commits - przyklady
git commit -m "feat(checkout): add end-to-end test for promo code flow"
git commit -m "fix(auth): wait for token refresh before asserting login state"
git commit -m "refactor(POM): extract SearchComponent from ProductsPage"
git commit -m "chore(deps): bump @playwright/test to 1.60.1"`,
      `// .github/pull_request_template.md
## Opis zmian
Dodaje testy dla flowu logowania z 2FA.

## Checklist
- [x] Wszystkie testy przechodza lokalnie
- [x] Usunieto wszystkie test.only() i test.skip()
- [x] ESLint i Prettier nie zglaszaja błędow
- [x] Dodano testy dla nowej funkcjonalnosci
- [x] Zaktualizowano dokumentacje`,
      `// .github/CODEOWNERS
tests/e2e/auth/          @team-auth
tests/e2e/checkout/      @team-payments
tests/e2e/search/        @team-catalog
src/pom/pages/checkout/  @team-payments
.github/workflows/       @devops-team
playwright.config.ts     @qa-lead @devops-team`,
      `// ADR - szablon
# ADR-004: Uzywamy data-testid do selektorow

## Status: Zaakceptowane (2025-06-01)

## Kontekst
Zespol uzywa roznych selektorow. CSS klasy zmieniaja sie przy redesignie.

## Decyzja
Wszystkie testy używaja data-testid jako podstawowego selektóra.

## Konsekwencje
- Deweloperzy musza dodawac data-testid do komponentow
- Migracja ~200 testow, szacowany czas: 2 sprinty`
    ],
    exercises: [
      { id: "ex-12-4-1", title: "Conventional Commits - audyt", description: "Przejrzyj ostatnie 10 commitow. Przepisz je na format Conventional Commits." },
      { id: "ex-12-4-2", title: "PR Template - tworzenie", description: "Stworz pull request template z checklista min. 8 punktow." },
      { id: "ex-12-4-3", title: "CODEOWNERS - konfiguracja", description: "Skonfiguruj CODEOWNERS. Przypisz katalogi do zespolow." },
      { id: "ex-12-4-4", title: "ADR - pierwszy dokument", description: "Napisz ADR dla decyzji architektonicznej w Twoim projekcie." },
      { id: "ex-12-4-5", title: "Definition of Done", description: "Stworz DoD dla testow. Min. 10 punktow checklisty." },
      { id: "ex-12-4-6", title: "Onboarding checklist", description: "Stworz 2-tygodniowy plan onboardingu dla nowego testera." },
      { id: "ex-12-4-7", title: "Strategia branchingowa - audyt", description: "Ocen obecna strategie. Zaproponuj usprawnienia." }
    ],
    quiz: [
      { id: "q12-4-1", question: "Jaki typ commita dla poprawki flaky testu?", options: ["feat", "fix", "refactor", "chore"], correctAnswer: 1 },
      { id: "q12-4-2", question: "Co oznacza ADR?", options: ["Automated Decision Record", "Architecture Decision Record", "Agile Development Rule", "Application Design Review"], correctAnswer: 1 },
      { id: "q12-4-3", question: "Glowny cel CODEOWNERS?", options: ["Ograniczenie dostępu", "Automatyczne przypisywanie reviewerow", "Szybsze testy", "Formatowanie kodu"], correctAnswer: 1 },
      { id: "q12-4-4", question: "Poprawny format Conventional Commits?", options: ["added test for login", "feat(login): add test for login", "test: login page", "commit: login test"], correctAnswer: 1 },
      { id: "q12-4-5", question: "Dlaczego CODEOWNERS -> zespol, nie osoba?", options: ["Estetyka", "Osoby odchodza, zespol zostaje", "GitHub wymaga", "Unikanie konfliktow"], correctAnswer: 1 },
      { id: "q12-4-6", question: "Maksymalna dlugosc zycia feature brancha?", options: ["1 tydzien", "2 dni", "1 miesiac", "2 tygodnie"], correctAnswer: 1 },
      { id: "q12-4-7", question: "Co NIE jest celem PR template?", options: ["Przyspieszenie review", "Eliminacja błędow", "Automatyczne mergowanie", "Checklista"], correctAnswer: 2 },
      { id: "q12-4-8", question: "Najskuteczniejsza metoda onboardingu?", options: ["Dokumentacja", "Pair programming z seniorem", "Samodzielna nauka", "Czytanie kodu"], correctAnswer: 1 }
    ],
    references: [
      { title: "Conventional Commits", url: "https://www.conventionalcommits.org/" },
      { title: "ADR GitHub", url: "https://adr.github.io/" },
      { title: "GitHub CODEOWNERS", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners" },
      { title: "Trunk Based Development", url: "https://trunkbaseddevelopment.com/" },
      { title: "Google Code Review", url: "https://google.github.io/eng-practices/review/" }
    ],
    tipsAndTricks: [
      "Uzywaj commitlint z husky - blokuj zle formaty przed commitem.",
      "CODEOWNERS jako mandatory reviewer w branch protection rules.",
      "ADR trzymaj w repo: docs/adr/. Markdown, nie Wiki.",
      "Brown bag nagrywaj - onboarding na lata.",
      "DoD to zywy dokument - aktualizuj po kazdym retro.",
      "Feature flags > dlugie branche - test.skip() z komentarzem."
    ],
    commonMistakes: [
      { mistake: "Brak standardow commit message", solution: "Nie da sie wygenerowac changeloga. Wprowadz Conventional Commits od pierwszego dnia." },
      { mistake: "CODEOWNERS -> osoby, nie zespoly", solution: "Osoba odchodzi -> martwy wpis. Zawsze używaj zespolow." },
      { mistake: "Brak ADR dla kluczowych decyzji", solution: "6 miesiecy pozniej nikt nie pamieta. Dokumentuj od razu." },
      { mistake: "Dlugie zyjace branche", solution: "Merge hell. Maks 2 dni na branch, codzienny rebase." },
      { mistake: "Code review bez checklisty", solution: "Reviewerzy pomijaja błędy. Kazdy review przez checkliste." }
    ],
  },
};
