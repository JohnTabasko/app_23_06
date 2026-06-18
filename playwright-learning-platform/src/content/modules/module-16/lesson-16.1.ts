import type { Lesson } from "../../../renderer/types";
export const lesson16_1: Lesson = {
  id: "16.1", moduleId: 16, title: "Testowanie w Dockerze", duration: "90 min",
  description: "Docker Compose for tests, Playwright Docker image, Testcontainers (PostgreSQL, Redis), tmpfs databases, healthchecks, CI parity, reproducible environments",
  order: 1, difficulty: "advanced",
  tags: ["Docker", "docker-compose", "Testcontainers", "PostgreSQL", "Redis", "Playwright-Docker", "environment"],
  content: {
    objective: `Po ukonczeniu tej lekcji:
- Tworzysz docker-compose.test.yml z pelnym srodowiskiem testowym
- Uruchamiasz testy Playwright w kontenerze Docker
- Uzywasz Testcontainers do programatycznego zarzadzania kontenerami
- Konfigurujesz tmpfs dla baz danych - 10x szybsze testy
- Eliminujesz "u mnie dziala" przez identyczne srodowiska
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

Docker to podstawa nowoczesnego testowania. docker-compose dla pełnego środowiska, Testcontainers dla programatycznych kontenerow w kodzie. Eliminujesz "u mnie działa", dostajesz reprodukowalne środowisko, przyspieszasz onboarding. Inwestycja zwraca się przy pierwszej awarii na produkcji spowodowanej różnicą środowisk.`,
    codeExamples: [
      `// docker-compose.test.yml - pelne srodowisko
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
      { id: "ex-16-1-1", title: "docker-compose.test.yml", description: "Stworz docker-compose z app, db (tmpfs), redis, mailhog. Uruchom i sprawdz czy aplikacja dziala." },
      { id: "ex-16-1-2", title: "Playwright w Docker", description: "Zbuduj obraz Playwright. Uruchom testy w kontenerze przeciwko docker-compose srodowisku." },
      { id: "ex-16-1-3", title: "Testcontainers", description: "Zainstaluj @testcontainers/postgresql. Zastap docker-compose PostgreSQL Testcontainerem." },
      { id: "ex-16-1-4", title: "tmpfs performance", description: "Zmierz czas 50 testow z tmpfs vs bez tmpfs. Jaka roznica?" },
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
      { mistake: "Brak Docker w testach", solution: "\"U mnie dziala\" ale nie na CI. Rozne wersje uslug. Docker daje identyczne srodowisko." },
      { mistake: "Baza na dysku zamiast tmpfs", solution: "Testy 10x wolniejsze. tmpfs trzyma dane w RAM." },
      { mistake: "Reczne sprzatanie kontenerow", solution: "Zapominasz zatrzymac = wycieki portow. Testcontainers sprzata automatycznie." }
    ],
  },
};
