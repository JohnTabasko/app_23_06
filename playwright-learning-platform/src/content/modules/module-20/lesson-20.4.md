# Migracje, seedowanie i sprzątanie danych

> Moduł dwudziesty daje testerowi umiejętność patrzenia na system przez dane. Interfejs i API pokazują objawy, ale baza danych często przechowuje prawdę o stanie procesu, relacjach, transakcjach i niespójnościach.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczny warsztat diagnostyki i przygotowania danych. Nie chodzi o bycie administratorem bazy danych, lecz o umiejętność odpowiedzenia na pytania: co zapisano, gdzie jest relacja, czy operacja była atomowa, czy dane są spójne i jak posprzątać po teście.

Trzy zasady modułu:

1. **SQL jest narzędziem dowodowym.** Pozwala potwierdzić stan, którego UI może nie pokazywać.
2. **Baza chroni integralność.** Ograniczenia i transakcje są częścią jakości systemu.
3. **Dane testowe wymagają higieny.** Seed, migracje i cleanup muszą być projektowane, nie dopisywane przypadkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **strategie migracji schematu, seed danych, rollback, fixture bazy danych, czyszczenie środowiska i testowanie zmian struktury bazy**. Główne ryzyko: **zmiana schematu bazy przechodzi lokalnie, ale psuje środowisko testowe albo produkcyjne dane, bo migracja nie została zweryfikowana na realistycznym stanie**. Po lekturze powinieneś umieć używać bazy danych jako narzędzia diagnostycznego i projektować testy, które kontrolują stan systemu.

## Sytuacja przewodnia

zespół dodaje pole statusu faktury, migruje istniejące rekordy i musi zapewnić seed danych dla testów regresji

## 1. Migracja jako kod produkcyjny

Migracja bazy zmienia trwały stan systemu. Powinna być reviewowana, testowana i możliwa do monitorowania.

## 2. Seed danych

Seed powinien tworzyć dane referencyjne deterministycznie: role, waluty, kategorie, konfiguracje. Nie powinien tworzyć przypadkowego stanu scenariuszowego.

## 3. Fixture bazy danych

Fixture bazy może przygotować schemat, transakcję albo zestaw rekordów. Musi mieć jasny cykl życia i cleanup.

## 4. Sprzątanie środowiska

Czyszczenie danych testowych może być transakcyjne, przez API, przez prefix albo przez okresowe joby. Strategia musi być jawna.

## 5. Testowanie migracji

Test migracji powinien sprawdzać stary stan, wykonanie migracji i nowy stan. Ważne są dane brzegowe i duże wolumeny.

## Przykład referencyjny

```sql
-- migracja przykładowa
ALTER TABLE invoices ADD COLUMN status TEXT NOT NULL DEFAULT 'ISSUED';

UPDATE invoices
SET status = 'PAID'
WHERE paid_at IS NOT NULL;

CREATE INDEX idx_invoices_status ON invoices(status);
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
