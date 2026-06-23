# Jakość kodu i utrzymywalność (Software Engineering in QA)

Testy to oprogramowanie. Kod testowy musi być tak samo czysty jak kod aplikacji. Jako Full Stack Tester musisz stosować zasady inżynierii oprogramowania, aby Twoje repozytorium nie stało się koszmarem utrzymaniowym.

## 1. Zasady SOLID w testach

Choć SOLID pochodzi ze świata programowania obiektowego, ma ogromne zastosowanie w QA:
- **S (Single Responsibility)**: Jeden Page Object odpowiada za jedną stronę. Jeden test sprawdza jedną funkcjonalność.
- **O (Open/Closed)**: Klasy bazowe (BasePage) powinny być otwarte na rozbudowę, ale zamknięte na modyfikacje.
- **D (Dependency Inversion)**: Używaj fikstur zamiast tworzyć instancje klas ręcznie w testach.

## 2. DRY (Don't Repeat Yourself) vs. DAMP (Descriptive and Meaningful Phrases)

W kodzie aplikacji unikamy powtórzeń za wszelką cenę. W testach szukamy balansu.
- **DRY**: Reużywaj lokatorów (w POM) i setupów (w Fixtures).
- **DAMP**: Sam test musi być czytelny "od góry do dołu". Czasem lepiej skopiować 2 linie kodu, niż stworzyć abstrakcję, która sprawi, że czytelnik testu nie będzie wiedział, co się dzieje.

## 3. Kodowanie z myślą o przyszłości

- **Unikaj "Magic Numbers"**: Zamiast `waitForTimeout(3000)`, użyj stałej `const API_RESPONSE_TIMEOUT = 5000`.
- **Typowanie TypeScript**: Zawsze definiuj interfejsy dla danych testowych i odpowiedzi API.

## 4. Narzędzia do jakości kodu

- **ESLint**: Używaj oficjalnego pluginu `eslint-plugin-playwright`. Wyłapie on np. zapomniane `await` przed asercją.
- **Prettier**: Spójne formatowanie kodu w całym zespole.
- **Husky & lint-staged**: Automatyczne sprawdzanie błędów przed każdym commitem do Gita.

## Perspektywa Ekspercka: Code Review w QA
Podczas przeglądu kodu testowego pytaj:
1. Czy test padnie, jeśli aplikacja rzeczywiście się zepsuje?
2. Czy test będzie czytelny dla nowej osoby w zespole za pół roku?
3. Czy dane testowe są unikalne i sprzątane?

## Linki
- [Clean Code in Test Automation](https://medium.com/codex/clean-code-in-test-automation-987823b5c65f)
- [ESLint Playwright Plugin](https://github.com/playwright-community/eslint-plugin-playwright)
