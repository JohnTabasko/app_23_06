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


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.

## Głębsza analiza: Bezpieczeństwo

Testowanie bezpieczeństwa w Playwright może obejmować:
- **XSS**: Sprawdzanie czy formularze filtrują złośliwe skrypty.
- **Autoryzacja**: Weryfikacja czy użytkownik bez uprawnień nie ma dostępu do chronionych tras (nawet jeśli przycisk w menu jest ukryty).
- **Nagłówki**: Sprawdzanie obecności nagłówków bezpieczeństwa (CSP, HSTS) w odpowiedziach serwera.
