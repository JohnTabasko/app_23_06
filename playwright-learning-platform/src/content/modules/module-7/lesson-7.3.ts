import type { Lesson } from "../../../renderer/types";
export const lesson7_3: Lesson = {
  id: "7.3", moduleId: 7, title: "Dynamiczne generowanie danych testowych", duration: "90 min",
  description: "Faker.js: person, address, commerce, finance, date, seed, localization, custom generators, bulk", order: 3, difficulty: "intermediate",
  tags: ["faker","dynamic","seed","localization","custom-generators","bulk"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Generować realistyczne dane testowe z Faker.js (person, address, commerce, finance, date)
- Używać faker.seed() dla powtarzalnych, deterministycznych testów
- Stosować lokalizację (fakerPL) dla polskich danych
- Tworzyć własne generatory (NIP, PESEL, ISBN)
- Generować dane hurtowo (bulk generation)`,
    theory: `# 7.3: Dynamiczne generowanie danych testowych

## Faker.js - co to jest i po co?

Faker.js to biblioteka generująca **realistyczne, losowe dane** - imiona, adresy, emaile, numery telefonów, nazwy produktów. Zamiast wymyślać "Test User 123", dostajesz "Anna Kowalska" z prawdziwie wyglądającym adresem.

**Dlaczego warto?** Testy z realistycznymi danymi lepiej symulują prawdziwe użycie aplikacji. Dodatkowo Faker zapewnia **różnorodność** - każde uruchomienie generuje inne dane, co pomaga wychwycić edge case'y.

## Podstawowe kategorie

\`\`\`typescript
import { faker } from "@faker-js/faker";

// Person - dane osobowe
faker.person.fullName();      // "Anna Kowalska"
faker.person.firstName();     // "Jan"
faker.person.jobTitle();      // "Software Engineer"

// Contact - dane kontaktowe
faker.internet.email();       // "anna.k@example.com"
faker.phone.number();         // "+48 123 456 789"

// Address - adresy
faker.location.streetAddress(); // "ul. Marszałkowska 1"
faker.location.city();          // "Warszawa"
faker.location.zipCode();       // "00-001"

// Commerce - dane produktowe
faker.commerce.productName();   // "Laptop Pro"
faker.commerce.price();         // "999.99"

// Finance - dane finansowe
faker.finance.creditCardNumber(); // "4242424242424242"
faker.finance.amount();           // "500.00"

// Date - daty
faker.date.past();                // losowa data w przeszłości
faker.date.future();              // losowa data w przyszłości
\`\`\`

## Seed - klucz do powtarzalności

**Najważniejsza zasada Faker.js**: zawsze ustawiaj \`faker.seed()\`. Bez seeda każde uruchomienie testu generuje inne dane, co prowadzi do **flaky testów** - raz przechodzą, raz nie.

\`\`\`typescript
faker.seed(123);
const name1 = faker.person.fullName(); // zawsze "Anna Kowalska"
faker.seed(123);
const name2 = faker.person.fullName(); // === name1 — ta sama wartość!
\`\`\`

## Localization - dane po polsku

\`\`\`typescript
import { fakerPL } from "@faker-js/faker/locale/pl";
fakerPL.person.fullName();  // "Anna Kowalska" z polskimi znakami
fakerPL.location.city();    // "Warszawa" (polskie miasta)
\`\`\`

## Custom generators - własne generatory

\`\`\`typescript
// Generator polskiego NIP
function generateNIP(): string {
  const weights = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const digits = Array.from({length: 9}, () => Math.floor(Math.random() * 10));
  const sum = weights.reduce((s, w, i) => s + digits[i] * w, 0);
  digits.push(sum % 11 % 10); // cyfra kontrolna
  return digits.join("");
}
\`\`\`

## Bulk generation - generowanie wielu obiektów

\`\`\`typescript
// Wygeneruj 100 realistycznych użytkowników
const users = Array.from({ length: 100 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  email: faker.internet.email(),
}));
\`\`\`

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Dynamiczne generowanie danych testowych** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Faker.js: person, address, commerce, finance, date, seed, localization, custom generators, bulk. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`import { faker } from "@faker-js/faker";
faker.seed(42);
const user = { name: faker.person.fullName(), email: faker.internet.email(), address: faker.location.streetAddress() };`,`function generateNIP(): string { const w=[6,5,7,2,3,4,5,6,7]; const d=Array.from({length:9},()=>Math.floor(Math.random()*10)); return d.concat([w.reduce((s,wi,i)=>s+d[i]*wi,0)%11%10]).join(""); }`,
      "// Praktyczny szablon: Dynamiczne generowanie danych testowych\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Dynamiczne generowanie danych testowych', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Dynamiczne generowanie danych testowych', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Dynamiczne generowanie danych testowych\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-7-3-1",title:"Person data",description:"Wygeneruj 10 realistycznych profili."},{id:"ex-7-3-2",title:"Commerce data",description:"Wygeneruj 20 produktów z nazwami i cenami."},{id:"ex-7-3-3",title:"Seed",description:"Użyj faker.seed(123) dla powtarzalności."},{id:"ex-7-3-4",title:"Localization",description:"Użyj fakerPL dla polskich danych."},{id:"ex-7-3-5",title:"Custom generator",description:"Stwórz generator NIP."},{id:"ex-7-3-6",title:"Bulk",description:"Wygeneruj 100 użytkowników."}], quiz: [{id:"q7-3-1",question:"Po co Faker.js?",options:["Nic","Generuje realistyczne dane testowe","Nowy framework","Plugin"],correctAnswer:1},{id:"q7-3-2",question:"seed()?",options:["Nic","Ustawia ziarno - dane są powtarzalne","Losuje","Resetuje"],correctAnswer:1},{id:"q7-3-3",question:"Polskie dane?",options:["Nie da się","fakerPL - locale pl","Tylko EN","Plugin"],correctAnswer:1},{id:"q7-3-4",question:"Custom generator?",options:["Nie da się","Funkcja używająca faker + własna logika","Plugin","Zewnętrznie"],correctAnswer:1},
      { id: "q7-3-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q7-3-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Dynamiczne generowanie danych testowych?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"Faker.js Docs",url:"https://fakerjs.dev/"}], tipsAndTricks: ["faker.seed() to must-have - bez niego testy są flaky.","fakerPL dla polskich adresów i imion.","Bulk generation: Array.from() + faker.",
      "Dla tematu 'Dynamiczne generowanie danych testowych' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"Brak seed()",solution:"Testy failują losowo."},{mistake:"Niepotrzebna losowość",solution:"Nie każde pole musi być losowe."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
