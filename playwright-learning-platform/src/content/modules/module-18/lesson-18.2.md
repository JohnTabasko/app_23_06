# Async/Await i Obietnice (TypeScript Mastery)

Większość problemów w testach Playwright wynika z niezrozumienia asynchroniczności. Jako Full Stack Tester musisz opanować `Promises` do perfekcji.

## 1. Czym jest Obietnica (Promise)?

To "kontener" na wartość, której jeszcze nie ma, ale będzie w przyszłości (lub wystąpi błąd). 
Wszystkie akcje w Playwright (`goto`, `click`, `fill`) zwracają Obietnice.

## 2. Zapomniany `await` — Cichy zabójca testów

To najczęstszy błąd:
```typescript
// ŹLE!
page.click('button');
expect(page).toHaveURL('/success');
```
Playwright nie poczeka na kliknięcie i od razu sprawdzi URL. Test padnie (lub przejdzie przypadkiem!).
**Zawsze używaj `await` przed każdą metodą Playwrighta.**

## 3. Równoległe oczekiwanie (`Promise.all`)

Czasem musisz poczekać na dwie rzeczy na raz. Najczęstszy scenariusz: kliknięcie w przycisk otwiera nowe okno.
```typescript
const [newPage] = await Promise.all([
  context.waitForEvent('page'), // Czekaj na zdarzenie otwarcia strony
  page.click('button#open-tab') // Kliknij przycisk, który to zdarzenie wywoła
]);
```
Użycie `Promise.all` gwarantuje, że nie wystąpi "wyścig" (race condition) – nie przegapisz zdarzenia, bo zacząłeś na nie czekać *zanim* nastąpiło kliknięcie.

## 4. Obsługa błędów (Try/Catch)

Nie pozwól, aby błąd w jednym helperze zabił cały raport.
```typescript
try {
  await page.click('.optional-button', { timeout: 2000 });
} catch (e) {
  console.log("Opcjonalny przycisk nie pojawił się, kontynuuję test...");
}
```

## Perspektywa Ekspercka
Unikaj "łańcuszków" `.then()`. Kod oparty na `async/await` czyta się sekwencyjnie, co jest kluczowe dla debugowania. Jeśli widzisz w swoim kodzie więcej niż dwa poziomy zagnieżdżenia obietnic, rozważ refaktoryzację do osobnej funkcji.

## Linki
- [JavaScript Async/Await Tutorial](https://javascript.info/async-await)
- [Playwright: Dealing with Flakiness](https://playwright.dev/docs/test-retry)
