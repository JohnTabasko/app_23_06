import type { Lesson } from "../../../renderer/types";
export const lesson16_1: Lesson = {
  id: "16.1", moduleId: 16, title: "Testowanie w Dockerze", duration: "90 min",
  description: "Docker Compose for tests, Playwright Docker image, Testcontainers (PostgreSQL, Redis), tmpfs databases, healthchecks, CI parity, reproducible environments",
  order: 1, difficulty: "advanced",
  tags: ["Docker", "docker-compose", "Testcontainers", "PostgreSQL", "Redis", "Playwright-Docker", "environment"],
  content: {
    objective: `Po ukończeniu tej lekcji:
- Tworzysz docker-compose.test.yml z pelnym środowiskiem testowym
- Uruchamiasz testy Playwright w kontenerze Docker
- Uzywasz Testcontainers do programatycznego zarzadzania kontenerami
- Konfigurujesz tmpfs dla baz danych - 10x szybsze testy
- Eliminujesz "u mnie dziala" przez identyczne środowiska
- Rozumiesz kiedy docker-compose a kiedy Testcontainers`,
    theory: `# 16.1: Testowanie w Dockerze

## Dlaczego Docker w testach?

"U mnie działa" - to zdanie kosztuje zespoły miliony godzin debugowania. Docker eliminuje "u mnie działa" przez identyczne środowisko na deweloperce, CI i produkcji. Dla testera automatyzującego Docker to:
- **Reprodukowalne środowisko**: ta sama baza, ten sam Redis, te same wersje
- **Izolacja**: test nie brudzi lokalnego systemu
- **Szybki setup**: docker-compose up zamiast 2-godzinnej instalacji
- **CI parity**: to samo co na CI, tylko lokalnie

## Docker Compose dla testów

\`\`\`yaml
# docker-compose.test.yml
version: "3.8"
services:
  app:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgresql://test:test@db:5432/testdb
      REDIS_URL: redis://redis:6379
    depends_on: [db, redis]

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: test
      POSTGRES_PASSWORD: test
      POSTGRES_DB: testdb
    ports: ["5432:5432"]
    tmpfs: /var/lib/postgresql/data  # SZYBKO! W RAM

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]

  mailhog:
    image: mailhog/mailhog
    ports: ["1025:1025", "8025:8025"]
\`\`\`

**Dlaczego tmpfs dla bazy?** Testy ciągle tworzą i usuwają dane. tmpfs trzyma dane w RAM zamiast na dysku - 10x szybsze testy integracyjne.

## Uruchamianie testów w Docker

\`\`\`bash
# 1. Uruchom środowisko
docker-compose -f docker-compose.test.yml up -d

# 2. Czekaj na gotowość (healthcheck)
docker-compose -f docker-compose.test.yml exec -T app \
  sh -c "while ! curl -s http://localhost:3000/health; do sleep 1; done"

# 3. Uruchom testy Playwright
npx playwright test

# 4. Sprzątanie
docker-compose -f docker-compose.test.yml down -v
\`\`\`

## Playwright w Docker

\`\`\`dockerfile
# Dockerfile.playwright
FROM mcr.microsoft.com/playwright:v1.60.0-focal

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]
\`\`\`

\`\`\`yaml
# docker-compose.ci.yml - CI runner
services:
  playwright:
    build:
      context: .
      dockerfile: Dockerfile.playwright
    depends_on: [app, db]
    environment:
      BASE_URL: http://app:3000
\`\`\`

## Testcontainers - programatyczne kontenery

**Dlaczego Testcontainers zamiast docker-compose?** Testcontainers uruchamia kontenery z poziomu kodu testowego. Zero zewnętrznych skryptów. Kontener żyje tylko podczas testu - automatyczne sprzątanie.

\`\`\`typescript
import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { RedisContainer } from "@testcontainers/redis";

test.describe("z testcontainers", () => {
  let postgres: PostgreSqlContainer;
  let redis: RedisContainer;

  test.beforeAll(async () => {
    postgres = await new PostgreSqlContainer("postgres:16-alpine")
      .withDatabase("testdb")
      .withUsername("test")
      .withPassword("test")
      .start();

    redis = await new RedisContainer("redis:7-alpine").start();

    process.env.DATABASE_URL = postgres.getConnectionUri();
    process.env.REDIS_URL = redis.getConnectionUri();
  });

  test.afterAll(async () => {
    await postgres.stop();
    await redis.stop();
  });

  test("test z prawdziwym PostgreSQL i Redis", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
  });
});
\`\`\`

**Zalety Testcontainers:**
- Jedna komenda: \`npx playwright test\` - reszta automatycznie
- Losowe porty = brak konfliktów
- Kontener tylko na czas testu - zero wycieków
- Działa w CI bez Docker-in-Docker (Ryuk container)

## Podsumowanie

Docker to podstawa nowoczesnego testowania. docker-compose dla pełnego środowiska, Testcontainers dla programatycznych kontenerow w kodzie. Eliminujesz "u mnie działa", dostajesz reprodukowalne środowisko, przyspieszasz onboarding. Inwestycja zwraca się przy pierwszej awarii na produkcji spowodowanej różnicą środowisk.

## Rozdział podręcznikowy

### Wprowadzenie

Zagadnienie **Testowanie w Dockerze** należy rozumieć nie jako pojedynczą technikę, lecz jako fragment większego systemu jakości. W profesjonalnym projekcie tester full stack porusza się pomiędzy wymaganiami biznesowymi, kodem aplikacji, interfejsem użytkownika, API, bazą danych, środowiskiem uruchomieniowym i procesem dostarczania. Ta lekcja mieści się w obszarze **projektów praktycznych i tematów zaawansowanych**, a więc koncentruje się na łączeniu wiedzy w realistycznych projektach oraz obsłudze integracji zewnętrznych.

Zakres lekcji można streścić następująco: Docker Compose for tests, Playwright Docker image, Testcontainers (PostgreSQL, Redis), tmpfs databases, healthchecks, CI parity, reproducible environments.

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

test('Testowanie w Dockerze: scenariusz opisany językiem domeny', async ({ page }, testInfo) => {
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
      `// docker-compose.test.yml - pelne środowisko
services:
  app: { build: ., ports: ["3000:3000"] }
  db: { image: postgres:16-alpine, tmpfs: /var/lib/postgresql/data }
  redis: { image: redis:7-alpine }`,
      `// Testcontainers PostgreSQL
const pg = await new PostgreSqlContainer("postgres:16-alpine")
  .withDatabase("testdb")
  .start();
process.env.DATABASE_URL = pg.getConnectionUri();`,
      `// Docker run Playwright
docker run --rm --network host \
  -v $(pwd):/app -w /app \
  mcr.microsoft.com/playwright:v1.60.0-focal \
  npx playwright test`,
      `// CI: docker-compose + Playwright
docker-compose -f docker-compose.test.yml up -d
docker-compose exec -T playwright npx playwright test
docker-compose down -v`
    ],
    exercises: [
      { id: "ex-16-1-1", title: "docker-compose.test.yml", description: "Stworz docker-compose z app, db (tmpfs), redis, mailhog. Uruchom i sprawdź czy aplikacja dziala." },
      { id: "ex-16-1-2", title: "Playwright w Docker", description: "Zbuduj obraz Playwright. Uruchom testy w kontenerze przeciwko docker-compose środowisku." },
      { id: "ex-16-1-3", title: "Testcontainers", description: "Zainstaluj @testcontainers/postgresql. Zastap docker-compose PostgreSQL Testcontainerem." },
      { id: "ex-16-1-4", title: "tmpfs performance", description: "Zmierz czas 50 testow z tmpfs vs bez tmpfs. Jaka różnica?" },
      { id: "ex-16-1-5", title: "CI pipeline", description: "Skonfiguruj GitHub Actions z docker-compose. Uruchom testy w kontenerze." }
    ],
    quiz: [
      { id: "q16-1-1", question: "Docker w testach eliminuje:", options: ["Kod", "\"U mnie dziala\"", "Testy", "CI"], correctAnswer: 1 },
      { id: "q16-1-2", question: "tmpfs dla bazy daje:", options: ["Nic", "10x szybsze testy (dane w RAM)", "Wolniej", "Wiecej RAM"], correctAnswer: 1 },
      { id: "q16-1-3", question: "Testcontainers vs docker-compose:", options: ["To samo", "Testcontainers = kontenery z kodu, automatyczne sprzatanie", "docker-compose jest lepsze", "Zaden"], correctAnswer: 1 },
      { id: "q16-1-4", question: "Obraz Playwright do Docker:", options: ["node:alpine", "mcr.microsoft.com/playwright:v1.60.0-focal", "ubuntu:latest", "python:3"], correctAnswer: 1 },
      { id: "q16-1-5", question: "getConnectionUri() zwraca:", options: ["Nic", "URL polaczenia do kontenera", "Port", "Logi"], correctAnswer: 1 },
      { id: "q16-1-6", question: "Kiedy Testcontainers zamiast compose?", options: ["Nigdy", "Gdy chcesz kontenery z poziomu kodu testowego", "Zawsze", "Tylko na CI"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Docker", url: "https://playwright.dev/docs/docker" },
      { title: "Testcontainers Node", url: "https://node.testcontainers.org/" },
      { title: "Docker Compose", url: "https://docs.docker.com/compose/" }
    ],
    tipsAndTricks: [
      "tmpfs dla baz testowych - dane w RAM, 10x szybciej, zero sprzatania.",
      "Testcontainers: jeden import, kontener zyje tylko podczas testu.",
      "Playwright Docker image ma wszystko: Chromium, Firefox, WebKit + deps.",
      "healthcheck przed testami - nie startuj testow gdy app niegotowa.",
      "Losowe porty w Testcontainers - brak konfliktow miedzy rownoleglymi testami."
    ],
    commonMistakes: [
      { mistake: "Brak Docker w testach", solution: "\"U mnie dziala\" ale nie na CI. Rozne wersje uslug. Docker daje identyczne środowisko." },
      { mistake: "Baza na dysku zamiast tmpfs", solution: "Testy 10x wolniejsze. tmpfs trzyma dane w RAM." },
      { mistake: "Reczne sprzatanie kontenerow", solution: "Zapominasz zatrzymac = wycieki portow. Testcontainers sprzata automatycznie." }
    ],
  },
};
