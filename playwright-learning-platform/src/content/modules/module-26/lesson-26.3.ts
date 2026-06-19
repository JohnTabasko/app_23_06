import type { Lesson } from "../../../renderer/types";

export const lesson26_3: Lesson = {
  "id": "26.3",
  "moduleId": 26,
  "title": "Emulatory, real devices i device farms",
  "duration": "120 min",
  "description": "Kiedy używać emulatorów, kiedy real devices, BrowserStack/SauceLabs, matrix urządzeń, koszty i stabilność pipeline’u mobilnego.",
  "order": 3,
  "difficulty": "advanced",
  "tags": [
    "device-farm",
    "browserstack",
    "saucelabs",
    "emulator",
    "real-device",
    "matrix"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz dobrać macierz urządzeń do ryzyka, rozumiesz różnice między emulatorami i real devices oraz wiesz, jak używać device farm bez nadmiernych kosztów i niestabilności.",
    "theory": "# Emulatory, real devices i device farms\n\n## 1. Nie każde urządzenie jest równie ważne\n\nRynek mobilny jest fragmentowany. Nie da się testować wszystkiego. Profesjonalna strategia opiera się na danych: udziale urządzeń użytkowników, wersjach OS, krytycznych funkcjach i historii błędów. Macierz urządzeń powinna być mała, uzasadniona i regularnie aktualizowana.\n\n## 2. Emulatory i symulatory\n\nEmulatory są szybkie, tanie i wygodne w CI. Dobrze nadają się do smoke testów, testów UI i podstawowych przepływów. Nie odwzorowują jednak w pełni aparatu, GPS, wydajności, pamięci, sieci operatora, powiadomień i specyfiki sprzętu.\n\n## 3. Real devices\n\nRealne urządzenia ujawniają problemy niedostępne w emulatorze: wydajność na słabszym sprzęcie, zachowanie baterii, aparatu, klawiatury producenta, przerwania przez system i rzeczywistą sieć. Powinny być używane dla krytycznych przepływów oraz przed wydaniem.\n\n## 4. Device farms\n\nBrowserStack, SauceLabs i podobne platformy dają dostęp do wielu urządzeń bez lokalnego labu. Trzeba jednak kontrolować koszty, kolejki uruchomień i stabilność. Nie każdy test powinien trafiać na device farm w każdym PR.\n\n## 5. Strategia pipeline’u\n\nW PR uruchamiaj mały zestaw emulatorów i najważniejsze smoke testy. Nocą lub przed wydaniem uruchamiaj szerszą macierz real devices. Dla incydentów dodawaj test reprodukujący konkretny model lub OS.\n\n## 6. Podsumowanie\n\nEmulator daje szybkość, real device daje wiarygodność, device farm daje skalę. Dobra strategia łączy te trzy elementy według ryzyka i kosztu.\n",
    "codeExamples": [
      "type DeviceTier = 'pr' | 'nightly' | 'release';\n\ntype DeviceProfile = {\n  name: string;\n  os: string;\n  tier: DeviceTier;\n  reason: string;\n};\n\nconst devices: DeviceProfile[] = [\n  { name: 'Pixel 7 emulator', os: 'Android 14', tier: 'pr', reason: 'szybki smoke' },\n  { name: 'iPhone 14 real device', os: 'iOS 17', tier: 'release', reason: 'krytyczny segment użytkowników' },\n];\n",
      "# Raport awarii mobilnej powinien zawierać:\n- model urządzenia,\n- wersję OS,\n- wersję aplikacji,\n- typ sieci,\n- orientację,\n- logi systemowe,\n- wideo lub screenshot.\n"
    ],
    "exercises": [
      {
        "id": "ex-26-3-1",
        "title": "Macierz urządzeń",
        "description": "Dla tematu „Emulatory, real devices i device farms” zaprojektuj minimalną macierz urządzeń, systemów i rozdzielczości opartą na ryzyku."
      },
      {
        "id": "ex-26-3-2",
        "title": "Stan początkowy",
        "description": "Opisz setup testu: instalacja aplikacji, dane lokalne, uprawnienia, sesja i sieć."
      },
      {
        "id": "ex-26-3-3",
        "title": "Scenariusz negatywny",
        "description": "Dodaj wariant odmowy uprawnienia, utraty sieci, wygasłej sesji lub błędnego deep linku."
      },
      {
        "id": "ex-26-3-4",
        "title": "Diagnostyka mobilna",
        "description": "Wskaż artefakty potrzebne przy awarii: screenshot, wideo, logcat/syslog, device info i network logs."
      },
      {
        "id": "ex-26-3-5",
        "title": "CI mobile",
        "description": "Zaprojektuj, które testy mobilne uruchamiać w PR, nocą i przed wydaniem."
      },
      {
        "id": "ex-26-3-6",
        "title": "Ryzyko UX",
        "description": "Opisz, jak przetestujesz gesty, klawiaturę ekranową, orientację i przerwanie aplikacji."
      }
    ],
    "quiz": [
      {
        "id": "q26-3-1",
        "question": "Czym różni się mobile web od aplikacji native?",
        "options": [
          "Mobile web działa w przeglądarce, native korzysta z API systemu i jest instalowana jako aplikacja",
          "Niczym",
          "Native zawsze jest stroną HTML",
          "Mobile web nie wymaga sieci"
        ],
        "correctAnswer": 0,
        "explanation": "Typ aplikacji decyduje o narzędziach, ryzykach i sposobie automatyzacji."
      },
      {
        "id": "q26-3-2",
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
        "id": "q26-3-3",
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
        "id": "q26-3-4",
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
        "id": "q26-3-5",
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
        "id": "q26-3-6",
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
        "id": "q26-3-7",
        "question": "Co odróżnia dobry test offline mode?",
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
        "id": "q26-3-8",
        "question": "Najważniejsza zasada lekcji „Emulatory, real devices i device farms” to:",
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
      "Każdy test deep linku, offline mode lub push notification powinien mieć jawny setup i cleanup stanu urządzenia."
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
        "mistake": "Mylenie mobile web z native",
        "solution": "Dobierz narzędzia i strategię do typu aplikacji: RWD/PWA, hybrid albo native."
      }
    ]
  }
};
