# Testowanie GraphQL (Masterclass)

GraphQL to nowoczesna alternatywa dla REST. Jako Full Stack Tester napotkasz go w projektach opartych na React czy Apollo Client. Testowanie go wymaga innego podejścia, ponieważ wszystkie żądania idą pod ten sam adres URL (zazwyczaj `/graphql`) i niemal zawsze używają metody `POST`.

## 1. Struktura zapytania GraphQL

W Playwright żądanie GraphQL wysyłamy jako obiekt JSON z polem `query` i opcjonalnie `variables`.
```typescript
test('powinien pobrać dane użytkownika przez GraphQL', async ({ request }) => {
  const response = await request.post('/graphql', {
    data: {
      query: `
        query GetUser($id: ID!) {
          user(id: $id) {
            username
            email
          }
        }
      `,
      variables: { id: "1" }
    }
  });

  const body = await response.json();
  expect(body.data.user.username).toBe('jan_nowak');
});
```

## 2. Obsługa błędów (Errors vs Status Codes)

To pułapka na początkujących! W GraphQL, nawet jeśli zapytanie się nie uda, serwer może zwrócić status **HTTP 200 OK**. Błędy znajdują się w polu `errors` wewnątrz odpowiedzi JSON.
```typescript
const body = await response.json();
// Sprawdź czy tablica errors nie istnieje lub jest pusta
expect(body.errors).toBeUndefined();
```

## 3. Testowanie Mutacji (Zmiana stanu)

Mutacje służą do tworzenia, edycji i usuwania danych.
```graphql
mutation CreateProduct($name: String!) {
  createProduct(name: $name) {
    id
  }
}
```

## 4. Perspektywa Ekspercka: Schema Introspection
W profesjonalnych projektach warto zweryfikować, czy tzw. "Introspection" jest wyłączone na produkcji (ze względów bezpieczeństwa), ale włączone na środowisku testowym, abyś mógł automatycznie generować typy dla swoich testów (używając np. `graphql-codegen`).

## Linki
- [Testing GraphQL APIs](https://www.apollographql.com/docs/apollo-server/testing/testing/)
