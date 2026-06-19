import type { Lesson } from "../../../renderer/types";

export const lesson22_1: Lesson = {
  "id": "22.1",
  "moduleId": 22,
  "title": "Architektura mikroserwisowa dla testerów",
  "duration": "135 min",
  "description": "Granice usług, zależności, kontrakty, test doubles, środowiska integracyjne i strategia testów w systemie rozproszonym.",
  "order": 1,
  "difficulty": "advanced",
  "tags": [
    "microservices",
    "architecture",
    "service-boundaries",
    "test-strategy"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz konsekwencje architektury mikroserwisowej dla testowania, potrafisz mapować zależności między usługami i projektować strategię testów obejmującą kontrakty, integracje oraz krytyczne przepływy end-to-end.",
    "theory": "# Architektura mikroserwisowa dla testerów\n\n## 1. Mikroserwisy zmieniają naturę błędów\n\nW monolicie wiele błędów pozostaje wewnątrz jednego procesu. W mikroserwisach błąd często rodzi się na granicy: w kontrakcie API, kolejce, konfiguracji sieci, wersji schematu, opóźnieniu zdarzeń albo niezgodności założeń między zespołami. Tester full stack musi więc myśleć nie tylko o funkcji, ale o przepływie informacji przez wiele usług.\n\nMikroserwisy obiecują niezależne wdrożenia i skalowanie zespołów. Ceną jest złożoność operacyjna. Każda usługa może być poprawna sama w sobie, a system jako całość może zawieść z powodu złego kontraktu, braku idempotencji albo opóźnionego zdarzenia.\n\n## 2. Granice usług\n\nGranica usługi powinna odpowiadać granicy odpowiedzialności domenowej. Dla testera granica jest miejscem szczególnego ryzyka. Trzeba zapytać: jakie dane przekraczają granicę, kto jest właścicielem kontraktu, jak wygląda autoryzacja, jak obsługiwane są błędy i czy przepływ jest synchroniczny czy asynchroniczny.\n\n## 3. Strategia testów w mikroserwisach\n\nNie da się skutecznie testować mikroserwisów wyłącznie przez E2E. Potrzebna jest warstwowa strategia:\n\n- testy jednostkowe logiki usługi;\n- testy kontraktowe między konsumentami i providerami;\n- testy integracyjne adapterów;\n- testy kolejek i zdarzeń;\n- testy krytycznych przepływów E2E;\n- testy odporności na niedostępność zależności;\n- monitoring i alerty w środowiskach po wdrożeniu.\n\n## 4. Środowiska testowe\n\nPełne środowisko wszystkich mikroserwisów jest kosztowne i trudne w utrzymaniu. Dlatego stosuje się środowiska częściowe, service virtualization, contract testing i ephemeral environments. Celem jest kontrolowanie zależności bez utraty zaufania do integracji.\n\n## 5. Case study: zamówienie w systemie usługowym\n\nCheckout wywołuje usługę koszyka, płatności, magazynu, faktur i powiadomień. Test E2E pokazuje, że zakup działa, ale nie wyjaśnia, która usługa odpowiada za awarię. Dobra strategia dodaje kontrakty, testy zdarzeń magazynowych, test integracyjny płatności na sandboxie i obserwowalność przez correlation ID.\n\n## 6. Podsumowanie\n\nTestowanie mikroserwisów jest testowaniem granic, kontraktów i zachowania w czasie. Tester musi umieć rozłożyć system na przepływy i ryzyka, a następnie dobrać poziomy testów tak, aby nie budować kosztownej piramidy z samych E2E.\n",
    "codeExamples": [
      "type ServiceDependency = {\n  consumer: string;\n  provider: string;\n  protocol: 'http' | 'event' | 'database' | 'webhook';\n  contractOwner: string;\n  criticality: 'low' | 'medium' | 'high';\n};\n\nconst checkoutMap: ServiceDependency[] = [\n  { consumer: 'checkout-ui', provider: 'orders-api', protocol: 'http', contractOwner: 'orders-team', criticality: 'high' },\n  { consumer: 'orders-api', provider: 'payments-api', protocol: 'http', contractOwner: 'payments-team', criticality: 'high' },\n  { consumer: 'orders-api', provider: 'inventory-events', protocol: 'event', contractOwner: 'inventory-team', criticality: 'high' },\n];\n",
      "# Pytania do mapy integracji\n- Kto jest właścicielem kontraktu?\n- Czy komunikacja jest synchroniczna czy asynchroniczna?\n- Jak wygląda retry?\n- Czy operacja jest idempotentna?\n- Jak znajdziemy przepływ w logach?\n"
    ],
    "exercises": [
      {
        "id": "ex-22-1-1",
        "title": "Mapa zależności",
        "description": "Dla przepływu z lekcji „Architektura mikroserwisowa dla testerów” narysuj usługi, komunikaty, kontrakty i miejsca możliwej awarii."
      },
      {
        "id": "ex-22-1-2",
        "title": "Scenariusz duplikatu",
        "description": "Zaprojektuj test pokazujący, co stanie się po dwukrotnym dostarczeniu tego samego komunikatu lub webhooka."
      },
      {
        "id": "ex-22-1-3",
        "title": "Stan końcowy",
        "description": "Zdefiniuj asercje na stan końcowy procesu asynchronicznego w API, bazie i logach."
      },
      {
        "id": "ex-22-1-4",
        "title": "Błąd zależności",
        "description": "Opisz, jak przetestujesz niedostępność jednej usługi bez wyłączania całego środowiska."
      },
      {
        "id": "ex-22-1-5",
        "title": "Diagnostyka",
        "description": "Dodaj plan correlation ID, logów i metryk dla przepływu między usługami."
      },
      {
        "id": "ex-22-1-6",
        "title": "Strategia testów",
        "description": "Podziel testy na unit, contract, integration, async workflow i E2E. Uzasadnij wybór."
      }
    ],
    "quiz": [
      {
        "id": "q22-1-1",
        "question": "Co jest największym wyzwaniem w testowaniu mikroserwisów?",
        "options": [
          "Granice między usługami, kontrakty i zachowanie asynchroniczne",
          "Kolor przycisków",
          "Brak możliwości pisania testów",
          "Wyłącznie składnia TypeScript"
        ],
        "correctAnswer": 0,
        "explanation": "Mikroserwisy wprowadzają niezależne wdrożenia, sieć, kolejki i eventual consistency."
      },
      {
        "id": "q22-1-2",
        "question": "Czym jest eventual consistency?",
        "options": [
          "Stan systemu staje się spójny po pewnym czasie",
          "Natychmiastowa blokada każdego rekordu",
          "Brak spójności na zawsze",
          "Rodzaj selektora CSS"
        ],
        "correctAnswer": 0,
        "explanation": "W systemach asynchronicznych spójność może pojawić się dopiero po przetworzeniu zdarzeń."
      },
      {
        "id": "q22-1-3",
        "question": "Po co stosować correlation ID?",
        "options": [
          "Aby prześledzić jeden przepływ przez wiele usług",
          "Aby zmienić kolor logów",
          "Aby zastąpić testy",
          "Aby ukryć błędy"
        ],
        "correctAnswer": 0,
        "explanation": "Correlation ID łączy requesty, zdarzenia i logi jednego procesu biznesowego."
      },
      {
        "id": "q22-1-4",
        "question": "Dlaczego idempotencja jest ważna?",
        "options": [
          "Bo retry i duplikaty nie powinny powodować podwójnego skutku",
          "Bo usuwa potrzebę logów",
          "Bo przyspiesza CSS",
          "Bo działa tylko w UI"
        ],
        "correctAnswer": 0,
        "explanation": "Systemy rozproszone muszą radzić sobie z powtórzeniami komunikatów i żądań."
      },
      {
        "id": "q22-1-5",
        "question": "Co oznacza DLQ?",
        "options": [
          "Dead-letter queue dla komunikatów nieprzetworzonych",
          "Dynamiczny locator query",
          "Dokumentację lokalną jakości",
          "Deployment lock queue"
        ],
        "correctAnswer": 0,
        "explanation": "DLQ przechowuje komunikaty, których nie udało się poprawnie obsłużyć."
      },
      {
        "id": "q22-1-6",
        "question": "Jak testować proces asynchroniczny?",
        "options": [
          "Asercjami na stan końcowy i kontrolowanym oczekiwaniem",
          "Jednym sleep bez sprawdzania",
          "Tylko screenshotem",
          "Bez danych"
        ],
        "correctAnswer": 0,
        "explanation": "Test powinien czekać na znaczący rezultat, a nie na arbitralny czas."
      },
      {
        "id": "q22-1-7",
        "question": "Co jest celem service virtualization?",
        "options": [
          "Kontrolowane zastąpienie zależności w testach integracji",
          "Usunięcie API",
          "Zastąpienie bazy fontem",
          "Wyłączenie CI"
        ],
        "correctAnswer": 0,
        "explanation": "Wirtualizacja usług pozwala testować scenariusze trudne lub kosztowne na prawdziwych zależnościach."
      },
      {
        "id": "q22-1-8",
        "question": "Jaki nawyk jest kluczowy w lekcji „Architektura mikroserwisowa dla testerów”?",
        "options": [
          "Myślenie o przepływie przez granice usług i awarie pośrednie",
          "Pisanie tylko E2E",
          "Ignorowanie kolejek",
          "Brak obserwowalności"
        ],
        "correctAnswer": 0,
        "explanation": "W systemie rozproszonym jakość zależy od zachowania całego przepływu, nie pojedynczej funkcji."
      }
    ],
    "references": [
      {
        "title": "Martin Fowler - Microservices",
        "url": "https://martinfowler.com/articles/microservices.html",
        "description": "Klasyczne omówienie architektury mikroserwisowej i jej konsekwencji organizacyjnych."
      },
      {
        "title": "Enterprise Integration Patterns",
        "url": "https://www.enterpriseintegrationpatterns.com/",
        "description": "Katalog wzorców integracji systemów, kolejek, routerów i transformacji komunikatów."
      },
      {
        "title": "Kafka Documentation",
        "url": "https://kafka.apache.org/documentation/",
        "description": "Dokumentacja platformy zdarzeniowej Apache Kafka."
      },
      {
        "title": "Webhook Security Guidelines",
        "url": "https://owasp.org/www-project-web-security-testing-guide/",
        "description": "Praktyki bezpieczeństwa przy komunikacji HTTP i integracjach zewnętrznych."
      }
    ],
    "tipsAndTricks": [
      "W systemach asynchronicznych testuj stan końcowy i zdarzenia pośrednie, nie tylko status pierwszego żądania.",
      "Każdy przepływ między usługami powinien mieć correlation ID widoczne w logach i komunikatach.",
      "Retry bez idempotencji jest prostą drogą do duplikatów i niespójności danych.",
      "W testach mikroserwisów jawnie zapisuj, które zależności są prawdziwe, które zamockowane, a które zwirtualizowane."
    ],
    "commonMistakes": [
      {
        "mistake": "Testowanie mikroserwisu jak monolitu",
        "solution": "Oddziel testy kontraktów, integracji, zdarzeń i przepływów end-to-end."
      },
      {
        "mistake": "Brak idempotencji przy retry",
        "solution": "Stosuj klucze idempotencji i testuj ponowienia oraz duplikaty komunikatów."
      },
      {
        "mistake": "Asercje natychmiast po operacji async",
        "solution": "Czekaj na obserwowalny stan końcowy z rozsądnym pollingiem i timeoutem."
      },
      {
        "mistake": "Brak dead-letter queue w testach kolejek",
        "solution": "Sprawdzaj zachowanie dla komunikatów niepoprawnych i nieprzetwarzalnych."
      }
    ]
  }
};
