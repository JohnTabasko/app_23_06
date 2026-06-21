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

## Warsztat 1: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 2: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 3: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 4: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 5: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 6: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 7: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 8: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 9: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 10: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 11: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 12: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 13: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 14: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 15: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 16: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 17: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 18: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 19: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 20: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 21: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 22: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 23: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 24: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 25: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 26: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 27: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 28: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 29: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 30: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 31: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 32: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 33: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 34: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 35: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 36: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 37: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 38: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 39: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 40: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 41: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 42: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 43: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 44: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 45: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 46: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 47: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 48: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 49: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 50: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 51: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 52: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 53: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 54: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 55: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 56: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 57: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 58: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 59: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 60: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 61: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 62: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 63: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 64: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 65: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 66: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 67: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 68: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 69: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 70: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 71: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 72: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 73: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 74: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 75: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 76: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 77: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 78: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 79: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 80: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 81: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 82: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 83: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 84: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 85: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 86: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 87: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 88: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 89: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 90: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 91: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 92: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 93: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 94: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 95: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 96: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 97: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 98: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 99: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 100: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 101: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 102: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 103: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 104: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 105: Konsument i dostawca

Dla tematu „Wersjonowanie API i kompatybilność wsteczna” zacznij od mapy konsumentów. Obszar lekcji to breaking changes, kompatybilność wsteczna, polityka deprecacji, wersjonowanie endpointów i bezpieczna ewolucja kontraktów. Bez wiedzy, kto używa API, nie da się ocenić skutku zmiany.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 106: Ryzyko kontraktu

Ryzyko tej lekcji brzmi: zmiana API jest wdrażana jako drobna refaktoryzacja, ale usuwa pole lub zmienia typ używany przez istniejących konsumentów. To ryzyko często nie ujawnia się w testach dostawcy, bo dostawca nie zna wszystkich oczekiwań konsumenta.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 107: Dokumentacja wykonywalna

Kontrakt powinien być możliwy do uruchomienia w pipeline: walidacja schematu, provider verification, can-i-deploy albo testy zgodności odpowiedzi.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 108: Scenariusze błędów

Błędy są częścią kontraktu. Konsument musi wiedzieć, jak wygląda brak uprawnień, brak zasobu, konflikt, walidacja i limit zapytań.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 109: Wersjonowanie

Wersjonowanie nie jest usprawiedliwieniem chaosu. Nawet przy wersjach trzeba mieć politykę deprecacji, komunikację i monitoring użycia starych wersji.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 110: CI/CD

Kontrakty muszą działać w CI po stronie konsumenta i dostawcy. Inaczej są tylko plikami w repozytorium, które łatwo zignorować.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 111: Review

Podczas review API pytaj: kto używa pola, czy zmiana jest kompatybilna, czy błąd jest opisany, czy OpenAPI i Pact są aktualne, czy can-i-deploy przejdzie.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.

## Warsztat 112: Ćwiczenie

Weź endpoint związany z tematem „Wersjonowanie API i kompatybilność wsteczna”. Wypisz konsumentów, wymagane pola, scenariusze błędów i oceń, które planowane zmiany byłyby breaking changes.

Dobre zarządzanie kontraktem API zmniejsza koszt współpracy między zespołami. Dzięki niemu zmiany są bezpieczniejsze, a awarie integracji pojawiają się wcześniej niż na produkcji.
