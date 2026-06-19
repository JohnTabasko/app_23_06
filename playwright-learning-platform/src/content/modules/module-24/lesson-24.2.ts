import type { Lesson } from "../../../renderer/types";

export const lesson24_2: Lesson = {
  "id": "24.2",
  "moduleId": 24,
  "title": "k6 fundamentals",
  "duration": "135 min",
  "description": "Scenariusze k6, VUs, stages, thresholds, checks, custom metrics, raportowanie i uruchamianie testów wydajnościowych w CI.",
  "order": 2,
  "difficulty": "advanced",
  "tags": [
    "k6",
    "vus",
    "thresholds",
    "checks",
    "load-testing",
    "ci"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz napisać test k6 z realistycznym scenariuszem, checks, thresholds i metrykami, a także włączyć go jako kontrolę regresji wydajnościowej w CI.",
    "theory": "# k6 fundamentals\n\n## 1. k6 jako narzędzie inżynierskie\n\nk6 pozwala pisać testy wydajnościowe w JavaScripcie i uruchamiać je lokalnie, w CI lub w chmurze. Jego siła polega na tym, że scenariusz testu jest kodem: można go wersjonować, reviewować i łączyć z wymaganiami jakościowymi.\n\n## 2. VUs, iterations i stages\n\nVirtual Users reprezentują równoległych użytkowników. Iteracja to jedno przejście przez funkcję testową. Stages opisują zmianę obciążenia w czasie: ramp-up, plateau, ramp-down. Dobry scenariusz nie zawsze oznacza maksymalną liczbę VUs; powinien odtwarzać realistyczny profil ruchu.\n\n## 3. Checks i thresholds\n\nChecks są lokalnymi asercjami, np. status 200. Thresholds są kryteriami jakości całego testu: p95 poniżej 300 ms, error rate poniżej 1%, brak przekroczenia czasu. Thresholds decydują, czy test kończy się sukcesem w CI.\n\n## 4. Metryki niestandardowe\n\nk6 pozwala tworzyć własne metryki, np. czas checkoutu, liczbę błędów płatności albo opóźnienie konkretnego endpointu. Dzięki temu raport mówi językiem produktu, a nie tylko protokołu HTTP.\n\n## 5. Dane i korelacja\n\nTesty k6 muszą używać danych kontrolowanych. Jeśli każdy VU loguje się tym samym użytkownikiem, wyniki będą zafałszowane przez blokady, cache lub limity. Warto przygotować pulę kont, produktów i identyfikatorów.\n\n## 6. k6 w CI\n\nNie każdy test wydajnościowy nadaje się do każdego PR. Krótkie testy regresyjne z progami można uruchamiać często. Dłuższe testy load/stress lepiej uruchamiać nocą, przed wydaniem albo na żądanie.\n\n## 7. Podsumowanie\n\nk6 jest szczególnie wartościowe, gdy test wydajnościowy staje się częścią procesu inżynierskiego: ma kod, review, progi i interpretację. Wtedy wydajność przestaje być jednorazowym audytem, a staje się stałą kontrolą jakości.\n",
    "codeExamples": [
      "import http from 'k6/http';\nimport { check, sleep } from 'k6';\n\nexport const options = {\n  stages: [\n    { duration: '2m', target: 50 },\n    { duration: '5m', target: 50 },\n    { duration: '1m', target: 0 },\n  ],\n  thresholds: {\n    http_req_failed: ['rate<0.01'],\n    http_req_duration: ['p(95)<300'],\n  },\n};\n\nexport default function () {\n  const response = http.get('https://example.test/api/catalog');\n  check(response, { 'catalog status 200': (r) => r.status === 200 });\n  sleep(1);\n}\n",
      "import { Trend } from 'k6/metrics';\nexport const checkoutDuration = new Trend('checkout_duration');\n\n// checkoutDuration.add(durationMs);\n"
    ],
    "exercises": [
      {
        "id": "ex-24-2-1",
        "title": "Profil obciążenia",
        "description": "Dla scenariusza „k6 fundamentals” opisz liczbę użytkowników, ramp-up, czas trwania, dane wejściowe i kryteria sukcesu."
      },
      {
        "id": "ex-24-2-2",
        "title": "Metryki sukcesu",
        "description": "Zdefiniuj p95, p99, error rate, throughput i progi akceptacji dla krytycznego endpointu."
      },
      {
        "id": "ex-24-2-3",
        "title": "Analiza bottlenecku",
        "description": "Na podstawie hipotetycznych metryk CPU, DB i latency wskaż najbardziej prawdopodobne wąskie gardło."
      },
      {
        "id": "ex-24-2-4",
        "title": "Thresholds w CI",
        "description": "Zaprojektuj progi, które blokują regresję wydajnościową, ale nie generują fałszywych alarmów."
      },
      {
        "id": "ex-24-2-5",
        "title": "Dane testowe",
        "description": "Opisz, jakie dane są potrzebne do wiarygodnego testu wydajnościowego i jak je przygotujesz."
      },
      {
        "id": "ex-24-2-6",
        "title": "Raport wydajnościowy",
        "description": "Przygotuj strukturę raportu: cel, środowisko, profil, wyniki, wnioski i rekomendacje."
      }
    ],
    "quiz": [
      {
        "id": "q24-2-1",
        "question": "Co jest pierwszym krokiem testu wydajnościowego?",
        "options": [
          "Określenie celu, profilu obciążenia i kryteriów sukcesu",
          "Uruchomienie maksymalnej liczby wątków",
          "Losowy wybór endpointu",
          "Wyłączenie logów"
        ],
        "correctAnswer": 0,
        "explanation": "Bez celu i profilu obciążenia wynik jest trudny do interpretacji."
      },
      {
        "id": "q24-2-2",
        "question": "Dlaczego średnia latency bywa myląca?",
        "options": [
          "Ukrywa ogon rozkładu i problemy części użytkowników",
          "Zawsze jest równa p95",
          "Nie da się jej policzyć",
          "Dotyczy tylko UI"
        ],
        "correctAnswer": 0,
        "explanation": "Percentyle pokazują doświadczenie wolniejszych żądań, których średnia może nie ujawniać."
      },
      {
        "id": "q24-2-3",
        "question": "Co oznacza p95?",
        "options": [
          "95% żądań zakończyło się nie wolniej niż ta wartość",
          "Średnią z 95 żądań",
          "Błąd 95% testów",
          "Liczbę użytkowników"
        ],
        "correctAnswer": 0,
        "explanation": "p95 jest percentylem czasu odpowiedzi."
      },
      {
        "id": "q24-2-4",
        "question": "Czym różni się load test od stress testu?",
        "options": [
          "Load sprawdza oczekiwane obciążenie, stress szuka granic systemu",
          "To dokładnie to samo",
          "Stress jest tylko dla UI",
          "Load nie używa metryk"
        ],
        "correctAnswer": 0,
        "explanation": "Load test weryfikuje normalny lub przewidywany ruch, stress test przeciąża system."
      },
      {
        "id": "q24-2-5",
        "question": "Po co thresholds w k6?",
        "options": [
          "Aby automatycznie ocenić, czy wynik spełnia kryteria",
          "Aby ukryć błędy",
          "Aby wyłączyć metryki",
          "Aby zastąpić scenariusze"
        ],
        "correctAnswer": 0,
        "explanation": "Thresholds zamieniają wymagania wydajnościowe w automatyczny quality gate."
      },
      {
        "id": "q24-2-6",
        "question": "Co jest typowym bottleneckiem?",
        "options": [
          "Baza danych, CPU, zewnętrzne API, blokady albo pula połączeń",
          "Kolor tekstu",
          "Nazwa commita",
          "Brak screenshotu"
        ],
        "correctAnswer": 0,
        "explanation": "Wąskie gardło może znajdować się w aplikacji, bazie, sieci lub zależności."
      },
      {
        "id": "q24-2-7",
        "question": "Dlaczego dane testowe są ważne w performance testingu?",
        "options": [
          "Rozmiar i rozkład danych wpływają na czas odpowiedzi",
          "Nie mają znaczenia",
          "Zawsze powinny być puste",
          "Służą tylko do UI"
        ],
        "correctAnswer": 0,
        "explanation": "Zapytania na pustej bazie mogą wyglądać świetnie, a na realistycznych danych — fatalnie."
      },
      {
        "id": "q24-2-8",
        "question": "Najważniejsza myśl lekcji „k6 fundamentals” to:",
        "options": [
          "Wydajność jest mierzalnym wymaganiem, nie subiektywnym wrażeniem",
          "Testy wydajnościowe nie wymagają celu",
          "Zawsze wystarczy jeden użytkownik",
          "Raport jest zbędny"
        ],
        "correctAnswer": 0,
        "explanation": "Profesjonalny test wydajnościowy zaczyna się od wymagań i kończy interpretacją wyników."
      }
    ],
    "references": [
      {
        "title": "Grafana k6 Documentation",
        "url": "https://grafana.com/docs/k6/latest/",
        "description": "Dokumentacja k6: scenariusze, metryki, thresholds i uruchamianie testów obciążeniowych."
      },
      {
        "title": "Apache JMeter User Manual",
        "url": "https://jmeter.apache.org/usermanual/get-started.html",
        "description": "Podręcznik JMetera do testów protokołów i planów obciążenia."
      },
      {
        "title": "Google Web.dev Performance",
        "url": "https://web.dev/performance/",
        "description": "Materiały o wydajności aplikacji webowych i doświadczeniu użytkownika."
      },
      {
        "title": "SRE Book - Monitoring Distributed Systems",
        "url": "https://sre.google/sre-book/monitoring-distributed-systems/",
        "description": "Kontekst metryk, alertów i niezawodności w systemach produkcyjnych."
      }
    ],
    "tipsAndTricks": [
      "Test wydajnościowy bez celu biznesowego jest tylko generowaniem ruchu.",
      "Zawsze ustal baseline przed optymalizacją; bez punktu odniesienia nie wiesz, czy jest lepiej.",
      "Patrz na percentyle, nie tylko średnią — użytkowników bolą ogony rozkładu.",
      "Wynik testu wydajnościowego interpretuj razem z metrykami infrastruktury i logami aplikacji."
    ],
    "commonMistakes": [
      {
        "mistake": "Brak jasno określonego profilu obciążenia",
        "solution": "Opisz liczbę użytkowników, ramp-up, czas trwania, dane i oczekiwane RPS."
      },
      {
        "mistake": "Analiza wyłącznie średniego czasu odpowiedzi",
        "solution": "Używaj p90, p95, p99, error rate i throughput."
      },
      {
        "mistake": "Testy na nierealistycznych danych",
        "solution": "Przygotuj dane zbliżone rozmiarem i rozkładem do produkcyjnych."
      },
      {
        "mistake": "Brak thresholds w CI",
        "solution": "Dodaj progi jakości, które automatycznie wykrywają regresje wydajności."
      }
    ]
  }
};
