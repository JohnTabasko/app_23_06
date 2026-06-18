import type { Lesson } from "../../../renderer/types";
export const lesson7_5: Lesson = {
  id: "7.5", moduleId: 7, title: "Organizacja i utrzymanie danych testowych", duration: "75 min",
  description: "Struktura folderów, nazewnictwo, dane wrażliwe, JSON Schema validation, refaktoryzacja", order: 5, difficulty: "intermediate",
  tags: ["organization","maintenance","versioning","security","validation"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zorganizować dane testowe w profesjonalnej strukturze folderów
- Stosować konwencje nazewnictwa dla plików, klas i skryptów
- Bezpiecznie zarządzać danymi wrażliwymi (.env, .gitignore)
- Walidować strukturę danych przez JSON Schema
- Identyfikować momenty kiedy dane wymagają refaktoryzacji`,
    theory: `# 7.5: Organizacja i utrzymanie danych testowych

## Dlaczego organizacja ma znaczenie?

W małym projekcie 2-3 pliki z danymi to żaden problem. Ale przy 50+ testach, 10+ encjach i 3 środowiskach (dev/staging/prod) chaos danych testowych spowalnia pracę całego zespołu. **Dobra organizacja to inwestycja która zwraca się przy każdym nowym teście.**

## Struktura folderów

\`\`\`
test-data/
├── fixtures/              # Statyczne dane (JSON)
│   ├── users.json
│   └── products.json
├── factories/             # Factory/Builder klasy
│   ├── UserFactory.ts
│   └── ProductFactory.ts
├── seed/                  # Skrypty seedujące bazę
│   └── seed-test.sql
├── mocks/                 # Odpowiedzi API (mock)
├── environments/          # Dane per środowisko
│   ├── dev.example.json   # szablon (committowany)
│   └── dev.json           # rzeczywisty (w .gitignore)
└── schemas/               # Walidacja struktury
    └── user.schema.json
\`\`\`

## Konwencje nazewnictwa

| Element | Konwencja | Przykład |
|---------|-----------|----------|
| Plik JSON | kebab-case, rzeczownik | users.json |
| Factory | PascalCase + Factory | UserFactory |
| Builder | PascalCase + Builder | UserBuilder |
| Seed SQL | seed-{env}.sql | seed-test.sql |

## Dane wrażliwe - bezpieczeństwo

**Nigdy nie committuj haseł, tokenów ani kluczy API!**

\`\`\`typescript
// .env (w .gitignore!) - NIE committować
TEST_USER_EMAIL=admin@test.pl
TEST_USER_PASSWORD=Admin123!

// W kodzie - bezpieczne
const email = process.env.TEST_USER_EMAIL!;
const password = process.env.TEST_USER_PASSWORD!;
\`\`\`

## Walidacja danych testowych

\`\`\`typescript
import Ajv from "ajv";
import schema from "../schemas/user.schema.json";
const ajv = new Ajv();

// Sprawdź czy dane testowe są zgodne ze schematem
test("walidacja danych testowych", () => {
  const user = UserFactory.create();
  expect(ajv.validate(schema, user)).toBeTruthy();
});
\`\`\`

## Kiedy refaktorować dane?

- 🔄 Ten sam zestaw danych w 3+ testach → wyodrębnij do factory/fixture
- 🔄 Plik JSON > 100 linii → podziel na mniejsze
- 🔄 Dużo ręcznego czyszczenia → zautomatyzuj cleanup
- 🔄 Dane nieaktualne → regularny przegląd co sprint

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Organizacja i utrzymanie danych testowych** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Struktura folderów, nazewnictwo, dane wrażliwe, JSON Schema validation, refaktoryzacja. Przed napisaniem kodu odpowiedz na trzy pytania:

1. Co ma udowodnić ten test lub konfiguracja?
2. Jaki sygnał diagnostyczny otrzymam, gdy coś się zepsuje?
3. Który fragment powinien być współdzielony jako helper, fixture albo konwencja zespołowa?

### Proponowany workflow

1. **Arrange** – przygotuj dane, konfigurację i stan aplikacji. Nie ukrywaj istotnych założeń w losowych helperach.
2. **Act** – wykonaj jedną główną akcję lub jeden spójny przepływ użytkownika/API.
3. **Assert** – sprawdź efekt na poziomie widocznym dla użytkownika albo kontraktu systemu.
4. **Diagnose** – dodaj trace, screenshot, attachment, log lub nazwany \`test.step\`, aby awaria była zrozumiała bez lokalnego odtwarzania.
5. **Refactor** – po drugim podobnym scenariuszu wydziel helper; po trzecim rozważ fixture lub obiekt domenowy.

### Kryteria dobrej implementacji

- test ma nazwę opisującą zachowanie biznesowe, nie tylko kliknięcia,
- selektory są stabilne i preferują role/test id zamiast CSS zależnego od layoutu,
- asercje weryfikują rezultat, a nie szczegóły implementacyjne,
- dane testowe są izolowane i możliwe do posprzątania,
- błąd w CI daje wystarczająco informacji, żeby rozpocząć diagnozę bez zgadywania,
- konfiguracja jest jawna i możliwa do uruchomienia lokalnie oraz w pipeline.

### Checklist przed code review

- [ ] Czy test można uruchomić samodzielnie?
- [ ] Czy awaria wskazuje przyczynę, a nie tylko timeout?
- [ ] Czy usunięto \`test.only\`, sztuczne timeouty i debugowe logi?
- [ ] Czy przykład obejmuje scenariusz pozytywny oraz przynajmniej jeden negatywny?
- [ ] Czy nazwy helperów mówią językiem domeny, a nie językiem implementacji UI?
`,
    codeExamples: [`// Struktura test-data/
import { UserFactory } from "../test-data/factories/UserFactory";
import users from "../test-data/fixtures/users.json";`,`// Walidacja JSON Schema
import Ajv from "ajv";
const ajv = new Ajv();
const valid = ajv.validate(schema, data);
expect(valid).toBeTruthy();`,
      "// Praktyczny szablon: Organizacja i utrzymanie danych testowych\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Organizacja i utrzymanie danych testowych', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Organizacja i utrzymanie danych testowych', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Organizacja i utrzymanie danych testowych\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-7-5-1",title:"Struktura",description:"Zorganizuj test-data/."},{id:"ex-7-5-2",title:"Konwencje",description:"Nazewnictwo."},{id:"ex-7-5-3",title:"Dane wrażliwe",description:".env + .gitignore."},{id:"ex-7-5-4",title:"Walidacja",description:"JSON Schema."},{id:"ex-7-5-5",title:"Refaktoryzacja",description:"Kiedy?"},
      { id: "ex-7-5-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ], quiz: [{id:"q7-5-1",question:"Dlaczego organizacja?",options:["Niepotrzebna","Przy 50+ testach brak organizacji to chaos","Estetyka","Plugin"],correctAnswer:1},{id:"q7-5-2",question:"Dane wrażliwe?",options:["Commitować",".env + .gitignore + process.env","Publicznie","Kod"],correctAnswer:1},{id:"q7-5-3",question:"JSON Schema?",options:["Nic","Walidacja struktury JSON","Format","Plugin"],correctAnswer:1},{id:"q7-5-4",question:"Kiedy refaktorować?",options:["Nigdy","3+ powtórzenia tego samego zestawu danych","Zawsze","Koniec"],correctAnswer:1},
      { id: "q7-5-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q7-5-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Organizacja i utrzymanie danych testowych?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"JSON Schema",url:"https://json-schema.org/"}], tipsAndTricks: ["test-data/ struktura to inwestycja - nowi devs szybciej znajdują dane.","JSON Schema walidacja w CI zapobiega błędom.",".env.example committuj, .env nie.",
      "Dla tematu 'Organizacja i utrzymanie danych testowych' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"Wszystko w jednym pliku",solution:"Podziel według domeny."},{mistake:"Commitowanie sekretów",solution:"Zawsze .env w .gitignore."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
