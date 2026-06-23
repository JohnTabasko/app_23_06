# Wersjonowanie API i kompatybilność wsteczna

> Moduł dwudziesty pierwszy dotyczy API jako umowy między zespołami. Testy kontraktowe, OpenAPI, Pact i wersjonowanie pomagają wykrywać zmiany łamiące zanim dotrą do użytkownika lub innego zespołu.

## Jak czytać ten moduł

Czytaj ten moduł jak materiał o odpowiedzialności między dostawcą a konsumentem API. Endpoint nie jest tylko implementacją backendu. Jest obietnicą złożoną innym częściom systemu. Im więcej zespołów i usług, tym ważniejsze staje się zarządzanie kontraktem.

Trzy zasady modułu:

1. **Kontrakt musi być wykonywalny.** Dokumentacja bez walidacji szybko się dezaktualizuje.
2. **Konsument definiuje realną potrzebę.** Pact chroni to, czego faktycznie używa klient API.
3. **Breaking change wymaga procesu.** Niekompatybilna zmiana powinna być wykryta i komunikowana przed wdrożeniem.


## Cel lekcji

Ta lekcja koncentruje się na: **breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów**. Główne ryzyko: **zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów**. Po lekturze powinieneś umieć projektować kontrakty API tak, aby chroniły konsumentów i wspierały bezpieczne wdrożenia.

## Sytuacja przewodnia

backend chce zmienić pole customerName na customer.fullName, a kilka aplikacji mobilnych nadal używa starego pola

## 1. Kompatybilność wsteczna

Zmiana kompatybilna wstecz nie psuje istniejących konsumentów. Dodanie opcjonalnego pola zwykle jest bezpieczne; usunięcie pola lub zmiana typu zwykle nie.

## 2. Breaking change

Breaking change to zmiana, która wymaga dostosowania konsumenta. Może dotyczyć pola, typu, statusu, formatu błędu, autoryzacji albo semantyki.

## 3. Deprecation policy

Polityka deprecacji mówi, jak długo utrzymujemy stare zachowanie, jak komunikujemy zmianę i jak monitorujemy użycie.

## 4. Wersjonowanie

Wersjonowanie może być w URL, nagłówku lub media type. Wybór zależy od organizacji, ale najważniejsza jest konsekwencja.

## 5. Ewolucja kontraktu

Najbezpieczniejsza ewolucja to dodawanie nowego zachowania obok starego, migracja konsumentów i dopiero późniejsze usunięcie starego elementu.

## Przykład referencyjny

```markdown
# Ocena zmiany API

Zmiana: usunięcie pola `customerName`

Ocena: breaking change

Plan bezpieczny:
1. Dodać nowe pole `customer.fullName`
2. Pozostawić `customerName` przez okres deprecacji
3. Oznaczyć `customerName` jako deprecated w OpenAPI
4. Monitorować użycie starego pola
5. Usunąć dopiero po migracji konsumentów
```

Przykład pokazuje, że kontrakt powinien być zapisany w formie możliwej do weryfikacji. Sam opis w dokumentacji nie wystarcza, jeśli pipeline nie potrafi wykryć rozjazdu z implementacją.

## Lista kontrolna

- Czy wiadomo, kto jest konsumentem API?
- Czy kontrakt opisuje sukces i błędy?
- Czy zmiana jest kompatybilna wstecz?
- Czy kontrakt jest publikowany i weryfikowany w CI?
- Czy breaking change blokuje wdrożenie lub wymaga procesu deprecacji?
- Czy raport wskazuje, który konsument jest dotknięty zmianą?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
