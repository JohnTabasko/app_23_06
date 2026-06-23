# Relacje, ograniczenia i indeksy

> Moduł dwudziesty daje testerowi umiejętność patrzenia na system przez dane. Interfejs i API pokazują objawy, ale baza danych często przechowuje prawdę o stanie procesu, relacjach, transakcjach i niespójnościach.

## Jak czytać ten moduł

Czytaj ten moduł jak praktyczny warsztat diagnostyki i przygotowania danych. Nie chodzi o bycie administratorem bazy danych, lecz o umiejętność odpowiedzenia na pytania: co zapisano, gdzie jest relacja, czy operacja była atomowa, czy dane są spójne i jak posprzątać po teście.

Trzy zasady modułu:

1. **SQL jest narzędziem dowodowym.** Pozwala potwierdzić stan, którego UI może nie pokazywać.
2. **Baza chroni integralność.** Ograniczenia i transakcje są częścią jakości systemu.
3. **Dane testowe wymagają higieny.** Seed, migracje i cleanup muszą być projektowane, nie dopisywane przypadkiem.


## Cel lekcji

Ta lekcja koncentruje się na: **primary key, foreign key, unique, not null, check constraints, indeksy i testowanie integralności danych**. Główne ryzyko: **aplikacja pozwala zapisać niespójne dane albo baza nie chroni invariantów, przez co błędy ujawniają się dopiero w raportach, fakturach albo integracjach**. Po lekturze powinieneś umieć używać bazy danych jako narzędzia diagnostycznego i projektować testy, które kontrolują stan systemu.

## Sytuacja przewodnia

system zamówień musi uniemożliwiać pozycję zamówienia bez zamówienia, duplikat numeru faktury i ujemną kwotę płatności

## 1. Integralność danych

Integralność danych oznacza, że baza nie pozwala zapisać stanu sprzecznego z regułami systemu. Aplikacja powinna walidować, ale baza jest ostatnią linią obrony.

## 2. Primary key

Klucz główny jednoznacznie identyfikuje rekord. Testy często używają go do diagnostyki, cleanupu i powiązania danych między warstwami.

## 3. Foreign key

Klucz obcy chroni relację. Bez niego możesz mieć pozycję zamówienia bez zamówienia albo płatność bez użytkownika.

## 4. Unique, not null, check

Unique chroni przed duplikatem, not null przed brakiem wymaganej wartości, a check przed niepoprawnym zakresem lub stanem.

## 5. Indeksy

Indeks przyspiesza odczyt, ale kosztuje zapis. Brak indeksu może powodować wolne testy, timeouty API i problemy produkcyjne.

## Przykład referencyjny

```sql
ALTER TABLE order_items
ADD CONSTRAINT fk_order_items_order
FOREIGN KEY (order_id) REFERENCES orders(id);

ALTER TABLE invoices
ADD CONSTRAINT uq_invoice_number UNIQUE (invoice_number);

ALTER TABLE payments
ADD CONSTRAINT chk_payment_amount_positive CHECK (amount > 0);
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
