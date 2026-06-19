import type { Lesson } from "../../../renderer/types";

export const lesson24_1: Lesson = {
  "id": "24.1",
  "moduleId": 24,
  "title": "Load, stress, spike i soak testing",
  "duration": "135 min",
  "description": "Rodzaje testów wydajnościowych, cele, profile obciążenia, ramp-up, kryteria zakończenia i interpretacja wyników.",
  "order": 1,
  "difficulty": "advanced",
  "tags": [
    "performance",
    "load-testing",
    "stress-testing",
    "spike-testing",
    "soak-testing"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz różnice między load, stress, spike i soak testingiem, potrafisz zaprojektować profil obciążenia oraz dobrać rodzaj testu do ryzyka biznesowego.",
    "theory": "# Load, stress, spike i soak testing\n\n## 1. Wydajność jako wymaganie jakościowe\n\nWydajność nie jest luksusem dodawanym na końcu projektu. Dla wielu produktów jest częścią funkcjonalności. Sklep, który działa poprawnie, ale odpowiada po ośmiu sekundach, realnie nie spełnia oczekiwań użytkownika. System płatności, który wytrzymuje normalny dzień, ale pada w Black Friday, nie jest gotowy operacyjnie.\n\nTesty wydajnościowe odpowiadają na pytania o zachowanie systemu pod obciążeniem. Nie wystarczy jednak „puścić dużo requestów”. Trzeba wiedzieć, jaki ruch jest realistyczny, jakie są kryteria sukcesu i jakie ryzyko badamy.\n\n## 2. Load test\n\nLoad test sprawdza system pod oczekiwanym obciążeniem. Jeżeli normalnie spodziewamy się 300 aktywnych użytkowników i 80 requestów na sekundę, test powinien odtworzyć taki profil i potwierdzić, że latency, error rate i zasoby mieszczą się w założeniach.\n\n## 3. Stress test\n\nStress test szuka granic systemu. Stopniowo zwiększamy obciążenie, aż system zaczyna łamać wymagania. Celem nie jest „zepsuć aplikację”, lecz zrozumieć, gdzie jest punkt nasycenia i jak system degraduje się pod presją.\n\n## 4. Spike test\n\nSpike test sprawdza nagły skok ruchu. Jest przydatny dla kampanii marketingowych, premier produktów, sprzedaży biletów i powiadomień push. System może wytrzymać 1000 użytkowników przy łagodnym ramp-up, ale nie wytrzymać nagłego wejścia 1000 użytkowników w ciągu kilku sekund.\n\n## 5. Soak test\n\nSoak test trwa długo i szuka problemów narastających: wycieków pamięci, fragmentacji zasobów, rosnących kolejek, degradacji cache, powolnego wyczerpywania puli połączeń. Krótki test może ich nie wykryć.\n\n## 6. Profil obciążenia\n\nProfil obciążenia powinien opisywać: liczbę użytkowników, ramp-up, czas trwania, proporcje operacji, dane testowe, think time i kryteria sukcesu. Test bez profilu jest trudny do powtórzenia i porównania.\n\n## 7. Case study: kampania promocyjna\n\nE-commerce planuje kampanię o 20:00. Normalny ruch wynosi 50 RPS, spodziewany szczyt 500 RPS przez 15 minut. Strategia: load test dla 500 RPS, spike test nagłego wejścia, soak test koszyka przez kilka godzin oraz monitorowanie p95 checkoutu i błędów płatności.\n\n## 8. Podsumowanie\n\nRodzaj testu wydajnościowego musi wynikać z pytania. Load test pyta o normalny ruch, stress o granice, spike o nagły skok, soak o długotrwałą stabilność. Profesjonalny tester potrafi dobrać test do ryzyka, a nie odwrotnie.\n",
    "codeExamples": [
      "type PerformanceScenario = {\n  name: string;\n  kind: 'load' | 'stress' | 'spike' | 'soak';\n  users: number;\n  duration: string;\n  successCriteria: string[];\n};\n\nconst campaignLoad: PerformanceScenario = {\n  name: 'Black Friday checkout',\n  kind: 'spike',\n  users: 5000,\n  duration: '20m',\n  successCriteria: ['p95 checkout < 1200ms', 'error rate < 1%', 'no payment duplicates'],\n};\n",
      "# Przykładowy profil obciążenia\n- 70% przeglądanie katalogu\n- 20% dodanie do koszyka\n- 8% checkout\n- 2% płatność\nRamp-up: 10 minut\nCzas trwania: 45 minut\n"
    ],
    "exercises": [
      {
        "id": "ex-24-1-1",
        "title": "Profil obciążenia",
        "description": "Dla scenariusza „Load, stress, spike i soak testing” opisz liczbę użytkowników, ramp-up, czas trwania, dane wejściowe i kryteria sukcesu."
      },
      {
        "id": "ex-24-1-2",
        "title": "Metryki sukcesu",
        "description": "Zdefiniuj p95, p99, error rate, throughput i progi akceptacji dla krytycznego endpointu."
      },
      {
        "id": "ex-24-1-3",
        "title": "Analiza bottlenecku",
        "description": "Na podstawie hipotetycznych metryk CPU, DB i latency wskaż najbardziej prawdopodobne wąskie gardło."
      },
      {
        "id": "ex-24-1-4",
        "title": "Thresholds w CI",
        "description": "Zaprojektuj progi, które blokują regresję wydajnościową, ale nie generują fałszywych alarmów."
      },
      {
        "id": "ex-24-1-5",
        "title": "Dane testowe",
        "description": "Opisz, jakie dane są potrzebne do wiarygodnego testu wydajnościowego i jak je przygotujesz."
      },
      {
        "id": "ex-24-1-6",
        "title": "Raport wydajnościowy",
        "description": "Przygotuj strukturę raportu: cel, środowisko, profil, wyniki, wnioski i rekomendacje."
      }
    ],
    "quiz": [
      {
        "id": "q24-1-1",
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
        "id": "q24-1-2",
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
        "id": "q24-1-3",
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
        "id": "q24-1-4",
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
        "id": "q24-1-5",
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
        "id": "q24-1-6",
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
        "id": "q24-1-7",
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
        "id": "q24-1-8",
        "question": "Najważniejsza myśl lekcji „Load, stress, spike i soak testing” to:",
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
