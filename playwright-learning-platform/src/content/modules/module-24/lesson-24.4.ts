import type { Lesson } from "../../../renderer/types";

export const lesson24_4: Lesson = {
  "id": "24.4",
  "moduleId": 24,
  "title": "Analiza bottlenecków i performance budget",
  "duration": "135 min",
  "description": "p95/p99, RPS, throughput, error rate, zasoby, baseline, wąskie gardła, regresje i raportowanie wyników wydajnościowych.",
  "order": 4,
  "difficulty": "advanced",
  "tags": [
    "bottleneck",
    "p95",
    "p99",
    "throughput",
    "performance-budget",
    "baseline"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz interpretować wyniki testów wydajnościowych, odróżniać objaw od przyczyny, definiować performance budget i przygotować raport prowadzący do decyzji technicznych.",
    "theory": "# Analiza bottlenecków i performance budget\n\n## 1. Wynik testu to początek analizy\n\nInformacja „p95 wynosi 1200 ms” nie jest jeszcze diagnozą. To objaw. Trzeba ustalić, czy problem leży w aplikacji, bazie, sieci, cache, zewnętrznym API, puli połączeń, lockach, GC czy infrastrukturze. Analiza bottlenecków wymaga łączenia wyników testu z metrykami systemu.\n\n## 2. Percentyle i throughput\n\nŚrednia może wyglądać dobrze, gdy część użytkowników cierpi. Dlatego analizujemy p90, p95 i p99. Throughput mówi, ile pracy system wykonuje w czasie. Error rate pokazuje, czy wzrost szybkości nie został kupiony kosztem błędów.\n\n## 3. Baseline\n\nBaseline to punkt odniesienia. Bez baseline nie wiemy, czy wynik 400 ms jest dobry, zły czy po prostu inny. Baseline powinien być tworzony w kontrolowanym środowisku i aktualizowany świadomie po zmianach architektury.\n\n## 4. Performance budget\n\nPerformance budget to limit, którego nie chcemy przekraczać: p95 endpointu, rozmiar bundle, czas LCP, error rate. Budżet pozwala zamienić ogólne życzenie „ma być szybko” w konkretną bramkę jakości.\n\n## 5. Raport wydajnościowy\n\nDobry raport zawiera: cel, środowisko, wersję aplikacji, dane, profil obciążenia, wyniki, metryki infrastruktury, porównanie z baseline, wnioski i rekomendacje. Bez tych elementów wynik jest trudny do powtórzenia i obrony.\n\n## 6. Case study: wolny endpoint zamówień\n\nTest pokazuje p95 = 1800 ms dla `GET /orders`. Metryki aplikacji wskazują niski CPU, ale baza ma wysoki czas zapytań. EXPLAIN pokazuje sekwencyjny skan po dużej tabeli bez indeksu `(tenant_id, created_at)`. Bottleneck nie jest w Node.js, lecz w zapytaniu i indeksie.\n\n## 7. Podsumowanie\n\nAnaliza wydajności jest pracą detektywistyczną. Test generuje bodziec, metryki pokazują objawy, a dopiero korelacja sygnałów prowadzi do przyczyny. Performance budget pozwala utrzymać tę jakość w czasie.\n",
    "codeExamples": [
      "type PerformanceBudget = {\n  metric: string;\n  threshold: string;\n  reason: string;\n};\n\nconst budgets: PerformanceBudget[] = [\n  { metric: 'checkout_api_p95', threshold: '< 800ms', reason: 'Checkout wpływa bezpośrednio na konwersję' },\n  { metric: 'http_error_rate', threshold: '< 1%', reason: 'Błędy niszczą wiarygodność testu obciążeniowego' },\n  { metric: 'frontend_lcp_p75', threshold: '< 2500ms', reason: 'Core Web Vitals i doświadczenie użytkownika' },\n];\n",
      "# Minimalna struktura raportu\n1. Cel testu\n2. Środowisko i wersja aplikacji\n3. Profil obciążenia\n4. Dane testowe\n5. Wyniki: p50/p95/p99, RPS, error rate\n6. Metryki systemowe\n7. Porównanie z baseline\n8. Wnioski i rekomendacje\n"
    ],
    "exercises": [
      {
        "id": "ex-24-4-1",
        "title": "Profil obciążenia",
        "description": "Dla scenariusza „Analiza bottlenecków i performance budget” opisz liczbę użytkowników, ramp-up, czas trwania, dane wejściowe i kryteria sukcesu."
      },
      {
        "id": "ex-24-4-2",
        "title": "Metryki sukcesu",
        "description": "Zdefiniuj p95, p99, error rate, throughput i progi akceptacji dla krytycznego endpointu."
      },
      {
        "id": "ex-24-4-3",
        "title": "Analiza bottlenecku",
        "description": "Na podstawie hipotetycznych metryk CPU, DB i latency wskaż najbardziej prawdopodobne wąskie gardło."
      },
      {
        "id": "ex-24-4-4",
        "title": "Thresholds w CI",
        "description": "Zaprojektuj progi, które blokują regresję wydajnościową, ale nie generują fałszywych alarmów."
      },
      {
        "id": "ex-24-4-5",
        "title": "Dane testowe",
        "description": "Opisz, jakie dane są potrzebne do wiarygodnego testu wydajnościowego i jak je przygotujesz."
      },
      {
        "id": "ex-24-4-6",
        "title": "Raport wydajnościowy",
        "description": "Przygotuj strukturę raportu: cel, środowisko, profil, wyniki, wnioski i rekomendacje."
      }
    ],
    "quiz": [
      {
        "id": "q24-4-1",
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
        "id": "q24-4-2",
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
        "id": "q24-4-3",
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
        "id": "q24-4-4",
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
        "id": "q24-4-5",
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
        "id": "q24-4-6",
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
        "id": "q24-4-7",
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
        "id": "q24-4-8",
        "question": "Najważniejsza myśl lekcji „Analiza bottlenecków i performance budget” to:",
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
