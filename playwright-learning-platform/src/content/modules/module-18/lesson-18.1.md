# Podstawy TypeScript dla automatyzacji

> Moduł osiemnasty wzmacnia warsztat programistyczny testera automatyzującego. TypeScript, asynchroniczność, Node.js, npm i Git nie są dodatkami do Playwrighta. Są fundamentem kodu testowego, który ma być bezpieczny, czytelny i utrzymywalny.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczne przygotowanie do pracy z kodem. Tester automatyzujący nie musi być programistą produktu, ale musi rozumieć język, runtime, zależności, historię zmian i model asynchroniczny. Bez tego trudno diagnozować niestabilność i pisać kod gotowy do review.

Trzy zasady modułu:

1. **Typy są dokumentacją kontraktu.** Im więcej jawnych typów, tym mniej błędów w runtime.
2. **Asynchroniczność wymaga dyscypliny.** Brak await może zepsuć test bez oczywistego błędu składni.
3. **Historia zmian jest narzędziem diagnozy.** Git pomaga znaleźć regresję, jeśli test jest powtarzalny.


## Cel lekcji

Ta lekcja koncentruje się na: **typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji**. Główne ryzyko: **kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API**. Po lekturze powinieneś umieć pisać kod testowy bezpieczniejszy typowo, stabilniejszy asynchronicznie i łatwiejszy do pracy zespołowej.

## Sytuacja przewodnia

testy tworzą użytkowników, zamówienia i płatności przez API, a zmiana kontraktu backendu ma być wykryta przed uruchomieniem pełnej regresji

## 1. TypeScript jako dokumentacja

Typy opisują oczekiwany kształt danych, parametrów i wyników. W automatyzacji testów są dokumentacją kontraktu między testem, helperami, API i danymi.

## 2. Interfejsy i typy

Interfejsy i type aliases pomagają modelować użytkowników, zamówienia, odpowiedzi API i konfigurację. Wybór między nimi jest mniej ważny niż konsekwencja i czytelność.

## 3. Union types

Union types ograniczają wartości do znanych wariantów, np. ról użytkownika albo statusów zamówienia. Dzięki temu literówka staje się błędem kompilacji.

## 4. Generics

Generics są przydatne przy klientach API i helperach zwracających różne typy danych. Używaj ich, gdy zwiększają bezpieczeństwo, nie gdy komplikują kod.

## 5. Utility types

Partial, Pick, Omit i Required pomagają tworzyć buildery danych i warianty kontraktów bez ręcznego duplikowania typów.

## Przykład referencyjny

```typescript
type UserRole = 'customer' | 'admin' | 'support';

type TestUser = {
  email: string;
  password: string;
  role: UserRole;
  active: boolean;
};

function buildUser(overrides: Partial<TestUser> = {}): TestUser {
  return {
    email: `qa+${crypto.randomUUID()}@example.test`,
    password: 'Correct-Horse-Battery-7!',
    role: 'customer',
    active: true,
    ...overrides,
  };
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

## Warsztat 1: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 2: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 3: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 4: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 5: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 6: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 7: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 8: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 9: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 10: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 11: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 12: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 13: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 14: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 15: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 16: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 17: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 18: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 19: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 20: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 21: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 22: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 23: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 24: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 25: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 26: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 27: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 28: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 29: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 30: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 31: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 32: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 33: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 34: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 35: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 36: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 37: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 38: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 39: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 40: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 41: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 42: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 43: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 44: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 45: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 46: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 47: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 48: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 49: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 50: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 51: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 52: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 53: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 54: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 55: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 56: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 57: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 58: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 59: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 60: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 61: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 62: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 63: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 64: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 65: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 66: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 67: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 68: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 69: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 70: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 71: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 72: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 73: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 74: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 75: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 76: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 77: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 78: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 79: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 80: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 81: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 82: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 83: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 84: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 85: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 86: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 87: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 88: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 89: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 90: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 91: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 92: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 93: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 94: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 95: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 96: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 97: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 98: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 99: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 100: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 101: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 102: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 103: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 104: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 105: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 106: Ryzyko warsztatu

Ryzyko tej lekcji brzmi: kod testowy działa dopiero w runtime, bo brak typów pozwala przekazywać niepełne dane, błędne role i niezgodne kontrakty API. To ryzyko często objawia się jako flaky test, ale przyczyna leży w typach, await, konfiguracji albo historii zmian.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 107: Review

Podczas review sprawdzaj nie tylko logikę testu, ale też typy, nazwy, obsługę błędów, skrypty npm i wpływ na CI. Warsztat programistyczny jest częścią jakości automatyzacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 108: Diagnostyka

Dobre typy wykrywają błędy wcześniej, dobre await pokazuje prawdziwą kolejność zdarzeń, a dobre skrypty npm pozwalają odtworzyć problem lokalnie.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 109: Standard zespołowy

Ustal wersję Node.js, menedżer pakietów, skrypty, formatowanie, linting, strategię branchy i format commitów. Bez standardu każdy projekt testowy rozwija się inaczej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 110: Refaktoryzacja

Jeżeli helper ma typ `any`, funkcja robi zbyt wiele albo skrypt npm wymaga sekretnej wiedzy, to jest kandydat do refaktoryzacji. Małe poprawki warsztatu kumulują się w dużą stabilność.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 111: CI

CI jest bezlitosne dla niejawnych założeń. Wersja Node.js, lockfile, zmienne środowiskowe i komendy muszą być jawne, inaczej pipeline będzie różnił się od lokalnego uruchomienia.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 112: Ćwiczenie

Weź fragment projektu związany z tematem „Podstawy TypeScript dla automatyzacji”. Dodaj brakujące typy, usuń jedno `any`, sprawdź brakujące `await` albo popraw skrypt npm tak, aby nowa osoba mogła użyć go bez instrukcji ustnej.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.

## Warsztat 113: Bezpieczeństwo kodu

Dla tematu „Podstawy TypeScript dla automatyzacji” pomyśl o kodzie testowym jak o produkcie. Obszar lekcji to typy, interfejsy, union types, generics, utility types i modelowanie danych testowych w kodzie automatyzacji. Kod testowy powinien być tak samo czytelny i recenzowany jak kod aplikacji.

Warsztat programistyczny nie jest ozdobą pracy testera. To różnica między skryptem, który czasem działa, a kodem testowym, który zespół może utrzymywać.
