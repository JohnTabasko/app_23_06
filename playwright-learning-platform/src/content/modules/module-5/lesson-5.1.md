# Runner testów Playwright — kompletny przewodnik

## Cel lekcji
Zrozumienie, że Playwright Test to nie tylko biblioteka, ale potężny silnik wykonawczy, który zarządza cyklem życia testów, ich izolacją i równoległością.

## 1. Architektura testu: test i test.describe
`test` jest podstawową jednostką. Każde wywołanie `test()` to nowa, izolowana karta przeglądarki (przez fixture `page`). 
- **Grupowanie**: Używaj `test.describe` do logicznego podziału (np. według modułów aplikacji). 
- **Tagowanie**: Dodawaj tagi `@smoke` lub `@regresja` bezpośrednio w nazwie testu lub opcjach, aby łatwo filtrować uruchomienia.

## 2. test.step — Dokumentacja w kodzie

To jedna z najcenniejszych funkcji dla dużych projektów. `test.step` pozwala na: W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.
- Podzielenie długich scenariuszy na mniejsze, nazwane fazy.
- Czytelne raporty HTML, gdzie widać dokładnie, który "krok biznesowy" zawiódł.
- Lepszą diagnostykę w Trace Viewerze.

## 3. Adnotacje: skip, fixme, only, fail

- `test.skip()`: Pomiń test (np. funkcja nie jest jeszcze gotowa). W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.
- `test.fixme()`: Oznacz test jako wymagający poprawy (zostanie pominięty).
- `test.fail()`: Oznacz, że test powinien świadomie nie przejść (użyteczne przy testowaniu błędów).
- `test.slow()`: Potrój timeout dla tego konkretnego testu.

## 4. Retries i Timeouty: Strategia walki z niestabilnością

Playwright pozwala na automatyczne ponawianie testów (`retries`). W profesjonalnym projekcie: W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.
- Lokalnie ustawiamy `retries: 0`, aby szybko widzieć błędy.
- Na CI ustawiamy `retries: 2`, aby odsiać losowe problemy sieciowe.
**Pamiętaj**: Jeśli test przechodzi za drugim razem, nadal jest "flaky" i wymaga analizy!

## Dobre praktyki i perspektywa inżynierska
- **Atomowość**: Jeden test powinien sprawdzać jedną konkretną rzecz. Lepiej mieć 10 małych testów niż jeden "tasiemiec" na 5 minut.
- **Własne metadane**: Używaj `testInfo.annotations.push({ type: 'issue', description: 'BUG-123' })`, aby powiązać testy z systemem zgłaszania błędów (np. Jira).
- **Unikaj logiki w hookach**: Jeśli `beforeEach` ma 50 linii kodu, test staje się nieczytelny. Przenieś złożony setup do dedykowanych fikstur.
