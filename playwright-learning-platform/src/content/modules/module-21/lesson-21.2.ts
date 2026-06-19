import type { Lesson } from "../../../renderer/types";

export const lesson21_2: Lesson = {
  "id": "21.2",
  "moduleId": 21,
  "title": "Consumer-driven contract testing z Pact",
  "duration": "135 min",
  "description": "Consumer, provider, Pact Broker, publikacja kontraktów, provider verification i workflow kontraktów między zespołami.",
  "order": 2,
  "difficulty": "advanced",
  "tags": [
    "pact",
    "consumer-driven-contracts",
    "provider-verification",
    "pact-broker"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz ideę consumer-driven contract testing, potrafisz zaprojektować kontrakt z perspektywy konsumenta i wiesz, jak provider weryfikuje zgodność bez uruchamiania pełnego E2E.",
    "theory": "# Consumer-driven contract testing z Pact\n\n## 1. Problem niezależnych zespołów\n\nW architekturze usługowej frontend, backend, aplikacja mobilna i mikroserwisy często rozwijają się niezależnie. Każdy zespół może mieć własny cykl wdrożeń. Błąd integracji pojawia się wtedy nie dlatego, że pojedyncza usługa nie działa, lecz dlatego, że dostawca zmienił coś, czego potrzebował konsument.\n\nConsumer-driven contract testing odwraca perspektywę. To konsument opisuje, czego potrzebuje od providera. Provider weryfikuje, czy nadal spełnia te oczekiwania.\n\n## 2. Consumer i provider\n\n**Consumer** to system korzystający z API. **Provider** to system dostarczający API. W Pact consumer zapisuje interakcję: dla danego requestu oczekuję takiej odpowiedzi. Ta interakcja staje się kontraktem publikowanym do Pact Brokera. Provider pobiera kontrakt i uruchamia weryfikację przeciw własnej implementacji.\n\n## 3. Co testuje Pact?\n\nPact nie testuje całej logiki biznesowej providera. Sprawdza, czy provider potrafi odpowiedzieć zgodnie z oczekiwaniami konsumenta. To subtelna, ale ważna różnica. Dzięki temu test jest szybki i precyzyjny: wykrywa niezgodność interfejsu, a nie każdy możliwy błąd systemu.\n\n## 4. Provider states\n\nProvider musi umieć przygotować stan wymagany przez kontrakt, np. „zamówienie ord-123 istnieje i należy do użytkownika”. Provider states są jawnie nazwanymi warunkami początkowymi. To chroni kontrakty przed zależnością od przypadkowych danych.\n\n## 5. Case study: aplikacja mobilna i Orders API\n\nAplikacja mobilna potrzebuje pola `estimatedDeliveryDate`. Backend planuje refaktor odpowiedzi. Bez kontraktu zmiana może trafić na staging i dopiero tam złamać aplikację. Z Pact kontrakt mobilnego konsumenta zostanie zweryfikowany w pipeline providera, zanim zmiana zostanie wdrożona.\n\n## 6. Podsumowanie\n\nPact jest narzędziem współpracy między zespołami. Największa wartość nie leży w samej bibliotece, lecz w procesie: konsumenci jawnie opisują potrzeby, providerzy weryfikują kompatybilność, a broker staje się miejscem prawdy o relacjach między usługami.\n",
    "codeExamples": [
      "// Przykład koncepcyjny testu konsumenta Pact.\nawait provider.addInteraction({\n  state: 'order ord-123 exists',\n  uponReceiving: 'a request for order details',\n  withRequest: { method: 'GET', path: '/orders/ord-123' },\n  willRespondWith: {\n    status: 200,\n    headers: { 'Content-Type': 'application/json' },\n    body: {\n      id: 'ord-123',\n      status: 'paid',\n      estimatedDeliveryDate: '2026-06-21',\n    },\n  },\n});\n",
      "# Typowy pipeline\n# 1. Consumer test -> publikuje pact\n# 2. Provider verification -> pobiera pact z brokera\n# 3. can-i-deploy -> sprawdza zgodność wersji\n"
    ],
    "exercises": [
      {
        "id": "ex-21-2-1",
        "title": "Mapa konsumentów",
        "description": "Dla API z tematu „Consumer-driven contract testing z Pact” wypisz konsumentów i pola, których naprawdę potrzebują."
      },
      {
        "id": "ex-21-2-2",
        "title": "Scenariusze negatywne",
        "description": "Dodaj do kontraktu odpowiedzi 400, 401, 403 i 404 wraz z przykładowym body błędu."
      },
      {
        "id": "ex-21-2-3",
        "title": "Breaking czy non-breaking",
        "description": "Oceń dziesięć przykładowych zmian API i oznacz, które są łamiące."
      },
      {
        "id": "ex-21-2-4",
        "title": "Walidacja w CI",
        "description": "Zaprojektuj etap pipeline’u, który blokuje PR przy niezgodności kontraktu."
      },
      {
        "id": "ex-21-2-5",
        "title": "Review kontraktu",
        "description": "Przygotuj checklistę review OpenAPI/Pact dla nowego endpointu."
      },
      {
        "id": "ex-21-2-6",
        "title": "Plan wersjonowania",
        "description": "Opisz, jak bezpiecznie wycofać używane pole z publicznego API."
      }
    ],
    "quiz": [
      {
        "id": "q21-2-1",
        "question": "Czym jest kontrakt API?",
        "options": [
          "Umową opisującą oczekiwany sposób komunikacji między systemami",
          "Logiem z produkcji",
          "Zrzutem ekranu UI",
          "Dowolnym testem E2E"
        ],
        "correctAnswer": 0,
        "explanation": "Kontrakt określa strukturę, znaczenie i zasady komunikacji między konsumentem i dostawcą."
      },
      {
        "id": "q21-2-2",
        "question": "Dlaczego sama dokumentacja nie wystarcza?",
        "options": [
          "Bo może rozjechać się z implementacją",
          "Bo API nie potrzebuje dokumentacji",
          "Bo dokumentacja zawsze spowalnia testy",
          "Bo zastępuje monitoring"
        ],
        "correctAnswer": 0,
        "explanation": "Kontrakt musi być wykonywalny i walidowany, inaczej szybko staje się nieaktualny."
      },
      {
        "id": "q21-2-3",
        "question": "Co jest przykładem breaking change?",
        "options": [
          "Usunięcie pola używanego przez konsumenta",
          "Dodanie opcjonalnego pola",
          "Poprawienie literówki w opisie",
          "Dodanie przykładu do dokumentacji"
        ],
        "correctAnswer": 0,
        "explanation": "Usunięcie lub zmiana semantyki używanego pola może złamać konsumenta."
      },
      {
        "id": "q21-2-4",
        "question": "Kiedy contract test daje największą wartość?",
        "options": [
          "Gdy wiele usług rozwija się niezależnie",
          "Gdy aplikacja nie ma API",
          "Wyłącznie w testach wizualnych",
          "Tylko przy CSS"
        ],
        "correctAnswer": 0,
        "explanation": "Kontrakty ograniczają ryzyko integracji między zespołami i usługami."
      },
      {
        "id": "q21-2-5",
        "question": "Co powinien zawierać kontrakt poza 200 OK?",
        "options": [
          "Błędy walidacji, autoryzację i format response",
          "Kolor przycisku",
          "Nazwę branchy",
          "Instrukcję instalacji IDE"
        ],
        "correctAnswer": 0,
        "explanation": "Konsumenci muszą wiedzieć, jak API zachowuje się w scenariuszach negatywnych."
      },
      {
        "id": "q21-2-6",
        "question": "Co jest celem governance API?",
        "options": [
          "Utrzymanie spójnych zasad projektowania, wersjonowania i kontroli zmian API",
          "Ręczne klikanie endpointów",
          "Wyłączenie review",
          "Zastąpienie testów unit"
        ],
        "correctAnswer": 0,
        "explanation": "Governance porządkuje ewolucję API w skali organizacji."
      },
      {
        "id": "q21-2-7",
        "question": "Dlaczego warto publikować kontrakty w CI?",
        "options": [
          "Aby inne zespoły mogły je zweryfikować przed integracją",
          "Aby ukryć zmiany",
          "Aby ominąć review",
          "Aby zmniejszyć czytelność"
        ],
        "correctAnswer": 0,
        "explanation": "Publikacja kontraktów umożliwia automatyczną weryfikację zgodności providerów."
      },
      {
        "id": "q21-2-8",
        "question": "Jaki jest najważniejszy rezultat lekcji „Consumer-driven contract testing z Pact”?",
        "options": [
          "Umiejętność myślenia o API jako o wersjonowanej umowie",
          "Zapamiętanie jednego narzędzia",
          "Rezygnacja z testów API",
          "Przeniesienie wszystkiego do E2E"
        ],
        "correctAnswer": 0,
        "explanation": "Najważniejsze jest rozumienie kontraktu i jego wpływu na stabilność integracji."
      }
    ],
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html",
        "description": "Oficjalna specyfikacja OpenAPI."
      },
      {
        "title": "Pact Documentation",
        "url": "https://docs.pact.io/",
        "description": "Dokumentacja narzędzia do consumer-driven contract testing."
      },
      {
        "title": "OWASP API Security Top 10",
        "url": "https://owasp.org/www-project-api-security/",
        "description": "Lista najważniejszych ryzyk bezpieczeństwa API."
      },
      {
        "title": "Google API Improvement Proposals",
        "url": "https://google.aip.dev/",
        "description": "Praktyczne zalecenia projektowania i ewolucji API."
      }
    ],
    "tipsAndTricks": [
      "Kontrakt API powinien być traktowany jak publiczna umowa, nie jak dokumentacja generowana po fakcie.",
      "Breaking change to nie tylko usunięcie pola; zmianą łamiącą może być też zawężenie zakresu wartości albo zmiana semantyki błędu.",
      "Test kontraktowy nie zastępuje testu bezpieczeństwa ani wydajności, lecz chroni zgodność oczekiwań między usługami.",
      "W pipeline warto rozróżniać błąd implementacji od błędu samej specyfikacji."
    ],
    "commonMistakes": [
      {
        "mistake": "Specyfikacja nieaktualna wobec implementacji",
        "solution": "Waliduj requesty i response’y w CI oraz wymagaj aktualizacji OpenAPI w PR."
      },
      {
        "mistake": "Kontrakt opisuje tylko happy path",
        "solution": "Dodaj statusy błędów, formaty walidacji i przypadki braku uprawnień."
      },
      {
        "mistake": "Brak właściciela kontraktu",
        "solution": "Ustal odpowiedzialność za wersjonowanie i review zmian API."
      },
      {
        "mistake": "Consumer testuje szczegóły providera",
        "solution": "Kontrakt powinien opisywać potrzebne zachowanie, nie wewnętrzną implementację usługi."
      }
    ]
  }
};
