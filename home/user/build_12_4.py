import os

base = '/home/user/playwright-learning-platform/src/content/modules'

def esc(s):
    return s.replace('`', '\\`').replace('${', '\\${')

lines = []
lines.append('import type { Lesson } from "../../../renderer/types";')
lines.append('export const lesson12_4: Lesson = {')
lines.append('  id: "12.4", moduleId: 12, title: "Współpraca zespołowa i standardy", duration: "75 min",')
lines.append('  description: "Conventional commits, PR templates, CODEOWNERS, ADR, knowledge sharing, branching strategy, code review, pair programming, mob programming, definition of done, async communication",')
lines.append('  order: 4, difficulty: "advanced",')
lines.append('  tags: ["team", "standards", "conventional-commits", "PR-template", "ADR", "branching", "code-review", "pair-programming", "DoD"],')
lines.append('  content: {')

# Objective
obj = esc(
    'Po ukończeniu tej lekcji:\n'
    '\u2022 Znasz format Conventional Commits i potrafisz go stosować w codziennej pracy\n'
    '\u2022 Tworzysz pull request template, który przyspiesza code review i eliminuje częste błędy\n'
    '\u2022 Konfigurujesz plik CODEOWNERS do automatycznego przypisywania reviewerów\n'
    '\u2022 Dokumentujesz decyzje architektoniczne za pomocą ADR (Architecture Decision Records)\n'
    '\u2022 Rozumiesz różne strategie branchingowe i wybierasz odpowiednią dla zespołu\n'
    '\u2022 Stosujesz techniki knowledge sharing: brown bag sessions, code review, pair programming\n'
    '\u2022 Definiujesz Definition of Done dla testów automatycznych'
)
lines.append('    objective: `' + obj + '`,')

# Theory
theory_parts = []
theory_parts.append(
    '# 12.4: Współpraca zespołowa i standardy\n\n'
    '## Dlaczego standardy zespołowe są kluczowe?\n\n'
    'W projektach z 3+ testerami automatyzującymi, **brak standardów = chaos**. '
    'Każdy pisze inaczej, nikt nie wie co robi drugi, onboarding trwa tygodnie. '
    'Standardy to nie biurokracja — to **wspólny język**, który pozwala zespołowi '
    'skalować się bez utraty jakości.\n\n'
    '**Konkretny przykład z życia**: Zespół 5 testerów, każdy używa innego formatu commit message. '
    'Podczas awarii na produkcji próbujecie znaleźć commit, który wprowadził test regresji. '
    'Z Conventional Commits zajmuje to 30 sekund (`git log --grep="test:"`). '
    'Bez standardu — pół godziny przeglądania diffów.\n\n'
)

theory_parts.append(
    '## Conventional Commits — format i automatyzacja\n\n'
    'Standardowy format: `typ(zakres): opis`\n\n'
    '| Typ | Znaczenie | Kiedy użyć |\n'
    '|-----|-----------|------------|\n'
    '| feat | Nowa funkcjonalność | Nowy test, nowy helper, nowy fixture |\n'
    '| fix | Poprawka | Fix flaky testu, fix selektora |\n'
    '| docs | Dokumentacja | README, ADR, komentarze |\n'
    '| refactor | Refaktoryzacja | Poprawa POM, extract method |\n'
    '| test | Testy | Dodanie/modyfikacja test case |\n'
    '| chore | Narzędzia | ESLint, dependencies, CI config |\n'
    '| perf | Wydajność | Optymalizacja testów |\n\n'
    '**Dlaczego to działa?** Bo umożliwia automatyczny changelog (`standard-version`), '
    'semantic versioning i filtrowanie historii. Każdy commit po roku nadal mówi dokładnie co zmienił.\n\n'
    '```\n'
    'git commit -m "feat(tests): add smoke test for checkout flow"\n'
    'git commit -m "fix(selectors): update login button selector after redesign"\n'
    'git commit -m "refactor(POM): extract TableComponent from AdminPage"\n'
    'git commit -m "chore(deps): bump @playwright/test to 1.60"\n'
    '```\n\n'
    '**Konfiguracja** (`.commitlintrc.js`):\n'
    '```javascript\n'
    "module.exports = {\n"
    "  extends: ['@commitlint/config-conventional'],\n"
    "  rules: {\n"
    "    'type-enum': [2, 'always', ['feat','fix','docs','refactor','test','chore','perf']],\n"
    "    'scope-empty': [1, 'never'],\n"
    "  }\n"
    "};\n"
    '```\n\n'
)

