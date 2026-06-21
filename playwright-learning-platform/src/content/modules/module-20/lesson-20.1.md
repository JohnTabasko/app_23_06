# Podstawy SQL

> Moduł dwudziesty daje testerowi umiejętność patrzenia na system przez dane. Interfejs i API pokazują objawy, ale baza danych często przechowuje prawdę o stanie procesu, relacjach, transakcjach i niespójnościach.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczny warsztat diagnostyki i przygotowania danych. Nie chodzi o bycie administratorem bazy danych, lecz o umiejętność odpowiedzenia na pytania: co zapisano, gdzie jest relacja, czy operacja była atomowa, czy dane są spójne i jak posprzątać po teście.

Trzy zasady modułu:

1. **SQL jest narzędziem dowodowym.** Pozwala potwierdzić stan, którego UI może nie pokazywać.
2. **Baza chroni integralność.** Ograniczenia i transakcje są częścią jakości systemu.
3. **Dane testowe wymagają higieny.** Seed, migracje i cleanup muszą być projektowane, nie dopisywane przypadkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych**. Główne ryzyko: **tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych**. Po lekturze powinieneś umieć używać bazy danych jako narzędzia diagnostycznego i projektować testy, które kontrolują stan systemu.

## Sytuacja przewodnia

po złożeniu zamówienia UI pokazuje status opłacone, API zwraca 200, ale klient zgłasza brak faktury i trzeba sprawdzić dane w bazie

## 1. SQL jako narzędzie diagnostyczne

SQL pozwala testerowi zobaczyć rzeczywisty stan systemu. UI i API pokazują reprezentację, ale baza często rozstrzyga, czy operacja faktycznie zapisała właściwe dane.

## 2. SELECT

SELECT służy do odczytu danych. Dobry tester powinien umieć pobrać rekord po identyfikatorze, e-mailu, statusie, dacie albo correlation id.

## 3. JOIN

JOIN pozwala połączyć dane z wielu tabel. W praktyce błędy często dotyczą relacji: zamówienie istnieje, ale nie ma pozycji albo faktura nie jest powiązana z użytkownikiem.

## 4. Agregacje

COUNT, SUM, MIN, MAX i AVG pomagają weryfikować liczbę rekordów, sumy koszyka, płatności i pozycje zamówienia.

## 5. Filtry i sortowanie

WHERE i ORDER BY są podstawą diagnostyki. Bez nich łatwo patrzeć na zły rekord, szczególnie w środowisku z wieloma testami równoległymi.

## Przykład referencyjny

```sql
SELECT
  o.id,
  o.status,
  o.total_amount,
  u.email,
  COUNT(oi.id) AS items_count
FROM orders o
JOIN users u ON u.id = o.user_id
LEFT JOIN order_items oi ON oi.order_id = o.id
WHERE u.email = 'qa+order@example.test'
GROUP BY o.id, o.status, o.total_amount, u.email
ORDER BY o.created_at DESC;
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

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 2: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 9: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 10: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 17: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 18: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 25: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 26: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 33: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 34: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 41: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 42: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 49: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 50: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 57: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 58: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 65: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 66: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 73: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 74: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 81: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 82: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 89: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 90: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 97: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 98: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 105: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 106: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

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

Weź scenariusz związany z tematem „Podstawy SQL”. Napisz zapytanie potwierdzające stan końcowy, zapytanie wykrywające niespójność i plan cleanupu po awarii testu.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 113: Dane jako dowód

Dla tematu „Podstawy SQL” zacznij od pytania, jaki dowód ma dać baza. Obszar lekcji to SELECT, JOIN, GROUP BY, agregacje, filtry, sortowanie i czytanie danych testowych w relacyjnej bazie danych. Nie każde sprawdzenie wymaga SQL, ale SQL bywa najkrótszą drogą do prawdy o stanie.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.

## Warsztat 114: Ryzyko danych

Ryzyko tej lekcji brzmi: tester widzi błąd w UI lub API, ale nie potrafi zweryfikować rzeczywistego stanu danych ani odróżnić problemu aplikacji od problemu danych. Wiele błędów wygląda jak problem UI, ale przyczyną jest niespójny rekord, brak relacji, zły indeks albo konflikt transakcji.

Baza danych nie jest skrótem do omijania aplikacji. Jest narzędziem diagnostycznym i warstwą integralności, której tester full stack powinien umieć używać odpowiedzialnie.
