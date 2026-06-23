# Kompletne testowanie REST API

## Cel lekcji
Nauka wykorzystania Playwrighta jako pełnoprawnego narzędzia do testowania usług backendowych, niezależnie od interfejsu graficznego.

## 1. Dlaczego testować API w Playwright?

- **Szybkość**: Testy API trwają milisekundy, testy UI sekundy lub minuty. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.
- **Stabilność**: API rzadziej ulega zmianom wizualnym, które psują selektory.
- **Diagnostyka**: Łatwiej znaleźć błąd w logice biznesowej, odcinając warstwę frontendu.
- **Wspólne narzędzie**: Jeden raport, jedna składnia i jeden runner dla UI i API.

## 2. Request Fixture i metody HTTP
Playwright udostępnia `request`, który jest odizolowanym klientem HTTP. Wspiera wszystkie standardowe metody: `get()`, `post()`, `put()`, `patch()`, `delete()`.
```typescript
test('powinien stworzyć nowy post', async ({ request }) => {
  const response = await request.post('/api/posts', {
    data: { title: 'Nowy post', body: 'Treść' }
  });
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.title).toBe('Nowy post');
});
```

## 3. Walidacja Kontraktu (JSON Schema)
Samo sprawdzenie statusu 200 to za mało. Musisz mieć pewność, że struktura odpowiedzi się nie zmieniła. Możesz użyć biblioteki `zod` do automatycznej walidacji typów w locie.

## 4. Autoryzacja w testach API
Zazwyczaj musisz przekazać token w nagłówku. Playwright pozwala na globalne ustawienie nagłówków w konfiguracji lub przekazywanie ich per request:
```typescript
headers: { 'Authorization': `Bearer ${token}` }
```

## Dobre praktyki i perspektywa inżynierska
- **Piramida testów**: Staraj się sprawdzać 80% przypadków brzegowych (walidacje, uprawnienia, błędy logiczne) przez API, a przez UI przejdź tylko jedną, "szczęśliwą ścieżkę".
- **Debugowanie**: Jeśli test API zawiedzie, zawsze loguj body odpowiedzi: `console.log(await response.text())`. Często zawiera ono szczegóły błędu z serwera.
- **Status Codes**: Bądź rygorystyczny. Jeśli API powinno zwrócić 201 Created, asercja na 200 jest błędem.
