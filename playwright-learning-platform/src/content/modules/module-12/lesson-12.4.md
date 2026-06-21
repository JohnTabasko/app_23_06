# Współpraca zespołowa i standardy

> Moduł dwunasty zbiera zasady, które decydują o długowieczności automatyzacji. Dobre testy to nie tylko poprawne użycie Playwrighta, ale także czytelny projekt, spójne standardy, review, refaktoryzacja i unikanie antywzorców.

## Jak czytać ten moduł

Czytaj ten moduł jak poradnik utrzymania jakości kodu testowego. Każda decyzja, która dziś skraca pracę o pięć minut, może za pół roku kosztować wiele godzin, jeśli utrudni diagnostykę albo zmianę. Profesjonalny tester automatyzujący myśli nie tylko o tym, czy test przejdzie dzisiaj, ale czy będzie zrozumiały po zmianie produktu i zespołu.

Trzy zasady modułu:

1. **Test ma chronić ryzyko.** Nie automatyzuj dla samej liczby testów.
2. **Kod testowy wymaga standardów.** Bez standardów każdy autor buduje własny mini-framework.
3. **Antywzorce trzeba usuwać wcześnie.** Im dłużej istnieją, tym częściej są kopiowane.


## Cel lekcji

Ta lekcja koncentruje się na: **Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done**. Główne ryzyko: **każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium**. Po lekturze powinieneś umieć ocenić praktykę testową pod kątem wartości, utrzymywalności i kosztu długoterminowego.

## Sytuacja przewodnia

do projektu dołączają nowe osoby, a review testów zależy od preferencji recenzenta, bo zespół nie ma wspólnego standardu

## 1. Standard jako narzędzie skalowania

Standard nie ma ograniczać kreatywności, lecz zmniejszać liczbę przypadkowych decyzji. Dzięki niemu nowa osoba wie, jak pisać testy.

## 2. Szablony PR

Szablon PR przypomina o danych, asercjach, diagnostyce i wpływie na CI. Jest prostym sposobem podniesienia jakości review.

## 3. CODEOWNERS

CODEOWNERS pomaga kierować zmiany do osób odpowiedzialnych za obszar. W dużym pakiecie testów własność jest konieczna.

## 4. ADR

Architecture Decision Record dokumentuje ważne decyzje: strategię danych, POM, tagi, CI, retry. Dzięki temu decyzje nie giną w Slacku.

## 5. Definition of Done

Definicja ukończenia powinna mówić, kiedy test jest gotowy: dane, asercje, diagnostyka, review, dokumentacja i CI.

## Przykład referencyjny

```markdown
## Checklist PR dla testów Playwright

- [ ] Test ma nazwę opisującą zachowanie
- [ ] Dane testowe są izolowane
- [ ] Nie ma waitForTimeout bez uzasadnienia
- [ ] Lokatory są semantyczne lub oparte o test id
- [ ] Asercje sprawdzają skutek
- [ ] Artefakty diagnostyczne są dostępne w CI
- [ ] Zaktualizowano dokumentację, jeśli zmieniono standard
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

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 2: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 9: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 10: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 17: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 18: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 25: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 26: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 33: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 34: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 41: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 42: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 49: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 50: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 57: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 58: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 65: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 66: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 73: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 74: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 81: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 82: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 89: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 90: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 97: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 98: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 105: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 106: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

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

Weź fragment projektu związany z tematem „Współpraca zespołowa i standardy”. Znajdź jeden antywzorzec, opisz jego koszt, zaproponuj refaktoryzację i dodaj punkt do checklisty review, aby problem nie wrócił.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 113: Ocena praktyki

Dla tematu „Współpraca zespołowa i standardy” zacznij od oceny praktyki, nie od narzędzia. Obszar lekcji to Conventional Commits, szablony PR, CODEOWNERS, ADR, dzielenie wiedzy, branching, code review i Definition of Done. Zapytaj, czy dana praktyka zmniejsza ryzyko, skraca diagnozę i ułatwia zmianę.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 114: Ryzyko utrzymania

Ryzyko tej lekcji brzmi: każdy autor pisze testy inaczej, a decyzje architektoniczne żyją w rozmowach zamiast w repozytorium. Wiele problemów nie boli w pierwszym tygodniu. Pojawiają się dopiero po setkach testów, zmianach UI i rotacji ludzi w zespole.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 115: Standard

Standard powinien być krótki, praktyczny i możliwy do sprawdzenia w review. Zbyt długi dokument nikt go nie czyta. Zbyt ogólny dokument niczego nie zmienia.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.

## Warsztat 116: Review

Review testów powinno sprawdzać cel, dane, lokatory, asercje, diagnostykę i utrzymywalność. Nie wystarczy, że test przechodzi lokalnie.

Dobre praktyki mają sens tylko wtedy, gdy wpływają na codzienną pracę. Jeżeli standard nie pomaga pisać, recenzować i diagnozować testów, wymaga poprawy.
