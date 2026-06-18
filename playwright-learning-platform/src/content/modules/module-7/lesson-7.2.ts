import type { Lesson } from "../../../renderer/types";
export const lesson7_2: Lesson = {
  id: "7.2", moduleId: 7, title: "Data Builders i Factories", duration: "90 min",
  description: "Factory Pattern, Builder Pattern z fluent interface, nested builders, Object Mother", order: 2, difficulty: "intermediate",
  tags: ["builder","factory","fluent","nested","Object-Mother"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zaimplementować Factory Pattern z wariantami (admin, user, guest)
- Zbudować Builder Pattern z płynnym interfejsem i walidacją
- Tworzyć zagnieżdżone buildery dla złożonych obiektów
- Stosować Object Mother Pattern dla typowych scenariuszy
- Łączyć Buildera z Faker.js dla realistycznych danych
- Wybrać odpowiedni wzorzec (Factory vs Builder) dla scenariusza`,
    theory: `# 7.2: Data Builders i Factories

## Factory Pattern - fabryka obiektów

Factory to **metoda statyczna**, która tworzy gotowy obiekt z sensownymi wartościami domyślnymi. Idealna gdy potrzebujesz szybko stworzyć obiekt z predefiniowanymi wariantami.

**Kiedy użyć?** Obiekt ma kilka pól, potrzebujesz wariantów (admin/user/guest), chcesz type-safety.

\`\`\`typescript
class UserFactory {
  static create(overrides?: Partial<User>): User {
    return {
      name: "Test User",
      email: "test" + Date.now() + "@test.pl", // timestamp = unikalność
      role: "user",
      ...overrides, // nadpisz tylko to czego potrzebujesz
    };
  }
  static admin(o?: Partial<User>) { return UserFactory.create({ role: "admin", ...o }); }
  static guest(o?: Partial<User>) { return UserFactory.create({ role: "guest", ...o }); }
}
const admin = UserFactory.admin({ name: "Jan Kowalski" });
\`\`\`

## Builder Pattern - konstruktor krok po kroku

Builder używa **płynnego interfejsu** (fluent interface): każda metoda zwraca \`this\`, co pozwala łańcuchować wywołania. Idealny gdy obiekt ma wiele opcjonalnych pól.

**Kiedy użyć?** Obiekt ma 5+ opcjonalnych pól, różne testy potrzebują różnych kombinacji.

\`\`\`typescript
class UserBuilder {
  private data: Partial<User> = {};
  withName(n: string): this { this.data.name = n; return this; }
  withEmail(e: string): this { this.data.email = e; return this; }
  asAdmin(): this { this.data.role = "admin"; return this; }
  build(): User {
    return { name: this.data.name || "Test", email: this.data.email || "t@t.pl", role: this.data.role || "user" };
  }
}
const user = new UserBuilder().withName("Jan").asAdmin().build();
\`\`\`

## Builder z walidacją

\`\`\`typescript
class UserBuilder {
  private required = new Set<string>();
  withEmail(e: string): this { this.data.email = e; this.required.add("email"); return this; }
  build(): User {
    if (!this.required.has("email")) throw new Error("Email jest wymagany!");
    return { ...this.data } as User;
  }
}
\`\`\`

## Nested Builder (Address w User)

\`\`\`typescript
class AddressBuilder {
  private data: any = {};
  withStreet(s: string): this { this.data.street = s; return this; }
  withCity(c: string): this { this.data.city = c; return this; }
  build() { return { ...this.data }; }
}
class UserBuilder {
  private addr = new AddressBuilder();
  address(fn: (b: AddressBuilder) => void): this { fn(this.addr); return this; }
  build(): User { return { name: "Test", address: this.addr.build() }; }
}
const u = new UserBuilder().address(a => a.withCity("Warszawa")).build();
\`\`\`

## Object Mother Pattern

\`\`\`typescript
const Users = {
  admin: (o?: Partial<User>) => UserFactory.admin(o),
  regular: (o?: Partial<User>) => UserFactory.create(o),
  locked: (o?: Partial<User>) => UserFactory.create({ status: "locked", ...o }),
};
const admin = Users.admin({ name: "Jan" }); // od razu widać intencję
\`\`\`

## Porównanie Factory vs Builder

| Cecha | Factory | Builder |
|-------|---------|---------|
| Sposób | Metoda statyczna | Instancja + fluent |
| Czytelność 3 pola | ✅ Dobra | ⚠️ Przesadzona |
| Czytelność 10 pól | ❌ Słaba | ✅ Doskonała |
| Walidacja | Brak | ✅ Możliwa |

**Zasada kciuka**: Factory dla prostych obiektów, Builder dla złożonych.

## Rozszerzenie praktyczne

### Jak pracować z tym tematem w prawdziwym projekcie

Ta lekcja nie powinna kończyć się na znajomości składni. W praktyce temat **Data Builders i Factories** warto traktować jako mały proces inżynierski: najpierw określasz ryzyko, potem projektujesz minimalny scenariusz, następnie dodajesz obserwowalność i dopiero na końcu optymalizujesz implementację. Dzięki temu test jest czytelny dla zespołu i łatwy do utrzymania po zmianach w aplikacji.

**Kontekst lekcji:** Factory Pattern, Builder Pattern z fluent interface, nested builders, Object Mother. Przed napisaniem kodu odpowiedz na trzy pytania:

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
    codeExamples: [`class UserFactory { static create(o?: Partial<User>): User { return { name: "Test", email: "t"+Date.now()+"@t.pl", role: "user", ...o }; } static admin(o?: Partial<User>) { return UserFactory.create({ role: "admin", ...o }); } }`,`class UserBuilder { private d: any = {}; withName(n: string): this { this.d.name = n; return this; } build(): User { return { ...this.d } as User; } }`,
      "// Praktyczny szablon: Data Builders i Factories\nimport { test, expect } from '@playwright/test';\n\ntest.describe('Data Builders i Factories', () => {\n  test('realizuje scenariusz z czytelną diagnostyką', async ({ page }, testInfo) => {\n    await test.step('Arrange: przygotuj stan początkowy', async () => {\n      // TODO: utwórz dane testowe przez API albo fixture zamiast polegać na stanie środowiska\n      await page.goto('/');\n    });\n\n    await test.step('Act: wykonaj najważniejszą akcję użytkownika', async () => {\n      // TODO: użyj stabilnych lokatorów: getByRole(), getByTestId(), getByLabel()\n      await page.getByRole('main').waitFor();\n    });\n\n    await test.step('Assert: potwierdź efekt biznesowy', async () => {\n      await expect(page.getByRole('main')).toBeVisible();\n    });\n\n    await testInfo.attach('diagnostic-context', {\n      body: JSON.stringify({ lesson: 'Data Builders i Factories', url: page.url() }, null, 2),\n      contentType: 'application/json',\n    });\n  });\n});",
      "// Helper do utrzymania spójnych testów dla tematu: Data Builders i Factories\ntype CheckResult = { name: string; passed: boolean; details?: string };\n\nexport function summarizeChecks(checks: CheckResult[]) {\n  const failed = checks.filter(check => !check.passed);\n  return {\n    total: checks.length,\n    passed: checks.length - failed.length,\n    failed: failed.length,\n    message: failed.length\n      ? `Niepowodzenia: ${failed.map(f => f.name).join(', ')}`\n      : 'Wszystkie kontrole zakończone sukcesem',\n  };\n}\n\n// Użycie w teście:\n// const summary = summarizeChecks([{ name: 'widoczny nagłówek', passed: true }]);\n// expect(summary.failed).toBe(0);",
    ], exercises: [{id:"ex-7-2-1",title:"UserFactory",description:"Zaimplementuj z create(), admin(), guest()."},{id:"ex-7-2-2",title:"UserBuilder",description:"Zbuduj z fluent interface."},{id:"ex-7-2-3",title:"Nested Builder",description:"AddressBuilder w UserBuilder."},{id:"ex-7-2-4",title:"Object Mother",description:"Stwórz Users.admin, Users.regular."},{id:"ex-7-2-5",title:"Builder+Faker",description:"withRandomName()."},
      { id: "ex-7-2-extra-6", title: "Mapa ryzyk", description: "Wypisz 5 ryzyk dla tej lekcji i przypisz do każdego konkretną asercję lub metrykę diagnostyczną." },
    ], quiz: [{id:"q7-2-1",question:"Factory vs Builder?",options:["To samo","Factory: statyczna. Builder: fluent","Builder szybszy","Factory nie istnieje"],correctAnswer:1},{id:"q7-2-2",question:"Kiedy Builder?",options:["Nigdy","Gdy obiekt ma wiele opcjonalnych pól","Zawsze","Tylko API"],correctAnswer:1},{id:"q7-2-3",question:"Object Mother?",options:["Nic","Predefiniowane fabryki dla scenariuszy","Język","Plugin"],correctAnswer:1},{id:"q7-2-4",question:"Nested builder?",options:["Nie istnieje","Builder w builderze","Płaski","Wzorzec"],correctAnswer:1},
      { id: "q7-2-extra-5", question: "Co jest najlepszym pierwszym krokiem przed automatyzacją scenariusza?", options: ["Od razu pisać selektory CSS", "Zdefiniować ryzyko, oczekiwany rezultat i dane wejściowe", "Dodać waitForTimeout", "Uruchomić test tylko lokalnie"], correctAnswer: 1, explanation: "Dobry test zaczyna się od celu i ryzyka, nie od implementacyjnych kliknięć." },
      { id: "q7-2-extra-6", question: "Jaki element najbardziej zwiększa wartość diagnostyczną w temacie: Data Builders i Factories?", options: ["Nazwany test.step i attachment z kontekstem", "Więcej losowych timeoutów", "Ukrycie błędów w catch", "Wyłączenie trace w CI"], correctAnswer: 0, explanation: "Nazwane kroki i załączniki skracają analizę awarii w pipeline." },
    ],
    references: [{title:"Builder Pattern",url:"https://refactoring.guru/design-patterns/builder"}], tipsAndTricks: ["Factory = szybkość. Builder = elastyczność.","Object Mother czyta się jak dokumentację.","Walidacja w build() zapobiega błędom.",
      "Dla tematu 'Data Builders i Factories' zapisuj decyzje projektowe obok testu: co sprawdzamy, czego celowo nie sprawdzamy i dlaczego.",
      "Jeżeli awaria w CI wymaga lokalnego odtwarzania bez trace/logów, dodaj diagnostykę zanim dopiszesz kolejne scenariusze.",
      "Najpierw stabilny, czytelny test; dopiero potem skracanie i uogólnianie kodu.",
    ], commonMistakes: [{mistake:"Over-engineering",solution:"Nie Builder dla 2 pól."},{mistake:"Brak walidacji",solution:"Dodaj sprawdzenie required."},
      { mistake: "Test opisuje implementację zamiast zachowania", solution: "Nazwij scenariusz językiem użytkownika lub kontraktu API, a szczegóły UI ukryj w helperach." },
      { mistake: "Brak informacji diagnostycznych przy awarii", solution: "Dodaj test.step, trace, screenshot, attachment albo log z kluczowymi danymi wejściowymi." },
    ],
  },
};
