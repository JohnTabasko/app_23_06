import type { Lesson } from "../../../renderer/types";

export const lesson23_4: Lesson = {
  "id": "23.4",
  "moduleId": 23,
  "title": "SLO, SLA, SLI i testowanie odporności",
  "duration": "135 min",
  "description": "Budżet błędów, alert fatigue, progi jakości, niezawodność, odporność usług i testy oparte na sygnałach produkcyjnych.",
  "order": 4,
  "difficulty": "advanced",
  "tags": [
    "slo",
    "sla",
    "sli",
    "reliability",
    "error-budget",
    "resilience"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz różnice między SLI, SLO i SLA, potrafisz zaproponować sensowny cel niezawodności dla funkcji oraz wiesz, jak łączyć testy automatyczne z sygnałami produkcyjnymi i budżetem błędów.",
    "theory": "# SLO, SLA, SLI i testowanie odporności\n\n## 1. Jakość jako poziom usługi\n\nNie każda funkcja musi działać z identycznym poziomem niezawodności. Panel administracyjny, checkout i eksport raportów mają różny wpływ na użytkownika. SLI, SLO i SLA pomagają rozmawiać o jakości w sposób mierzalny.\n\n## 2. SLI, SLO, SLA\n\n**SLI** to wskaźnik, np. procent udanych logowań lub p95 czasu checkoutu. **SLO** to cel, np. 99,9% udanych logowań w miesiącu. **SLA** to formalna umowa z konsekwencjami biznesowymi.\n\nTesterzy najczęściej pracują ze SLI i SLO: projektują testy, które pomagają wykrywać naruszenia i interpretować ich znaczenie.\n\n## 3. Error budget\n\nError budget określa, ile niedoskonałości system może mieć bez naruszenia SLO. Jeśli budżet błędów szybko się wyczerpuje, zespół powinien ograniczyć ryzykowne zmiany i skupić się na stabilności.\n\n## 4. Alert fatigue\n\nAlert powinien oznaczać potrzebę działania. Jeżeli alertów jest za dużo albo są mało istotne, zespół przestaje na nie reagować. Dobre alerty wynikają z SLO i wpływu na użytkownika, nie z każdej technicznej fluktuacji.\n\n## 5. Testowanie odporności\n\nTestowanie odporności obejmuje timeouty, retry, circuit breaker, fallback, degradację funkcji i zachowanie przy awarii zależności. Celem nie jest udowodnienie, że nic się nie zepsuje, lecz że system psuje się w sposób kontrolowany.\n\n## 6. Case study: logowanie\n\nSLI: procent udanych prób logowania bez błędów 5xx. SLO: 99,9% w skali 30 dni. Testy smoke sprawdzają logowanie po deployu, monitoring mierzy realne próby, alert uruchamia się przy spadku SLO burn rate. To połączenie testów i produkcyjnych sygnałów daje pełniejszy obraz jakości.\n\n## 7. Podsumowanie\n\nSLO przenosi rozmowę o jakości z poziomu intuicji na poziom mierzalnych oczekiwań. Tester full stack powinien umieć łączyć testy automatyczne z metrykami niezawodności i doświadczenia użytkownika.\n",
    "codeExamples": [
      "type SloDefinition = {\n  feature: string;\n  sli: string;\n  target: string;\n  window: string;\n  alertWhen: string;\n};\n\nconst loginSlo: SloDefinition = {\n  feature: 'Logowanie',\n  sli: 'Procent prób logowania bez odpowiedzi 5xx',\n  target: '99.9%',\n  window: '30 dni',\n  alertWhen: 'burn rate wskazuje wyczerpanie budżetu błędów w < 48h',\n};\n",
      "// Test odporności: zależność rekomendacji niedostępna, checkout nadal działa.\nawait recommendationService.disable();\nawait page.goto('/checkout');\nawait expect(page.getByRole('heading', { name: /podsumowanie/i })).toBeVisible();\nawait expect(page.getByText(/rekomendacje niedostępne/i)).toBeVisible();\n"
    ],
    "exercises": [
      {
        "id": "ex-23-4-1",
        "title": "Mapa sygnałów",
        "description": "Dla przepływu „SLO, SLA, SLI i testowanie odporności” wypisz logi, metryki i trace potrzebne do diagnozy awarii."
      },
      {
        "id": "ex-23-4-2",
        "title": "Correlation ID",
        "description": "Zaprojektuj sposób przekazywania correlation ID z testu przez API, kolejki i logi."
      },
      {
        "id": "ex-23-4-3",
        "title": "Dashboard diagnostyczny",
        "description": "Opisz panel Grafany dla krytycznego endpointu: p95, error rate, throughput i saturacja."
      },
      {
        "id": "ex-23-4-4",
        "title": "Alert użyteczny",
        "description": "Zaproponuj alert, który oznacza realny problem użytkownika, a nie tylko techniczny szum."
      },
      {
        "id": "ex-23-4-5",
        "title": "Analiza incydentu",
        "description": "Na podstawie przykładowej awarii opisz, jak przejdziesz od testu do logów, trace i przyczyny."
      },
      {
        "id": "ex-23-4-6",
        "title": "SLO dla funkcji",
        "description": "Zdefiniuj SLI, SLO i error budget dla logowania, checkoutu albo eksportu danych."
      }
    ],
    "quiz": [
      {
        "id": "q23-4-1",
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
        "id": "q23-4-2",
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
        "id": "q23-4-3",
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
        "id": "q23-4-4",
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
        "id": "q23-4-5",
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
        "id": "q23-4-6",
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
        "id": "q23-4-7",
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
        "id": "q23-4-8",
        "question": "Najważniejsza idea lekcji „SLO, SLA, SLI i testowanie odporności” to:",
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
