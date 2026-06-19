import type { Lesson } from "../../../renderer/types";

export const lesson18_3: Lesson = {
  "id": "18.3",
  "moduleId": 18,
  "title": "Node.js, npm i struktura projektu testowego",
  "duration": "120 min",
  "description": "package.json, scripts, env variables, konfiguracja, filesystem, procesy, struktura katalogów i uruchamianie narzędzi testowych.",
  "order": 3,
  "difficulty": "beginner",
  "tags": [
    "node",
    "npm",
    "package-json",
    "env",
    "project-structure",
    "configuration"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zorganizować projekt testowy w Node.js, świadomie używać package.json i skryptów npm, zarządzać konfiguracją środowiskową oraz projektować strukturę katalogów wspierającą utrzymanie testów.",
    "theory": "# Node.js, npm i struktura projektu testowego\n\n## 1. Projekt testowy jako aplikacja\n\nFramework testowy jest aplikacją. Ma zależności, konfigurację, strukturę katalogów, punkty wejścia, artefakty, logi i cykl życia. Jeśli traktujemy testy jak zbiór luźnych skryptów, szybko pojawia się chaos: nie wiadomo, jak uruchomić regresję, gdzie dodać helper, które zmienne środowiskowe są wymagane i dlaczego lokalnie działa, a w CI nie.\n\nNode.js i npm są fundamentem większości współczesnych projektów Playwright. Tester full stack powinien rozumieć je na tyle, aby diagnozować problemy instalacji, wersji, skryptów, konfiguracji i środowiska.\n\n## 2. package.json jako kontrakt uruchomieniowy\n\n`package.json` opisuje, czym jest projekt i jak go uruchamiać. Dla zespołu testowego najważniejsze są skrypty. Powinny być przewidywalne i nazwane zgodnie z intencją:\n\n```json\n{\n  \"scripts\": {\n    \"test\": \"playwright test\",\n    \"test:smoke\": \"playwright test --grep @smoke\",\n    \"test:headed\": \"playwright test --headed\",\n    \"test:debug\": \"playwright test --debug\",\n    \"lint\": \"eslint .\",\n    \"typecheck\": \"tsc --noEmit\"\n  }\n}\n```\n\nDobrze zaprojektowane skrypty są dokumentacją. Nowa osoba w zespole nie powinna pytać, jak uruchomić smoke testy — powinna zobaczyć to w `npm run`.\n\n## 3. npm ci kontra npm install\n\nW CI używamy zwykle `npm ci`, ponieważ instaluje zależności dokładnie według `package-lock.json`. `npm install` może aktualizować lockfile i wprowadzać różnice między środowiskami. Determinizm zależności jest częścią stabilności testów.\n\nJeżeli testy przechodzą lokalnie, ale padają w CI, jednym z pierwszych pytań powinno być: czy oba środowiska używają tej samej wersji Node.js i tych samych zależności?\n\n## 4. Zmienne środowiskowe i konfiguracja\n\nTesty potrzebują konfiguracji: bazowego URL, danych logowania, flag, identyfikatorów tenantów, adresów usług pomocniczych. Nie należy wpisywać sekretów w kod. Konfigurację środowiskową wczytujemy przez `process.env`, a następnie walidujemy.\n\nPrzykład:\n\n```typescript\nfunction requireEnv(name: string): string {\n  const value = process.env[name];\n  if (!value) throw new Error(`Missing required env variable: ${name}`);\n  return value;\n}\n```\n\nBrak walidacji zmiennych prowadzi do błędów późnych i nieczytelnych. Lepiej przerwać start testów komunikatem „Missing BASE_URL” niż otrzymać serię timeoutów.\n\n## 5. Struktura katalogów\n\nNie istnieje jedna idealna struktura, ale dobra struktura ujawnia odpowiedzialności. Przykład:\n\n```text\ntests/\n  e2e/\n  api/\n  contract/\n  accessibility/\nsrc/\n  pages/\n  components/\n  fixtures/\n  clients/\n  builders/\n  assertions/\n  config/\n```\n\nStruktura powinna odpowiadać architekturze testów. Jeżeli projekt ma silną warstwę API, warto wydzielić klientów API. Jeżeli dużo pracuje z danymi, potrzebne są builders i cleanup. Jeżeli ma wiele stron, Page Object Model powinien być podzielony rozsądnie.\n\n## 6. Artefakty testowe\n\nTesty generują raporty, trace, screenshoty, video, pliki pobrane i logi. Muszą mieć przewidywalne miejsce i nie powinny trafiać do repozytorium. `.gitignore` powinien obejmować:\n\n```text\nnode_modules/\nplaywright-report/\ntest-results/\n.env\n.env.*\n```\n\nW CI artefakty powinny być publikowane nawet wtedy, gdy testy się nie powiodą. Raport po nieudanym teście jest często cenniejszy niż raport po sukcesie.\n\n## 7. Case study: „u mnie działa”\n\nZespół ma flaky pipeline. Lokalnie testy przechodzą, w CI padają na braku zmiennej `BASE_URL`. Problem nie był widoczny, bo konfiguracja była odczytywana bez walidacji, a testy po prostu próbowały otworzyć `undefined/login`. Po dodaniu modułu konfiguracji z walidacją błąd stał się natychmiastowy i czytelny. Czas diagnozy spadł z kilkudziesięciu minut do kilku sekund.\n\n## 8. Podsumowanie\n\nNode.js, npm i struktura projektu są niewidoczną infrastrukturą automatyzacji. Dobrze zaprojektowane skrypty, walidowana konfiguracja i czytelna organizacja katalogów sprawiają, że testy są łatwe do uruchomienia, utrzymania i diagnozowania. Bez tego nawet najlepsze scenariusze szybko stają się kosztowne.\n\n## Pytania kontrolne\n\n1. Dlaczego w CI preferujemy npm ci?\n2. Jakie skrypty powinien mieć profesjonalny projekt testowy?\n3. Dlaczego warto walidować zmienne środowiskowe na starcie?\n4. Jak rozdzielić katalogi pages, fixtures, clients i builders?\n5. Jakie artefakty powinny być ignorowane przez Git, ale publikowane w CI?\n",
    "codeExamples": [
      "// src/config/env.ts\nexport function requireEnv(name: string): string {\n  const value = process.env[name];\n  if (!value) {\n    throw new Error(`Missing required environment variable: ${name}`);\n  }\n  return value;\n}\n\nexport const testEnv = {\n  baseURL: requireEnv('BASE_URL'),\n  adminEmail: requireEnv('ADMIN_EMAIL'),\n  runId: process.env.RUN_ID ?? `local-${Date.now()}`,\n};\n",
      "{\n  \"scripts\": {\n    \"test\": \"playwright test\",\n    \"test:smoke\": \"playwright test --grep @smoke\",\n    \"test:api\": \"playwright test tests/api\",\n    \"test:e2e\": \"playwright test tests/e2e\",\n    \"test:debug\": \"playwright test --debug\",\n    \"lint\": \"eslint src tests\",\n    \"typecheck\": \"tsc --noEmit\"\n  }\n}\n"
    ],
    "exercises": [
      {
        "id": "ex-18-3-1",
        "title": "Projekt package.json",
        "description": "Zaprojektuj sekcję scripts dla projektu z testami smoke, API, E2E, debug, lint i typecheck."
      },
      {
        "id": "ex-18-3-2",
        "title": "Walidacja env",
        "description": "Napisz moduł konfiguracji, który wymaga BASE_URL i ADMIN_EMAIL oraz dodaje domyślny RUN_ID."
      },
      {
        "id": "ex-18-3-3",
        "title": "Struktura katalogów",
        "description": "Zaproponuj strukturę projektu testowego dla aplikacji SaaS z UI, API, DB i kontraktami."
      },
      {
        "id": "ex-18-3-4",
        "title": "Gitignore",
        "description": "Przygotuj .gitignore dla projektu Playwright, uwzględniając raporty, trace, sekrety i zależności."
      },
      {
        "id": "ex-18-3-5",
        "title": "Diagnoza CI",
        "description": "Opisz procedurę diagnozy sytuacji: lokalnie działa, w CI nie działa."
      },
      {
        "id": "ex-18-3-6",
        "title": "Artefakty",
        "description": "Zaprojektuj strategię publikacji raportów i trace w CI dla testów zakończonych błędem."
      }
    ],
    "quiz": [
      {
        "id": "q18-3-1",
        "question": "Dlaczego npm ci jest preferowane w CI?",
        "options": [
          "Instaluje zależności deterministycznie z lockfile",
          "Zawsze aktualizuje zależności",
          "Nie wymaga package.json",
          "Uruchamia testy automatycznie"
        ],
        "correctAnswer": 0,
        "explanation": "npm ci używa package-lock.json i zapewnia powtarzalność instalacji."
      },
      {
        "id": "q18-3-2",
        "question": "Co powinien komunikować dobry skrypt npm?",
        "options": [
          "Intencję uruchomienia",
          "Tylko nazwisko autora",
          "Losowy skrót",
          "Sekret produkcyjny"
        ],
        "correctAnswer": 0,
        "explanation": "Nazwa skryptu powinna mówić, co zostanie uruchomione i po co."
      },
      {
        "id": "q18-3-3",
        "question": "Dlaczego walidujemy zmienne środowiskowe?",
        "options": [
          "Aby błędy konfiguracji były wczesne i czytelne",
          "Aby ukryć problemy",
          "Aby spowolnić testy",
          "Aby uniknąć TypeScriptu"
        ],
        "correctAnswer": 0,
        "explanation": "Brak konfiguracji powinien zostać wykryty przed startem długiej serii testów."
      },
      {
        "id": "q18-3-4",
        "question": "Co nie powinno trafiać do repozytorium?",
        "options": [
          "Sekrety, node_modules, raporty i trace",
          "Kod testów",
          "Konfiguracja przykładowa",
          "README"
        ],
        "correctAnswer": 0,
        "explanation": "Artefakty i sekrety są generowane lub poufne; nie powinny być commitowane."
      },
      {
        "id": "q18-3-5",
        "question": "Po co wydzielać clients dla API?",
        "options": [
          "Aby ukryć logikę requestów i ujednolicić komunikację z API",
          "Aby zwiększyć liczbę plików bez powodu",
          "Aby zastąpić asercje",
          "Tylko dla CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Klienci API porządkują requesty, autoryzację i obsługę odpowiedzi."
      },
      {
        "id": "q18-3-6",
        "question": "Kiedy publikować artefakty w CI?",
        "options": [
          "Szczególnie przy błędach, najlepiej zawsze dla raportów diagnostycznych",
          "Nigdy",
          "Tylko lokalnie",
          "Wyłącznie po release"
        ],
        "correctAnswer": 0,
        "explanation": "Artefakty po awarii są kluczowe do diagnozy."
      },
      {
        "id": "q18-3-7",
        "question": "Co oznacza 'projekt testowy jest aplikacją'?",
        "options": [
          "Ma zależności, konfigurację, strukturę i cykl życia",
          "Nie wymaga utrzymania",
          "Nie potrzebuje CI",
          "Nie powinien mieć package.json"
        ],
        "correctAnswer": 0,
        "explanation": "Framework testowy musi być utrzymywany jak każdy inny projekt programistyczny."
      },
      {
        "id": "q18-3-8",
        "question": "Co jest pierwszym krokiem przy problemie 'lokalnie działa, w CI nie'?",
        "options": [
          "Porównać wersje, zależności, env i artefakty",
          "Usunąć test",
          "Dodać waitForTimeout",
          "Zignorować pipeline"
        ],
        "correctAnswer": 0,
        "explanation": "Różnice środowiskowe są częstą przyczyną takich problemów."
      }
    ],
    "references": [
      {
        "title": "TypeScript Handbook",
        "url": "https://www.typescriptlang.org/docs/",
        "description": "Oficjalny podręcznik języka TypeScript."
      },
      {
        "title": "Node.js Documentation",
        "url": "https://nodejs.org/docs/latest/api/",
        "description": "Dokumentacja runtime’u Node.js i jego standardowych modułów."
      },
      {
        "title": "Git Documentation",
        "url": "https://git-scm.com/doc",
        "description": "Oficjalna dokumentacja systemu kontroli wersji Git."
      },
      {
        "title": "Conventional Commits",
        "url": "https://www.conventionalcommits.org/",
        "description": "Standard opisywania zmian w historii repozytorium."
      }
    ],
    "tipsAndTricks": [
      "Uruchom `npm run` w nowym projekcie — lista skryptów powinna sama wyjaśniać podstawowy workflow.",
      "Waliduj konfigurację na starcie, zanim testy zaczną generować mylące timeouty.",
      "Artefakty testów ignoruj w Git, ale publikuj w CI.",
      "Struktura katalogów powinna odzwierciedlać odpowiedzialności, nie osobiste preferencje autora."
    ],
    "commonMistakes": [
      {
        "mistake": "Brak lockfile albo ignorowanie go w CI",
        "solution": "Commituj package-lock.json i używaj npm ci."
      },
      {
        "mistake": "Sekrety w kodzie",
        "solution": "Używaj zmiennych środowiskowych i secret managera w CI."
      },
      {
        "mistake": "Nieczytelne skrypty",
        "solution": "Nazwij skrypty zgodnie z intencją: test:smoke, test:api, typecheck."
      },
      {
        "mistake": "Brak publikacji artefaktów",
        "solution": "Uploaduj raporty, trace i screenshoty zawsze, gdy testy mogą się nie powieść."
      }
    ]
  }
};
