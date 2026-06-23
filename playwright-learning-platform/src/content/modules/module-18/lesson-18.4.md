# Przepływ pracy testera w Git

> Moduł osiemnasty wzmacnia warsztat programistyczny testera automatyzującego. TypeScript, asynchroniczność, Node.js, npm i Git nie są dodatkami do Playwrighta. Są fundamentem kodu testowego, który ma być bezpieczny, czytelny i utrzymywalny.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczne przygotowanie do pracy z kodem. Tester automatyzujący nie musi być programistą produktu, ale musi rozumieć język, runtime, zależności, historię zmian i model asynchroniczny. Bez tego trudno diagnozować niestabilność i pisać kod gotowy do review.

Trzy zasady modułu:

1. **Typy są dokumentacją kontraktu.** Im więcej jawnych typów, tym mniej błędów w runtime.
2. **Asynchroniczność wymaga dyscypliny.** Brak await może zepsuć test bez oczywistego błędu składni.
3. **Historia zmian jest narzędziem diagnozy.** Git pomaga znaleźć regresję, jeśli test jest powtarzalny.


## Cel lekcji

Ta lekcja koncentruje się na: **branching, pull request, rebase kontra merge, konflikty, git bisect, revert, cherry-pick, Conventional Commits i review testów**. Główne ryzyko: **zmiany w testach są trudne do przejrzenia, konflikty niszczą historię, a zespół nie potrafi znaleźć commita wprowadzającego regresję**. Po lekturze powinieneś umieć pisać kod testowy bezpieczniejszy typowo, stabilniejszy asynchronicznie i łatwiejszy do pracy zespołowej.

## Sytuacja przewodnia

po merge do main zaczyna padać smoke test, a zespół musi szybko znaleźć zmianę, przygotować fix i zachować czytelną historię

## 1. Git jako narzędzie jakości

Git nie jest tylko miejscem zapisu kodu. Historia repozytorium pomaga diagnozować regresje, recenzować decyzje i odtwarzać stan projektu.

## 2. Branching

Gałąź powinna mieć mały, czytelny zakres. Im większa zmiana, tym trudniejsze review i większe ryzyko konfliktów.

## 3. Pull request

PR powinien opisywać cel, ryzyko, sposób testowania i wpływ na CI. Sam diff nie zawsze tłumaczy intencję.

## 4. Rebase i merge

Rebase porządkuje historię lokalną, merge zachowuje historię integracji. Wybór zależy od standardu zespołu.

## 5. git bisect

git bisect jest niedocenianym narzędziem testera. Pozwala znaleźć commit, który wprowadził regresję, jeśli masz powtarzalny test.

## Przykład referencyjny

```bash
# Szukanie commita wprowadzającego regresję
git bisect start
git bisect bad
git bisect good v1.12.0
npm run test:smoke
# oznaczaj kolejne rewizje jako good/bad aż Git wskaże podejrzany commit

git revert <sha>      # bezpieczne cofnięcie zmiany na branchu współdzielonym
git cherry-pick <sha> # przeniesienie poprawki na release branch
```

Przykład pokazuje, że warsztat programistyczny wpływa bezpośrednio na stabilność testów. Dobre typy, skrypty i historia zmian skracają diagnozę.

## Lista kontrolna

- Czy dane i odpowiedzi API mają typy?
- Czy wszystkie operacje asynchroniczne mają await lub świadome Promise.all?
- Czy package.json dokumentuje oficjalne komendy?
- Czy sekrety są poza repozytorium?
- Czy PR opisuje ryzyko i sposób weryfikacji?
- Czy historię Git da się wykorzystać do diagnozy regresji?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
