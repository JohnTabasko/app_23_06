import type { Lesson, Module } from '../../renderer/types';

export const allModules: Module[] = [
  {
    "id": 1,
    "title": "Wprowadzenie i Setup",
    "description": "Poznaj Playwright - od podstaw architektury po pełną konfigurację środowiska i pierwszy test",
    "duration": "8-10 godzin",
    "level": "beginner",
    "icon": "🚀",
    "order": 1,
    "lessons": [
      {
        "id": "1.1",
        "moduleId": 1,
        "title": "Czym jest Playwright?",
        "duration": "45 min",
        "description": "Poznaj historię, architekturę i ekosystem Playwright oraz porównaj go z konkurencją",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Wyjaśnić genezę i historię Playwright\n- Porównać Playwright z Selenium, Cypress i Puppeteer\n- Opisać architekturę client-server Playwrighta\n- Zidentyfikować kluczowe cechy i możliwości narzędzia\n- Rozróżnić browser engines i ich zastosowania\n- Nawigować po ekosystemie narzędzi Playwright",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "wprowadzenie",
          "architektura",
          "porównanie",
          "browser-engines",
          "ekosystem"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "1.2",
        "moduleId": 1,
        "title": "Instalacja i konfiguracja środowiska",
        "duration": "60 min",
        "description": "Zainstaluj Playwright, skonfiguruj TypeScript i przygotuj środowisko do pisania testów",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Zainstalować Playwright na różnych systemach operacyjnych\n- Skonfigurować TypeScript do pracy z Playwright\n- Skonfigurować VS Code do efektywnego pisania testów\n- Zarządzać zmiennymi środowiskowymi\n- Rozwiązywać typowe problemy z instalacją\n- Aktualizować Playwright bezpiecznie",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "instalacja",
          "konfiguracja",
          "npm",
          "typescript",
          "vscode",
          "troubleshooting"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "1.3",
        "moduleId": 1,
        "title": "Struktura projektu Playwright",
        "duration": "90 min",
        "description": "Poznaj profesjonalną organizację projektu testowego, konwencje nazewnictwa i najlepsze praktyki",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Zorganizować projekt testowy zgodnie z najlepszymi praktykami\n- Stosować konwencje nazewnictwa\n- Wybrać strategię organizacji testów\n- Zarządzać danymi testowymi i konfiguracjami\n- Przygotować projekt do współpracy zespołowej",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "struktura",
          "organizacja",
          "page-object",
          "naming",
          "monorepo",
          "git"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "1.4",
        "moduleId": 1,
        "title": "Konfiguracja playwright.config.ts - Deep Dive",
        "duration": "120 min",
        "description": "Opanuj każdą opcję konfiguracji Playwright - od timeoutów po zaawansowane projekty i reportery",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Skonfigurować globalne opcje testów\n- Zarządzać timeoutami dla różnych scenariuszy\n- Tworzyć multi-project configuration (desktop + mobile)\n- Konfigurować reportery (HTML, JSON, JUnit)\n- Optymalizować wydajność (workers, sharding)\n- Tworzyć environment-specific configs",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "konfiguracja",
          "timeout",
          "projects",
          "reporter",
          "performance",
          "security"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "1.5",
        "moduleId": 1,
        "title": "Pierwszy test - Anatomia testu Playwright",
        "duration": "60 min",
        "description": "Napisz i zrozum swój pierwszy test Playwright - od importu po asercje i debugowanie",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Napisać kompletny test Playwright od podstaw\n- Używać \\`test.describe\\` do grupowania testów\n- Stosować hooki (\\`beforeEach\\`, \\`afterEach\\`)\n- Pisać asercje web-first\n- Debugować testy używając Inspector i --debug\n- Unikać najczęstszych błędów początkujących",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "pierwszy-test",
          "syntax",
          "asercje",
          "debugging",
          "fixtures",
          "hooks"
        ],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 2,
    "title": "Podstawy Playwright",
    "description": "Opanuj hierarchię Browser/Context/Page, selektory, nawigację, akcje i visual testing",
    "duration": "20-25 godzin",
    "level": "beginner",
    "icon": "⚙️",
    "order": 2,
    "lessons": [
      {
        "id": "2.1",
        "moduleId": 2,
        "title": "Browser, Context i Page - Complete Understanding",
        "duration": "90 min",
        "description": "Zrozum hierarchię Browser → Context → Page oraz zarządzanie instancjami przeglądarki",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Wyjaśnić hierarchię Browser → Context → Page\n- Launchować przeglądarkę z różnymi opcjami\n- Tworzyć i zarządzać Browser Contexts\n- Pracować z wieloma stronami w jednym kontekście\n- Używać persistent context i storage state\n- Implementować browser pool dla wydajności",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "browser",
          "context",
          "page",
          "hierarchia",
          "launch",
          "izolacja"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.2",
        "moduleId": 2,
        "title": "Nawigacja - Complete Guide",
        "duration": "75 min",
        "description": "Opanuj page.goto(), waitUntil strategie, nawigację SPA i obsługę błędów",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Używać page.goto() z wszystkimi opcjami waitUntil\n- Obsługiwać różne metody nawigacji (reload, goBack, goForward)\n- Nawigować w SPA (client-side routing)\n- Obsługiwać błędy nawigacji (timeout, SSL, 404)\n- Optymalizować nawigację przez blokowanie zasobów",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "nawigacja",
          "goto",
          "waitUntil",
          "SPA",
          "url",
          "error-handling"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.3",
        "moduleId": 2,
        "title": "Selektory - Comprehensive Deep Dive",
        "duration": "180 min",
        "description": "Opanuj wszystkie strategie selektorów: CSS, Text, Role, Test ID, XPath, Layout i więcej",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Wybrać odpowiednią strategię selektora dla każdej sytuacji\n- Budować odporne selektory (resilient selectors)\n- Używać reguły priorytetu: test-id > role > label > placeholder > text > CSS > XPath\n- Pracować z iframe i Shadow DOM\n- Debugować problemy z selektorami",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "selektory",
          "CSS",
          "XPath",
          "text",
          "role",
          "testid",
          "shadow-dom",
          "iframe"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.4",
        "moduleId": 2,
        "title": "Auto-waiting i Timeouts",
        "duration": "90 min",
        "description": "Zrozum mechanizm auto-waitingu, actionability checks i konfigurację timeoutów",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Wyjaśnić jak działa auto-waiting Playwrighta\n- Rozumieć actionability checks dla każdej akcji\n- Konfigurować timeouty na różnych poziomach\n- Unikać antypatternów (waitForTimeout)\n- Radzić sobie z race conditions",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "auto-waiting",
          "timeout",
          "actionability",
          "wait",
          "race-conditions"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.5",
        "moduleId": 2,
        "title": "Locators API - Complete Reference",
        "duration": "120 min",
        "description": "Pełna dokumentacja Locators API: tworzenie, akcje, query, filtrowanie, kolekcje i asercje",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Tworzyć lokatory wszystkimi metodami (getByRole, getByText, locator)\n- Wykonywać wszystkie typy akcji na lokatorach\n- Filtrować i łączyć lokatory\n- Pracować z kolekcjami elementów (all, nth, count)\n- Używać wszystkich asercji dla lokatorów",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "locators",
          "API",
          "actions",
          "filtering",
          "assertions",
          "collections"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.6",
        "moduleId": 2,
        "title": "Akcje podstawowe - Click, Fill, Type",
        "duration": "90 min",
        "description": "Opanuj wszystkie aspekty klikania, wypełniania formularzy i pisania na klawiaturze",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Używać click z wszystkimi opcjami (button, clickCount, modifiers, position, force, trial)\n- Wypełniać formularze za pomocą fill(), type() i clear()\n- Symulować klawiaturę z press() i skrótami klawiszowymi\n- Obsługiwać różne typy pól formularzy\n- Debugować problemy z akcjami",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 6,
        "prerequisites": [],
        "tags": [
          "click",
          "fill",
          "type",
          "formularze",
          "klawiatura",
          "input"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.7",
        "moduleId": 2,
        "title": "Akcje zaawansowane - Checkboxes, Dropdowns, File Upload",
        "duration": "90 min",
        "description": "Opanuj zaawansowane kontrolki: checkboxy, radio, selecty, file upload/download i więcej",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Obsługiwać checkboxy, radio buttons i toggle switches\n- Pracować z native i custom select/dropdown\n- Uploadować i pobierać pliki\n- Testować date pickers, color pickers i slidery",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 7,
        "prerequisites": [],
        "tags": [
          "checkbox",
          "select",
          "dropdown",
          "file-upload",
          "download",
          "custom-components"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.8",
        "moduleId": 2,
        "title": "Hover, Focus, Drag & Drop",
        "duration": "75 min",
        "description": "Opanuj interakcje myszy i klawiatury: hover, focus, drag & drop, touch events",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Testować efekty hover (tooltipy, menu, podglądy)\n- Zarządzać focusem i testować nawigację klawiaturą\n- Implementować drag & drop operacje\n- Testować touch gestures na mobile",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 8,
        "prerequisites": [],
        "tags": [
          "hover",
          "focus",
          "drag-drop",
          "klawiatura",
          "touch",
          "accessibility"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "2.9",
        "moduleId": 2,
        "title": "Screenshot i Visual Testing",
        "duration": "75 min",
        "description": "Opanuj screenshoty, visual regression testing, maskowanie dynamicznej treści",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Robić screenshoty stron i elementów\n- Konfigurować visual regression testing z toHaveScreenshot()\n- Maskować dynamiczną treść (daty, reklamy)\n- Zarządzać baseline i diff screenshotami",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 9,
        "prerequisites": [],
        "tags": [
          "screenshot",
          "visual-testing",
          "regression",
          "mask",
          "baseline"
        ],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 3,
    "title": "Assertions i Weryfikacje",
    "description": "Opanuj web-first assertions, API testing, custom matchers i helper functions",
    "duration": "15-18 godzin",
    "level": "beginner",
    "icon": "✅",
    "order": 3,
    "lessons": [
      {
        "id": "3.1",
        "moduleId": 3,
        "title": "Web-First Assertions - Complete Guide",
        "duration": "120 min",
        "description": "Opanuj wszystkie web-first assertions Playwrighta: visibility, text, value, attributes, CSS, count i więcej",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Używać wszystkich web-first assertions Playwrighta\n- Rozumieć mechanizm auto-retry i pollingu\n- Stosować soft assertions (expect.soft)\n- Konfigurować timeouty i custom messages dla asercji\n- Wybierać odpowiednią asercję dla każdego scenariusza",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "assertions",
          "expect",
          "web-first",
          "auto-retry",
          "soft-assertions",
          "visibility",
          "text",
          "URL"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "3.2",
        "moduleId": 3,
        "title": "Generic Assertions",
        "duration": "60 min",
        "description": "Opanuj uniwersalne matchery: toBe, toEqual, toMatch, toContain, toThrow i wiele więcej",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Używać generic matchers do weryfikacji danych poza DOM\n- Rozróżniać toBe(), toEqual() i toStrictEqual()\n- Testować stringi, tablice i obiekty\n- Obsługiwać błędy z toThrow()\n- Tworzyć własne custom matchers",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "generic",
          "matchers",
          "toBe",
          "toEqual",
          "toMatch",
          "toThrow",
          "snapshots"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "3.3",
        "moduleId": 3,
        "title": "API Response Assertions",
        "duration": "90 min",
        "description": "Testuj API z Playwright: status codes, JSON validation, headers, schema, paginacja i CRUD",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Wykonywać requesty API używając request fixture\n- Walidować status codes, headers i body odpowiedzi\n- Sprawdzać strukturę JSON (schema validation)\n- Testować paginację, sortowanie i filtrowanie\n- Obsługiwać błędy API (4xx, 5xx)\n- Testować pełny przepływ CRUD",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "API",
          "request",
          "response",
          "JSON",
          "status",
          "headers",
          "schema",
          "pagination",
          "CRUD"
        ],
        "difficulty": "beginner"
      },
      {
        "id": "3.4",
        "moduleId": 3,
        "title": "Custom Assertions i Helper Functions",
        "duration": "75 min",
        "description": "Twórz własne matchery, helpery, generatory danych i organizuj kod testowy profesjonalnie",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Tworzyć custom matchers z expect.extend()\n- Budować helper functions dla akcji, waitów i danych\n- Organizować utils/ folder profesjonalnie\n- Pisać type-safe helpery w TypeScript",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "custom",
          "helpers",
          "utils",
          "organization",
          "matchers",
          "typescript"
        ],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 4,
    "title": "Interakcje Zaawansowane",
    "description": "Multiple pages, iFrames, Shadow DOM, Network Interception, Authentication i Device Emulation",
    "duration": "18-22 godzin",
    "level": "intermediate",
    "icon": "🔮",
    "order": 4,
    "lessons": [
      {
        "id": "4.1",
        "moduleId": 4,
        "title": "Multiple Pages i Windows",
        "duration": "90 min",
        "description": "Opanuj obsługę wielu kart, okien i popupów w Playwright",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Otwierać i wykrywać nowe strony/popupy\n- Przełączać się między wieloma stronami\n- Obsługiwać OAuth i popup authentication\n- Zarządzać cyklem życia stron (otwieranie, używanie, zamykanie)\n- Komunikować się między stronami (postMessage, localStorage)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "multi-page",
          "popup",
          "tabs",
          "windows",
          "cross-page",
          "bringToFront"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "4.2",
        "moduleId": 4,
        "title": "iFrames i Nested Frames",
        "duration": "90 min",
        "description": "Opanuj pracę z iframe: lokalizowanie, interakcje, nested frames i cross-origin",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Lokalizować iframe używając frameLocator()\n- Interaktywnie pracować z elementami wewnątrz iframe\n- Obsługiwać zagnieżdżone (nested) iframes\n- Radzić sobie z cross-origin iframes\n- Testować sandboxed iframes i dynamiczne iframe",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "iframe",
          "frames",
          "nested",
          "frameLocator",
          "cross-origin",
          "sandbox"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "4.3",
        "moduleId": 4,
        "title": "Shadow DOM",
        "duration": "75 min",
        "description": "Opanuj piercing Shadow DOM, Web Components, open/closed shadows i slot mechanism",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Pierce'ować Shadow DOM (open i closed)\n- Pracować z Web Components (Lit, Stencil, Material)\n- Obsługiwać slot mechanism i slotted content\n- Testować event propagation w Shadow DOM",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "shadow-dom",
          "web-components",
          "piercing",
          "slots",
          "open-closed"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "4.4",
        "moduleId": 4,
        "title": "Network Interception i Mocking",
        "duration": "120 min",
        "description": "Mockuj API, blokuj zasoby, modyfikuj requesty i odpowiedzi z page.route()",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Mockować odpowiedzi API z page.route() i route.fulfill()\n- Blokować niepotrzebne zasoby (obrazy, fonty, analytics)\n- Modyfikować requesty i odpowiedzi w locie\n- Nagrywać i odtwarzać HAR (HTTP Archive)\n- Symulować błędy sieciowe (4xx, 5xx, timeout)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "network",
          "mock",
          "route",
          "interception",
          "API",
          "HAR",
          "block"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "4.5",
        "moduleId": 4,
        "title": "Authentication Strategies",
        "duration": "120 min",
        "description": "Opanuj logowanie: storageState, JWT, OAuth, MFA, SSO i globalSetup",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Implementować globalSetup z logowaniem raz na wszystkie testy\n- Używać storageState do pomijania logowania\n- Testować JWT, OAuth 2.0, MFA i SSO\n- Zarządzać wieloma rolami użytkowników\n- Bezpiecznie przechowywać credentials",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "auth",
          "login",
          "JWT",
          "OAuth",
          "storageState",
          "MFA",
          "SSO",
          "globalSetup"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "4.6",
        "moduleId": 4,
        "title": "Geolocation, Permissions i Device Emulation",
        "duration": "90 min",
        "description": "Testuj geolokalizację, uprawnienia, emulację urządzeń, dark mode i offline",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Ustawiać geolokalizację i testować permission dialogs\n- Emulować urządzenia mobilne (iPhone, Pixel, tablety)\n- Testować dark/light mode, offline i slow network\n- Konfigurować timezone, locale i reduced motion",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 6,
        "prerequisites": [],
        "tags": [
          "geolocation",
          "permissions",
          "device",
          "emulation",
          "dark-mode",
          "offline",
          "responsive"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 5,
    "title": "Test Runner i Fixtures",
    "description": "Opanuj Playwright Test Runner, fixtures, konfigurację, parallelization i organizację testów",
    "duration": "20-25 godzin",
    "level": "intermediate",
    "icon": "🏃",
    "order": 5,
    "lessons": [
      {
        "id": "5.1",
        "moduleId": 5,
        "title": "Playwright Test Runner - Complete Guide",
        "duration": "120 min",
        "description": "Opanuj test(), describe(), hooks, steps, annotations, retries, timeouts i tryby wykonania",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Strukturyzować testy z test() i test.describe()\n- Używać hooków (beforeEach, afterAll, beforeAll, afterEach)\n- Stosować test.step() dla czytelnych raportów\n- Konfigurować retry, timeouty i adnotacje (skip, only, fixme, fail)\n- Uruchamiać testy w trybie serial, parallel, UI i debug",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "test-runner",
          "describe",
          "hooks",
          "test-step",
          "retry",
          "tags",
          "timeout",
          "parallel"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "5.2",
        "moduleId": 5,
        "title": "Fixtures - Deep Dive",
        "duration": "150 min",
        "description": "Opanuj dependency injection z fixtures: custom, worker-scoped, Page Object, API i auto-fixtures",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Rozumieć wbudowane fixtures (page, context, browser, request)\n- Tworzyć custom fixtures z test.extend()\n- Wybierać odpowiedni scope (test vs worker)\n- Tworzyć Page Object fixtures i API fixtures\n- Używać auto-fixtures do automatycznego setupu",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "fixtures",
          "test-extend",
          "worker-scope",
          "auto-fixture",
          "POM",
          "dependency-injection"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "5.3",
        "moduleId": 5,
        "title": "Test Configuration Advanced",
        "duration": "90 min",
        "description": "Opanuj zaawansowaną konfigurację: multi-environment, projekty, globalSetup, sharding, CI/CD",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Tworzyć konfiguracje dla wielu środowisk (dev, staging, prod, CI)\n- Rozszerzać bazową konfigurację (config composition)\n- Używać globalSetup/globalTeardown\n- Konfigurować reportery, sharding i web server",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "configuration",
          "projects",
          "multi-env",
          "globalSetup",
          "sharding",
          "CI/CD",
          "reporters"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "5.4",
        "moduleId": 5,
        "title": "Parallelization i Sharding",
        "duration": "90 min",
        "description": "Skaluj testy: workers, fullyParallel, sharding, serial vs parallel, race conditions",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Konfigurować workers dla optymalnej parallelizacji\n- Używać describe.parallel() i describe.serial()\n- Implementować sharding dla CI/CD (GitHub Actions, GitLab)\n- Wykrywać i naprawiać race conditions\n- Optymalizować wydajność dużych suit testowych",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "parallel",
          "sharding",
          "workers",
          "serial",
          "race-conditions",
          "CI/CD",
          "performance"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "5.5",
        "moduleId": 5,
        "title": "Test Organization i Tagging",
        "duration": "75 min",
        "description": "Organizuj testy profesjonalnie: struktura, nazewnictwo, tagi, smoke/regression, CI/CD pipeline",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Organizować testy według feature, typu i priorytetu\n- Stosować konwencje nazewnictwa (Given-When-Then)\n- Implementować system tagów (@smoke, @regression, @critical)\n- Tworzyć smoke i regression suity dla CI/CD\n- Zarządzać dużymi suitami testowymi",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "organization",
          "tagging",
          "smoke",
          "regression",
          "naming",
          "suites",
          "CI/CD"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 6,
    "title": "Page Object Model",
    "description": "Opanuj POM: od podstaw przez BasePage, Component Pattern, zaawansowane wzorce po integrację z Fixtures",
    "duration": "18-22 godzin",
    "level": "intermediate",
    "icon": "📄",
    "order": 6,
    "lessons": [
      {
        "id": "6.1",
        "moduleId": 6,
        "title": "Page Object Model - Fundamentals",
        "duration": "120 min",
        "description": "Poznaj wzorzec POM: enkapsulacja, organizacja lokatorów, metody akcji i asercji",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Tworzyć klasy Page Object z enkapsulacją selektorów\n- Organizować lokatory jako readonly properties\n- Implementować metody akcji (click, fill, navigate)\n- Oddzielać logikę testu od logiki strony\n- Stosować fluent interface (method chaining)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "POM",
          "page-object",
          "enkapsulacja",
          "locators",
          "actions",
          "type-safety"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "6.2",
        "moduleId": 6,
        "title": "Wzorzec BasePage",
        "duration": "90 min",
        "description": "Wspolna klasa bazowa: nawigacja, wait, screenshot, scroll, logging - dziedziczenie w akcji",
        "content": {
          "objective": "Po ukonczeniu tej lekcji bedziesz umial: tworzyc klase BasePage z wspolna funkcjonalnoscia, dziedziczyc we wszystkich stronach, implementowac utility methods.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "BasePage",
          "inheritance",
          "utilities",
          "navigation",
          "logging"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "6.3",
        "moduleId": 6,
        "title": "Wzorzec komponentu",
        "duration": "90 min",
        "description": "Reusable komponenty UI: Modal, Table, Header, Pagination — kompozycja ponad dziedziczenie",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał: identyfikować powtarzalne fragmenty UI i wyodrębniać je jako komponenty, tworzyć komponenty z root locator dla pełnej izolacji, komponować strony z komponentów zamiast dziedziczenia.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "component",
          "reusable",
          "modal",
          "table",
          "composition"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "6.4",
        "moduleId": 6,
        "title": "Zaawansowane wzorce POM",
        "duration": "120 min",
        "description": "Page Factory, Fluent API, Journey Pattern, Facade, Strategy, Builder, Dependency Injection",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Implementować Page Factory z lazy initialization i cachingiem\n- Tworzyć Fluent Page Objects z method chaining\n- Budować Journey Pattern dla wieloetapowych przepływów biznesowych\n- Stosować Facade, Strategy i Builder pattern w POM\n- Wybierać odpowiedni wzorzec dla danego problemu",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "page-factory",
          "fluent",
          "journey",
          "facade",
          "strategy",
          "builder",
          "DI"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "6.5",
        "moduleId": 6,
        "title": "Dobre praktyki i antywzorce POM",
        "duration": "90 min",
        "description": "SOLID w POM, God Object, Tight Coupling, fragile selectors, refaktoryzacja, organizacja plików",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Stosować zasady SOLID w Page Object Model\n- Rozpoznawać i naprawiać 5 najczęstszych antywzorców (God Object, Tight Coupling, Fragile Selectors, Test Logic in POM, Over-Abstraction)\n- Organizować pliki POM profesjonalnie\n- Wiedzieć kiedy i jak refaktorować kod testowy",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "best-practices",
          "anti-patterns",
          "refactoring",
          "SOLID",
          "clean-code"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "6.6",
        "moduleId": 6,
        "title": "POM z Fixtures",
        "duration": "75 min",
        "description": "PageObject jako fixture, Application fixture, auto-fixtures, worker-scoped, migracja z new PageObject()",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Zamieniać PageObjects na fixtures z test.extend() — czystszy kod, automatyczny lifecycle\n- Tworzyć Application fixture z centralnym dostępem do wszystkich stron\n- Używać auto-fixtures (auto: true) do automatycznego setupu\n- Stosować worker-scoped fixtures dla wydajności\n- Migrować istniejące testy z new PageObject() na fixtures",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 6,
        "prerequisites": [],
        "tags": [
          "fixtures",
          "POM",
          "test-extend",
          "auto-fixture",
          "application-fixture"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 7,
    "title": "Test Data Management",
    "description": "Opanuj strategie danych testowych: builders, factories, Faker.js, database seeding, organizację",
    "duration": "15-18 godzin",
    "level": "intermediate",
    "icon": "🗄️",
    "order": 7,
    "lessons": [
      {
        "id": "7.1",
        "moduleId": 7,
        "title": "Strategie danych testowych",
        "duration": "90 min",
        "description": "Poznaj i wybierz najlepszą strategię danych: hard-coded, JSON, Factory, Builder, Faker.js",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Wybrać odpowiednią strategię danych testowych dla każdego scenariusza\n- Odróżnić zalety i wady hard-coded data, plików JSON, Factory, Buildera i Faker.js\n- Zaimplementować Factory Pattern z domyślnymi wartościami i wariantami (admin, user)\n- Zbudować Builder Pattern z płynnym interfejsem (fluent interface)\n- Zapewnić izolację danych testowych przez cleanup tracker w afterEach\n- Używać faker.seed() dla deterministycznych, powtarzalnych danych",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "test-data",
          "factory",
          "builder",
          "faker",
          "JSON",
          "cleanup",
          "izolacja"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "7.2",
        "moduleId": 7,
        "title": "Data Builders i Factories",
        "duration": "90 min",
        "description": "Factory Pattern, Builder Pattern z fluent interface, nested builders, Object Mother",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Zaimplementować Factory Pattern z wariantami (admin, user, guest)\n- Zbudować Builder Pattern z płynnym interfejsem i walidacją\n- Tworzyć zagnieżdżone buildery dla złożonych obiektów\n- Stosować Object Mother Pattern dla typowych scenariuszy\n- Łączyć Buildera z Faker.js dla realistycznych danych\n- Wybrać odpowiedni wzorzec (Factory vs Builder) dla scenariusza",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "builder",
          "factory",
          "fluent",
          "nested",
          "Object-Mother"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "7.3",
        "moduleId": 7,
        "title": "Dynamiczne generowanie danych testowych",
        "duration": "90 min",
        "description": "Faker.js: person, address, commerce, finance, date, seed, localization, custom generators, bulk",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Generować realistyczne dane testowe z Faker.js (person, address, commerce, finance, date)\n- Używać faker.seed() dla powtarzalnych, deterministycznych testów\n- Stosować lokalizację (fakerPL) dla polskich danych\n- Tworzyć własne generatory (NIP, PESEL, ISBN)\n- Generować dane hurtowo (bulk generation)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "faker",
          "dynamic",
          "seed",
          "localization",
          "custom-generators",
          "bulk"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "7.4",
        "moduleId": 7,
        "title": "Database i API Test Data",
        "duration": "90 min",
        "description": "Database seeding, transaction rollback, API-based setup, cleanup tracker, in-memory DB",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Seedować bazę danych przed testami (SQL INSERT)\n- Używać transakcji (BEGIN/ROLLBACK) dla automatycznej izolacji\n- Tworzyć dane testowe przez API (POST) i sprzątać przez DELETE\n- Implementować cleanup tracker dla automatycznego usuwania danych\n- Wybrać między bazą w pamięci a rzeczywistą bazą",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "database",
          "API",
          "seed",
          "transaction",
          "cleanup"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "7.5",
        "moduleId": 7,
        "title": "Organizacja i utrzymanie danych testowych",
        "duration": "75 min",
        "description": "Struktura folderów, nazewnictwo, dane wrażliwe, JSON Schema validation, refaktoryzacja",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Zorganizować dane testowe w profesjonalnej strukturze folderów\n- Stosować konwencje nazewnictwa dla plików, klas i skryptów\n- Bezpiecznie zarządzać danymi wrażliwymi (.env, .gitignore)\n- Walidować strukturę danych przez JSON Schema\n- Identyfikować momenty kiedy dane wymagają refaktoryzacji",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "organization",
          "maintenance",
          "versioning",
          "security",
          "validation"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 8,
    "title": "API Testing Advanced",
    "description": "REST API, GraphQL, contract testing, performance testing, organizacja API testow",
    "duration": "18-22 godzin",
    "level": "intermediate",
    "icon": "🔌",
    "order": 8,
    "lessons": [
      {
        "id": "8.1",
        "moduleId": 8,
        "title": "REST API Testing Complete",
        "duration": "120 min",
        "description": "HTTP methods, CRUD, status codes, auth, pagination, JSON Schema, rate limiting, error handling",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Używać wszystkich metod HTTP (GET, POST, PUT, PATCH, DELETE) z poprawną semantyką\n- Implementować pełny przepływ CRUD z walidacją statusów\n- Testować paginację API (pobieranie wszystkich stron)\n- Walidować odpowiedzi JSON Schema (struktura i typy danych)\n- Obsługiwać błędy API (4xx, 5xx) i rate limiting (429)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "REST",
          "API",
          "CRUD",
          "status-codes",
          "pagination",
          "JSON-Schema",
          "rate-limiting"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "8.2",
        "moduleId": 8,
        "title": "GraphQL Testing",
        "duration": "120 min",
        "description": "GraphQL queries, mutations, variables, fragments, errors, pagination, introspection",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Pisać GraphQL queries i mutations z variables\n- Rozumieć różnice między GraphQL a REST (status codes, errors, over-fetching)\n- Używać fragments do współdzielenia zestawów pól\n- Testować paginację cursor-based (Relay-style)\n- Obsługiwać GraphQL errors (inne niż HTTP errors!)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "GraphQL",
          "query",
          "mutation",
          "variables",
          "fragments",
          "errors",
          "pagination"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "8.3",
        "moduleId": 8,
        "title": "API Contracts i Schema Validation",
        "duration": "90 min",
        "description": "OpenAPI, JSON Schema, Ajv, Pact consumer/provider testing, Pact Broker, breaking changes detection, API versioning, contract-first development",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Tworzysz specyfikacje OpenAPI dla REST API\n- Walidujesz odpowiedzi API z JSON Schema przez Ajv\n- Implementujesz contract testing consumer-driven z Pact\n- Publikujesz kontrakty do Pact Broker i weryfikujesz provider\n- Automatycznie wykrywasz breaking changes przez openapi-diff\n- Wybierasz strategie wersjonowania API dopasowana do projektu",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "OpenAPI",
          "JSON-Schema",
          "Ajv",
          "contract",
          "Pact",
          "versioning",
          "breaking-changes",
          "Pact-Broker",
          "consumer-driven"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "8.4",
        "moduleId": 8,
        "title": "Performance i Load Testing API",
        "duration": "90 min",
        "description": "k6, load/stress/spike/soak testing, VUs, percentyle, thresholds, Artillery",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Rozróżniać typy testów wydajnościowych (load, stress, spike, soak)\n- Pisać testy k6 z VUs, stages i thresholds\n- Rozumieć różnicę między checks a thresholds\n- Używać percentyli (p95, p99) zamiast średniej\n- Mierzyć czasy odpowiedzi API w Playwright",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "performance",
          "load-testing",
          "k6",
          "metrics",
          "thresholds",
          "percentiles"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "8.5",
        "moduleId": 8,
        "title": "API Test Organization i Patterns",
        "duration": "90 min",
        "description": "API client, Resource classes, fixtures, cleanup tracker, retry, folder structure",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał:\n- Zorganizować testy API w profesjonalnej strukturze folderów\n- Stworzyć klasę ApiClient enkapsulującą konfigurację requestów\n- Implementować Resource Classes (UsersResource, ProductsResource)\n- Zastosować CleanupTracker do automatycznego sprzątania danych",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "organization",
          "api-client",
          "patterns",
          "fixtures",
          "cleanup",
          "retry"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 9,
    "title": "Debugging i Troubleshooting",
    "description": "Debugging tools, common issues, error handling, test stability, logging i monitoring",
    "duration": "15-18 godzin",
    "level": "intermediate",
    "icon": "🐛",
    "order": 9,
    "lessons": [
      {
        "id": "9.1",
        "moduleId": 9,
        "title": "Narzędzia debugowania w Playwright",
        "duration": "120 min",
        "description": "Playwright Inspector, Trace Viewer, UI Mode, page.pause(), VS Code, console/network debugging, CI artifacts",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał: uruchomić Inspector (--debug) i przechodzić test krok po kroku, analizować Trace Viewer (time-travel debugging), używać UI Mode, debugować w VS Code, zbierać artifacty w CI.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "debugging",
          "inspector",
          "trace",
          "UI-mode",
          "VS-Code",
          "console",
          "CI"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "9.2",
        "moduleId": 9,
        "title": "Typowe problemy i rozwiązania",
        "duration": "120 min",
        "description": "Timeouty, element not found, flaky tests, strict mode, auth, CI vs local",
        "content": {
          "objective": "Po lekcji: diagnozujesz timeouty, element not found, flaky tests, strict mode, auth issues, CI differences.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "troubleshooting",
          "flaky",
          "timeout",
          "strict-mode",
          "auth",
          "CI"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "9.3",
        "moduleId": 9,
        "title": "Obsługa błędów i odzyskiwanie",
        "duration": "90 min",
        "description": "Try-catch z kontekstem, retry z exponential backoff, soft assertions, cleanup guarantee, Circuit Breaker",
        "content": {
          "objective": "Po ukończeniu tej lekcji będziesz umiał: zbierać kontekst błędów (screenshot, URL, logi), implementować retry z exponential backoff, używać expect.soft() do wielu asercji, gwarantować cleanup przez finally.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "error-handling",
          "retry",
          "soft-assertions",
          "cleanup",
          "circuit-breaker"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "9.4",
        "moduleId": 9,
        "title": "Stabilnosc i niezawodnosc testow",
        "duration": "90 min",
        "description": "Deterministic tests, test independence, race conditions, retry strategy, flakiness detection, mocking external APIs, worker isolation, systematic flaky management",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Rozumiesz 3 glowne przyczyny flaky testow i potrafisz je eliminowac\n- Tworzysz deterministyczne, niezalezne testy z wlasnymi danymi\n- Zapobiegasz race conditions przez Promise.all i waitForURL\n- Konfigurujesz strategie retry: CI vs lokalnie\n- Wykrywasz flaky testy przez --repeat-each\n- Mockujesz zewnetrzne zaleznosci dla pelnej kontroli\n- Stosujesz systematyczny proces: detect -> quarantine -> fix -> verify",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "stability",
          "flaky",
          "isolation",
          "retry",
          "race-condition",
          "mocking",
          "deterministic"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "9.5",
        "moduleId": 9,
        "title": "Logowanie, monitoring i alerty",
        "duration": "75 min",
        "description": "Winston structured logging, metrics collection, Slack alerts, console log collection, CI integration",
        "content": {
          "objective": "Po ukończeniu: implementujesz structured logging, zbierasz metryki (success rate, p95), konfigurujesz Slack alerts.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "logging",
          "monitoring",
          "alerting",
          "metrics",
          "Winston",
          "Slack"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 10,
    "title": "Reporting i Analytics",
    "description": "Built-in i custom reporters, test analytics, Allure, advanced reporting strategies",
    "duration": "12-15 godzin",
    "level": "intermediate",
    "icon": "📊",
    "order": 10,
    "lessons": [
      {
        "id": "10.1",
        "moduleId": 10,
        "title": "Raportowanie wbudowane",
        "duration": "90 min",
        "description": "HTML, JSON, JUnit, GitHub, List, Dot, Line, Blob reporters + attachments",
        "content": {
          "objective": "Po ukonczeniu tej lekcji bedziesz umial: konfigurowac wszystkie wbudowane reporters, dodawac attachments, dobierac strategie raportowania per srodowisko.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "reporters",
          "HTML",
          "JSON",
          "JUnit",
          "GitHub",
          "blob"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "10.2",
        "moduleId": 10,
        "title": "Niestandardowe reporters",
        "duration": "90 min",
        "description": "Custom reporter interface, Slack/Teams webhook, CSV/JSON/Markdown output",
        "content": {
          "objective": "Po ukonczeniu tej lekcji bedziesz umial: tworzyc wlasne reporters implementujace interface Reporter, integrowac Slack/Teams przez webhook, generowac wyniki w CSV/JSON/Markdown.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "custom-reporter",
          "Slack",
          "CSV",
          "Markdown",
          "integration"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "10.3",
        "moduleId": 10,
        "title": "Analityka testów i metryki",
        "duration": "90 min",
        "description": "Metrics collection, success rate, p95, Grafana, flakiness detection",
        "content": {
          "objective": "Po lekcji: zbierasz metryki z każdego CI runu, obliczasz success rate, p95, tworzysz dashboardy w Grafanie, wykrywasz flaky testy.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "analytics",
          "metrics",
          "Grafana",
          "flakiness",
          "dashboards"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "10.4",
        "moduleId": 10,
        "title": "Integracja z Allure",
        "duration": "75 min",
        "description": "Allure setup, annotations (severity, epic, feature), steps, categories, CI/CD hosting",
        "content": {
          "objective": "Po lekcji: instalujesz Allure, dodajesz severity/epic/feature/owner annotations, używasz steps i categories, hostujesz raport na GitHub Pages.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "Allure",
          "annotations",
          "severity",
          "epic",
          "steps",
          "categories",
          "CI"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "10.5",
        "moduleId": 10,
        "title": "Zaawansowane strategie raportowania",
        "duration": "75 min",
        "description": "Multi-level reporting, executive summaries, quality gates, dashboards, automation, Slack alerts, email reports, metrics trends, Grafana integration",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Tworzysz raporty wielopoziomowe: executive summary, management, technical\n- Implementujesz quality gates: success rate, critical failures, flaky rate, performance\n- Budujesz dashboard z trendami (Grafana, ReportPortal)\n- Automatyzujesz raportowanie: CI, cron, Slack/Teams alerty\n- Generujesz email reports z formatowaniem HTML\n- Rozumiesz KTO potrzebuje JAKICH informacji i DLACZEGO",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "reporting",
          "executive",
          "quality-gates",
          "dashboards",
          "automation",
          "slack",
          "grafana",
          "metrics"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 11,
    "title": "CI/CD Integration Complete",
    "description": "GitHub Actions, GitLab CI, Jenkins, Azure DevOps, CircleCI, best practices i optymalizacja",
    "duration": "18-22 godzin",
    "level": "advanced",
    "icon": "🔄",
    "order": 11,
    "lessons": [
      {
        "id": "11.1",
        "moduleId": 11,
        "title": "GitHub Actions Integration",
        "duration": "120 min",
        "description": "Workflows, matrix strategy, sharding, cache, artifacts, secrets, PR comments, scheduled runs",
        "content": {
          "objective": "Po lekcji: tworzysz kompletny workflow z matrix, sharding, cache, artifacts, secrets, PR comments.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "GitHub-Actions",
          "CI/CD",
          "workflow",
          "matrix",
          "sharding",
          "cache",
          "secrets"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "11.2",
        "moduleId": 11,
        "title": "GitLab CI/CD Integration",
        "duration": "90 min",
        "description": ".gitlab-ci.yml, stages, cache, parallel, artifacts, GitLab Pages, MR pipelines",
        "content": {
          "objective": "Po lekcji: tworzysz .gitlab-ci.yml z stages, cache, parallel execution, artifacts, JUnit reports, GitLab Pages hosting.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "GitLab",
          "CI/CD",
          "stages",
          "parallel",
          "artifacts",
          "pages",
          "cache"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "11.3",
        "moduleId": 11,
        "title": "Jenkins Integration",
        "duration": "90 min",
        "description": "Jenkinsfile, Declarative Pipeline, parallel stages, JUnit, HTML Publisher, Docker agent, post actions",
        "content": {
          "objective": "Po ukonczeniu tej lekcji bedziesz umial: tworzyc Jenkinsfile, konfigurowac parallel stages z Docker agent, publikowac JUnit/HTML reports, dodawac post actions z powiadomieniami.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "Jenkins",
          "Jenkinsfile",
          "pipeline",
          "parallel",
          "JUnit",
          "Docker"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "11.4",
        "moduleId": 11,
        "title": "Azure DevOps i inne platformy CI/CD",
        "duration": "90 min",
        "description": "Azure Pipelines, CircleCI, Bitbucket, GitLab CI, Jenkins, cloud testing BrowserStack, SauceLabs, matrix strategy, parallelism, cross-browser cloud",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Tworzysz pelna konfiguracje Azure Pipelines z stages, jobs i matrix strategy\n- Konfigurujesz CircleCI z parallelism i shardingiem\n- Tworzysz Bitbucket Pipelines z parallel steps\n- Integrujesz cloud testing: BrowserStack i SauceLabs\n- Rozumiesz roznice miedzy platformami i wybierasz odpowiednia dla projektu\n- Znasz GitLab CI i Jenkins jako alternatywy",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "Azure-DevOps",
          "CircleCI",
          "Bitbucket",
          "cloud-testing",
          "BrowserStack",
          "SauceLabs",
          "GitLab-CI",
          "Jenkins"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "11.5",
        "moduleId": 11,
        "title": "CI/CD Best Practices i optymalizacja",
        "duration": "90 min",
        "description": "Fast feedback, caching, sharding, quality gates, flaky handling process, security, cost optimization, smoke tests, test tagging strategy",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Projektujesz pipeline z fast feedback: smoke <5min na PR, full nightly\n- Konfigurujesz caching npm + Playwright browsers - 10x szybciej\n- Implementujesz sharding dla rownoleglego wykonania 300+ testow\n- Tworzysz automatyczne quality gates blokujace zle releasy\n- Stosujesz systematyczny proces obslugi flaky testow\n- Zabezpieczasz pipeline: secrets, npm audit, least privilege\n- Optymalizujesz koszty: spot instances, right-size runners, clean artifacts",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "best-practices",
          "optimization",
          "caching",
          "quality-gates",
          "flaky",
          "security",
          "cost",
          "sharding",
          "smoke"
        ],
        "difficulty": "advanced"
      }
    ]
  },
  {
    "id": 12,
    "title": "Best Practices i Patterns",
    "description": "Test design principles, advanced POM patterns, code quality, team collaboration, anti-patterns",
    "duration": "15-18 godzin",
    "level": "intermediate",
    "icon": "🌟",
    "order": 12,
    "lessons": [
      {
        "id": "12.1",
        "moduleId": 12,
        "title": "Zasady projektowania testów",
        "duration": "90 min",
        "description": "Testing pyramid, AAA pattern, Given-When-Then, test independence, deterministic tests, risk-based testing",
        "content": {
          "objective": "Po lekcji: stosujesz testing pyramid, AAA, Given-When-Then, test independence, deterministic tests, smoke vs regression.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "testing-pyramid",
          "AAA",
          "BDD",
          "independence",
          "deterministic",
          "risk-based",
          "smoke-regression"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "12.2",
        "moduleId": 12,
        "title": "Zaawansowane wzorce POM",
        "duration": "90 min",
        "description": "Composition, Decorator, Strategy, Repository, Journey — pattern selection guide",
        "content": {
          "objective": "Po lekcji: wybierasz i stosujesz composition, decorator, strategy, repository, journey patterns.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "POM",
          "composition",
          "decorator",
          "strategy",
          "repository",
          "journey"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "12.3",
        "moduleId": 12,
        "title": "Jakosc kodu i utrzymywalnosc",
        "duration": "90 min",
        "description": "SOLID, ESLint, Prettier, Husky, lint-staged, refactoring techniques, TypeScript strict mode, code metrics, cyclomatic complexity, extract method",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Stosujesz SOLID w kodzie testowym: Single Responsibility, Open/Closed, Dependency Inversion\n- Konfigurujesz ESLint z pluginem Playwright i Prettier dla spojnego formatowania\n- Uzywasz Husky + lint-staged do blokowania zlego kodu przed commitem\n- Stosujesz techniki refaktoryzacji: Extract Method, Replace Magic Number\n- Konfigurujesz TypeScript strict mode dla bezpieczenstwa typow\n- Sledzisz metryki kodu: zlozonosc, dlugosc funkcji, duplikacja",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "SOLID",
          "ESLint",
          "Prettier",
          "Husky",
          "refactoring",
          "TypeScript",
          "code-quality",
          "metrics"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "12.4",
        "moduleId": 12,
        "title": "Wspolpraca zespolowa i standardy",
        "duration": "75 min",
        "description": "Conventional commits, PR templates, CODEOWNERS, ADR, knowledge sharing, branching strategy, code review, pair programming, DoD",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Znasz format Conventional Commits i stosujesz go w codziennej pracy\n- Tworzysz pull request template przyspieszajacy code review\n- Konfigurujesz plik CODEOWNERS do automatycznego przypisywania reviewerow\n- Dokumentujesz decyzje architektoniczne za pomoca ADR\n- Rozumiesz rozne strategie branchingowe i wybierasz odpowiednia dla zespolu\n- Stosujesz techniki knowledge sharing\n- Definiujesz Definition of Done dla testow automatycznych",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "team",
          "standards",
          "conventional-commits",
          "PR-template",
          "ADR",
          "branching",
          "code-review",
          "pair-programming",
          "DoD"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "12.5",
        "moduleId": 12,
        "title": "Antywzorce i typowe błędy",
        "duration": "75 min",
        "description": "Hardcoded waits, fragile selectors, test interdependence, God objects, test logic in POM",
        "content": {
          "objective": "Po ukonczeniu tej lekcji bedziesz umial: identyfikowac i naprawiac 5 najczestszych antywzorcow: hardcoded waits, fragile selectors, test interdependence, God objects, test logic in POM.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "anti-patterns",
          "hardcoded-waits",
          "fragile-selectors",
          "god-object"
        ],
        "difficulty": "intermediate"
      }
    ]
  },
  {
    "id": 13,
    "title": "Performance i Optimization",
    "description": "Test execution performance, application performance testing, optimization strategies, real-device testing, continuous performance monitoring",
    "duration": "15-18 godzin",
    "level": "advanced",
    "icon": "⚡",
    "order": 13,
    "lessons": [
      {
        "id": "13.1",
        "moduleId": 13,
        "title": "Wydajnosc wykonania testow",
        "duration": "90 min",
        "description": "Resource blocking, auth reuse, parallel execution, workers optimization, selector performance, trace strategy, profiling, bottleneck analysis",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Eliminujesz zbedne requesty przez resource blocking - 2-3x szybciej\n- Implementujesz auth reuse - logowanie raz, uzywasz w calej suicie\n- Optymalizujesz workers: CI vs lokalnie, fullyParallel\n- Wybierasz najszybsze selektory: CSS/data-testid > XPath (3x roznica)\n- Konfigurujesz trace: retain-on-failure zamiast on\n- Profilujesz testy: identyfikujesz bottle necki i najwolniejsze testy",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "performance",
          "parallel",
          "resource-blocking",
          "auth-reuse",
          "workers",
          "selector-performance",
          "profiling"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "13.2",
        "moduleId": 13,
        "title": "Testowanie wydajnosci aplikacji",
        "duration": "75 min",
        "description": "Core Web Vitals (LCP, CLS, INP), Lighthouse CI, page load metrics, network/CPU throttling, performance budgets, Navigation Timing API, Slow 3G testing",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Mierzysz Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms\n- Integrujesz Lighthouse CI z progami performance/accessibility/seo\n- Mierzysz page load time przez Performance API i navigation timing\n- Testujesz z network throttlingiem: Slow 3G, Fast 3G, 4G\n- Ustawiasz performance budgets: rozmiar strony, liczba requestow, JS size\n- Rozumiesz wplyw wydajnosci na SEO i konwersje",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "performance",
          "Core-Web-Vitals",
          "Lighthouse",
          "throttling",
          "budgets",
          "LCP",
          "CLS",
          "INP"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "13.3",
        "moduleId": 13,
        "title": "Strategie optymalizacji",
        "duration": "75 min",
        "description": "Measure-first principle, HTTP caching, browser pool, batching, lazy initialization, trade-off analysis, profiling tools, continuous optimization, ROI-driven approach",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Stosujesz zasade measure-first: profiluj zanim optymalizujesz\n- Implementujesz HTTP response caching dla powtarzalnych API calls\n- Tworzysz Browser Pool by uniknac restartow przegladarki\n- Uzywasz Promise.all batching zamiast sekwencyjnych requestow\n- Stosujesz lazy initialization dla ciezkich zasobow\n- Analizujesz trade-offy: kazda optymalizacja ma zysk I koszt\n- Masz proces continuous optimization w CI",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "optimization",
          "caching",
          "pooling",
          "batching",
          "profiling",
          "trade-offs",
          "lazy-init",
          "measure-first"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "13.4",
        "moduleId": 13,
        "title": "Testy na rzeczywistych urzadzeniach i testy mobilne",
        "duration": "90 min",
        "description": "BrowserStack, SauceLabs, real device testing, device emulation, viewport testing, network throttling, offline mode, locale/timezone/geolocation testing, mobile strategy",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Rozumiesz roznice miedzy emulacja a testami na realnych urzadzeniach\n- Konfigurujesz BrowserStack i SauceLabs dla testow Playwright\n- Uzywasz wbudowanej emulacji urzadzen (devices, viewport, locale, timezone)\n- Testujesz tryb offline i wolne polaczenia sieciowe\n- Testujesz wiele jezykow/lokalizacji jednoczesnie\n- Masz strategie: emulacja jako baza, real device dla krytycznych sciezek",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "real-device",
          "BrowserStack",
          "SauceLabs",
          "mobile",
          "emulation",
          "viewport",
          "locale",
          "offline",
          "throttling"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "13.5",
        "moduleId": 13,
        "title": "Monitorowanie wydajnosci i Continuous Performance",
        "duration": "90 min",
        "description": "Prometheus, Grafana, performance regression detection, CI performance budgets, alerting, long-term tracking, Pushgateway, baseline comparison, PostgreSQL metrics",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Implementujesz monitoring wydajnosci: Prometheus + Grafana\n- Wykrywasz performance regression automatycznie przez porownanie z baseline\n- Konfigurujesz CI performance budgets z alertami Slack\n- Zapisujesz metryki do bazy czasu dla dlugoterminowych trendow\n- Masz strategie alertowania: info/warning/critical/emergency\n- Rozumiesz architekture Continuous Performance: mierz -> zapisz -> wizualizuj -> alertuj",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "monitoring",
          "Prometheus",
          "Grafana",
          "regression",
          "alerting",
          "baseline",
          "continuous-performance",
          "metrics"
        ],
        "difficulty": "advanced"
      }
    ]
  },
  {
    "id": 14,
    "title": "Security i Accessibility Testing",
    "description": "OWASP Top 10 security testing, WCAG accessibility testing, penetration testing basics, compliance testing (GDPR, PCI DSS)",
    "duration": "18-22 godzin",
    "level": "advanced",
    "icon": "🛡️",
    "order": 14,
    "lessons": [
      {
        "id": "14.1",
        "moduleId": 14,
        "title": "Security Testing Fundamentals",
        "duration": "120 min",
        "description": "OWASP Top 10, XSS, CSRF, SQLi, auth, security headers, cookies, CORS, dependency audit",
        "content": {
          "objective": "Po lekcji: testujesz authentication, authorization, security headers, cookies, CSRF, XSS, SQL injection, CORS, dependency audit.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "security",
          "OWASP",
          "XSS",
          "CSRF",
          "SQL-injection",
          "auth",
          "headers",
          "CORS"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "14.2",
        "moduleId": 14,
        "title": "Accessibility Testing Complete",
        "duration": "120 min",
        "description": "WCAG 2.2, axe-core, keyboard nav, ARIA, color contrast, semantic HTML, screen readers",
        "content": {
          "objective": "Po lekcji: setup axe-core, WCAG compliance, keyboard navigation, ARIA, color contrast, screen reader testing.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "accessibility",
          "WCAG",
          "axe-core",
          "ARIA",
          "keyboard",
          "color-contrast"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "14.3",
        "moduleId": 14,
        "title": "Visual Regression Testing",
        "duration": "90 min",
        "description": "toHaveScreenshot, baseline, masking, cross-browser, Percy, Storybook, responsive",
        "content": {
          "objective": "Po lekcji: toHaveScreenshot, baseline management, masking, cross-browser, Percy, responsive visual, CI.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "visual-testing",
          "screenshot",
          "baseline",
          "mask",
          "Percy",
          "cross-browser",
          "responsive"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "14.4",
        "moduleId": 14,
        "title": "Podstawy testow penetracyjnych",
        "duration": "90 min",
        "description": "OWASP ZAP integration, SQL injection testing, XSS detection, security headers, authentication bypass, rate limiting, JWT storage security",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Integrujesz OWASP ZAP z Playwright do automatycznego skanowania\n- Testujesz podstawowe wektory SQL Injection na formularzach\n- Wykrywasz XSS (reflected i stored) przez page.on(\\\"dialog\\\")\n- Sprawdzasz security headers: CSP, HSTS, X-Frame-Options\n- Testujesz rate limiting i brute force protection\n- Weryfikujesz bezpieczne przechowywanie tokenow (httpOnly cookie)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "penetration-testing",
          "OWASP-ZAP",
          "SQLi",
          "XSS",
          "security-headers",
          "authentication",
          "rate-limiting",
          "JWT"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "14.5",
        "moduleId": 14,
        "title": "Testowanie zgodnosci i compliance",
        "duration": "90 min",
        "description": "RODO/GDPR, cookie consent, right to erasure, WCAG 2.1/2.2 accessibility, axe-core, audit trail, data privacy (PII), PCI DSS, HTTPS enforcement",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Testujesz RODO/GDPR: cookie consent, right to erasure, data access\n- Automatyzujesz testy dostepnosci WCAG 2.1 AA przez axe-core\n- Weryfikujesz audit trail: kazda istotna akcja jest logowana\n- Testujesz data privacy: PII nie wycieka, API nie zwraca nadmiarowych danych\n- Sprawdzasz PCI DSS: dane kart nie trafiaja do logow, platnosci tylko HTTPS\n- Rozumiesz ze compliance to feature - testujesz go jak kazdy inny",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "compliance",
          "RODO",
          "GDPR",
          "WCAG",
          "accessibility",
          "audit-trail",
          "PII",
          "PCI-DSS",
          "data-privacy"
        ],
        "difficulty": "advanced"
      }
    ]
  },
  {
    "id": 15,
    "title": "Real-World Projects",
    "description": "E-commerce project, SaaS dashboard, complete CI/CD setup, capstone project i certification",
    "duration": "30-40 godzin",
    "level": "expert",
    "icon": "🏆",
    "order": 15,
    "lessons": [
      {
        "id": "15.1",
        "moduleId": 15,
        "title": "E-commerce Application Testing Project",
        "duration": "180 min",
        "description": "Kompletny projekt e-commerce: auth, products, cart, checkout, API, visual, security",
        "content": {
          "objective": "Po lekcji: budujesz kompletny test suite e-commerce: auth, products, cart, checkout, API, visual, security.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "e-commerce",
          "project",
          "checkout",
          "cart",
          "products",
          "auth"
        ],
        "difficulty": "expert"
      },
      {
        "id": "15.2",
        "moduleId": 15,
        "title": "SaaS Dashboard Application Testing",
        "duration": "150 min",
        "description": "Multi-tenant, subscriptions, RBAC, dashboards, real-time, feature flags, integrations",
        "content": {
          "objective": "Po lekcji: testujesz SaaS: multi-tenancy, subscriptions, RBAC, dashboards, real-time, feature flags, integrations.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "SaaS",
          "multi-tenant",
          "subscription",
          "RBAC",
          "dashboard",
          "feature-flags",
          "real-time"
        ],
        "difficulty": "expert"
      },
      {
        "id": "15.3",
        "moduleId": 15,
        "title": "Complete Project Setup z CI/CD",
        "duration": "180 min",
        "description": "Repo setup, CI/CD, quality gates, conventional commits, conventions, documentation",
        "content": {
          "objective": "Po lekcji: zakladasz repo, konfigurujesz CI/CD, quality gates, conventional commits, dokumentacje, monitoring.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "project-setup",
          "CI/CD",
          "quality-gates",
          "conventional-commits",
          "documentation"
        ],
        "difficulty": "expert"
      },
      {
        "id": "15.4",
        "moduleId": 15,
        "title": "Capstone Project i Final Assessment",
        "duration": "240 min",
        "description": "Capstone project, certification criteria, career paths, continuous learning",
        "content": {
          "objective": "Po lekcji: planujesz capstone project, znasz wymagania certyfikacji, rozumiesz sciezki kariery.",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "capstone",
          "certification",
          "career",
          "assessment"
        ],
        "difficulty": "expert"
      }
    ]
  },
  {
    "id": 16,
    "title": "Zaawansowane Tematy Testerskie",
    "description": "Docker testing, email testing, WebSocket/SSE, Playwright Component Testing, external integrations, webhooks, file uploads, Circuit Breaker",
    "duration": "18-22 godzin",
    "level": "advanced",
    "icon": "🚀",
    "order": 16,
    "lessons": [
      {
        "id": "16.1",
        "moduleId": 16,
        "title": "Testowanie w Dockerze",
        "duration": "90 min",
        "description": "Docker Compose for tests, Playwright Docker image, Testcontainers (PostgreSQL, Redis), tmpfs databases, healthchecks, CI parity, reproducible environments",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Tworzysz docker-compose.test.yml z pelnym srodowiskiem testowym\n- Uruchamiasz testy Playwright w kontenerze Docker\n- Uzywasz Testcontainers do programatycznego zarzadzania kontenerami\n- Konfigurujesz tmpfs dla baz danych - 10x szybsze testy\n- Eliminujesz \"u mnie dziala\" przez identyczne srodowiska\n- Rozumiesz kiedy docker-compose a kiedy Testcontainers",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [
          "Docker",
          "docker-compose",
          "Testcontainers",
          "PostgreSQL",
          "Redis",
          "Playwright-Docker",
          "environment"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "16.2",
        "moduleId": 16,
        "title": "Testowanie emaili",
        "duration": "75 min",
        "description": "MailHog, Mailpit, SMTP testing, activation links, password reset flow, HTML template validation, email content assertions, REST API for emails",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Konfigurujesz MailHog/Mailpit jako lokalny serwer SMTP\n- Testujesz czy email zostal wyslany po akcji uzytkownika\n- Sprawdzasz tresc emaila: temat, body, linki, dane osobowe\n- Testujesz pelny flow: rejestracja → email → link aktywacyjny\n- Testujesz reset hasla: zadanie → link → nowe haslo → logowanie\n- Walidujesz szablony HTML: brak placeholderow, poprawna struktura",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [
          "email",
          "MailHog",
          "Mailpit",
          "SMTP",
          "activation",
          "reset-password",
          "HTML-email",
          "transactional"
        ],
        "difficulty": "intermediate"
      },
      {
        "id": "16.3",
        "moduleId": 16,
        "title": "Testowanie WebSocket i SSE",
        "duration": "75 min",
        "description": "WebSocket testing, SSE (Server-Sent Events), CDP monitoring, reconnection testing, multi-user scenarios, real-time communication, page.evaluate WebSocket",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Testujesz WebSocket: polaczenie, wysylanie/odbieranie wiadomosci\n- Monitorujesz WebSocket ramki przez Chrome DevTools Protocol (CDP)\n- Testujesz SSE (Server-Sent Events): notyfikacje, event stream\n- Testujesz reconnection: rozlaczenie → automatyczne ponowne polaczenie\n- Testujesz scenariusze multi-user z wieloma page\n- Rozumiesz ograniczenia Playwright dla WebSocket i jak je omijac",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [
          "WebSocket",
          "SSE",
          "real-time",
          "CDP",
          "reconnection",
          "multi-user",
          "chat",
          "notifications"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "16.4",
        "moduleId": 16,
        "title": "Playwright Component Testing",
        "duration": "75 min",
        "description": "Component Testing (CT), React/Vue/Svelte components, mount(), visual regression per component, props/state testing, mockowanie API w CT, CT vs E2E vs unit",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Konfigurujesz Playwright Component Testing dla React/Vue/Svelte\n- Testujesz komponenty w izolacji przez mount()\n- Testujesz rozne propsy, stany i warianty komponentu\n- Robisz screenshoty pojedynczych komponentow (visual regression)\n- Mockujesz API w CT przez page.route()\n- Rozumiesz kiedy CT, kiedy E2E, kiedy unit test",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [
          "component-testing",
          "CT",
          "React",
          "Vue",
          "Svelte",
          "mount",
          "visual-regression",
          "component-isolation"
        ],
        "difficulty": "advanced"
      },
      {
        "id": "16.5",
        "moduleId": 16,
        "title": "Testowanie integracji zewnetrznych",
        "duration": "90 min",
        "description": "Webhooks testing, file upload (single/multiple/drag-drop), payment integration (Stripe), maps, SMS (Twilio), Circuit Breaker, fallback UI, chaos testing",
        "content": {
          "objective": "Po ukonczeniu tej lekcji:\n- Testujesz webhooki: symulacja payloadu, weryfikacja sygnatur, sprawdzanie efektu\n- Testujesz upload plikow: pojedynczy, wielokrotny, drag & drop, walidacja typow\n- Mockujesz integracje platnosci (Stripe), mapy, SMS (Twilio)\n- Testujesz Circuit Breaker: awaria zewnetrznego API → fallback UI\n- Masz strategie: mock (szybko), sandbox (realistycznie), chaos (odpornosc)",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 5,
        "prerequisites": [],
        "tags": [
          "webhooks",
          "file-upload",
          "Stripe",
          "maps",
          "Twilio",
          "Circuit-Breaker",
          "fallback",
          "chaos",
          "integration"
        ],
        "difficulty": "advanced"
      }
    ]
  },
  {
    "id": 17,
    "title": "Fundamenty QA i strategia testowania",
    "description": "Teoria jakości, piramida testów, techniki projektowania przypadków, risk-based testing, exploratory testing i bug reporting",
    "duration": "14-18 godzin",
    "level": "beginner",
    "icon": "🧭",
    "order": 17,
    "lessons": [
      {
        "id": "17.1",
        "moduleId": 17,
        "title": "Rola testera i strategia jakości",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "17.2",
        "moduleId": 17,
        "title": "Rodzaje testów i piramida testów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "17.3",
        "moduleId": 17,
        "title": "Techniki projektowania testów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "17.4",
        "moduleId": 17,
        "title": "Exploratory testing i bug reporting",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 18,
    "title": "TypeScript, Node.js i Git dla testerów",
    "description": "Praktyczne podstawy języka, runtime, npm, debugowania oraz pracy w repozytorium",
    "duration": "18-24 godzin",
    "level": "beginner",
    "icon": "🧑‍💻",
    "order": 18,
    "lessons": [
      {
        "id": "18.1",
        "moduleId": 18,
        "title": "TypeScript essentials dla automatyzacji",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "18.2",
        "moduleId": 18,
        "title": "Async/await, Promise i obsługa błędów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "18.3",
        "moduleId": 18,
        "title": "Node.js, npm i struktura projektu testowego",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "18.4",
        "moduleId": 18,
        "title": "Git workflow testera",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 19,
    "title": "Unit, integration i component testing",
    "description": "Testy niższych poziomów: Vitest/Jest, mocki, React Testing Library, backend integration i dobór poziomu testu",
    "duration": "16-22 godzin",
    "level": "intermediate",
    "icon": "🧪",
    "order": 19,
    "lessons": [
      {
        "id": "19.1",
        "moduleId": 19,
        "title": "Vitest/Jest fundamentals",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "19.2",
        "moduleId": 19,
        "title": "Mocki, stuby, fakes i spies",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "19.3",
        "moduleId": 19,
        "title": "React Testing Library i component testing",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "19.4",
        "moduleId": 19,
        "title": "Backend integration testing",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 20,
    "title": "SQL i bazy danych dla testerów",
    "description": "SQL, schematy, transakcje, migracje, seedowanie, cleanup i weryfikacja danych po UI/API",
    "duration": "16-20 godzin",
    "level": "intermediate",
    "icon": "🗄️",
    "order": 20,
    "lessons": [
      {
        "id": "20.1",
        "moduleId": 20,
        "title": "SQL essentials",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "20.2",
        "moduleId": 20,
        "title": "Relacje, constraints i indeksy",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "20.3",
        "moduleId": 20,
        "title": "Transakcje, izolacja i race conditions",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "20.4",
        "moduleId": 20,
        "title": "Migracje, seedowanie i cleanup",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 21,
    "title": "Contract testing i governance API",
    "description": "OpenAPI, Pact, consumer-driven contracts, wersjonowanie, breaking changes i kontrakty w CI/CD",
    "duration": "14-18 godzin",
    "level": "advanced",
    "icon": "📜",
    "order": 21,
    "lessons": [
      {
        "id": "21.1",
        "moduleId": 21,
        "title": "OpenAPI jako kontrakt",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "21.2",
        "moduleId": 21,
        "title": "Consumer-driven contract testing z Pact",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "21.3",
        "moduleId": 21,
        "title": "Wersjonowanie API i backward compatibility",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "21.4",
        "moduleId": 21,
        "title": "Contract tests w CI/CD",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 22,
    "title": "Mikroserwisy i systemy asynchroniczne",
    "description": "Event-driven testing, kolejki, webhooki, retry, idempotency, eventual consistency i service virtualization",
    "duration": "18-24 godzin",
    "level": "advanced",
    "icon": "🕸️",
    "order": 22,
    "lessons": [
      {
        "id": "22.1",
        "moduleId": 22,
        "title": "Architektura mikroserwisowa dla testerów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "22.2",
        "moduleId": 22,
        "title": "Testowanie kolejek i eventów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "22.3",
        "moduleId": 22,
        "title": "Webhooki, retry i idempotency",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "22.4",
        "moduleId": 22,
        "title": "Eventual consistency i procesy biznesowe",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 23,
    "title": "Observability i diagnostyka systemów",
    "description": "Logi, metryki, trace, OpenTelemetry, correlation ID, Grafana, Prometheus, SLO i diagnoza incydentów",
    "duration": "14-20 godzin",
    "level": "advanced",
    "icon": "🔭",
    "order": 23,
    "lessons": [
      {
        "id": "23.1",
        "moduleId": 23,
        "title": "Logi, metryki i trace",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "23.2",
        "moduleId": 23,
        "title": "Correlation ID w testach",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "23.3",
        "moduleId": 23,
        "title": "Grafana, Prometheus, Loki i Kibana",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "23.4",
        "moduleId": 23,
        "title": "SLO, SLA, SLI i testowanie odporności",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 24,
    "title": "Performance testing z k6 i JMeter",
    "description": "Load, stress, spike, soak, k6, JMeter, percentyle, thresholds, bottleneck analysis i performance budgets",
    "duration": "18-24 godzin",
    "level": "advanced",
    "icon": "⚡",
    "order": 24,
    "lessons": [
      {
        "id": "24.1",
        "moduleId": 24,
        "title": "Load, stress, spike i soak testing",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "24.2",
        "moduleId": 24,
        "title": "k6 fundamentals",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "24.3",
        "moduleId": 24,
        "title": "JMeter i testy protokołów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "24.4",
        "moduleId": 24,
        "title": "Analiza bottlenecków i performance budget",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 25,
    "title": "DevOps essentials i środowiska testowe",
    "description": "Linux, bash, networking, Docker Compose, Kubernetes basics, secrets, feature flags i ephemeral environments",
    "duration": "16-22 godzin",
    "level": "intermediate",
    "icon": "🛠️",
    "order": 25,
    "lessons": [
      {
        "id": "25.1",
        "moduleId": 25,
        "title": "Linux CLI i bash dla testerów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "25.2",
        "moduleId": 25,
        "title": "Networking basics",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "25.3",
        "moduleId": 25,
        "title": "Docker Compose dla środowisk testowych",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "25.4",
        "moduleId": 25,
        "title": "Kubernetes, secrets i feature flags",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 26,
    "title": "Mobile testing",
    "description": "Mobile web, PWA, native/hybrid, Appium, device farms, permissions, gestures, deep links i offline mode",
    "duration": "14-20 godzin",
    "level": "advanced",
    "icon": "📱",
    "order": 26,
    "lessons": [
      {
        "id": "26.1",
        "moduleId": 26,
        "title": "Mobile web vs native vs hybrid",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "26.2",
        "moduleId": 26,
        "title": "Appium fundamentals",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "26.3",
        "moduleId": 26,
        "title": "Emulatory, real devices i device farms",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "26.4",
        "moduleId": 26,
        "title": "Permissions, deep links i offline mode",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 27,
    "title": "AI-assisted testing",
    "description": "AI do analizy wymagań, generowania test cases, danych, debugowania, review kodu i zarządzania ryzykami prywatności",
    "duration": "10-14 godzin",
    "level": "intermediate",
    "icon": "🤖",
    "order": 27,
    "lessons": [
      {
        "id": "27.1",
        "moduleId": 27,
        "title": "AI do analizy wymagań i ryzyk",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "27.2",
        "moduleId": 27,
        "title": "Generowanie test cases i danych testowych",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "27.3",
        "moduleId": 27,
        "title": "AI-assisted debugging i analiza logów",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "27.4",
        "moduleId": 27,
        "title": "Ryzyka AI: prywatność, halucynacje i governance",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
  {
    "id": 28,
    "title": "Portfolio i egzamin Full Stack Testera",
    "description": "Projekt końcowy UI+API+DB+CI+observability, matryca kompetencji, zadania rekrutacyjne i portfolio",
    "duration": "25-35 godzin",
    "level": "expert",
    "icon": "🎓",
    "order": 28,
    "lessons": [
      {
        "id": "28.1",
        "moduleId": 28,
        "title": "Matryca kompetencji Full Stack Testera",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 1,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "28.2",
        "moduleId": 28,
        "title": "Projekt końcowy: UI + API + DB + CI",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 2,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "28.3",
        "moduleId": 28,
        "title": "Zadania rekrutacyjne i live coding",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 3,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      },
      {
        "id": "28.4",
        "moduleId": 28,
        "title": "GitHub, CV i prezentacja portfolio",
        "duration": "60 min",
        "description": "",
        "content": {
          "objective": "",
          "theory": "",
          "codeExamples": [],
          "exercises": [],
          "quiz": [],
          "references": [],
          "tipsAndTricks": [],
          "commonMistakes": []
        },
        "order": 4,
        "prerequisites": [],
        "tags": [],
        "difficulty": "beginner"
      }
    ]
  },
];

export const MODULES_MAP = new Map<number, Module>(allModules.map((m) => [m.id, m]));

export function getModuleById(id: number): Module | undefined {
  return MODULES_MAP.get(id);
}

export function getLessonById(moduleId: number, lessonId: string) {
  const module = getModuleById(moduleId);
  return module?.lessons.find((l) => l.id === lessonId);
}

export async function loadLessonById(moduleId: number, lessonId: string): Promise<Lesson | undefined> {
  const key = `${moduleId}-${lessonId}`;
  switch (key) {
    case '1-1.1': return (await import('./module-1/lesson-1.1')).lesson1_1;
    case '1-1.2': return (await import('./module-1/lesson-1.2')).lesson1_2;
    case '1-1.3': return (await import('./module-1/lesson-1.3')).lesson1_3;
    case '1-1.4': return (await import('./module-1/lesson-1.4')).lesson1_4;
    case '1-1.5': return (await import('./module-1/lesson-1.5')).lesson1_5;
    case '2-2.1': return (await import('./module-2/lesson-2.1')).lesson2_1;
    case '2-2.2': return (await import('./module-2/lesson-2.2')).lesson2_2;
    case '2-2.3': return (await import('./module-2/lesson-2.3')).lesson2_3;
    case '2-2.4': return (await import('./module-2/lesson-2.4')).lesson2_4;
    case '2-2.5': return (await import('./module-2/lesson-2.5')).lesson2_5;
    case '2-2.6': return (await import('./module-2/lesson-2.6')).lesson2_6;
    case '2-2.7': return (await import('./module-2/lesson-2.7')).lesson2_7;
    case '2-2.8': return (await import('./module-2/lesson-2.8')).lesson2_8;
    case '2-2.9': return (await import('./module-2/lesson-2.9')).lesson2_9;
    case '3-3.1': return (await import('./module-3/lesson-3.1')).lesson3_1;
    case '3-3.2': return (await import('./module-3/lesson-3.2')).lesson3_2;
    case '3-3.3': return (await import('./module-3/lesson-3.3')).lesson3_3;
    case '3-3.4': return (await import('./module-3/lesson-3.4')).lesson3_4;
    case '4-4.1': return (await import('./module-4/lesson-4.1')).lesson4_1;
    case '4-4.2': return (await import('./module-4/lesson-4.2')).lesson4_2;
    case '4-4.3': return (await import('./module-4/lesson-4.3')).lesson4_3;
    case '4-4.4': return (await import('./module-4/lesson-4.4')).lesson4_4;
    case '4-4.5': return (await import('./module-4/lesson-4.5')).lesson4_5;
    case '4-4.6': return (await import('./module-4/lesson-4.6')).lesson4_6;
    case '5-5.1': return (await import('./module-5/lesson-5.1')).lesson5_1;
    case '5-5.2': return (await import('./module-5/lesson-5.2')).lesson5_2;
    case '5-5.3': return (await import('./module-5/lesson-5.3')).lesson5_3;
    case '5-5.4': return (await import('./module-5/lesson-5.4')).lesson5_4;
    case '5-5.5': return (await import('./module-5/lesson-5.5')).lesson5_5;
    case '6-6.1': return (await import('./module-6/lesson-6.1')).lesson6_1;
    case '6-6.2': return (await import('./module-6/lesson-6.2')).lesson6_2;
    case '6-6.3': return (await import('./module-6/lesson-6.3')).lesson6_3;
    case '6-6.4': return (await import('./module-6/lesson-6.4')).lesson6_4;
    case '6-6.5': return (await import('./module-6/lesson-6.5')).lesson6_5;
    case '6-6.6': return (await import('./module-6/lesson-6.6')).lesson6_6;
    case '7-7.1': return (await import('./module-7/lesson-7.1')).lesson7_1;
    case '7-7.2': return (await import('./module-7/lesson-7.2')).lesson7_2;
    case '7-7.3': return (await import('./module-7/lesson-7.3')).lesson7_3;
    case '7-7.4': return (await import('./module-7/lesson-7.4')).lesson7_4;
    case '7-7.5': return (await import('./module-7/lesson-7.5')).lesson7_5;
    case '8-8.1': return (await import('./module-8/lesson-8.1')).lesson8_1;
    case '8-8.2': return (await import('./module-8/lesson-8.2')).lesson8_2;
    case '8-8.3': return (await import('./module-8/lesson-8.3')).lesson8_3;
    case '8-8.4': return (await import('./module-8/lesson-8.4')).lesson8_4;
    case '8-8.5': return (await import('./module-8/lesson-8.5')).lesson8_5;
    case '9-9.1': return (await import('./module-9/lesson-9.1')).lesson9_1;
    case '9-9.2': return (await import('./module-9/lesson-9.2')).lesson9_2;
    case '9-9.3': return (await import('./module-9/lesson-9.3')).lesson9_3;
    case '9-9.4': return (await import('./module-9/lesson-9.4')).lesson9_4;
    case '9-9.5': return (await import('./module-9/lesson-9.5')).lesson9_5;
    case '10-10.1': return (await import('./module-10/lesson-10.1')).lesson10_1;
    case '10-10.2': return (await import('./module-10/lesson-10.2')).lesson10_2;
    case '10-10.3': return (await import('./module-10/lesson-10.3')).lesson10_3;
    case '10-10.4': return (await import('./module-10/lesson-10.4')).lesson10_4;
    case '10-10.5': return (await import('./module-10/lesson-10.5')).lesson10_5;
    case '11-11.1': return (await import('./module-11/lesson-11.1')).lesson11_1;
    case '11-11.2': return (await import('./module-11/lesson-11.2')).lesson11_2;
    case '11-11.3': return (await import('./module-11/lesson-11.3')).lesson11_3;
    case '11-11.4': return (await import('./module-11/lesson-11.4')).lesson11_4;
    case '11-11.5': return (await import('./module-11/lesson-11.5')).lesson11_5;
    case '12-12.1': return (await import('./module-12/lesson-12.1')).lesson12_1;
    case '12-12.2': return (await import('./module-12/lesson-12.2')).lesson12_2;
    case '12-12.3': return (await import('./module-12/lesson-12.3')).lesson12_3;
    case '12-12.4': return (await import('./module-12/lesson-12.4')).lesson12_4;
    case '12-12.5': return (await import('./module-12/lesson-12.5')).lesson12_5;
    case '13-13.1': return (await import('./module-13/lesson-13.1')).lesson13_1;
    case '13-13.2': return (await import('./module-13/lesson-13.2')).lesson13_2;
    case '13-13.3': return (await import('./module-13/lesson-13.3')).lesson13_3;
    case '13-13.4': return (await import('./module-13/lesson-13.4')).lesson13_4;
    case '13-13.5': return (await import('./module-13/lesson-13.5')).lesson13_5;
    case '14-14.1': return (await import('./module-14/lesson-14.1')).lesson14_1;
    case '14-14.2': return (await import('./module-14/lesson-14.2')).lesson14_2;
    case '14-14.3': return (await import('./module-14/lesson-14.3')).lesson14_3;
    case '14-14.4': return (await import('./module-14/lesson-14.4')).lesson14_4;
    case '14-14.5': return (await import('./module-14/lesson-14.5')).lesson14_5;
    case '15-15.1': return (await import('./module-15/lesson-15.1')).lesson15_1;
    case '15-15.2': return (await import('./module-15/lesson-15.2')).lesson15_2;
    case '15-15.3': return (await import('./module-15/lesson-15.3')).lesson15_3;
    case '15-15.4': return (await import('./module-15/lesson-15.4')).lesson15_4;
    case '16-16.1': return (await import('./module-16/lesson-16.1')).lesson16_1;
    case '16-16.2': return (await import('./module-16/lesson-16.2')).lesson16_2;
    case '16-16.3': return (await import('./module-16/lesson-16.3')).lesson16_3;
    case '16-16.4': return (await import('./module-16/lesson-16.4')).lesson16_4;
    case '16-16.5': return (await import('./module-16/lesson-16.5')).lesson16_5;
    case '17-17.1': return (await import('./module-17/lesson-17.1')).lesson17_1;
    case '17-17.2': return (await import('./module-17/lesson-17.2')).lesson17_2;
    case '17-17.3': return (await import('./module-17/lesson-17.3')).lesson17_3;
    case '17-17.4': return (await import('./module-17/lesson-17.4')).lesson17_4;
    case '18-18.1': return (await import('./module-18/lesson-18.1')).lesson18_1;
    case '18-18.2': return (await import('./module-18/lesson-18.2')).lesson18_2;
    case '18-18.3': return (await import('./module-18/lesson-18.3')).lesson18_3;
    case '18-18.4': return (await import('./module-18/lesson-18.4')).lesson18_4;
    case '19-19.1': return (await import('./module-19/lesson-19.1')).lesson19_1;
    case '19-19.2': return (await import('./module-19/lesson-19.2')).lesson19_2;
    case '19-19.3': return (await import('./module-19/lesson-19.3')).lesson19_3;
    case '19-19.4': return (await import('./module-19/lesson-19.4')).lesson19_4;
    case '20-20.1': return (await import('./module-20/lesson-20.1')).lesson20_1;
    case '20-20.2': return (await import('./module-20/lesson-20.2')).lesson20_2;
    case '20-20.3': return (await import('./module-20/lesson-20.3')).lesson20_3;
    case '20-20.4': return (await import('./module-20/lesson-20.4')).lesson20_4;
    case '21-21.1': return (await import('./module-21/lesson-21.1')).lesson21_1;
    case '21-21.2': return (await import('./module-21/lesson-21.2')).lesson21_2;
    case '21-21.3': return (await import('./module-21/lesson-21.3')).lesson21_3;
    case '21-21.4': return (await import('./module-21/lesson-21.4')).lesson21_4;
    case '22-22.1': return (await import('./module-22/lesson-22.1')).lesson22_1;
    case '22-22.2': return (await import('./module-22/lesson-22.2')).lesson22_2;
    case '22-22.3': return (await import('./module-22/lesson-22.3')).lesson22_3;
    case '22-22.4': return (await import('./module-22/lesson-22.4')).lesson22_4;
    case '23-23.1': return (await import('./module-23/lesson-23.1')).lesson23_1;
    case '23-23.2': return (await import('./module-23/lesson-23.2')).lesson23_2;
    case '23-23.3': return (await import('./module-23/lesson-23.3')).lesson23_3;
    case '23-23.4': return (await import('./module-23/lesson-23.4')).lesson23_4;
    case '24-24.1': return (await import('./module-24/lesson-24.1')).lesson24_1;
    case '24-24.2': return (await import('./module-24/lesson-24.2')).lesson24_2;
    case '24-24.3': return (await import('./module-24/lesson-24.3')).lesson24_3;
    case '24-24.4': return (await import('./module-24/lesson-24.4')).lesson24_4;
    case '25-25.1': return (await import('./module-25/lesson-25.1')).lesson25_1;
    case '25-25.2': return (await import('./module-25/lesson-25.2')).lesson25_2;
    case '25-25.3': return (await import('./module-25/lesson-25.3')).lesson25_3;
    case '25-25.4': return (await import('./module-25/lesson-25.4')).lesson25_4;
    case '26-26.1': return (await import('./module-26/lesson-26.1')).lesson26_1;
    case '26-26.2': return (await import('./module-26/lesson-26.2')).lesson26_2;
    case '26-26.3': return (await import('./module-26/lesson-26.3')).lesson26_3;
    case '26-26.4': return (await import('./module-26/lesson-26.4')).lesson26_4;
    case '27-27.1': return (await import('./module-27/lesson-27.1')).lesson27_1;
    case '27-27.2': return (await import('./module-27/lesson-27.2')).lesson27_2;
    case '27-27.3': return (await import('./module-27/lesson-27.3')).lesson27_3;
    case '27-27.4': return (await import('./module-27/lesson-27.4')).lesson27_4;
    case '28-28.1': return (await import('./module-28/lesson-28.1')).lesson28_1;
    case '28-28.2': return (await import('./module-28/lesson-28.2')).lesson28_2;
    case '28-28.3': return (await import('./module-28/lesson-28.3')).lesson28_3;
    case '28-28.4': return (await import('./module-28/lesson-28.4')).lesson28_4;
    default: return undefined;
  }
}

export function getNextLesson(moduleId: number, lessonId: string): { moduleId: number; lessonId: string } | null {
  const module = getModuleById(moduleId);
  if (!module) return null;
  const currentIndex = module.lessons.findIndex((l) => l.id === lessonId);
  if (currentIndex === -1) return null;
  if (currentIndex < module.lessons.length - 1) return { moduleId, lessonId: module.lessons[currentIndex + 1].id };
  const sortedModules = [...allModules].sort((a, b) => a.order - b.order);
  const moduleIndex = sortedModules.findIndex((m) => m.id === moduleId);
  const nextModule = sortedModules[moduleIndex + 1];
  return nextModule?.lessons.length ? { moduleId: nextModule.id, lessonId: nextModule.lessons[0].id } : null;
}

export function getPrevLesson(moduleId: number, lessonId: string): { moduleId: number; lessonId: string } | null {
  const module = getModuleById(moduleId);
  if (!module) return null;
  const currentIndex = module.lessons.findIndex((l) => l.id === lessonId);
  if (currentIndex === -1) return null;
  if (currentIndex > 0) return { moduleId, lessonId: module.lessons[currentIndex - 1].id };
  const sortedModules = [...allModules].sort((a, b) => a.order - b.order);
  const moduleIndex = sortedModules.findIndex((m) => m.id === moduleId);
  const prevModule = sortedModules[moduleIndex - 1];
  return prevModule?.lessons.length ? { moduleId: prevModule.id, lessonId: prevModule.lessons[prevModule.lessons.length - 1].id } : null;
}

export function searchLessons(query: string): { module: Module; lesson: Module['lessons'][0] }[] {
  const results: { module: Module; lesson: Module['lessons'][0] }[] = [];
  const lowerQuery = query.toLowerCase();
  for (const module of allModules) {
    for (const lesson of module.lessons) {
      if (lesson.title.toLowerCase().includes(lowerQuery) || lesson.description.toLowerCase().includes(lowerQuery) || lesson.tags?.some((t) => t.toLowerCase().includes(lowerQuery)) || lesson.content.objective.toLowerCase().includes(lowerQuery)) {
        results.push({ module, lesson });
      }
    }
  }
  return results;
}

export function getAllLessons(): { module: Module; lesson: Module['lessons'][0] }[] {
  return allModules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
}

export function getTotalLessonsCount(): number {
  return allModules.reduce((acc, m) => acc + m.lessons.length, 0);
}