theory_parts.append(
    '## PR Template — struktura, która eliminuje błędy\n\n'
    '**Kiedy stosować:** Każdy pull request do głównego brancha. '
    'Template wymusza samokontrolę przed poproszeniem o review.\n\n'
    '**Dlaczego?** Badania pokazują że 30-40% komentarzy w code review to powtarzalne '
    'uwagi typu "zapomniałeś usunąć test.only()". Template eliminuje ten szum.\n\n'
    '```markdown\n'
    '## Opis zmian\n'
    '<!-- Krótki opis co zmieniasz i dlaczego -->\n\n'
    '## Checklist\n'
    '- [ ] Wszystkie testy przechodzą lokalnie\n'
    '- [ ] Usunięto wszystkie test.only() i test.skip()\n'
    '- [ ] ESLint i Prettier nie zgłaszają błędów\n'
    '- [ ] Dodano testy dla nowej funkcjonalności (jeśli dotyczy)\n'
    '- [ ] Zaktualizowano dokumentację (jeśli dotyczy)\n'
    '- [ ] Sprawdzono na minimum 2 przeglądarkach\n\n'
    '## Screenshots / Trace (jeśli dotyczy)\n'
    '<!-- Załącz screenshoty porównawcze -->\n\n'
    '## Breaking changes\n'
    '<!-- Czy zmiana łamie istniejące testy? -->\n'
    '- [ ] Nie\n'
    '- [ ] Tak (opis):\n'
    '```\n\n'
)

theory_parts.append(
    '## CODEOWNERS — automatyczni reviewerzy\n\n'
    '**Dlaczego?** Bez CODEOWNERS: "Kto powinien zreviewować testy checkoutu?" '
    '→ 15 minut na Slacku. Z CODEOWNERS: GitHub/GitLab automatycznie przypisuje reviewerów.\n\n'
    '```\n'
    '# .github/CODEOWNERS\n'
    '# Składnia: ścieżka @zespół_lub_osoba\n\n'
    '# Testy E2E — właściciele per moduł\n'
    'tests/e2e/auth/          @team-frontend\n'
    'tests/e2e/checkout/      @team-payments\n'
    'tests/e2e/admin/         @team-backoffice\n\n'
    '# POM — każdy POM ma swojego właściciela\n'
    'src/pom/CheckoutPage.ts  @team-payments\n'
    'src/pom/LoginPage.ts      @team-frontend\n\n'
    '# CI/CD — DevOps\n'
    '.github/workflows/        @devops-team\n'
    'playwright.config.ts      @qa-lead @devops-team\n\n'
    '# Współdzielone — lead QA\n'
    'src/fixtures/             @qa-lead\n'
    'src/utils/                @qa-lead\n'
    '```\n\n'
    '**Zasady CODEOWNERS:**\n'
    '- Każdy plik musi mieć właściciela (nie zostawiamy `/tests/` bez właściciela)\n'
    '- Właściciel to **zespół** nie osoba (osoby odchodzą)\n'
    '- Minimum 2 osoby w zespole CODEOWNERS (bus factor)\n'
    '- Chronione branche wymagają zgody CODEOWNER przed mergem\n\n'
)

