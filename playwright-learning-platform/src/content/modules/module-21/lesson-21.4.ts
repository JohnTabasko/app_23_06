import type { Lesson } from "../../../renderer/types";

export const lesson21_4: Lesson = {
  "id": "21.4",
  "moduleId": 21,
  "title": "Contract tests w CI/CD",
  "duration": "135 min",
  "description": "Publikacja kontraktów, provider verification, can-i-deploy, blokowanie zmian łamiących i raportowanie driftu kontraktów.",
  "order": 4,
  "difficulty": "advanced",
  "tags": [
    "ci",
    "contract-tests",
    "provider-verification",
    "pact-broker",
    "governance"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz włączyć contract testing do pipeline’u CI/CD, zaprojektować quality gate dla kontraktów i rozumiesz, jak blokować zmiany łamiące przed wdrożeniem.",
    "theory": "# Contract tests w CI/CD\n\n## 1. Kontrakt musi być wykonywalny\n\nKontrakt, który nie jest sprawdzany automatycznie, z czasem traci wiarygodność. CI/CD jest miejscem, w którym kontrakt staje się częścią bramki jakości. Jeżeli provider przestaje spełniać oczekiwania konsumenta, pipeline powinien zatrzymać zmianę zanim trafi ona do środowiska współdzielonego lub produkcji.\n\n## 2. Typowy przepływ\n\nW consumer-driven contract testing typowy przepływ wygląda tak:\n\n1. Consumer uruchamia testy i generuje kontrakt.\n2. Kontrakt jest publikowany do brokera.\n3. Provider w swoim pipeline pobiera kontrakty konsumentów.\n4. Provider uruchamia verification.\n5. `can-i-deploy` sprawdza, czy konkretna wersja może być bezpiecznie wdrożona.\n\n## 3. Quality gate\n\nQuality gate dla kontraktów powinien blokować:\n\n- niezgodność response ze schematem;\n- usunięcie pola wymaganego przez konsumenta;\n- nieobsługiwany provider state;\n- brak publikacji kontraktu przy zmianie API;\n- zmianę OpenAPI bez review właściciela API.\n\n## 4. Drift kontraktów\n\nDrift oznacza rozjazd między specyfikacją, implementacją i oczekiwaniami konsumentów. Może narastać powoli, szczególnie gdy zespoły omijają proces review. Raport driftu powinien pokazywać, które endpointy nie mają kontraktów, które kontrakty są stare i które odpowiedzi produkcyjne odbiegają od specyfikacji.\n\n## 5. Case study: blokada deployu providera\n\nProvider usuwa pole `estimatedDeliveryDate`, ponieważ uznaje je za nieużywane. Pipeline pobiera kontrakt aplikacji mobilnej i provider verification pada. Deploy zostaje zablokowany. Zespół odkrywa, że aplikacja mobilna nadal pokazuje tę datę na ekranie szczegółów zamówienia. Kontrakt uratował produkcję przed regresją.\n\n## 6. Podsumowanie\n\nContract tests w CI/CD zmieniają kontrakt z dokumentu w mechanizm ochrony. Największą wartością jest szybka, automatyczna informacja: ta wersja usługi może albo nie może zostać wdrożona wobec znanych konsumentów.\n",
    "codeExamples": [
      "name: provider-contract-verification\non: [pull_request]\njobs:\n  verify-contracts:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm run start:test &\n      - run: npm run pact:verify\n      - run: npm run pact:can-i-deploy\n",
      "// Przykładowa polityka gate'u kontraktowego.\nconst contractGate = {\n  requireOpenApiLint: true,\n  requireProviderVerification: true,\n  blockBreakingChanges: true,\n  requireOwnerApprovalForPublicApi: true,\n};\n"
    ],
    "exercises": [
      {
        "id": "ex-21-4-1",
        "title": "Mapa konsumentów",
        "description": "Dla API z tematu „Contract tests w CI/CD” wypisz konsumentów i pola, których naprawdę potrzebują."
      },
      {
        "id": "ex-21-4-2",
        "title": "Scenariusze negatywne",
        "description": "Dodaj do kontraktu odpowiedzi 400, 401, 403 i 404 wraz z przykładowym body błędu."
      },
      {
        "id": "ex-21-4-3",
        "title": "Breaking czy non-breaking",
        "description": "Oceń dziesięć przykładowych zmian API i oznacz, które są łamiące."
      },
      {
        "id": "ex-21-4-4",
        "title": "Walidacja w CI",
        "description": "Zaprojektuj etap pipeline’u, który blokuje PR przy niezgodności kontraktu."
      },
      {
        "id": "ex-21-4-5",
        "title": "Review kontraktu",
        "description": "Przygotuj checklistę review OpenAPI/Pact dla nowego endpointu."
      },
      {
        "id": "ex-21-4-6",
        "title": "Plan wersjonowania",
        "description": "Opisz, jak bezpiecznie wycofać używane pole z publicznego API."
      }
    ],
    "quiz": [
      {
        "id": "q21-4-1",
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
        "id": "q21-4-2",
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
        "id": "q21-4-3",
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
        "id": "q21-4-4",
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
        "id": "q21-4-5",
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
        "id": "q21-4-6",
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
        "id": "q21-4-7",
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
        "id": "q21-4-8",
        "question": "Jaki jest najważniejszy rezultat lekcji „Contract tests w CI/CD”?",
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
