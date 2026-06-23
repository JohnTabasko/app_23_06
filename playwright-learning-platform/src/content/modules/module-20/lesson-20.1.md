# SQL dla Testerów (Data Integrity)

Full Stack Tester nie boi się bazy danych. Często sprawdzenie wyniku w UI to za mało – musisz mieć pewność, że dane w tabelach są poprawne.

## 1. Dlaczego SQL w testach?

1.  **Weryfikacja**: Czy po kliknięciu "Kup" w tabeli `orders` powstał rekord z poprawną kwotą?
2.  **Setup**: Wstawienie użytkownika bezpośrednio do tabeli `users`, aby nie tracić czasu na formularz rejestracji.
3.  **Integrity**: Sprawdzenie czy usunięcie produktu nie zostawiło "osieroconych" rekordów w tabeli opinii.

## 2. Podstawowe zapytania

Musisz biegle posługiwać się:
- `SELECT * FROM users WHERE email = '...'`
- `UPDATE products SET stock = 0 WHERE id = 123`
- `DELETE FROM sessions WHERE user_id = 1`

## 3. Łączenie tabel (JOIN)

To kluczowa umiejętność. Dane rzadko są w jednej tabeli.
```sql
SELECT u.email, o.total_price 
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE u.status = 'ACTIVE';
```

## 4. Integracja z Playwright

W TypeScript używamy bibliotek takich jak `pg` (PostgreSQL) lub `mysql2`.
Najlepiej zamknąć bazę danych w **Fiksturze**:
```typescript
// fixtures/db-fixture.ts
export const test = base.extend({
  db: async ({}, use) => {
    const client = new Client({ ... });
    await client.connect();
    await use(client);
    await client.end();
  },
});
```

## Perspektywa Ekspercka
Uważaj na **Transakcje**. Jeśli Twój test dodaje dane do bazy, upewnij się, że je usuwa po zakończeniu (Teardown). Najlepiej uruchamiaj testy na dedykowanej bazie "sandbox", którą można łatwo wyczyścić jednym skryptem.

## Linki
- [SQL Zoo - Interactive Tutorial](https://sqlzoo.net/)
- [PostgreSQL Node.js client](https://node-postgres.com/)