theory_parts.append(
    '## ADR (Architecture Decision Records) — pamięć zespołu\n\n'
    '**Problem:** Podjąłeś decyzję że używamy Page Object Model z kompozycją zamiast dziedziczenia. '
    '6 miesięcy później nowy członek zespołu pyta "dlaczego nie używamy BasePage?". '
    'Bez ADR — nikt nie pamięta. Z ADR — link do dokumentu i odpowiedź w 30 sekund.\n\n'
    '**Kiedy pisać ADR:** Każda decyzja architektoniczna która:\n'
    '- Wpływa na strukturę projektu (POM pattern, folder structure)\n'
    '- Wybiera między narzędziami (Playwright vs Cypress, Allure vs HTML)\n'
    '- Definiuje konwencje (naming, organizacja testów)\n'
    '- Ma długoterminowe konsekwencje\n\n'
    '```markdown\n'
    '# ADR-003: Wybór Playwright jako frameworka E2E\n\n'
    '## Status\n'
    'Zaakceptowane (2025-03-15)\n\n'
    '## Kontekst\n'
    'Potrzebujemy frameworka do testów E2E dla aplikacji React + Node.js.\n'
    'Wymagania: cross-browser (Chromium, Firefox, WebKit),\n'
    'auto-wait, parallel execution, API testing, tracing.\n\n'
    '## Rozważane opcje\n'
    '1. Cypress — dojrzały, ale brak multi-tab, słaby parallel (paid)\n'
    '2. Playwright — natywny multi-browser, auto-wait, darmowy parallel\n'
    '3. Selenium — legacy, wolny, brak auto-wait\n\n'
    '## Decyzja\n'
    'Wybieramy Playwright 1.60 ponieważ:\n'
    '- Auto-wait eliminuje 80% flaky testów\n'
    '- Tracing + Trace Viewer dają pełny debugging\n'
    '- Darmowy sharding w CI (vs Cypress Dashboard $)\n'
    '- API testing wbudowany (nie potrzebujemy osobnego klienta HTTP)\n\n'
    '## Konsekwencje\n'
    '- Zespół musi nauczyć się async/await (Cypress używa chainable)\n'
    '- Rezygnujemy z Cypress Dashboard — budujemy własny reporting\n'
    '- Potrzebny Node.js 18+ na CI\n'
    '```\n\n'
)

theory_parts.append(
    '## Knowledge Sharing — jak budować wiedzę zespołową\n\n'
    '**Dlaczego?** "Tylko Kasia zna testy płatności" to ogromne ryzyko. '
    'Gdy Kasia zachoruje, nikt nie może ruszyć krytycznej ścieżki.\n\n'
    '### Metody knowledge sharing:\n\n'
    '| Metoda | Częstotliwość | Czas | Dla kogo |\n'
    '|--------|--------------|------|----------|\n'
    '| Brown bag session | Co 2 tygodnie | 45 min | Cały zespół |\n'
    '| Code review | Daily (ciągłe) | 15-30 min / PR | Rotacja reviewerów |\n'
    '| Pair programming | 2-3x / tydzień | 2-4h | Rotacja par |\n'
    '| Mob programming | 1x / miesiąc | 4h | Trudne tematy |\n'
    '| Tech wiki | Ciągłe | Async | Onboarding |\n'
    '| Onboarding checklist | Per new hire | 2 tygodnie | Nowi członkowie |\n\n'
    '### Brown Bag Session — format:\n'
    '- **45 minut** w porze lunchu (stąd nazwa — ludzie przynoszą lunch)\n'
    '- **Temat**: głębokie nurkowanie w jeden temat (np. "Jak działają Playwright fixtures pod spodem")\n'
    '- **Prowadzący**: rotacja, każdy prowadzi raz na 2-3 miesiące\n'
    '- **Nagranie**: dla nieobecnych i przyszłych onboardee\n\n'
    '### Onboarding Checklist:\n'
    '```markdown\n'
    '# Onboarding — Tester Automatyzujący (2 tygodnie)\n\n'
    '## Tydzień 1: Fundamenty\n'
    '- [ ] Przeczytaj ADR-y (ADR-001 do ADR-015)\n'
    '- [ ] Przejdź 5 lekcji wprowadzających do Playwright\n'
    '- [ ] Uruchom lokalnie całą suitę (npm test)\n'
    '- [ ] Sparuj z seniorem przy 2 taskach (pair programming)\n'
    '- [ ] Dołącz do kanału Slack #qa-automation\n\n'
    '## Tydzień 2: Samodzielność\n'
    '- [ ] Napisz pierwszy samodzielny test (z code review)\n'
    '- [ ] Popraw jeden flaky test (z mentoringiem)\n'
    '- [ ] Dodaj test do CI pipeline (zobacz jak przechodzi)\n'
    '- [ ] Weź udział w brown bag session\n'
    '- [ ] Przeprowadź brown bag o czymś czego się nauczyłeś\n'
    '```\n\n'
)

