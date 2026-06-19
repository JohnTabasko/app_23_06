import type { Lesson } from "../../../renderer/types";

export const lesson23_1: Lesson = {
  "id": "23.1",
  "moduleId": 23,
  "title": "Logi, metryki i trace",
  "duration": "135 min",
  "description": "Trzy filary observability, logi strukturalne, metryki RED/USE, ślady rozproszone i ich zastosowanie w diagnostyce testów.",
  "order": 1,
  "difficulty": "advanced",
  "tags": [
    "observability",
    "logs",
    "metrics",
    "traces",
    "opentelemetry"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz trzy filary observability, potrafisz wskazać, jakie sygnały diagnostyczne są potrzebne dla krytycznego przepływu, i umiesz powiązać wyniki testów z logami, metrykami oraz trace.",
    "theory": "# Logi, metryki i trace\n\n## 1. Observability jako zdolność rozumienia systemu\n\nTest mówi, że coś się stało. Observability pomaga odpowiedzieć, dlaczego się stało. W nowoczesnych systemach, zwłaszcza rozproszonych, sama informacja o nieudanym teście jest zbyt uboga. Potrzebujemy widzieć requesty, opóźnienia, błędy, decyzje biznesowe, zdarzenia i zależności między usługami.\n\nObservability oznacza zdolność wnioskowania o stanie wewnętrznym systemu na podstawie sygnałów zewnętrznych. Klasyczne trzy filary to logi, metryki i trace. Każdy odpowiada na inne pytanie.\n\n## 2. Logi\n\nLogi opisują zdarzenia. Dobre logi są strukturalne, zawierają poziom ważności, timestamp, nazwę usługi, correlation ID i kontekst domenowy. Log „error occurred” jest prawie bezużyteczny. Log „payment authorization failed” z orderId, paymentProvider, errorCode i correlationId pozwala rozpocząć diagnozę.\n\n## 3. Metryki\n\nMetryki pokazują zachowanie w czasie. Dla usług HTTP często stosujemy model RED: rate, errors, duration. Dla zasobów infrastruktury model USE: utilization, saturation, errors. Tester powinien rozumieć p95, p99, error rate i throughput, ponieważ to one często mówią, czy regresja dotyczy realnego doświadczenia użytkownika.\n\n## 4. Trace\n\nTrace rozproszony pokazuje podróż jednego requestu przez wiele usług. Każdy segment nazywamy spanem. Trace pozwala zobaczyć, czy opóźnienie powstało w API, bazie, kolejce, dostawcy płatności czy usłudze faktur.\n\n## 5. Case study: wolny checkout\n\nTest E2E checkoutu przekracza timeout. Bez observability widzimy jedynie porażkę. Z metryk wiemy, że p95 endpointu płatności wzrosło do 2 sekund. Z trace widzimy, że większość czasu zajmuje zapytanie do bazy. Z logów dowiadujemy się, że brakuje indeksu po tenant_id. Dopiero połączenie sygnałów daje diagnozę.\n\n## 6. Podsumowanie\n\nObservability nie zastępuje testów. Sprawia, że testy stają się użyteczne diagnostycznie. Profesjonalny tester projektuje scenariusze tak, aby awaria zostawiała ślad prowadzący do przyczyny.\n",
    "codeExamples": [
      "// Przykład kontekstu diagnostycznego w teście Playwright.\nconst correlationId = `e2e-${Date.now()}`;\nawait context.setExtraHTTPHeaders({ 'x-correlation-id': correlationId });\n\nawait testInfo.attach('diagnostics.json', {\n  body: JSON.stringify({ correlationId, scenario: 'checkout' }, null, 2),\n  contentType: 'application/json',\n});\n",
      "// Przykład logu strukturalnego.\nlogger.info({\n  event: 'payment_authorization_failed',\n  orderId,\n  provider: 'stripe',\n  errorCode: 'card_declined',\n  correlationId,\n});\n"
    ],
    "exercises": [
      {
        "id": "ex-23-1-1",
        "title": "Mapa sygnałów",
        "description": "Dla przepływu „Logi, metryki i trace” wypisz logi, metryki i trace potrzebne do diagnozy awarii."
      },
      {
        "id": "ex-23-1-2",
        "title": "Correlation ID",
        "description": "Zaprojektuj sposób przekazywania correlation ID z testu przez API, kolejki i logi."
      },
      {
        "id": "ex-23-1-3",
        "title": "Dashboard diagnostyczny",
        "description": "Opisz panel Grafany dla krytycznego endpointu: p95, error rate, throughput i saturacja."
      },
      {
        "id": "ex-23-1-4",
        "title": "Alert użyteczny",
        "description": "Zaproponuj alert, który oznacza realny problem użytkownika, a nie tylko techniczny szum."
      },
      {
        "id": "ex-23-1-5",
        "title": "Analiza incydentu",
        "description": "Na podstawie przykładowej awarii opisz, jak przejdziesz od testu do logów, trace i przyczyny."
      },
      {
        "id": "ex-23-1-6",
        "title": "SLO dla funkcji",
        "description": "Zdefiniuj SLI, SLO i error budget dla logowania, checkoutu albo eksportu danych."
      }
    ],
    "quiz": [
      {
        "id": "q23-1-1",
        "question": "Jakie są trzy klasyczne filary observability?",
        "options": [
          "Logi, metryki i trace",
          "HTML, CSS i JS",
          "Unit, mock i spy",
          "Merge, rebase i commit"
        ],
        "correctAnswer": 0,
        "explanation": "Logi, metryki i ślady rozproszone pokazują różne wymiary zachowania systemu."
      },
      {
        "id": "q23-1-2",
        "question": "Po co stosować correlation ID?",
        "options": [
          "Aby połączyć zdarzenia jednego przepływu w wielu usługach",
          "Aby przyspieszyć CSS",
          "Aby zastąpić testy",
          "Aby ukryć błędy"
        ],
        "correctAnswer": 0,
        "explanation": "Correlation ID umożliwia prześledzenie requestu przez frontend, API, kolejki i backend."
      },
      {
        "id": "q23-1-3",
        "question": "Czym jest SLI?",
        "options": [
          "Mierzalnym wskaźnikiem poziomu usługi",
          "Losowym logiem",
          "Typem testu manualnego",
          "Nazwą branchy"
        ],
        "correctAnswer": 0,
        "explanation": "SLI to konkretna miara, np. procent udanych żądań lub p95 czasu odpowiedzi."
      },
      {
        "id": "q23-1-4",
        "question": "Czym jest SLO?",
        "options": [
          "Docelowym poziomem SLI uzgodnionym z biznesem lub zespołem",
          "Dowolnym screenshotem",
          "Narzędziem do mocków",
          "Formatem commita"
        ],
        "correctAnswer": 0,
        "explanation": "SLO określa oczekiwany poziom jakości usługi."
      },
      {
        "id": "q23-1-5",
        "question": "Co oznacza alert fatigue?",
        "options": [
          "Zobojętnienie na zbyt liczne lub mało użyteczne alerty",
          "Brak testów jednostkowych",
          "Szybki endpoint",
          "Udany deploy"
        ],
        "correctAnswer": 0,
        "explanation": "Zbyt wiele alertów niskiej jakości sprawia, że zespół przestaje reagować."
      },
      {
        "id": "q23-1-6",
        "question": "Kiedy trace rozproszony jest szczególnie przydatny?",
        "options": [
          "Gdy request przechodzi przez wiele usług",
          "Tylko przy lokalnym CSS",
          "Wyłącznie w README",
          "Nigdy w mikroserwisach"
        ],
        "correctAnswer": 0,
        "explanation": "Trace pokazuje segmenty przepływu i opóźnienia między usługami."
      },
      {
        "id": "q23-1-7",
        "question": "Co powinien zrobić test po wykryciu awarii krytycznego przepływu?",
        "options": [
          "Zostawić kontekst diagnostyczny: correlation ID, trace, screenshot lub logi",
          "Ukryć błąd",
          "Usunąć raport",
          "Zawsze powtórzyć bez zapisu"
        ],
        "correctAnswer": 0,
        "explanation": "Dobry test skraca drogę od objawu do przyczyny."
      },
      {
        "id": "q23-1-8",
        "question": "Najważniejsza idea lekcji „Logi, metryki i trace” to:",
        "options": [
          "Jakość trzeba umieć obserwować, nie tylko testować",
          "Metryki zastępują wymagania",
          "Alertów powinno być jak najwięcej",
          "Logi są zbędne"
        ],
        "correctAnswer": 0,
        "explanation": "Observability rozszerza testowanie o zdolność rozumienia działania systemu."
      }
    ],
    "references": [
      {
        "title": "OpenTelemetry Documentation",
        "url": "https://opentelemetry.io/docs/",
        "description": "Standard zbierania metryk, logów i śladów rozproszonych."
      },
      {
        "title": "Prometheus Documentation",
        "url": "https://prometheus.io/docs/introduction/overview/",
        "description": "System metryk i alertowania powszechnie używany w środowiskach cloud native."
      },
      {
        "title": "Grafana Documentation",
        "url": "https://grafana.com/docs/",
        "description": "Platforma wizualizacji metryk, logów i śladów."
      },
      {
        "title": "Google SRE Book",
        "url": "https://sre.google/sre-book/table-of-contents/",
        "description": "Klasyczne źródło wiedzy o SLI, SLO, error budget i niezawodności."
      }
    ],
    "tipsAndTricks": [
      "Każdy krytyczny test E2E powinien zostawiać identyfikator korelacyjny możliwy do znalezienia w logach backendu.",
      "Metryka bez kontekstu biznesowego bywa szumem; alert powinien oznaczać potrzebę działania.",
      "Trace rozproszony jest szczególnie cenny tam, gdzie request przechodzi przez kilka usług i kolejkę.",
      "SLO powinno wynikać z doświadczenia użytkownika, a nie wyłącznie z wygody infrastruktury."
    ],
    "commonMistakes": [
      {
        "mistake": "Logi bez correlation ID",
        "solution": "Dodawaj identyfikator przepływu do requestów, zdarzeń, logów i załączników testowych."
      },
      {
        "mistake": "Alerty na każdą drobną anomalię",
        "solution": "Projektuj alerty wokół SLO i wpływu na użytkownika, aby uniknąć alert fatigue."
      },
      {
        "mistake": "Brak dashboardu dla testowanych przepływów",
        "solution": "Dla krytycznych scenariuszy przygotuj metryki i widoki diagnostyczne."
      },
      {
        "mistake": "Test kończy się na błędzie bez kontekstu",
        "solution": "Dołącz trace, logi, request/response i dane środowiskowe do raportu testu."
      }
    ]
  }
};
