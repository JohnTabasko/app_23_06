import type { Lesson } from "../../../renderer/types";

export const lesson14_2: Lesson = {
  "id": "14.2",
  "moduleId": 14,
  "title": "Accessibility Testing Complete",
  "duration": "120 min",
  "description": "WCAG 2.2, axe-core, keyboard navigation, ARIA, color contrast, semantic HTML i screen readers.",
  "order": 2,
  "difficulty": "advanced",
  "tags": [
    "security",
    "accessibility",
    "visual",
    "compliance"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz projektować testy dla obszaru „Accessibility Testing Complete”, łącząc automatyzację z analizą ryzyka, dowodami audytowymi i świadomą interpretacją wyników.",
    "theory": "# Accessibility Testing Complete\n\n## 1. Dostępność jako prawo do używania produktu\n\nDostępność nie jest dodatkiem dla niewielkiej grupy użytkowników. To warunek jakości interfejsu. Semantyczny HTML, obsługa klawiatury, kontrast, etykiety i komunikaty błędów pomagają wszystkim użytkownikom, a dla części są konieczne.\n\n## 2. Automatyzacja i jej granice\n\naxe-core potrafi wykryć wiele naruszeń, ale nie oceni sensowności tekstu alternatywnego ani logicznego przepływu zadania. Automatyzacja powinna być połączona z testami klawiatury i przeglądem manualnym.\n\n## 3. Klawiatura i focus\n\nKażda interakcja krytyczna powinna być możliwa bez myszy. Modal powinien zatrzymywać focus, menu powinno dać się zamknąć Esc, a kolejność tabulacji powinna być logiczna.\n\n## 4. ARIA i semantyka\n\nARIA nie naprawia złego HTML. Najpierw używaj natywnych elementów: button, label, nav, main, form. ARIA stosuj wtedy, gdy semantyka natywna nie wystarcza.\n\n## 5. Podsumowanie\n\nDostępność to połączenie automatycznych reguł, semantyki, klawiatury i empatii dla realnych sposobów używania aplikacji.\n",
    "codeExamples": [
      "// Przykład z @axe-core/playwright — koncepcyjnie\nconst accessibilityScanResults = await new AxeBuilder({ page }).analyze();\nexpect(accessibilityScanResults.violations).toEqual([]);\n",
      "await page.keyboard.press('Tab');\nawait expect(page.getByRole('button', { name: 'Zapisz' })).toBeFocused();\n"
    ],
    "exercises": [
      {
        "id": "ex-14-2-1",
        "title": "Mapa ryzyk",
        "description": "Dla tematu „Accessibility Testing Complete” wypisz ryzyka, dane testowe i oczekiwane dowody."
      },
      {
        "id": "ex-14-2-2",
        "title": "Scenariusz negatywny",
        "description": "Dodaj test odmowy dostępu, braku zgody, błędnego inputu albo naruszenia reguły."
      },
      {
        "id": "ex-14-2-3",
        "title": "Automatyzacja i manual review",
        "description": "Rozdziel, co może sprawdzić automat, a co wymaga oceny człowieka."
      },
      {
        "id": "ex-14-2-4",
        "title": "Artefakty audytu",
        "description": "Wskaż raporty, screenshoty, logi lub trace potrzebne jako dowód testu."
      },
      {
        "id": "ex-14-2-5",
        "title": "CI gate",
        "description": "Zaprojektuj bramkę jakości dla security/accessibility/visual/compliance."
      },
      {
        "id": "ex-14-2-6",
        "title": "Plan naprawy",
        "description": "Opisz, jak sklasyfikujesz i priorytetyzujesz znalezione naruszenie."
      }
    ],
    "quiz": [
      {
        "id": "q14-2-1",
        "question": "Dlaczego testy security/accessibility powinny być częścią CI?",
        "options": [
          "Wcześnie wykrywają regresje jakości i ryzyka użytkownika",
          "Bo zastępują wszystkie testy",
          "Bo są tylko formalnością",
          "Nie powinny być w CI"
        ],
        "correctAnswer": 0,
        "explanation": "Wczesna informacja zwrotna ogranicza koszt naprawy i ryzyko release."
      },
      {
        "id": "q14-2-2",
        "question": "Co jest ograniczeniem automatycznego skanera?",
        "options": [
          "Nie rozumie w pełni kontekstu biznesowego i intencji użytkownika",
          "Zawsze znajduje wszystkie błędy",
          "Nie wymaga interpretacji",
          "Zastępuje review"
        ],
        "correctAnswer": 0,
        "explanation": "Skaner pomaga, ale nie zastępuje analizy ryzyka i testów scenariuszowych."
      },
      {
        "id": "q14-2-3",
        "question": "Co jest ważne w testach autoryzacji?",
        "options": [
          "Sprawdzenie dostępu użytkownika do cudzych lub zabronionych zasobów",
          "Tylko status 200",
          "Kolor przycisku",
          "Brak tokena w logach"
        ],
        "correctAnswer": 0,
        "explanation": "Authorization bugs, np. IDOR, są jednymi z najpoważniejszych ryzyk API."
      },
      {
        "id": "q14-2-4",
        "question": "Co powinien obejmować test dostępności modala?",
        "options": [
          "Focus trap, role, nazwę dostępną i obsługę klawiatury",
          "Tylko screenshot",
          "Wyłącznie kolor tła",
          "Brak asercji"
        ],
        "correctAnswer": 0,
        "explanation": "Modal musi być używalny klawiaturą i czytelny dla technologii wspomagających."
      },
      {
        "id": "q14-2-5",
        "question": "Kiedy test wizualny daje fałszywe alarmy?",
        "options": [
          "Gdy porównuje dynamiczne elementy bez maskowania",
          "Gdy ma baseline review",
          "Gdy viewport jest stały",
          "Gdy dane są deterministyczne"
        ],
        "correctAnswer": 0,
        "explanation": "Dane losowe, daty i animacje powodują niestabilne diffy."
      },
      {
        "id": "q14-2-6",
        "question": "Co jest istotne w GDPR/RODO testing?",
        "options": [
          "Zgody, prawo do usunięcia, minimalizacja danych, audyt i retencja",
          "Tylko UI banneru",
          "Wyłącznie kolor cookies",
          "Brak logów"
        ],
        "correctAnswer": 0,
        "explanation": "Zgodność obejmuje procesy, dane i dowody, nie tylko ekran zgody."
      },
      {
        "id": "q14-2-7",
        "question": "Co oznacza HttpOnly cookie?",
        "options": [
          "Cookie niedostępne z poziomu JavaScriptu w przeglądarce",
          "Cookie bez TLS",
          "Cookie publiczne",
          "Cookie tylko do CSS"
        ],
        "correctAnswer": 0,
        "explanation": "HttpOnly ogranicza ryzyko kradzieży cookie przez XSS."
      },
      {
        "id": "q14-2-8",
        "question": "Najważniejsza zasada lekcji „Accessibility Testing Complete” to:",
        "options": [
          "Testuj ryzyko i dowody, nie tylko narzędzie",
          "Zaufaj jednemu skanerowi",
          "Pomiń scenariusze negatywne",
          "Nie dokumentuj wyników"
        ],
        "correctAnswer": 0,
        "explanation": "Profesjonalne testowanie tych obszarów wymaga kontekstu i interpretacji."
      }
    ],
    "references": [
      {
        "title": "OWASP Web Security Testing Guide",
        "url": "https://owasp.org/www-project-web-security-testing-guide/",
        "description": "Przewodnik po testowaniu bezpieczeństwa aplikacji webowych."
      },
      {
        "title": "OWASP Top 10",
        "url": "https://owasp.org/www-project-top-ten/",
        "description": "Najważniejsze klasy ryzyk bezpieczeństwa aplikacji webowych."
      },
      {
        "title": "WCAG 2.2",
        "url": "https://www.w3.org/TR/WCAG22/",
        "description": "Standard dostępności treści internetowych."
      },
      {
        "title": "Playwright Visual Comparisons",
        "url": "https://playwright.dev/docs/test-snapshots",
        "description": "Dokumentacja porównań wizualnych i screenshotów w Playwright."
      }
    ],
    "tipsAndTricks": [
      "Testy bezpieczeństwa i dostępności są częścią jakości, nie dodatkiem wykonywanym po zakończeniu funkcji.",
      "Automatyczne skanery znajdują część problemów; najważniejsze scenariusze wymagają świadomego modelowania ryzyka.",
      "Dostępność najlepiej testować od początku przez semantyczny HTML i obsługę klawiatury.",
      "Compliance wymaga dowodów: logów audytu, zgód, ścieżek usunięcia danych i raportów z testów."
    ],
    "commonMistakes": [
      {
        "mistake": "Security testing ograniczony do npm audit",
        "solution": "Łącz dependency audit z testami auth, authorization, headers, cookies, CORS, XSS i rate limiting."
      },
      {
        "mistake": "Dostępność testowana wyłącznie axe-core",
        "solution": "Dodaj testy klawiatury, focus management, semantyki i screen-reader friendly labels."
      },
      {
        "mistake": "Visual testing bez stabilizacji danych",
        "solution": "Maskuj dynamiczne treści i utrzymuj baseline przez review."
      },
      {
        "mistake": "Compliance bez ścieżki dowodowej",
        "solution": "Dokumentuj testy zgód, retencji, audytu i prawa do usunięcia danych."
      }
    ]
  }
};