theory_parts.append(
    '## Branching Strategy — trunk-based vs feature branches\n\n'
    '**Dlaczego to ważne?** Zła strategia branchingowa = konflikty merge, '
    'długie żyjące branche, trudny code review.\n\n'
    '| Strategia | Opis | Testy | Dla kogo |\n'
    '|-----------|------|-------|----------|\n'
    '| Trunk-based | Wszyscy commit na main, feature flags | Testy zawsze na main | Dojrzałe zespoły, CI <10min |\n'
    '| GitHub Flow | Feature branch → PR → main | Testy na branchu przed mergem | Większość zespołów |\n'
    '| GitFlow | develop + feature + release + hotfix | Testy na develop i release | Rzadkie releasy (mobile, desktop) |\n\n'
    '**Rekomendacja dla zespołu testerskiego (2026):**\n'
    '- **GitHub Flow** z krótkimi branchami (max 2 dni, idealnie < 1 dzień)\n'
    '- Feature flags dla testów które nie są gotowe (`.skip` + komentarz dlaczego)\n'
    '- Testy integracyjne na PR, pełna suita na merge do main\n\n'
)

theory_parts.append(
    '## Code Review — jak robić to dobrze\n\n'
    '**Dlaczego code review testów jest tak samo ważne jak code review kodu produkcyjnego?**\n'
    '- Test to też kod — ma bugi, potrzebuje refaktoryzacji\n'
    '- Review testów zapobiega: zbyt wolnym testom, false positives, testom które nic nie testują\n'
    '- Edukacja: junior uczy się czytając review od seniora\n\n'
    '### Review checklist dla testów:\n'
    '- [ ] Czy test jest niezależny? (można go uruchomić solo)\n'
    '- [ ] Czy test jest deterministyczny? (ten sam wynik za każdym razem)\n'
    '- [ ] Czy selektory są odporne na zmiany? (data-testid > CSS classes)\n'
    '- [ ] Czy test jest czytelny dla kogoś kto nie zna kontekstu?\n'
    '- [ ] Czy nazwa testu mówi CO testuje i JAKI jest oczekiwany rezultat?\n'
    '- [ ] Czy nie ma test.only() lub test.skip() bez wyraźnego powodu?\n'
    '- [ ] Czy dodano odpowiednie znaczniki? (@smoke, @regression, @slow)\n\n'
)

theory_parts.append(
    '## Pair Programming — dlaczego i jak\n\n'
    '**Kiedy robić pair programming na testach:**\n'
    '1. **Nowy typ testu** (np. pierwszy test API, pierwszy test wizualny)\n'
    '2. **Skomplikowany scenariusz** (wieloetapowy flow biznesowy)\n'
    '3. **Flaky test** — dwie pary oczu znajdują race condition szybciej\n'
    '4. **Onboarding** — najlepszy sposób by nowy członek zespołu poznał projekt\n\n'
)

