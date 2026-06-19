import type { Lesson } from "../../../renderer/types";
export const lesson7_1: Lesson = {
  id: "7.1", moduleId: 7, title: "Strategie danych testowych", duration: "90 min",
  description: "Poznaj i wybierz najlepszą strategię danych: hard-coded, JSON, Factory, Builder, Faker.js",
  order: 1, difficulty: "intermediate",
  tags: ["test-data","factory","builder","faker","JSON","cleanup","izolacja"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Wybrać odpowiednią strategię danych testowych dla każdego scenariusza
- Odróżnić zalety i wady hard-coded data, plików JSON, Factory, Buildera i Faker.js
- Zaimplementować Factory Pattern z domyślnymi wartościami i wariantami (admin, user)
- Zbudować Builder Pattern z płynnym interfejsem (fluent interface)
- Zapewnić izolację danych testowych przez cleanup tracker w afterEach
- Używać faker.seed() dla deterministycznych, powtarzalnych danych`,
    theory: `# 7.1: Strategie danych testowych

## Dlaczego dane testowe są kluczowe?

Dane testowe to informacje, bez których test nie może zostać wykonany. Bez odpowiednich danych testy stają się nieprzewidywalne (flaky) lub nie pokrywają rzeczywistych scenariuszy. Dobór właściwej strategii danych testowych wpływa na:
- **Niezawodność** — testy dają ten sam wynik przy każdym uruchomieniu
- **Utrzymywalność** — łatwość aktualizacji danych gdy zmienia się aplikacja
- **Szybkość** — czas przygotowania danych przed testem
- **Izolację** — testy nie wpływają na siebie nawzajem

## Strategie danych — przegląd

### 1. Dane na sztywno (hard-coded)

Najprostsza strategia: wartości wpisane bezpośrednio w kodzie testu. **Zaleta**: prostota i szybkość. **Wada**: przy 50+ testach każda zmiana wartości (np. nowe hasło) wymaga edycji wszystkich testów.

\`\`\`typescript
// Proste, ale nieelastyczne — dobre tylko dla kilku testów
test("logowanie na sztywno", async ({ page }) => {
  // Wartości wpisane bezpośrednio — trudne w utrzymaniu przy dużej liczbie testów
  await page.getByLabel("Email").fill("admin@test.pl");
  await page.getByLabel("Hasło").fill("Admin123!");
});
\`\`\`

### 2. Pliki zewnętrzne (JSON, CSV, YAML)

Dane wyniesione do osobnych plików. **Zaleta**: łatwa edycja, jeden plik dla wielu testów. **Wada**: wymaga parsowania, brak type-safety w TypeScript.

\`\`\`typescript
// test-data/users.json — jeden plik, wiele testów
import users from "../test-data/users.json";
// Każdy test używa tych samych danych — zmiana w jednym miejscu
test.describe("Użytkownicy z pliku JSON", () => {
  for (const user of users) {
    test(\`rejestracja: \${user.name}\`, async ({ page }) => {
      await fillRegistrationForm(page, user);
      await expect(page.locator(".success")).toBeVisible();
    });
  }
});
\`\`\`

### 3. Factory Pattern — fabryka obiektów

Metoda statyczna tworząca obiekt z domyślnymi wartościami i opcjonalnymi nadpisaniami. **Zaleta**: type-safe, reusable, łatwe tworzenie wariantów (admin, user, guest). **Wada**: wymaga napisania klasy fabryki.

\`\`\`typescript
class UserFactory {
  // Metoda tworzy użytkownika z sensownymi domyślnymi wartościami
  static create(overrides?: Partial<User>): User {
    return {
      name: "Test User",
      email: \`test\${Date.now()}@test.pl\`, // unikalny email dzięki timestamp
      role: "user",
      ...overrides, // nadpisz tylko to, co potrzebujesz
    };
  }
  // Fabryka dla admina — wywołuje create() z role="admin"
  static admin(overrides?: Partial<User>): User {
    return UserFactory.create({ role: "admin", ...overrides });
  }
}
// Użycie: UserFactory.admin({ name: "Jan" }) — proste i czytelne
\`\`\`

### 4. Builder Pattern — konstruktor krok po kroku

Wzorzec z płynnym interfejsem (fluent interface), gdzie metody zwracają \`this\` umożliwiając łańcuchowe wywołania. **Zaleta**: czytelność, elastyczność dla obiektów z wieloma opcjonalnymi polami. **Wada**: więcej kodu niż Factory.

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
// Czytelny łańcuch — od razu widać jakie dane są ustawiane
const user = new UserBuilder().withName("Jan").asAdmin().build();
\`\`\`

### 5. Faker.js — realistyczne dane losowe

Biblioteka generująca realistyczne, losowe dane (imiona, adresy, emaile, numery telefonów). **Zaleta**: dane wyglądają jak prawdziwe, duża różnorodność. **Wada**: losowość może powodować flaky testy — zawsze używaj \`faker.seed()\`.

\`\`\`typescript
import { faker } from "@faker-js/faker";
faker.seed(123); // USTAW ZIARNO! Bez tego testy będą losowo failować
const user = {
  name: faker.person.fullName(),      // "Anna Kowalska"
  email: faker.internet.email(),       // "anna.k@example.com"
  address: faker.location.streetAddress(), // "ul. Marszałkowska 1"
};
\`\`\`

## Izolacja danych testowych

**Każdy test musi być niezależny** — nie może polegać na danych utworzonych przez inny test. Dlaczego? Ponieważ:
1. Testy uruchamiane równolegle (parallel) kolidowałyby ze sobą
2. Fail jednego testu pociągałby za sobą fail kolejnych
3. Debugowanie staje się koszmarem — nie wiadomo który test zostawił błędny stan

\`\`\`typescript
// ❌ ZŁE: testy współdzielą dane przez zmienną globalną
let sharedUserId: string;
test("A — tworzy użytkownika", async () => { sharedUserId = "123"; });
test("B — usuwa użytkownika", async () => { await deleteUser(sharedUserId); }); // zależy od A!

// ✅ DOBRE: każdy test tworzy i sprząta własne dane
test("tworzenie użytkownika", async ({ request }) => {
  const resp = await request.post("/api/users", { data: { name: "Test" } });
  const id = (await resp.json()).id;
  // ... test używa danych ...
  await request.delete(\`/api/users/\${id}\`); // sprzątanie po sobie!
});
\`\`\`

## Cleanup danych — sprzątanie po teście

Zawsze usuwaj dane utworzone podczas testu. Najlepszy pattern: **cleanup tracker** — zbieraj ID utworzonych zasobów i usuwaj je w \`afterEach\`.

\`\`\`typescript
const createdIds: string[] = []; // tracker utworzonych zasobów

test.afterEach(async ({ request }) => {
  // Usuń wszystkie utworzone zasoby — nawet jeśli test failnął
  for (const id of createdIds) {
    await request.delete(\`/api/users/\${id}\`).catch(() => {}); // .catch() żeby błąd DELETE nie ukrył błędu testu
  }
  createdIds.length = 0; // wyczyść tracker
});
\`\`\`

## Którą strategię wybrać?

| Scenariusz | Rekomendowana strategia |
|-----------|------------------------|
| 1-3 proste testy | Hard-coded (stałe) |
| Wiele testów, wspólne dane | JSON/CSV |
| Złożone obiekty, type-safety | Factory |
| Dużo opcjonalnych pól | Builder |
| Realistyczne dane, różnorodność | Faker.js |
| Izolacja w parallel testach | Każdy test tworzy własne dane + cleanup |

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Strategie danych testowych** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **architektury kodu testowego i danych testowych**, a więc koncentruje się na utrzymywalności, separacji odpowiedzialności oraz przewidywalnym zarządzaniu danymi.

Zakres lekcji można streścić następująco: Poznaj i wybierz najlepszą strategię danych: hard-coded, JSON, Factory, Builder, Faker.js.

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

test('Strategie danych testowych: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
    codeExamples: [`// Factory Pattern — tworzy obiekt z domyślnymi wartościami
class UserFactory {
  // Metoda statyczna — nie musisz tworzyć instancji UserFactory
  static create(overrides?: Partial<User>): User {
    return {
      name: "Test User",
      email: \`test\${Date.now()}@test.pl\`, // timestamp zapewnia unikalność
      role: "user",
      ...overrides, // pozwala nadpisać dowolne pole
    };
  }
  // Wariant: admin — wywołuje create() ze stałym role
  static admin(overrides?: Partial<User>): User {
    return UserFactory.create({ role: "admin", ...overrides });
  }
}
// Użycie: UserFactory.admin({ name: "Jan Kowalski" })`,`// Builder Pattern — płynny interfejs do konstruowania złożonych obiektów
class UserBuilder {
  private data: Partial<User> = {};
  // Każda metoda zwraca this — umożliwia łańcuchowe wywołania
  withName(n: string): this { this.data.name = n; return this; }
  withEmail(e: string): this { this.data.email = e; return this; }
  asAdmin(): this { this.data.role = "admin"; return this; }
  // Metoda build() kończy konstrukcję i zwraca gotowy obiekt
  build(): User {
    return { name: this.data.name || "Test", email: this.data.email || "t@t.pl", role: this.data.role || "user" };
  }
}
const user = new UserBuilder().withName("Jan").asAdmin().build(); // czytelny łańcuch`,`// Cleanup tracker — zapewnia że dane testowe nie zostają w systemie
const createdIds: string[] = []; // lista ID utworzonych zasobów
test.afterEach(async ({ request }) => {
  // Sprzątanie nawet gdy test failnął (.catch zapobiega ukryciu błędu)
  for (const id of createdIds) {
    await request.delete(\`/api/users/\${id}\`).catch(() => {});
  }
  createdIds.length = 0; // reset trackera dla następnego testu
});`],
    exercises: [
      { id: "ex-7-1-1", title: "Wybierz strategię dla scenariusza", description: "Dla podanych 3 scenariuszy testowych wybierz najlepszą strategię danych i uzasadnij wybór." },
      { id: "ex-7-1-2", title: "Zaimplementuj UserFactory", description: "Stwórz UserFactory z metodami create(), admin() i guest()." },
      { id: "ex-7-1-3", title: "Zbuduj UserBuilder", description: "Zaimplementuj UserBuilder z fluent interface i metodą build()." },
      { id: "ex-7-1-4", title: "Dodaj cleanup tracker", description: "Dodaj afterEach z cleanup trackerem — zbieraj ID i usuwaj po teście." },
      { id: "ex-7-1-5", title: "Faker.js z seedem", description: "Wygeneruj 10 realistycznych użytkowników z Faker.js, używając seed(123) dla powtarzalności." },
      { id: "ex-7-1-6", title: "Dane z pliku JSON", description: "Przenieś dane testowe do pliku users.json i użyj ich w sparametryzowanym teście." }
    ],
    quiz: [
      { id: "q7-1-1", question: "Jaka jest główna zaleta Factory Pattern nad hard-coded data?", options: ["Szybkość","Reusable, type-safe, łatwe warianty (admin/user)","Mniej kodu","Brak zalet"], correctAnswer: 1 },
      { id: "q7-1-2", question: "Kiedy Builder Pattern jest lepszy od Factory?", options: ["Nigdy","Gdy obiekt ma wiele opcjonalnych pól — Builder daje czytelny fluent interface","Zawsze","Tylko dla testów API"], correctAnswer: 1 },
      { id: "q7-1-3", question: "Dlaczego faker.seed() jest ważny?", options: ["Nie jest","Zapewnia powtarzalność — te same dane przy każdym uruchomieniu, eliminuje flaky testy","Przyspiesza testy","Zmniejsza zużycie pamięci"], correctAnswer: 1 },
      { id: "q7-1-4", question: "Co to jest izolacja danych testowych?", options: ["Nic","Każdy test tworzy i sprząta własne dane — testy nie wpływają na siebie","Współdzielenie danych","Szyfrowanie danych"], correctAnswer: 1 },
      { id: "q7-1-5", question: "Dlaczego cleanup po teście jest konieczny?", options: ["Nie jest","Bez cleanup dane testowe zostają w systemie i kolejne testy mogą failować","Dla estetyki","Tylko w production"], correctAnswer: 1 },
      { id: "q7-1-6", question: "Kiedy użyć danych z pliku JSON?", options: ["Nigdy","Gdy wiele testów używa tego samego zestawu danych — zmiana w jednym pliku","Zawsze","Tylko dla API"], correctAnswer: 1 },
      { id: "q7-1-7", question: "Czym różni się Factory od Buildera?", options: ["To samo","Factory: metoda statyczna z domyślnymi wartościami. Builder: fluent interface, krok po kroku","Factory jest szybsze","Builder nie istnieje"], correctAnswer: 1 },
      { id: "q7-1-8", question: "Jak zapewnić unikalność danych testowych?", options: ["Nie trzeba","Timestamp (Date.now()), UUID, prefix per test — każdy test tworzy unikalne dane","Ręcznie","Stałe ID"], correctAnswer: 1 }
    ],
    references: [
      { title: "Faker.js — dokumentacja", url: "https://fakerjs.dev/" },
      { title: "Playwright — najlepsze praktyki", url: "https://playwright.dev/docs/best-practices" },
      { title: "Builder Pattern — Refactoring.Guru", url: "https://refactoring.guru/design-patterns/builder" }
    ],
    tipsAndTricks: [
      "💡 Factory dla prostych obiektów (User, Product), Builder dla złożonych z wieloma opcjonalnymi polami.",
      "💡 Zawsze używaj faker.seed() — bez tego testy z losowymi danymi są flaky.",
      "💡 Cleanup tracker w afterEach to najprostszy sposób na izolację — zbieraj ID, usuwaj na koniec.",
      "💡 Timestamp (Date.now()) w emailach/ID zapewnia unikalność bez dodatkowych bibliotek.",
      "💡 Pliki JSON są świetne dla danych które rzadko się zmieniają (np. lista krajów, kategorie produktów)."
    ],
    commonMistakes: [
      { mistake: "Brak cleanup po teście", solution: "Zawsze usuwaj utworzone dane. Użyj afterEach z cleanup trackerem — nawet jeśli test failnie, dane zostaną usunięte." },
      { mistake: "Faker.js bez seed()", solution: "Bez seed() każde uruchomienie generuje inne dane. To główna przyczyna flaky testów. Zawsze ustaw faker.seed(123)." },
      { mistake: "Wszystkie dane w jednym pliku JSON", solution: "Podziel według domeny: users.json, products.json, orders.json. Łatwiej znaleźć i utrzymać." },
      { mistake: "Hard-coded danych w 50 testach", solution: "Wyniesienie do Factory/JSON to 5 minut pracy, które oszczędza godziny przy każdej zmianie." }
    ]
  }
};
