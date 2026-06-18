import type { Lesson } from "../../../renderer/types";
export const lesson6_3: Lesson = {
  id: "6.3", moduleId: 6, title: "Wzorzec komponentu", duration: "90 min",
  description: "Reusable komponenty UI: Modal, Table, Header, Pagination — kompozycja ponad dziedziczenie", order: 3, difficulty: "intermediate", tags: ["component", "reusable", "modal", "table", "composition"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał: identyfikować powtarzalne fragmenty UI i wyodrębniać je jako komponenty, tworzyć komponenty z root locator dla pełnej izolacji, komponować strony z komponentów zamiast dziedziczenia.`,
    theory: `# 6.3: Wzorzec komponentu (Component Pattern)

## Component vs Page — kluczowa różnica

Page Object reprezentuje całą stronę. Component reprezentuje fragment UI który powtarza się na wielu stronach.

**Zasada**: jeśli ten sam fragment występuje na 2+ stronach — wyodrębnij go jako komponent.

| Page Object | Component |
|-------------|-----------|
| Cała strona | Fragment UI |
| Ma URL | Osadzony |
| 1 instancja | Wiele instancji |
| Przyjmuje Page | Przyjmuje Locator (root) |

## Root locator — fundament izolacji

Komponent dostaje Locator jako root. Wszystkie wewnętrzne selektory są scoped. Dzięki temu nie kolidują z innymi elementami.

\`\`\`typescript
export class ModalComponent {
  readonly root: Locator;
  constructor(root: Locator) { this.root = root; }
  private confirmBtn = () => this.root.getByRole('button', { name: 'OK' });
  async confirm() { await this.confirmBtn().click(); }
  async isVisible() { return await this.root.isVisible(); }
}
\`\`\`

## Komponowanie strony

\`\`\`typescript
export class ProductsPage {
  readonly header: HeaderComponent;
  readonly table: TableComponent;
  constructor(page: Page) {
    this.header = new HeaderComponent(page.locator('header'));
    this.table = new TableComponent(page.locator('table'));
  }
}
\`\`\`

## Dynamiczne listy

\`\`\`typescript
async function getCards(container: Locator): Promise<ProductCard[]> {
  const count = await container.count();
  return Array.from({ length: count }, (_, i) => new ProductCard(container.nth(i)));
}
\`\`\`

## Kiedy tworzyć komponent?
- ✅ Header/footer — na KAŻDEJ stronie
- ✅ Modal/tabela — powtarzają się
- ❌ Unikalny formularz — nie warto

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Wzorzec komponentu** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Reusable komponenty UI: Modal, Table, Header, Pagination — kompozycja ponad dziedziczenie. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`const modal = new ModalComponent(page.locator('.modal'));
await expect(modal.root).toBeVisible();
await modal.confirm();
await expect(modal.root).toBeHidden();`,`export class ProductsPage {
  readonly header: HeaderComponent;
  readonly table: TableComponent;
  constructor(page: Page) {
    this.header = new HeaderComponent(page.locator('header'));
    this.table = new TableComponent(page.locator('table'));
  }
}`,
      "// Praktyczny szablon: Wzorzec komponentu\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Wzorzec komponentu', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Wzorzec komponentu', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Wzorzec komponentu\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ],
    exercises: [{ id: "ex-6-3-1", title: "HeaderComponent", description: "Wyodrębnij header." },{ id: "ex-6-3-2", title: "ModalComponent", description: "confirm/cancel." },{ id: "ex-6-3-3", title: "TableComponent", description: "getRowCount/getCell." },{ id: "ex-6-3-4", title: "Kompozycja", description: "Zbuduj stronę." },{ id: "ex-6-3-5", title: "Lista", description: "Fabryka kart." },
      { id: "ex-6-3-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ],
    quiz: [{ id: "q6-3-1", question: "Component vs Page?", options: ["To samo", "Page=ca\u0142a, Component=fragment", "Component wi\u0119kszy", "Page to komponent"], correctAnswer: 1 },{ id: "q6-3-2", question: "Root locator?", options: ["URL", "Bazowy lokator \u2014 child scoped", "Selektor", "HTML"], correctAnswer: 1 },{ id: "q6-3-3", question: "Kiedy komponent?", options: ["Zawsze", "Gdy UI na 2+ stronach", "Nigdy", "Formularze"], correctAnswer: 1 },
      { id: "q6-3-extra-4", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q6-3-extra-5", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Wzorzec komponentu?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
      { id: "q6-3-extra-6", question: "Kiedy warto wydzielić helper lub fixture?", options: ["Po każdym pojedynczym kliknięciu", "Gdy powtarza się intencja domenowa lub kosztowna konfiguracja", "Tylko po zakończeniu projektu", "Nigdy, bo testy powinny być długie"], correctAnswer: 1, explanation: "Abstrakcja ma ukrywać powtarzalną intencję, nie zaciemniać prosty scenariusz." },
    ],
    references: [{ title: "POM Guide", url: "https://playwright.dev/docs/pom" }],
    tipsAndTricks: ["Root locator to klucz.","Komponent z Locator, nie Page.","Fabryka dla list.","Kompozycja > dziedziczenie: komponenty mozna latwo podmieniac bez zmian hierarchii.",
      "Dla tematu 'Wzorzec komponentu' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ],
    commonMistakes: [{ mistake: "Komponent z Page", solution: "Locator, nie Page." },{ mistake: "Jednorazowy", solution: "Wyodrębniaj przy drugim użyciu." },
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