theory_parts.append(
    '## Definition of Done (DoD) dla testów automatycznych\n\n'
    '```markdown\n'
    '# Definition of Done — Test Automatyczny\n\n'
    'Test jest GOTOWY gdy:\n'
    '- [ ] Przechodzi lokalnie 10/10 razy (nie jest flaky)\n'
    '- [ ] Przechodzi w CI na wszystkich wymaganych przeglądarkach\n'
    '- [ ] Ma jasną nazwę opisującą scenariusz i oczekiwany rezultat\n'
    '- [ ] Używa data-testid lub role-based selektorów\n'
    '- [ ] Ma odpowiednie tagi (@smoke, @regression itd.)\n'
    '- [ ] Został zreviewowany przez minimum 1 osobę\n'
    '- [ ] Kod testu nie ma żadnych test.only(), test.skip() bez komentarza\n'
    '- [ ] Nowe POM-y mają JSDoc opisujące przeznaczenie\n'
    '- [ ] Screenshoty porównawcze (jeśli test wizualny) są zaakceptowane\n'
    '- [ ] Czas wykonania jest akceptowalny (<30s dla testu jednostkowego UI)\n'
    '```\n\n'
)

theory_parts.append(
    '## Podsumowanie\n\n'
    'Zespół bez standardów to jak orkiestra bez dyrygenta — każdy gra swoje i wychodzi '
    'kakofonia. Zainwestuj czas w standardy na początku projektu — zwróci się stokrotnie '
    'przy onboardingu, debugowaniu i skalowaniu zespołu.'
)

theory = ''.join(theory_parts)
lines.append('    theory: `' + esc(theory) + '`,')

# Code Examples
code_examples = [
    '// Conventional Commits w akcji\n'
    '// feat: nowy test\n'
    'git commit -m "feat(checkout): add end-to-end test for promo code flow"\n\n'
    '// fix: poprawka flaky testu\n'
    'git commit -m "fix(auth): wait for token refresh before asserting login state"\n\n'
    '// refactor: poprawa struktury POM\n'
    'git commit -m "refactor(POM): extract SearchComponent from ProductsPage"\n\n'
    '// chore: aktualizacja zależności\n'
    'git commit -m "chore(deps): bump @playwright/test to 1.60.1"',

    '// .github/pull_request_template.md\n'
    '## Opis zmian\n'
    'Dodaję testy dla flowu logowania z 2FA.\n\n'
    '## Checklist\n'
    '- [x] Wszystkie testy przechodzą lokalnie\n'
    '- [x] Usunięto wszystkie test.only() i test.skip()\n'
    '- [x] ESLint i Prettier nie zgłaszają błędów\n'
    '- [x] Dodano testy dla nowej funkcjonalności\n'
    '- [x] Zaktualizowano dokumentację',

    '// .github/CODEOWNERS\n'
    '# Właściciele testów per obszar\n'
    'tests/e2e/auth/          @team-auth\n'
    'tests/e2e/checkout/      @team-payments\n'
    'tests/e2e/search/        @team-catalog\n'
    'tests/e2e/admin/         @team-admin\n\n'
    '# Właściciele POM-ów\n'
    'src/pom/pages/checkout/  @team-payments\n'
    'src/pom/pages/auth/      @team-auth\n\n'
    '# CI/CD — zespół DevOps\n'
    '.github/workflows/        @devops-team\n'
    'playwright.config.ts      @qa-lead @devops-team',

    '// ADR Template (docs/adr/ADR-004.md)\n'
    '# ADR-004: Używamy data-testid do selektorów\n\n'
    '## Status\nZaakceptowane (2025-06-01)\n\n'
    '## Kontekst\n'
    'Zespół używa różnych typów selektorów: CSS classes, XPath, text.\n'
    'CSS classes zmieniają się przy każdym redesignie, XPath jest wolny.\n\n'
    '## Decyzja\n'
    'Wszystkie testy używają data-testid jako podstawowego selektora.\n'
    'Role-based selectors jako uzupełnienie dla a11y.\n\n'
    '## Konsekwencje\n'
    '- Deweloperzy muszą dodawać data-testid do komponentów\n'
    '- Konieczna aktualizacja wszystkich istniejących testów (~200 testów)\n'
    '- Szacowany czas migracji: 2 sprinty',
]

