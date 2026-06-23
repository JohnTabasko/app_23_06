# Transakcje, izolacja i warunki wyścigu

> Moduł dwudziesty daje testerowi umiejętność patrzenia na system przez dane. Interfejs i API pokazują objawy, ale baza danych często przechowuje prawdę o stanie procesu, relacjach, transakcjach i niespójnościach.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczny warsztat diagnostyki i przygotowania danych. Nie chodzi o bycie administratorem bazy danych, lecz o umiejętność odpowiedzenia na pytania: co zapisano, gdzie jest relacja, czy operacja była atomowa, czy dane są spójne i jak posprzątać po teście.

Trzy zasady modułu:

1. **SQL jest narzędziem dowodowym.** Pozwala potwierdzić stan, którego UI może nie pokazywać.
2. **Baza chroni integralność.** Ograniczenia i transakcje są częścią jakości systemu.
3. **Dane testowe wymagają higieny.** Seed, migracje i cleanup muszą być projektowane, nie dopisywane przypadkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych**. Główne ryzyko: **dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja**. Po lekturze powinieneś umieć używać bazy danych jako narzędzia diagnostycznego i projektować testy, które kontrolują stan systemu.

## Sytuacja przewodnia

dwóch klientów jednocześnie kupuje ostatnią sztukę produktu i system musi sprzedać ją tylko raz

## 1. ACID

ACID opisuje atomowość, spójność, izolację i trwałość. Dla testera najważniejsze jest rozumienie, kiedy operacja jest całością i co dzieje się przy awarii w połowie procesu.

## 2. Rollback

Rollback cofa zmiany transakcji. W testach integracyjnych jest świetny do izolacji, ale w systemach asynchronicznych może nie objąć kolejki lub zewnętrznej usługi.

## 3. Poziomy izolacji

Read committed, repeatable read i serializable różnią się zachowaniem przy równoległości. Testy współbieżności powinny być projektowane z wiedzą o poziomie izolacji.

## 4. Lost update

Lost update występuje, gdy dwa procesy czytają ten sam stan i jeden nadpisuje wynik drugiego. To klasyczny problem liczników, sald i stanów magazynowych.

## 5. Deadlock

Deadlock jest możliwy, gdy transakcje blokują zasoby w różnej kolejności. Testy mogą ujawnić problem przez równoległe operacje i analizę logów bazy.

## Przykład referencyjny

```typescript
const [first, second] = await Promise.allSettled([
  request.post('/api/checkout', { data: { productId: 'last-item' } }),
  request.post('/api/checkout', { data: { productId: 'last-item' } }),
]);

const statuses = [first, second].map((result) =>
  result.status === 'fulfilled' ? result.value.status() : 500
);

expect(statuses.sort()).toEqual([200, 409]);
```

Przykład pokazuje, że praca z bazą danych w testach powinna być precyzyjna. Zapytanie, migracja albo cleanup muszą mieć jasny cel i nie mogą niszczyć wiarygodności środowiska.

## Lista kontrolna

- Czy wiesz, jaki stan danych test ma potwierdzić?
- Czy zapytanie filtruje po jednoznacznym identyfikatorze?
- Czy relacje i ograniczenia są częścią testu, jeśli chronią ważne reguły?
- Czy operacje współbieżne są testowane tam, gdzie występuje ryzyko?
- Czy seed i cleanup są deterministyczne?
- Czy test nie omija logiki aplikacji bez świadomego uzasadnienia?

## Głębsza analiza tematu: SQL

Bezpośredni dostęp do bazy danych w testach Playwright pozwala na:
1. **Weryfikację danych**: Sprawdź czy po rejestracji rekord w tabeli `users` faktycznie powstał.
2. **Setup danych**: Wstaw zamówienie bezpośrednio do bazy, aby od razu przetestować stronę jego szczegółów.
3. **Cleanup**: Usuń użytkownika po teście, aby nie zaśmiecać środowiska.
Używaj bibliotek takich jak `pg` (PostgreSQL) czy `mysql2` wewnątrz swoich testów lub fikstur.
