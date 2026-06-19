import type { Lesson } from '../../../renderer/types';

export const lesson2_9: Lesson = {
  "id": "2.9",
  "moduleId": 2,
  "title": "Screenshot i Visual Testing",
  "duration": "90 min",
  "description": "Screenshoty, visual regression testing, baseline, maskowanie dynamicznej treści i interpretacja różnic wizualnych",
  "order": 9,
  "difficulty": "beginner",
  "tags": [
    "playwright",
    "ui",
    "automation"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji rozumiesz temat: Screenshot i Visual Testing, potrafisz zastosować go w stabilnych testach Playwright oraz wiesz, jak unikać typowych pułapek synchronizacji i selektorów.",
    "theory": "# Screenshot i Visual Testing\n\n## 1. Co naprawdę testuje screenshot?\n\nScreenshot porównuje obraz. To potężne narzędzie, ale wymaga dyscypliny. Test wizualny wykryje przesunięcie layoutu, brak ikony, zmianę fontu, ale może też generować fałszywe alarmy przez datę, animację, reklamę albo różnicę renderowania.\n\n## 2. Baseline\n\nBaseline to oczekiwany obraz. Jego aktualizacja powinna być świadomą decyzją review, nie automatycznym odruchem. Zmiana baseline bez zrozumienia różnicy może zaakceptować regresję.\n\n## 3. Maskowanie\n\nDynamiczne elementy należy maskować: daty, avatary, reklamy, losowe dane, kursory, animacje. Im stabilniejszy obraz, tym bardziej wartościowy test.\n\n## 4. Zakres screenshotu\n\nNie zawsze potrzebny jest full page screenshot. Często lepiej porównać konkretny komponent, kartę produktu albo modal. Mniejszy obszar daje precyzyjniejszą diagnozę.\n\n## 5. Podsumowanie\n\nVisual testing jest świetny dla regresji UI, ale wymaga stabilnego środowiska, kontrolowanych danych i świadomego review różnic.\n",
    "codeExamples": [
      "await expect(page).toHaveScreenshot('home-page.png', {\n  mask: [page.getByTestId('current-date'), page.getByTestId('user-avatar')],\n});\n",
      "const card = page.getByTestId('product-card').filter({ hasText: 'Laptop Pro' });\nawait expect(card).toHaveScreenshot('product-card.png');\n"
    ],
    "exercises": [
      {
        "id": "ex-2-9-1",
        "title": "Minimalny scenariusz",
        "description": "Przygotuj krótki test dla tematu „Screenshot i Visual Testing”, zawierający akcję i asercję rezultatu."
      },
      {
        "id": "ex-2-9-2",
        "title": "Wariant negatywny",
        "description": "Dodaj scenariusz błędu, braku danych, braku uprawnień albo nieprawidłowej interakcji."
      },
      {
        "id": "ex-2-9-3",
        "title": "Stabilizacja",
        "description": "Usuń stały timeout i zastąp go oczekiwaniem na konkretny stan UI, API lub strony."
      },
      {
        "id": "ex-2-9-4",
        "title": "Diagnostyka",
        "description": "Dodaj trace, screenshot na awarii albo test.step opisujący etapy scenariusza."
      },
      {
        "id": "ex-2-9-5",
        "title": "Refaktor lokatorów",
        "description": "Przepisz kruche selektory na lokatory semantyczne lub test id."
      },
      {
        "id": "ex-2-9-6",
        "title": "Code review",
        "description": "Przygotuj checklistę review dla testów wykorzystujących tę technikę."
      }
    ],
    "quiz": [
      {
        "id": "q2-9-1",
        "question": "Jaki jest główny cel zagadnienia „Screenshot i Visual Testing”?",
        "options": [
          "Stabilne i czytelne sterowanie przeglądarką w scenariuszach użytkownika",
          "Pisanie losowych sleepów",
          "Zastąpienie wszystkich testów API",
          "Ignorowanie asercji"
        ],
        "correctAnswer": 0,
        "explanation": "Podstawy Playwright służą budowaniu testów, które odtwarzają zachowanie użytkownika i dają wiarygodną informację."
      },
      {
        "id": "q2-9-2",
        "question": "Który lokator jest zwykle najbardziej zgodny z perspektywą użytkownika?",
        "options": [
          "getByRole z nazwą dostępną",
          "Długi XPath",
          "Losowa klasa CSS",
          "nth-child bez kontekstu"
        ],
        "correctAnswer": 0,
        "explanation": "Role i nazwy dostępne opisują element tak, jak widzą go użytkownicy i technologie wspomagające."
      },
      {
        "id": "q2-9-3",
        "question": "Co jest lepsze niż waitForTimeout?",
        "options": [
          "Oczekiwanie na widoczny tekst, URL, response lub stan elementu",
          "Jeszcze dłuższy timeout",
          "Brak oczekiwania",
          "Odświeżenie strony"
        ],
        "correctAnswer": 0,
        "explanation": "Czekamy na warunek, który potwierdza postęp scenariusza."
      },
      {
        "id": "q2-9-4",
        "question": "Po co używać BrowserContext?",
        "options": [
          "Do izolowania sesji, cookies i storage między użytkownikami/testami",
          "Do zmiany koloru przeglądarki",
          "Do zastąpienia asercji",
          "Do generowania danych SQL"
        ],
        "correctAnswer": 0,
        "explanation": "Context działa jak odseparowany profil przeglądarki."
      },
      {
        "id": "q2-9-5",
        "question": "Czym jest actionability check?",
        "options": [
          "Sprawdzeniem, czy element nadaje się do wykonania akcji",
          "Raportem JUnit",
          "Rodzajem screenshotu",
          "Typem danych testowych"
        ],
        "correctAnswer": 0,
        "explanation": "Playwright przed akcją sprawdza m.in. widoczność, stabilność i możliwość interakcji."
      },
      {
        "id": "q2-9-6",
        "question": "Co powinno nastąpić po akcji użytkownika w teście?",
        "options": [
          "Asercja widocznego lub mierzalnego rezultatu",
          "Koniec testu bez sprawdzenia",
          "Losowy sleep",
          "Zmiana nazwy pliku"
        ],
        "correctAnswer": 0,
        "explanation": "Test ma potwierdzać skutek, nie samo wykonanie akcji."
      },
      {
        "id": "q2-9-7",
        "question": "Kiedy test wizualny jest kruchy?",
        "options": [
          "Gdy obejmuje dynamiczne daty, animacje lub losowe dane bez maskowania",
          "Gdy ma stabilny viewport",
          "Gdy maskuje reklamy",
          "Gdy używa baseline"
        ],
        "correctAnswer": 0,
        "explanation": "Dynamiczne elementy powodują fałszywe regresje wizualne."
      },
      {
        "id": "q2-9-8",
        "question": "Co jest dobrym nawykiem w podstawowych testach Playwright?",
        "options": [
          "Czytelne test.step, stabilne lokatory i diagnostyka awarii",
          "Brak nazw testów",
          "Ukrywanie błędów",
          "Commitowanie raportów"
        ],
        "correctAnswer": 0,
        "explanation": "Te praktyki zwiększają utrzymywalność i skracają diagnozę."
      }
    ],
    "references": [
      {
        "title": "Playwright Pages",
        "url": "https://playwright.dev/docs/pages",
        "description": "Dokumentacja obiektów Page, Browser i BrowserContext."
      },
      {
        "title": "Playwright Locators",
        "url": "https://playwright.dev/docs/locators",
        "description": "Oficjalny przewodnik po lokatorach i strategiach wyszukiwania elementów."
      },
      {
        "title": "Playwright Auto-waiting",
        "url": "https://playwright.dev/docs/actionability",
        "description": "Opis mechanizmu actionability checks i automatycznego oczekiwania."
      },
      {
        "title": "Playwright Screenshots",
        "url": "https://playwright.dev/docs/screenshots",
        "description": "Dokumentacja screenshotów i testów wizualnych."
      }
    ],
    "tipsAndTricks": [
      "Preferuj lokatory opisujące intencję użytkownika: role, label, tekst dostępnościowy i test id.",
      "Nie zapisuj stałych timeoutów jako rozwiązania problemu synchronizacji; czekaj na znaczący stan.",
      "Każda akcja powinna mieć sensowną asercję skutku — kliknięcie bez weryfikacji nie jest testem.",
      "Przy interakcjach złożonych zapisuj diagnostykę: screenshot, trace, aktualny URL i stan kluczowych elementów."
    ],
    "commonMistakes": [
      {
        "mistake": "Używanie kruchych selektorów CSS/XPath bez potrzeby",
        "solution": "Najpierw spróbuj getByRole, getByLabel, getByText lub getByTestId."
      },
      {
        "mistake": "Mylenie obecności elementu w DOM z widocznością i używalnością",
        "solution": "Używaj asercji i akcji Playwright, które uwzględniają actionability."
      },
      {
        "mistake": "Brak izolacji kontekstu przeglądarki",
        "solution": "Dla niezależnych użytkowników używaj osobnych BrowserContext."
      },
      {
        "mistake": "Screenshoty porównujące dynamiczne treści",
        "solution": "Maskuj lub stabilizuj daty, reklamy, animacje i dane losowe."
      }
    ]
  }
};