lines.append('    codeExamples: [')
for i, ex in enumerate(code_examples):
    comma = ',' if i < len(code_examples) - 1 else ''
    lines.append('      `' + esc(ex) + '`' + comma)
lines.append('    ],')

# Exercises
exercises = [
    ('ex-12-4-1', 'Conventional Commits — audyt', 'Przejrzyj ostatnie 10 commitów swojego zespołu. Przepisz je na format Conventional Commits. Czy potrafisz określić typ każdego commita bez pytania autora?'),
    ('ex-12-4-2', 'PR Template — tworzenie', 'Stwórz pull request template dla swojego repozytorium testów. Dodaj checklistę minimum 8 punktów, które wyeliminują najczęstsze błędy w Waszym zespole.'),
    ('ex-12-4-3', 'CODEOWNERS — konfiguracja', 'Skonfiguruj plik CODEOWNERS dla struktury testów. Przypisz każdy katalog do odpowiedniego zespołu. Sprawdź czy nie ma sierocych plików bez właściciela.'),
    ('ex-12-4-4', 'ADR — pierwszy dokument', 'Napisz ADR dla decyzji, która została podjęta w Twoim projekcie bez dokumentacji (np. wybór selektorów, organizacja folderów, wybór reportera). Użyj formatu: Status, Kontekst, Decyzja, Konsekwencje.'),
    ('ex-12-4-5', 'Definition of Done', 'Stwórz Definition of Done dla testów automatycznych w Twoim zespole. Minimum 10 punktów checklisty. Przedyskutuj z zespołem.'),
    ('ex-12-4-6', 'Onboarding checklist', 'Stwórz 2-tygodniowy plan onboardingu dla nowego testera automatyzującego w Twoim projekcie. Co powinien wiedzieć po tygodniu 1? Co po tygodniu 2?'),
    ('ex-12-4-7', 'Strategia branchingowa — audyt', 'Oceń obecną strategię branchingową Twojego zespołu. Czy branche żyją dłużej niż 2 dni? Czy mergowanie jest bolesne? Zaproponuj usprawnienia.'),
]

lines.append('    exercises: [')
for i, (eid, title, desc) in enumerate(exercises):
    comma = ',' if i < len(exercises) - 1 else ''
    lines.append(f'      {{ id: "{eid}", title: "{title}", description: "{desc}" }}{comma}')
lines.append('    ],')

# Quiz
quiz = [
    ('q12-4-1', 'Jaki typ commita dla poprawki flaky testu?', ['feat', 'fix', 'refactor', 'chore'], 1),
    ('q12-4-2', 'Co oznacza ADR?', ['Automated Decision Record', 'Architecture Decision Record', 'Agile Development Rule', 'Application Design Review'], 1),
    ('q12-4-3', 'Jaki jest główny cel CODEOWNERS?', ['Ograniczenie dostępu', 'Automatyczne przypisywanie reviewerów', 'Szybsze testy', 'Formatowanie kodu'], 1),
    ('q12-4-4', 'Który format commita jest poprawny według Conventional Commits?', ['added test for login', 'feat(login): add test for login', 'test: login page', 'commit: login test'], 1),
    ('q12-4-5', 'Dlaczego CODEOWNERS powinien wskazywać zespół, nie osobę?', ['Bo tak wygląda ładniej', 'Osoby odchodzą z firmy, zespół zostaje', 'GitHub tego wymaga', 'Żeby uniknąć konfliktów'], 1),
    ('q12-4-6', 'Jaka jest maksymalna rekomendowana długość życia feature brancha?', ['1 tydzień', '2 dni', '1 miesiąc', '2 tygodnie'], 1),
    ('q12-4-7', 'Co NIE jest celem PR template?', ['Przyspieszenie code review', 'Eliminacja powtarzalnych błędów', 'Automatyczne mergowanie PR', 'Checklista przed poproszeniem o review'], 2),
    ('q12-4-8', 'Która metoda knowledge sharing jest najskuteczniejsza dla onboardingu?', ['Dokumentacja w Notion', 'Pair programming z seniorem', 'Samodzielna nauka z tutoriali', 'Czytanie kodu produkcyjnego'], 1),
]

