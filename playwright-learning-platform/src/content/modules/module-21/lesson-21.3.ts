import type { Lesson } from "../../../renderer/types";

export const lesson21_3: Lesson = {
  "id": "21.3",
  "moduleId": 21,
  "title": "Wersjonowanie API i backward compatibility",
  "duration": "135 min",
  "description": "Breaking changes, kompatybilność wsteczna, deprecation policy, wersjonowanie endpointów i bezpieczna ewolucja kontraktów.",
  "order": 3,
  "difficulty": "advanced",
  "tags": [
    "api-versioning",
    "backward-compatibility",
    "breaking-change",
    "deprecation"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz ocenić, czy zmiana API jest łamiąca, zaplanować jej bezpieczne wdrożenie oraz zaprojektować politykę deprecacji i wersjonowania kontraktów.",
    "theory": "# Wersjonowanie API i backward compatibility\n\n## 1. API żyje dłużej niż implementacja\n\nKod providera można refaktoryzować często, ale kontrakt API jest zależnością dla innych systemów. Konsumenci budują na nim własny kod, testy i procesy biznesowe. Dlatego API wymaga szczególnej ostrożności przy zmianach.\n\nKompatybilność wsteczna oznacza, że istniejący konsumenci mogą nadal działać bez zmian. Nie każda zmiana w API jest łamiąca. Dodanie opcjonalnego pola zwykle jest bezpieczne. Usunięcie pola, zmiana typu, zmiana znaczenia statusu albo zmiana formatu błędu może złamać integrację.\n\n## 2. Typowe breaking changes\n\nZmiany łamiące to między innymi:\n\n- usunięcie pola z odpowiedzi;\n- zmiana typu pola;\n- zmiana pola wymaganego na request;\n- usunięcie statusu lub zmiana semantyki statusu;\n- zawężenie enum;\n- zmiana paginacji;\n- zmiana kodów błędów;\n- zaostrzenie autoryzacji bez okresu przejściowego.\n\n## 3. Deprecation policy\n\nDeprecation to zapowiedź wycofania funkcji lub pola. Powinna zawierać: co zostanie usunięte, dlaczego, od kiedy, jak migrować i gdzie sprawdzić użycie. Dobra polityka deprecacji daje konsumentom czas oraz narzędzia do przejścia.\n\n## 4. Strategie wersjonowania\n\nPopularne strategie:\n\n- wersja w ścieżce, np. `/v1/orders`;\n- wersja w nagłówku;\n- wersjonowanie przez media type;\n- ewolucja kompatybilna bez formalnej wersji.\n\nNie ma jednej najlepszej odpowiedzi. Ważne, aby strategia była spójna i zrozumiała.\n\n## 5. Case study: zmiana total na totalGross\n\nBackend chce zmienić `total` na `totalGross`, bo system zaczyna obsługiwać kwoty netto. Bez okresu kompatybilności frontend i aplikacja mobilna mogą przestać działać. Bezpieczniejsza ścieżka: dodać `totalGross`, zostawić `total` jako deprecated, monitorować użycie, zaktualizować konsumentów, dopiero później usunąć stare pole.\n\n## 6. Podsumowanie\n\nWersjonowanie API jest zarządzaniem zaufaniem. Każda zmiana kontraktu powinna być oceniona z perspektywy konsumentów, przetestowana i zakomunikowana. Backward compatibility to jedna z najważniejszych cech dojrzałego API.\n",
    "codeExamples": [
      "// Macierz oceny zmian API.\ntype ApiChange = {\n  description: string;\n  breaking: boolean;\n  mitigation: string;\n};\n\nconst changes: ApiChange[] = [\n  { description: 'Add optional field totalGross', breaking: false, mitigation: 'Document field and add examples' },\n  { description: 'Remove field total', breaking: true, mitigation: 'Deprecate first and monitor usage' },\n  { description: 'Change status enum paid -> captured', breaking: true, mitigation: 'Support both values during migration' },\n];\n",
      "Deprecation: true\nSunset: 2026-12-31\nLink: <https://docs.example.test/migration/total-gross>; rel=\"deprecation\"\n"
    ],
    "exercises": [
      {
        "id": "ex-21-3-1",
        "title": "Mapa konsumentów",
        "description": "Dla API z tematu „Wersjonowanie API i backward compatibility” wypisz konsumentów i pola, których naprawdę potrzebują."
      },
      {
        "id": "ex-21-3-2",
        "title": "Scenariusze negatywne",
        "description": "Dodaj do kontraktu odpowiedzi 400, 401, 403 i 404 wraz z przykładowym body błędu."
      },
      {
        "id": "ex-21-3-3",
        "title": "Breaking czy non-breaking",
        "description": "Oceń dziesięć przykładowych zmian API i oznacz, które są łamiące."
      },
      {
        "id": "ex-21-3-4",
        "title": "Walidacja w CI",
        "description": "Zaprojektuj etap pipeline’u, który blokuje PR przy niezgodności kontraktu."
      },
      {
        "id": "ex-21-3-5",
        "title": "Review kontraktu",
        "description": "Przygotuj checklistę review OpenAPI/Pact dla nowego endpointu."
      },
      {
        "id": "ex-21-3-6",
        "title": "Plan wersjonowania",
        "description": "Opisz, jak bezpiecznie wycofać używane pole z publicznego API."
      }
    ],
    "quiz": [
      {
        "id": "q21-3-1",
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
        "id": "q21-3-2",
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
        "id": "q21-3-3",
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
        "id": "q21-3-4",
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
        "id": "q21-3-5",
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
        "id": "q21-3-6",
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
        "id": "q21-3-7",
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
        "id": "q21-3-8",
        "question": "Jaki jest najważniejszy rezultat lekcji „Wersjonowanie API i backward compatibility”?",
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
