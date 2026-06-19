import type { Lesson } from "../../../renderer/types";

export const lesson8_1: Lesson = {
  "id": "8.1",
  "moduleId": 8,
  "title": "REST API Testing Complete",
  "duration": "120 min",
  "description": "HTTP methods, CRUD, status codes, auth, pagination, JSON Schema, rate limiting i error handling.",
  "order": 1,
  "difficulty": "intermediate",
  "tags": [
    "api-testing",
    "playwright",
    "contract",
    "http"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz projektować testy API dla tematu „REST API Testing Complete”, obejmujące kontrakt, dane, scenariusze negatywne, cleanup i diagnostykę.",
    "theory": "# REST API Testing Complete\n\n## 1. REST jako kontrakt zasobów\n\nREST API opisuje operacje na zasobach przez metody HTTP, statusy, nagłówki i reprezentacje danych. Test REST nie powinien ograniczać się do sprawdzenia, czy endpoint odpowiada. Powinien potwierdzać semantykę operacji: czy tworzenie zwraca 201, czy usunięty zasób zwraca 404, czy brak tokena daje 401, a brak uprawnień 403.\n\n## 2. Metody HTTP\n\n`GET` pobiera dane, `POST` zwykle tworzy zasób, `PUT` zastępuje reprezentację, `PATCH` aktualizuje częściowo, `DELETE` usuwa. Idempotentność metod ma znaczenie przy retry i awariach sieci. Testy powinny weryfikować nie tylko response, ale również stan po operacji.\n\n## 3. CRUD flow\n\nPełny test CRUD może tworzyć zasób, odczytać go, zmienić, usunąć i potwierdzić brak. Nie każdy PR powinien uruchamiać pełny CRUD dla wszystkiego, ale dla krytycznych zasobów jest to wartościowa kontrola integracyjna.\n\n## 4. Auth i rate limiting\n\nAPI bez testów autoryzacji jest niepełne. Sprawdzaj brak tokena, błędny token, poprawny token bez uprawnień i poprawny token z rolą. Rate limiting testuj ostrożnie, najlepiej w izolowanym środowisku.\n\n## 5. Podsumowanie\n\nREST API testing jest jednym z najwydajniejszych poziomów testów full stack. Daje wysoką wartość diagnostyczną bez kosztu przeglądarki.\n",
    "codeExamples": [
      "const created = await request.post('/api/users', { data: { email, role: 'customer' } });\nexpect(created.status()).toBe(201);\nconst user = await created.json();\n\nconst fetched = await request.get(`/api/users/${user.id}`);\nexpect(fetched.status()).toBe(200);\nexpect(await fetched.json()).toMatchObject({ email, role: 'customer' });\n\nconst deleted = await request.delete(`/api/users/${user.id}`);\nexpect(deleted.status()).toBe(204);\nexpect((await request.get(`/api/users/${user.id}`)).status()).toBe(404);\n",
      "const forbidden = await request.get('/api/admin/users', {\n  headers: { Authorization: `Bearer ${customerToken}` },\n});\nexpect(forbidden.status()).toBe(403);\n"
    ],
    "exercises": [
      {
        "id": "ex-8-1-1",
        "title": "Happy path kontraktu",
        "description": "Dla tematu „REST API Testing Complete” napisz test poprawnej odpowiedzi: status, body i headers."
      },
      {
        "id": "ex-8-1-2",
        "title": "Negative path",
        "description": "Dodaj test braku autoryzacji, braku uprawnień, niepoprawnych danych albo konfliktu."
      },
      {
        "id": "ex-8-1-3",
        "title": "Dane testowe",
        "description": "Przygotuj dane przez API lub fixture i zaplanuj cleanup."
      },
      {
        "id": "ex-8-1-4",
        "title": "Walidacja schematu",
        "description": "Opisz albo zaimplementuj walidację struktury response względem schematu."
      },
      {
        "id": "ex-8-1-5",
        "title": "Paginacja lub lista",
        "description": "Sprawdź limit, sortowanie, cursor/offset i stabilność listy wyników."
      },
      {
        "id": "ex-8-1-6",
        "title": "Organizacja kodu",
        "description": "Wydziel klienta API/resource class bez ukrywania sensu asercji."
      }
    ],
    "quiz": [
      {
        "id": "q8-1-1",
        "question": "Co powinien sprawdzać dobry test API?",
        "options": [
          "Status, body, headers, kontrakt i semantykę odpowiedzi",
          "Wyłącznie 200 OK",
          "Tylko screenshot",
          "Kolor przycisku"
        ],
        "correctAnswer": 0,
        "explanation": "API to kontrakt obejmujący więcej niż sam status."
      },
      {
        "id": "q8-1-2",
        "question": "Czym różni się 401 od 403?",
        "options": [
          "401 oznacza brak/niepoprawne uwierzytelnienie, 403 brak uprawnień",
          "To zawsze to samo",
          "403 oznacza brak tokena",
          "401 oznacza błąd walidacji"
        ],
        "correctAnswer": 0,
        "explanation": "Rozróżnienie jest ważne dla bezpieczeństwa i UX klienta API."
      },
      {
        "id": "q8-1-3",
        "question": "Dlaczego warto walidować schema response?",
        "options": [
          "Aby wykryć regresje kontraktu struktury danych",
          "Aby zastąpić wszystkie asercje",
          "Aby ukryć błędy",
          "Aby uniknąć danych testowych"
        ],
        "correctAnswer": 0,
        "explanation": "Schema validation wykrywa zmiany pól, typów i wymaganych struktur."
      },
      {
        "id": "q8-1-4",
        "question": "Co oznacza idempotentność?",
        "options": [
          "Wielokrotne wykonanie tej samej operacji daje ten sam skutek",
          "Operacja zawsze jest szybka",
          "Brak autoryzacji",
          "Losową odpowiedź"
        ],
        "correctAnswer": 0,
        "explanation": "Idempotencja jest kluczowa przy retry, PUT, DELETE i płatnościach."
      },
      {
        "id": "q8-1-5",
        "question": "Co jest ważne przy testach paginacji?",
        "options": [
          "Limit, cursor/offset, sortowanie i brak duplikatów między stronami",
          "Tylko pierwszy element",
          "Brak asercji",
          "Wyłącznie UI"
        ],
        "correctAnswer": 0,
        "explanation": "Paginacja często psuje się na granicach i przy sortowaniu."
      },
      {
        "id": "q8-1-6",
        "question": "Po co cleanup tracker w API tests?",
        "options": [
          "Aby usuwać zasoby utworzone w teście",
          "Aby przyspieszać CSS",
          "Aby ukrywać tokeny",
          "Aby zastąpić requesty"
        ],
        "correctAnswer": 0,
        "explanation": "Testy API często tworzą dane, które trzeba bezpiecznie usunąć."
      },
      {
        "id": "q8-1-7",
        "question": "Jaki jest problem nadmiernie ukrytego API clienta?",
        "options": [
          "Test przestaje pokazywać, jaki kontrakt i rezultat sprawdza",
          "Test staje się zawsze szybszy",
          "API znika",
          "Nie da się użyć TypeScript"
        ],
        "correctAnswer": 0,
        "explanation": "Klient ma upraszczać transport, ale asercje powinny być czytelne."
      },
      {
        "id": "q8-1-8",
        "question": "Najważniejsza zasada lekcji „REST API Testing Complete” to:",
        "options": [
          "API testuje kontrakt i zachowanie usługi, nie tylko techniczne połączenie",
          "Wystarczy response.ok",
          "Nie trzeba negatywnych testów",
          "Dane mogą zostać w środowisku"
        ],
        "correctAnswer": 0,
        "explanation": "Wartość testu API wynika z jasnej weryfikacji kontraktu i skutków."
      }
    ],
    "references": [
      {
        "title": "Playwright API Testing",
        "url": "https://playwright.dev/docs/api-testing",
        "description": "Oficjalna dokumentacja testowania API w Playwright."
      },
      {
        "title": "MDN HTTP",
        "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        "description": "Dokumentacja metod HTTP, statusów, nagłówków i semantyki protokołu."
      },
      {
        "title": "GraphQL Documentation",
        "url": "https://graphql.org/learn/",
        "description": "Podstawy GraphQL: query, mutation, variables, fragments i errors."
      },
      {
        "title": "JSON Schema",
        "url": "https://json-schema.org/",
        "description": "Standard opisu i walidacji struktury danych JSON."
      }
    ],
    "tipsAndTricks": [
      "Test API powinien weryfikować kontrakt, semantykę i skutki uboczne, nie tylko status HTTP.",
      "Scenariusze negatywne API są równie ważne jak happy path: auth, validation, forbidden, conflict i not found.",
      "Dane tworzone przez API muszą mieć cleanup albo unikalny identyfikator przebiegu.",
      "Klient API w testach powinien upraszczać requesty, ale nie ukrywać istotnych asercji."
    ],
    "commonMistakes": [
      {
        "mistake": "Sprawdzanie wyłącznie response.ok()",
        "solution": "Dodaj asercje statusu, body, headers, kontraktu i skutku w systemie."
      },
      {
        "mistake": "Brak testów 401/403/404/409/422",
        "solution": "Projektuj negatywne scenariusze jako część kontraktu API."
      },
      {
        "mistake": "Tworzenie danych bez cleanupu",
        "solution": "Używaj cleanup trackera, run_id albo fixture usuwającej zasoby po teście."
      },
      {
        "mistake": "Wartości wklejane w string GraphQL",
        "solution": "Używaj variables, aby uniknąć błędów formatowania i injection."
      }
    ]
  }
};
