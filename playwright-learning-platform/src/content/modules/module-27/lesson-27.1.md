# AI i LLM w pracy Testera (Future-Proof QA)

Sztuczna Inteligencja (jak ChatGPT czy Claude) nie zastąpi testera, ale tester używający AI zastąpi tego, który go nie używa. Dowiedz się, jak mądrze wspierać się modelami językowymi.

## 1. Generowanie scenariuszy (Prompt Engineering)

Zamiast pisać testy od zera, poproś AI o analizę wymagań:
*Prompt*: "Mam funkcję resetowania hasła z wymogami: min 8 znaków, wielka litera, cyfra, ważność linku 1h. Wygeneruj listę przypadków testowych (pozytywnych i negatywnych) w formacie Gherkin."

## 2. Pomoc w pisaniu kodu Playwright

AI świetnie radzi sobie z powtarzalnym kodem:
*Prompt*: "Napisz Page Object dla strony logowania w Playwright. Użyj getByRole dla pól i przycisku. Dodaj metodę login(user, pass)."

## 3. Analiza błędów i logów

Jeśli nie rozumiesz błędu z CI, wklej go do AI:
*Prompt*: "Mój test Playwright rzuca TimeoutError na metodzie click(). Oto fragment Trace Viewera w formacie JSON i kod testu. Co może być przyczyną?"

## 4. Ograniczenia i Ryzyka (UWAGA!)

- **Halucynacje**: AI może wymyślić metody Playwrighta, które nie istnieją. Zawsze weryfikuj kod z dokumentacją.
- **Bezpieczeństwo**: Nigdy nie wklejaj do publicznych czatów (ChatGPT) prawdziwego kodu aplikacji, kluczy API ani danych osobowych klientów. Twoja firma może mieć na to surowe polityki.

## Perspektywa Ekspercka
Używaj narzędzi takich jak **GitHub Copilot** w VS Code. Pozwala on na autouzupełnianie całych asercji na podstawie nazwy testu, co przyspiesza pisanie suity o ok. 30%.

## Linki
- [Testing with AI: A New Era](https://www.ministryoftesting.com/articles/ai-in-testing)
- [GitHub Copilot for Testers](https://github.com/features/copilot)
