import type { Lesson } from "../../../renderer/types";

export const lesson26_2: Lesson = {
  "id": "26.2",
  "moduleId": 26,
  "title": "Appium fundamentals",
  "duration": "135 min",
  "description": "Architektura Appium, capabilities, locators, gesty, waits, stabilność testów aplikacji natywnych i hybrydowych.",
  "order": 2,
  "difficulty": "advanced",
  "tags": [
    "appium",
    "native-mobile",
    "capabilities",
    "locators",
    "gestures",
    "waits"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz architekturę Appium, potrafisz zaprojektować capabilities, stabilne lokatory i podstawowe scenariusze automatyzacji aplikacji mobilnej.",
    "theory": "# Appium fundamentals\n\n## 1. Appium jako WebDriver dla urządzeń mobilnych\n\nAppium umożliwia automatyzację aplikacji Android, iOS i hybrydowych przez standard WebDriver. Test komunikuje się z serwerem Appium, a ten z odpowiednim driverem platformy. Dzięki temu można pisać testy w znanych językach, ale trzeba rozumieć specyfikę urządzeń.\n\n## 2. Capabilities\n\nCapabilities opisują urządzenie, system, aplikację i sposób uruchomienia. Błędne capabilities są jedną z najczęstszych przyczyn problemów początkujących. Warto jasno rozdzielić konfigurację lokalną, CI i device farm.\n\n## 3. Lokatory\n\nW mobile testingu stabilne identyfikatory są równie ważne jak w web. Dla Androida i iOS warto stosować accessibility id albo test id udostępnione przez aplikację. XPath bywa kruchy i wolny, szczególnie przy głębokich drzewach widoków.\n\n## 4. Gesty i waits\n\nUżytkownik mobilny dotyka, przesuwa, obraca ekran, korzysta z klawiatury ekranowej i opuszcza aplikację. Testy muszą obsługiwać gesty oraz czekać na realny stan aplikacji, nie na arbitralny czas.\n\n## 5. Stabilność\n\nTest mobilny powinien kontrolować instalację aplikacji, dane lokalne, uprawnienia, stan sieci i sesję. Brak kontroli stanu prowadzi do testów zależnych od poprzednich uruchomień.\n\n## 6. Podsumowanie\n\nAppium daje potężne możliwości, ale wymaga dyscypliny: stabilnych capabilities, lokatorów dostępnościowych, kontroli stanu urządzenia i realistycznej macierzy uruchomień.\n",
    "codeExamples": [
      "// Przykład capabilities — koncepcyjnie.\nconst capabilities = {\n  platformName: 'Android',\n  'appium:automationName': 'UiAutomator2',\n  'appium:deviceName': 'Pixel_7_API_34',\n  'appium:app': './apps/app-debug.apk',\n  'appium:autoGrantPermissions': false,\n};\n",
      "// Preferuj accessibility id / test id zamiast kruchego XPath.\nawait driver.$('~login-email').setValue('qa@example.test');\nawait driver.$('~login-submit').click();\n"
    ],
    "exercises": [
      {
        "id": "ex-26-2-1",
        "title": "Macierz urządzeń",
        "description": "Dla tematu „Appium fundamentals” zaprojektuj minimalną macierz urządzeń, systemów i rozdzielczości opartą na ryzyku."
      },
      {
        "id": "ex-26-2-2",
        "title": "Stan początkowy",
        "description": "Opisz setup testu: instalacja aplikacji, dane lokalne, uprawnienia, sesja i sieć."
      },
      {
        "id": "ex-26-2-3",
        "title": "Scenariusz negatywny",
        "description": "Dodaj wariant odmowy uprawnienia, utraty sieci, wygasłej sesji lub błędnego deep linku."
      },
      {
        "id": "ex-26-2-4",
        "title": "Diagnostyka mobilna",
        "description": "Wskaż artefakty potrzebne przy awarii: screenshot, wideo, logcat/syslog, device info i network logs."
      },
      {
        "id": "ex-26-2-5",
        "title": "CI mobile",
        "description": "Zaprojektuj, które testy mobilne uruchamiać w PR, nocą i przed wydaniem."
      },
      {
        "id": "ex-26-2-6",
        "title": "Ryzyko UX",
        "description": "Opisz, jak przetestujesz gesty, klawiaturę ekranową, orientację i przerwanie aplikacji."
      }
    ],
    "quiz": [
      {
        "id": "q26-2-1",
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
        "id": "q26-2-2",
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
        "id": "q26-2-3",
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
        "id": "q26-2-4",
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
        "id": "q26-2-5",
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
        "id": "q26-2-6",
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
        "id": "q26-2-7",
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
        "id": "q26-2-8",
        "question": "Najważniejsza zasada lekcji „Appium fundamentals” to:",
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
