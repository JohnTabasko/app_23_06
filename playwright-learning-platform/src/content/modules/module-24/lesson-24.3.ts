import type { Lesson } from "../../../renderer/types";

export const lesson24_3: Lesson = {
  "id": "24.3",
  "moduleId": 24,
  "title": "JMeter i testy protokołów",
  "duration": "120 min",
  "description": "Thread groups, samplers, assertions, timers, listeners, parametryzacja, korelacja i praca z dużymi planami testów protokołów.",
  "order": 3,
  "difficulty": "advanced",
  "tags": [
    "jmeter",
    "protocol-testing",
    "samplers",
    "assertions",
    "timers"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz model pracy JMetera, potrafisz odróżnić test protokołu od testu UI i wiesz, jak projektować plany testów, które są czytelne, parametryzowane i możliwe do utrzymania.",
    "theory": "# JMeter i testy protokołów\n\n## 1. Dlaczego JMeter nadal jest użyteczny?\n\nJMeter jest starszy niż k6, ale nadal bardzo popularny w organizacjach, zwłaszcza tam, gdzie testuje się różne protokoły, istnieją rozbudowane plany testów lub zespół ma długą historię narzędzia. Tester full stack nie musi preferować JMetera, ale powinien rozumieć jego pojęcia i umieć czytać istniejące test plany.\n\n## 2. Thread Group, Sampler, Assertion\n\nThread Group definiuje użytkowników i harmonogram. Sampler wykonuje żądanie, np. HTTP. Assertion sprawdza odpowiedź. Timer modeluje odstępy między akcjami. Listener zbiera wyniki, ale w testach dużego obciążenia trzeba uważać, bo rozbudowane listenery mogą zniekształcać wynik.\n\n## 3. Parametryzacja i korelacja\n\nRealistyczny test nie powinien wysyłać ciągle tych samych danych. CSV Data Set Config pozwala parametryzować użytkowników, produkty i tokeny. Korelacja polega na wydobyciu wartości z jednej odpowiedzi i użyciu jej w kolejnym żądaniu, np. tokena CSRF albo ID sesji.\n\n## 4. Test protokołu, nie przeglądarki\n\nJMeter nie renderuje UI jak przeglądarka. Testuje protokół HTTP i inne protokoły. Dlatego nie mierzy kosztu renderowania frontendu, ale świetnie nadaje się do obciążania backendu, API i integracji.\n\n## 5. Utrzymywalność planów\n\nDuże plany JMetera potrafią stać się nieczytelne. Warto stosować nazewnictwo, moduły, zmienne, dane zewnętrzne i komentarze. Plan testu jest kodem jakości, nawet jeśli zapisany jest w XML.\n\n## 6. Podsumowanie\n\nJMeter pozostaje ważnym narzędziem w testach protokołów. Największą wartość daje tam, gdzie potrzebna jest parametryzacja, różne protokoły i integracja z istniejącym ekosystemem.\n",
    "codeExamples": [
      "# Struktura planu JMeter — opis koncepcyjny\nTest Plan\n  Thread Group: 100 users, ramp-up 5 min\n    CSV Data Set Config: users.csv\n    HTTP Request: POST /login\n    JSON Extractor: token\n    HTTP Header Manager: Authorization: Bearer ${token}\n    HTTP Request: GET /orders\n    Response Assertion: status 200\n",
      "# Zasada interpretacji\nJeżeli chcesz zmierzyć backend API — JMeter/k6 są właściwe.\nJeżeli chcesz zmierzyć doświadczenie użytkownika w przeglądarce — użyj także Web Vitals, Lighthouse albo testów syntetycznych UI.\n"
    ],
    "exercises": [
      {
        "id": "ex-24-3-1",
        "title": "Profil obciążenia",
        "description": "Dla scenariusza „JMeter i testy protokołów” opisz liczbę użytkowników, ramp-up, czas trwania, dane wejściowe i kryteria sukcesu."
      },
      {
        "id": "ex-24-3-2",
        "title": "Metryki sukcesu",
        "description": "Zdefiniuj p95, p99, error rate, throughput i progi akceptacji dla krytycznego endpointu."
      },
      {
        "id": "ex-24-3-3",
        "title": "Analiza bottlenecku",
        "description": "Na podstawie hipotetycznych metryk CPU, DB i latency wskaż najbardziej prawdopodobne wąskie gardło."
      },
      {
        "id": "ex-24-3-4",
        "title": "Thresholds w CI",
        "description": "Zaprojektuj progi, które blokują regresję wydajnościową, ale nie generują fałszywych alarmów."
      },
      {
        "id": "ex-24-3-5",
        "title": "Dane testowe",
        "description": "Opisz, jakie dane są potrzebne do wiarygodnego testu wydajnościowego i jak je przygotujesz."
      },
      {
        "id": "ex-24-3-6",
        "title": "Raport wydajnościowy",
        "description": "Przygotuj strukturę raportu: cel, środowisko, profil, wyniki, wnioski i rekomendacje."
      }
    ],
    "quiz": [
      {
        "id": "q24-3-1",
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
        "id": "q24-3-2",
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
        "id": "q24-3-3",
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
        "id": "q24-3-4",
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
        "id": "q24-3-5",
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
        "id": "q24-3-6",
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
        "id": "q24-3-7",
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
        "id": "q24-3-8",
        "question": "Najważniejsza myśl lekcji „JMeter i testy protokołów” to:",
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
