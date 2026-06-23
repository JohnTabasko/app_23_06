# Node.js, npm i struktura projektu testowego

> Moduł osiemnasty wzmacnia warsztat programistyczny testera automatyzującego. TypeScript, asynchroniczność, Node.js, npm i Git nie są dodatkami do Playwrighta. Są fundamentem kodu testowego, który ma być bezpieczny, czytelny i utrzymywalny.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczne przygotowanie do pracy z kodem. Tester automatyzujący nie musi być programistą produktu, ale musi rozumieć język, runtime, zależności, historię zmian i model asynchroniczny. Bez tego trudno diagnozować niestabilność i pisać kod gotowy do review.

Trzy zasady modułu:

1. **Typy są dokumentacją kontraktu.** Im więcej jawnych typów, tym mniej błędów w runtime.
2. **Asynchroniczność wymaga dyscypliny.** Brak await może zepsuć test bez oczywistego błędu składni.
3. **Historia zmian jest narzędziem diagnozy.** Git pomaga znaleźć regresję, jeśli test jest powtarzalny.


## Cel lekcji

Ta lekcja koncentruje się na: **package.json, skrypty, zmienne środowiskowe, konfiguracja, filesystem, procesy, struktura katalogów i uruchamianie narzędzi testowych**. Główne ryzyko: **projekt testowy jest uruchamiany ręcznymi komendami, ma niejawne zależności i działa tylko na komputerze autora**. Po lekturze powinieneś umieć pisać kod testowy bezpieczniejszy typowo, stabilniejszy asynchronicznie i łatwiejszy do pracy zespołowej.

## Sytuacja przewodnia

nowa osoba klonuje repozytorium testów i powinna po kilku komendach zainstalować zależności, uruchomić smoke i zobaczyć raport

## 1. Node.js jako środowisko testów

Playwright dla TypeScript działa w ekosystemie Node.js. Zrozumienie runtime, procesów i plików pomaga diagnozować CI i lokalne problemy.

## 2. package.json

package.json jest interfejsem projektu. Skrypty npm powinny dokumentować oficjalny sposób uruchamiania testów, raportów i walidacji.

## 3. Lockfile

package-lock.json stabilizuje zależności. Bez deterministycznej instalacji wynik testów może zależeć od dnia instalacji.

## 4. Zmienne środowiskowe

BASE_URL, tokeny i konfiguracja środowiska powinny być jawne. Sekrety nie należą do repozytorium. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 5. Struktura katalogów

Testy, helpery, dane, konfiguracja i raporty powinny mieć jasne miejsce. Struktura jest częścią utrzymywalności.

## Przykład referencyjny

```json
{
  "scripts": {
    "test": "playwright test",
    "test:smoke": "playwright test --grep @smoke",
    "test:debug": "playwright test --debug",
    "report": "playwright show-report",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src tests"
  },
  "engines": {
    "node": ">=22"
  }
}
```

Przykład pokazuje, że warsztat programistyczny wpływa bezpośrednio na stabilność testów. Dobre typy, skrypty i historia zmian skracają diagnozę.

## Lista kontrolna

- Czy dane i odpowiedzi API mają typy?
- Czy wszystkie operacje asynchroniczne mają await lub świadome Promise.all?
- Czy package.json dokumentuje oficjalne komendy?
- Czy sekrety są poza repozytorium?
- Czy PR opisuje ryzyko i sposób weryfikacji?
- Czy historię Git da się wykorzystać do diagnozy regresji?

## Głębsza analiza tematu: Struktura projektu

W profesjonalnym projekcie Playwright struktura katalogów powinna być czytelna dla całego zespołu. Zalecany podział to:
- `tests/`: Pliki `.spec.ts` z pogrupowanymi scenariuszami.
- `pages/` lub `pom/`: Klasy Page Object Model.
- `fixtures/`: Definicje własnych fikstur rozszerzających `test`.
- `utils/`: Funkcje pomocnicze, generatory danych, klienci API.
- `data/`: Pliki JSON z konfiguracją lub danymi statycznymi.
Dobra struktura pozwala na szybkie odnalezienie kodu i łatwe skalowanie projektu do setek testów.
