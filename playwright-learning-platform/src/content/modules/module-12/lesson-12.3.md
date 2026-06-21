# Jakość kodu i utrzymywalność

> Moduł dwunasty zbiera zasady, które decydują o długowieczności automatyzacji. Dobre testy to nie tylko poprawne użycie Playwrighta, ale także czytelny projekt, spójne standardy, review, refaktoryzacja i unikanie antywzorców.

## Jak czytać ten moduł

Czytaj ten moduł jak poradnik utrzymania jakości kodu testowego. Każda decyzja, która dziś skraca pracę o pięć minut, może za pół roku kosztować wiele godzin, jeśli utrudni diagnostykę albo zmianę. Profesjonalny tester automatyzujący myśli nie tylko o tym, czy test przejdzie dzisiaj, ale czy będzie zrozumiały po zmianie produktu i zespołu.

Trzy zasady modułu:

1. **Test ma chronić ryzyko.** Nie automatyzuj dla samej liczby testów.
2. **Kod testowy wymaga standardów.** Bez standardów każdy autor buduje własny mini-framework.
3. **Antywzorce trzeba usuwać wcześnie.** Im dłużej istnieją, tym częściej są kopiowane.


## Cel lekcji

Ta lekcja koncentruje się na: **SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów**. Główne ryzyko: **kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review**. Po lekturze powinieneś umieć ocenić praktykę testową pod kątem wartości, utrzymywalności i kosztu długoterminowego.

## Sytuacja przewodnia

pakiet testów ma setki plików, wiele helperów bez właściciela i powtarzające się fragmenty setupu w różnych stylach

## 1. Kod testowy jest kodem produkcyjnym

Od kodu testowego zależy proces wydawania. Jeśli jest nieczytelny, niestabilny i nieprzeglądany, zespół straci zaufanie do automatyzacji.

## 2. SOLID w praktyce

SOLID w testach oznacza małe odpowiedzialności, jawne zależności, możliwość wymiany implementacji i brak klas-śmietników.

## 3. Lint i formatowanie

ESLint i Prettier zmniejszają szum w review. Standard formatowania powinien być automatyczny, nie dyskutowany w każdym PR.

## 4. Strict mode TypeScript

Tryb strict pomaga wykrywać niejawne `any`, opcjonalne pola i błędy kontraktów. W testach jest równie wartościowy jak w aplikacji.

## 5. Refaktoryzacja

Refaktoryzuj wtedy, gdy widzisz powtórzenie lub rosnącą złożoność. Nie odkładaj porządkowania testów do momentu, gdy nikt nie chce ich dotknąć.

## Przykład referencyjny

```typescript
// Zamiast helpera o niejasnej odpowiedzialności:
// await doEverything(page, user, product);

await test.step('Przygotowanie koszyka', async () => {
  await cartApi.createCartWithProduct(user.id, product.id);
});

await test.step('Weryfikacja koszyka w UI', async () => {
  await cartPage.goto();
  await cartPage.expectProductVisible(product.name);
});
```

Przykład pokazuje, że dobra praktyka nie jest ozdobą. Ma zmniejszać koszt zmiany, skracać diagnozę i zwiększać zaufanie do wyniku testów.

## Lista kontrolna

- Czy test chroni jasno nazwane ryzyko?
- Czy kod jest czytelny dla osoby spoza autora?
- Czy dane i zależności są jawne?
- Czy asercje potwierdzają skutek?
- Czy standard jest zapisany i egzekwowany w review?
- Czy widoczny antywzorzec został usunięty, a nie tylko obejściowo przykryty?

## Warsztat 1: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 2: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 3: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 4: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 5: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 6: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 7: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 8: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 9: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 10: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 11: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 12: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 13: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 14: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 15: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 16: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 17: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 18: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 19: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 20: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 21: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 22: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 23: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 24: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 25: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 26: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 27: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 28: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 29: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 30: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 31: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 32: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 33: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 34: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 35: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 36: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 37: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 38: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 39: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 40: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 41: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 42: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 43: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 44: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 45: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 46: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 47: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 48: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 49: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 50: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 51: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 52: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 53: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 54: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 55: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 56: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 57: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 58: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 59: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 60: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 61: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 62: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 63: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 64: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 65: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 66: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 67: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 68: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 69: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 70: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 71: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 72: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 73: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 74: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 75: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 76: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 77: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 78: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 79: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 80: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 81: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 82: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 83: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 84: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 85: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 86: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 87: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 88: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 89: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 90: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 91: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 92: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 93: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 94: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 95: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 96: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 97: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 98: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 99: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 100: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 101: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 102: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 103: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 104: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 105: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 106: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 107: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 108: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 109: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 110: Dokumentacja decyzji

Ważne decyzje zapisuj w README, ADR albo checklistach. Jeśli decyzja istnieje tylko w rozmowie, nowa osoba jej nie zna i prawdopodobnie ją złamie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 111: Mierzenie jakości

Nie mierz jakości liczbą testów. Mierz stabilność, czas feedbacku, flaky rate, czas diagnozy, pokrycie krytycznych przepływów i liczbę regresji złapanych przed produkcją.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 112: Ćwiczenie

Weź fragment projektu związany z tematem „Jakość kodu i utrzymywalność”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 113: Ocena praktyki

Dla tematu „Jakość kodu i utrzymywalność” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to SOLID, ESLint, Prettier, strict mode, refaktoryzacja, metryki kodu i techniki upraszczania testów. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 114: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: kod testowy jest traktowany jako gorszy kod, więc rośnie szybciej niż jakość jego struktury, typów i review. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 115: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 116: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 117: Refaktoryzacja

Refaktoryzacja testów jest normalną częścią pracy. Jeśli zespół nie ma czasu na refaktoryzację, będzie tracił czas na gaszenie awarii i poprawianie flaky testów.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.
