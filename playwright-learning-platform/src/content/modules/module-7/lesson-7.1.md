# Zarządzanie danymi testowymi (Zero Flakiness Strategy)

Dane testowe to najczęstsza przyczyna niestabilności testów w CI. Jeśli Twoje testy zależą od tego, czy użytkownik 'Jan Kowalski' istnieje w bazie, prędzej czy później polegniesz.

## 1. Problem: "Dirty Environment"

Jeśli dwa testy działają równolegle i oba zmieniają profil tego samego użytkownika – jeden z nich padnie. 
**Rozwiązanie**: Każdy test musi mieć własny, unikalny zestaw danych.

## 2. Strategia 1: Generowanie dynamiczne (Faker.js)

Zamiast wpisywać "Testowy Użytkownik", generuj dane:
```typescript
import { faker } from '@faker-js/faker';

const randomName = faker.person.fullName();
const randomEmail = faker.internet.email();
```
*Zaleta*: Brak konfliktów unikalności w bazie danych (np. e-mail już zajęty).

## 3. Strategia 2: Setup przez API (Najszybsza!)

Testowanie UI powinno skupiać się na UI. Jeśli testujesz "dodanie do koszyka", nie musisz rejestrować użytkownika przez formularz.
```typescript
test.beforeEach(async ({ request }) => {
  // Stwórz użytkownika "pod maską" przez API w milisekundy
  await request.post('/api/register', { data: { ... } });
});
```

## 4. Strategia 3: Database Seeding (Atomic State)

Najbardziej zaawansowana technika. Polega na wstrzykiwaniu danych bezpośrednio do bazy (SQL) przed startem testu. 
Wymaga to od testera umiejętności pisania prostych skryptów bazodanowych lub używania narzędzi typu Prisma/TypeORM.

## 5. Izolacja: Prefiksy i Cleanup

Zawsze oznaczaj dane stworzone przez automaty:
```typescript
const productName = `QA_AUTO_${faker.commerce.productName()}`;
```
Dzięki temu łatwo odróżnisz dane testowe od produkcyjnych w bazie i możesz napisać skrypt, który raz na tydzień usuwa wszystkie rekordy zaczynające się od `QA_AUTO_`.

## Perspektywa Ekspercka
Full Stack Tester dąży do tego, aby testy były **bezstanowe (stateless)**. Idealne środowisko to takie, w którym baza danych jest resetowana do stanu "zero" przed każdym uruchomieniem suity w Dockerze.

## Linki
- [Faker.js Documentation](https://fakerjs.dev/)
- [Prisma for Test Data](https://www.prisma.io/docs/guides/testing/unit-testing)
