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

## Warsztat 1: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 2: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 3: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 4: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 5: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 6: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 7: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 8: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 9: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 10: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 11: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 12: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 13: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 14: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 15: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 16: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 17: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 18: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 19: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 20: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 21: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 22: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 23: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 24: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 25: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 26: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 27: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 28: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 29: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 30: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 31: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 32: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 33: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 34: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 35: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 36: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 37: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 38: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 39: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 40: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 41: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 42: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 43: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 44: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 45: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 46: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 47: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 48: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 49: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 50: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 51: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 52: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 53: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 54: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 55: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 56: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 57: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 58: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 59: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 60: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 61: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 62: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 63: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 64: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 65: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 66: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 67: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 68: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 69: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 70: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 71: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 72: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 73: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 74: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 75: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 76: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 77: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 78: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 79: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 80: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 81: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 82: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 83: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 84: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 85: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 86: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 87: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 88: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 89: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 90: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 91: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 92: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 93: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 94: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 95: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 96: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 97: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 98: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 99: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 100: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 101: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 102: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 103: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 104: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 105: Dane jako dowód

Dla tematu „Transakcje, izolacja i warunki wyścigu” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to ACID, poziomy izolacji, rollback, deadlocki, concurrent updates, lost update i testowanie spójności procesów równoległych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 106: Ryzyko danych

Ryzyko tej lekcji brzmi: dwa równoległe procesy zapisują sprzeczny stan: podwójna płatność, ujemny stan magazynowy albo utracona aktualizacja. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 107: Setup i cleanup

Bezpieczny test bazodanowy tworzy dane jawnie i usuwa je przewidywalnie. Cleanup powinien być odporny na częściową awarię setupu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 108: Izolacja

Testy równoległe wymagają izolacji danych. Używaj unikalnych identyfikatorów, transakcji, tenantów albo osobnych schematów, zależnie od architektury.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 109: Diagnostyka

Po awarii zapisz identyfikatory rekordów, zapytanie diagnostyczne i wynik. Bez tego analiza wymaga ręcznego przeszukiwania bazy.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 110: Współpraca z developerami

Tester nie musi znać wszystkich szczegółów optymalizacji bazy, ale powinien umieć rozmawiać o constraints, indeksach, transakcjach i migracjach.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 111: CI

Baza w CI musi mieć aktualny schemat, deterministyczny seed i sposób sprzątania. Różnice między lokalnym schematem a CI są częstym źródłem fałszywych awarii.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 112: Ćwiczenie

Weź scenariusz związany z tematem „Transakcje, izolacja i warunki wyścigu”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.
