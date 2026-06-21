import type { Lesson } from "../../../renderer/types";
import theory26_1 from './lesson-26.1.md?raw';

export const lesson26_1: Lesson = {
  "id": "26.1",
  "moduleId": 26,
  "title": "Aplikacje mobilne webowe, natywne i hybrydowe",
  "duration": "6-8 godz.",
  "description": "Różnice między responsive web, PWA, aplikacją natywną i hybrydową oraz ich konsekwencje dla strategii testów.",
  "order": 1,
  "difficulty": "advanced",
  "tags": [
    "mobile",
    "responsive",
    "pwa",
    "natywne",
    "hybrydowe",
    "strategy"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz odróżnić mobile web, PWA, aplikacje natywne i hybrydowe, dobrać narzędzia testowe do typu produktu oraz zaprojektować strategię testów mobilnych opartą na ryzyku.",
    "theory": theory26_1,
    "codeExamples": [
      "type MobileAppKind = 'mobile-web' | 'pwa' | 'natywne' | 'hybrydowe';\n\ntype MobileRisk = {\n  kind: MobileAppKind;\n  risks: string[];\n  suggestedTools: string[];\n};\n\nconst pwaStrategy: MobileRisk = {\n  kind: 'pwa',\n  risks: ['offline cache', 'service worker update', 'powiadomienia push'],\n  suggestedTools: ['Playwright', 'real device smoke', 'Lighthouse'],\n};\n",
      "# Przykład macierzy minimalnej\n- iPhone, aktualny iOS, Safari\n- Android średniej klasy, aktualny Chrome\n- Android starszy, poprzednia wersja systemu\n- Tablet, orientacja pozioma\n"
    ],
    "exercises": [
      {
        "id": "ex-26-1-1",
        "title": "Macierz urządzeń",
        "description": "Dla tematu „Aplikacje mobilne webowe, natywne i hybrydowe” zaprojektuj minimalną macierz urządzeń, systemów i rozdzielczości opartą na ryzyku."
      },
      {
        "id": "ex-26-1-2",
        "title": "Stan początkowy",
        "description": "Opisz setup testu: instalacja aplikacji, dane lokalne, uprawnienia, sesja i sieć."
      },
      {
        "id": "ex-26-1-3",
        "title": "Scenariusz negatywny",
        "description": "Dodaj wariant odmowy uprawnienia, utraty sieci, wygasłej sesji lub błędnego deep linku."
      },
      {
        "id": "ex-26-1-4",
        "title": "Diagnostyka mobilna",
        "description": "Wskaż artefakty potrzebne przy awarii: screenshot, wideo, logcat/syslog, device info i network logs."
      },
      {
        "id": "ex-26-1-5",
        "title": "CI mobile",
        "description": "Zaprojektuj, które testy mobilne uruchamiać w PR, nocą i przed wydaniem."
      },
      {
        "id": "ex-26-1-6",
        "title": "Ryzyko UX",
        "description": "Opisz, jak przetestujesz gesty, klawiaturę ekranową, orientację i przerwanie aplikacji."
      }
    ],
    "quiz": [
      {
        "id": "q26-1-1",
        "question": "Czym różni się mobile web od aplikacji natywne?",
        "options": [
          "Mobile web działa w przeglądarce, natywne korzysta z API systemu i jest instalowana jako aplikacja",
          "Niczym",
          "Native zawsze jest stroną HTML",
          "Mobile web nie wymaga sieci"
        ],
        "correctAnswer": 0,
        "explanation": "Typ aplikacji decyduje o narzędziach, ryzykach i sposobie automatyzacji."
      },
      {
        "id": "q26-1-2",
        "question": "Dlaczego realne urządzenia są ważne?",
        "options": [
          "Ujawniają problemy sprzętowe, systemowe, sieciowe i wydajnościowe niewidoczne w emulatorze",
          "Bo emulatory nigdy nie działają",
          "Bo zastępują wszystkie testy",
          "Tylko do screenshotów"
        ],
        "correctAnswer": 0,
        "explanation": "Emulator nie oddaje w pełni zachowania prawdziwego urządzenia."
      },
      {
        "id": "q26-1-3",
        "question": "Co jest kluczowe w testach uprawnień?",
        "options": [
          "Sprawdzenie przyznania, odmowy i zmiany uprawnień",
          "Tylko happy path",
          "Ukrycie promptów systemowych",
          "Brak resetu aplikacji"
        ],
        "correctAnswer": 0,
        "explanation": "Uprawnienia są częścią przepływu użytkownika i źródłem wielu błędów."
      },
      {
        "id": "q26-1-4",
        "question": "Po co testować deep links?",
        "options": [
          "Aby sprawdzić wejście do aplikacji z zewnętrznego kontekstu",
          "Aby zmienić CSS",
          "Aby ominąć routing",
          "Wyłącznie dla desktopu"
        ],
        "correctAnswer": 0,
        "explanation": "Deep linki są częstym sposobem wejścia z e-maila, push notification lub kampanii."
      },
      {
        "id": "q26-1-5",
        "question": "Co powinien zawierać raport awarii mobilnej?",
        "options": [
          "Model urządzenia, OS, wersję aplikacji, logi, screenshot/wideo i kroki reprodukcji",
          "Tylko nazwę testu",
          "Sam kolor ekranu",
          "Bez danych środowiska"
        ],
        "correctAnswer": 0,
        "explanation": "Bez informacji o urządzeniu i systemie awaria mobilna bywa niemożliwa do odtworzenia."
      },
      {
        "id": "q26-1-6",
        "question": "Kiedy device farm jest szczególnie przydatna?",
        "options": [
          "Gdy potrzebujemy pokryć wiele realnych urządzeń bez ich lokalnego utrzymywania",
          "Do testowania wyłącznie unit",
          "Do zastąpienia strategii",
          "Nigdy"
        ],
        "correctAnswer": 0,
        "explanation": "Device farm daje dostęp do macierzy urządzeń i systemów."
      },
      {
        "id": "q26-1-7",
        "question": "Co odróżnia dobry test tryb offline?",
        "options": [
          "Jawnie przełącza sieć, sprawdza komunikat i synchronizację po powrocie online",
          "Dodaje sleep",
          "Ignoruje dane lokalne",
          "Działa tylko na desktopie"
        ],
        "correctAnswer": 0,
        "explanation": "Offline mode wymaga kontroli sieci i stanu lokalnego."
      },
      {
        "id": "q26-1-8",
        "question": "Najważniejsza zasada lekcji „Aplikacje mobilne webowe, natywne i hybrydowe” to:",
        "options": [
          "Testy mobilne muszą kontrolować urządzenie, system i stan aplikacji",
          "Wystarczy jeden emulator",
          "Uprawnień nie testujemy",
          "Sieć zawsze jest stabilna"
        ],
        "correctAnswer": 0,
        "explanation": "Mobilność oznacza zmienne urządzenia, warunki i integracje z systemem."
      }
    ],
    "references": [
      {
        "title": "Appium Documentation",
        "url": "https://appium.io/docs/en/latest/",
        "description": "Dokumentacja Appium, standardu automatyzacji aplikacji mobilnych."
      },
      {
        "title": "Android Developers - Test apps on Android",
        "url": "https://developer.android.com/training/testing",
        "description": "Oficjalne materiały Google o testowaniu aplikacji Android."
      },
      {
        "title": "Apple Developer - Testing",
        "url": "https://developer.apple.com/testing/",
        "description": "Materiały Apple o testowaniu aplikacji iOS i ekosystemu Apple."
      },
      {
        "title": "BrowserStack App Automate",
        "url": "https://www.browserstack.com/docs/app-automate",
        "description": "Dokumentacja testowania aplikacji mobilnych na device farm."
      }
    ],
    "tipsAndTricks": [
      "Macierz urządzeń powinna wynikać z danych użytkowników i ryzyka, nie z listy wszystkich możliwych modeli.",
      "Emulator jest świetny do szybkiej informacji zwrotnej, ale realne urządzenie ujawnia problemy sprzętowe, sieciowe i systemowe.",
      "W testach mobilnych szczególnie dbaj o stan aplikacji: uprawnienia, pamięć, sieć, sesję i dane lokalne.",
      "Każdy test deep linku, tryb offline lub push notification powinien mieć jawny setup i cleanup stanu urządzenia."
    ],
    "commonMistakes": [
      {
        "mistake": "Testowanie wyłącznie na jednym emulatorze",
        "solution": "Zbuduj małą, ryzykową macierz urządzeń obejmującą realne modele, OS i rozdzielczości."
      },
      {
        "mistake": "Ignorowanie uprawnień systemowych",
        "solution": "Testuj odmowę, przyznanie i zmianę uprawnień dla kamery, lokalizacji, powiadomień i plików."
      },
      {
        "mistake": "Brak kontroli stanu aplikacji",
        "solution": "Czyść dane aplikacji, resetuj sesję i jawnie ustawiaj warunki początkowe."
      },
      {
        "mistake": "Mylenie mobile web z natywne",
        "solution": "Dobierz narzędzia i strategię do typu aplikacji: RWD/PWA, hybrydowe albo natywne."
      }
    ]
  }
};
