import type { Lesson } from "../../../renderer/types";

export const lesson15_1: Lesson = {
  "id": "15.1",
  "moduleId": 15,
  "title": "E-commerce Application Testing Project",
  "duration": "150 min",
  "description": "Kompletny projekt e-commerce: auth, products, cart, checkout, API, visual, security i raportowanie.",
  "order": 1,
  "difficulty": "expert",
  "tags": [
    "real-world",
    "portfolio",
    "capstone",
    "qa-automation"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz zaprojektować i ocenić projekt „E-commerce Application Testing Project” jako spójny system testów full stack z danymi, CI, raportowaniem i dokumentacją.",
    "theory": "# E-commerce Application Testing Project\n\n## 1. Dlaczego e-commerce jest dobrym projektem końcowym?\n\nE-commerce łączy wiele ryzyk: logowanie, katalog, wyszukiwanie, koszyk, checkout, płatności, rabaty, stany magazynowe, e-maile, API, baza danych i bezpieczeństwo. To idealny mały model pracy full stack testera. Nie chodzi o pokrycie całego sklepu, lecz o zaprojektowanie spójnej strategii dla krytycznego przepływu sprzedażowego.\n\n## 2. Zakres minimalny\n\nProjekt powinien obejmować: smoke E2E dla zakupu, testy API produktów i zamówień, weryfikację bazy dla zamówienia, test autoryzacji, test wizualny kluczowego komponentu i pipeline publikujący raport.\n\n## 3. Dane i środowisko\n\nProdukty i użytkownicy powinny być tworzone przez API lub seed testowy. Każdy przebieg powinien mieć `run_id`, aby można było filtrować i usuwać dane. Płatności powinny korzystać z sandboxa lub mocka o jasno opisanych ograniczeniach.\n\n## 4. Ryzyka krytyczne\n\nNajważniejsze ryzyka to: brak możliwości zakupu, błędna kwota, zakup niedostępnego produktu, podwójna płatność, brak autoryzacji, niespójność UI/API/DB oraz brak diagnostyki awarii.\n\n## 5. Podsumowanie\n\nDobry projekt e-commerce pokazuje, że potrafisz łączyć UI, API, DB, dane, bezpieczeństwo i CI wokół jednego procesu biznesowego.\n",
    "codeExamples": [
      "# Minimalny zakres testów\n- @smoke E2E: guest checkout\n- API: products search, create order, forbidden admin access\n- DB: orders + order_items + audit_events\n- Visual: product card / checkout summary\n- Security: IDOR order access\n- CI: HTML/JUnit/trace artifacts\n",
      "test('guest can complete checkout @smoke @critical', async ({ page, ordersClient }, testInfo) => {\n  const runId = `checkout-${Date.now()}`;\n  testInfo.annotations.push({ type: 'runId', description: runId });\n  // setup product -> UI checkout -> API/DB verification\n});\n"
    ],
    "exercises": [
      {
        "id": "ex-15-1-1",
        "title": "Mapa zakresu",
        "description": "Dla projektu „E-commerce Application Testing Project” zapisz moduły funkcjonalne, ryzyka i poziomy testów."
      },
      {
        "id": "ex-15-1-2",
        "title": "Architektura frameworka",
        "description": "Zaprojektuj foldery: pages, clients, builders, fixtures, assertions, config i tests."
      },
      {
        "id": "ex-15-1-3",
        "title": "Dane testowe",
        "description": "Opisz strategię danych, izolacji i cleanupu dla krytycznych scenariuszy."
      },
      {
        "id": "ex-15-1-4",
        "title": "Pipeline",
        "description": "Zaprojektuj CI: lint, typecheck, smoke, full regression, artifacts i quality gate."
      },
      {
        "id": "ex-15-1-5",
        "title": "Raport portfolio",
        "description": "Przygotuj fragment README opisujący cel, zakres, uruchomienie i interpretację wyników."
      },
      {
        "id": "ex-15-1-6",
        "title": "Ocena projektu",
        "description": "Stwórz checklistę odbioru projektu: stabilność, czytelność, diagnostyka, pokrycie ryzyk."
      }
    ],
    "quiz": [
      {
        "id": "q15-1-1",
        "question": "Co powinien udowadniać projekt real-world?",
        "options": [
          "Umiejętność zaprojektowania systemu testów wokół ryzyka i utrzymania",
          "Wyłącznie znajomość jednego lokatora",
          "Liczbę plików",
          "Brak README"
        ],
        "correctAnswer": 0,
        "explanation": "Projekt ma pokazać sposób myślenia, architekturę i jakość decyzji."
      },
      {
        "id": "q15-1-2",
        "question": "Dlaczego projekt powinien mieć testy na różnych poziomach?",
        "options": [
          "Bo różne ryzyka najtaniej sprawdza się na różnych warstwach",
          "Bo E2E zawsze wystarczy",
          "Bo API jest zbędne",
          "Bo SQL nie dotyczy testów"
        ],
        "correctAnswer": 0,
        "explanation": "Full stack testing oznacza dobór poziomu testu do ryzyka."
      },
      {
        "id": "q15-1-3",
        "question": "Co jest ważne w projekcie portfolio?",
        "options": [
          "Instrukcja uruchomienia, raporty, decyzje architektoniczne i przykładowe wyniki",
          "Ukrycie konfiguracji",
          "Brak CI",
          "Same screeny"
        ],
        "correctAnswer": 0,
        "explanation": "Portfolio musi być czytelne i możliwe do zweryfikowania."
      },
      {
        "id": "q15-1-4",
        "question": "Co powinien robić quality gate projektu?",
        "options": [
          "Blokować merge/release przy naruszeniu ustalonych kryteriów jakości",
          "Zawsze przepuszczać zmiany",
          "Ukrywać flaky testy",
          "Pomijać raporty"
        ],
        "correctAnswer": 0,
        "explanation": "Quality gate zamienia wymagania jakościowe w decyzję pipeline."
      },
      {
        "id": "q15-1-5",
        "question": "Dlaczego warto opisać kompromisy?",
        "options": [
          "Pokazują świadomość ograniczeń i dojrzałość inżynierską",
          "Obniżają wartość projektu",
          "Są zbędne",
          "Ukrywają błędy"
        ],
        "correctAnswer": 0,
        "explanation": "Świadomy kompromis jest lepszy niż pozorna kompletność."
      },
      {
        "id": "q15-1-6",
        "question": "Co jest antywzorcem projektu końcowego?",
        "options": [
          "Dużo testów bez strategii, danych i raportów",
          "Jasny zakres",
          "CI z artefaktami",
          "README"
        ],
        "correctAnswer": 0,
        "explanation": "Liczba testów bez spójnej architektury nie dowodzi kompetencji."
      },
      {
        "id": "q15-1-7",
        "question": "Co powinno znaleźć się w README?",
        "options": [
          "Cel, zakres, instalacja, komendy, struktura, raporty i decyzje",
          "Tylko nazwa repo",
          "Sekrety",
          "Brak wymagań"
        ],
        "correctAnswer": 0,
        "explanation": "README jest interfejsem projektu dla osoby oceniającej."
      },
      {
        "id": "q15-1-8",
        "question": "Najważniejsza zasada lekcji „E-commerce Application Testing Project” to:",
        "options": [
          "Projekt ma być spójny, uruchamialny i diagnostyczny",
          "Ma być jak największy",
          "Nie musi działać",
          "Nie wymaga testów API"
        ],
        "correctAnswer": 0,
        "explanation": "Real-world project jest dowodem praktycznej kompetencji."
      }
    ],
    "references": [
      {
        "title": "Playwright Best Practices",
        "url": "https://playwright.dev/docs/best-practices",
        "description": "Dobre praktyki przy projektowaniu stabilnych testów E2E."
      },
      {
        "title": "GitHub Actions",
        "url": "https://docs.github.com/en/actions",
        "description": "Automatyzacja CI/CD dla projektu portfolio."
      },
      {
        "title": "OWASP Testing Guide",
        "url": "https://owasp.org/www-project-web-security-testing-guide/",
        "description": "Źródło inspiracji dla scenariuszy bezpieczeństwa w projektach końcowych."
      },
      {
        "title": "Testing Library Guiding Principles",
        "url": "https://testing-library.com/docs/guiding-principles/",
        "description": "Zasady testowania z perspektywy użytkownika."
      }
    ],
    "tipsAndTricks": [
      "Projekt real-world powinien pokazywać decyzje, kompromisy i ryzyka, nie tylko dużą liczbę testów.",
      "Każdy projekt portfolio potrzebuje README, komend uruchomieniowych, raportów i przykładowej awarii z diagnostyką.",
      "Zakres projektu dobieraj tak, aby dało się go utrzymać; pełny stack w małej skali jest lepszy niż ogromny chaos.",
      "W projekcie końcowym pokaż UI, API, dane, CI i raportowanie jako jeden spójny system jakości."
    ],
    "commonMistakes": [
      {
        "mistake": "Projekt jest zbiorem przypadkowych testów",
        "solution": "Zacznij od strategii: zakres, ryzyka, poziomy testów i kryteria zaliczenia."
      },
      {
        "mistake": "Brak danych i cleanupu",
        "solution": "Użyj builderów, API setup, run_id i cleanup trackera."
      },
      {
        "mistake": "Brak dokumentacji uruchomienia",
        "solution": "README musi pozwalać uruchomić projekt od zera."
      },
      {
        "mistake": "CI bez artefaktów",
        "solution": "Publikuj HTML/JUnit/trace/screenshoty, szczególnie przy awarii."
      }
    ]
  }
};