lines.append('    quiz: [')
for i, (qid, question, options, correct) in enumerate(quiz):
    comma = ',' if i < len(quiz) - 1 else ''
    opts = '[' + ', '.join(f'"{o}"' for o in options) + ']'
    lines.append(f'      {{ id: "{qid}", question: "{question}", options: {opts}, correctAnswer: {correct} }}{comma}')
lines.append('    ],')

# References
refs = [
    ('Conventional Commits — specyfikacja', 'https://www.conventionalcommits.org/'),
    ('ADR — GitHub organization', 'https://adr.github.io/'),
    ('GitHub CODEOWNERS — dokumentacja', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners'),
    ('Trunk Based Development', 'https://trunkbaseddevelopment.com/'),
    ('Google Engineering Practices — Code Review', 'https://google.github.io/eng-practices/review/'),
]

lines.append('    references: [')
for i, (title, url) in enumerate(refs):
    comma = ',' if i < len(refs) - 1 else ''
    lines.append(f'      {{ title: "{title}", url: "{url}" }}{comma}')
lines.append('    ],')

# Tips
tips = [
    'Używaj commitlint z husky — blokuj złe formaty przed wypchnięciem commita, nie po fakcie.',
    'CODEOWNERS wymagaj jako mandatory reviewer — włącz "Require review from Code Owners" w branch protection rules.',
    'ADR trzymaj w repo obok kodu — docs/adr/. Markdown, nie Wiki (Wiki nie ma code review).',
    'Brown bag nagrywaj — za rok nowy członek zespołu obejrzy nagranie zamiast pytać 10 osób.',
    'Definition of Done to żywy dokument — aktualizuj go po każdym retro, gdy zespół znajdzie nowy problem.',
    'Feature flags > długie branche — test.skip() z komentarzem dlaczego i linkiem do tasku.',
]

lines.append('    tipsAndTricks: [')
for i, tip in enumerate(tips):
    comma = ',' if i < len(tips) - 1 else ''
    lines.append(f'      "{tip}"{comma}')
lines.append('    ],')

# Common Mistakes
mistakes = [
    ('Brak standardów commit message', 'Nie da się wygenerować changeloga. Nie wiadomo co zmienił dany commit. Wprowadź Conventional Commits i commitlint od pierwszego dnia projektu.'),
    ('CODEOWNERS wskazuje pojedyncze osoby zamiast zespołów', 'Osoba odchodzi z firmy → CODEOWNERS ma martwy wpis → review blokowany. Zawsze używaj zespołów GitHub/GitLab.'),
    ('Brak ADR dla kluczowych decyzji architektonicznych', '6 miesięcy później nikt nie pamięta dlaczego wybrano Playwright zamiast Cypress. Nowy lead chce zmienić framework. Dokumentuj decyzje od razu.'),
    ('Długie żyjące feature branche (tygodnie)', 'Merge hell, trudne code review, testy nie były uruchamiane od tygodni. Maks 2 dni na branch, codzienny rebase z main.'),
    ('Code review bez checklisty', 'Reviewerzy pomijają oczywiste błędy (test.only, brak tagów). Każdy review testów musi przechodzić przez checklistę.'),
]

lines.append('    commonMistakes: [')
for i, (mistake, solution) in enumerate(mistakes):
    comma = ',' if i < len(mistakes) - 1 else ''
    lines.append(f'      {{ mistake: "{mistake}", solution: "{solution}" }}{comma}')
lines.append('    ],')

lines.append('  },')
lines.append('};')
lines.append('')

content = '\n'.join(lines)

path = os.path.join(base, 'module-12', 'lesson-12.4.ts')
with open(path, 'w') as f:
    f.write(content)

size = os.path.getsize(path)
print(f'12.4 written: {size} bytes')
