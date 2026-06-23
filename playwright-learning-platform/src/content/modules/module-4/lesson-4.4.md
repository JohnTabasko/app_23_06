# Przechwytywanie i modyfikacja sieci (Mocking)

To najbardziej zaawansowany temat w automatyzacji webowej. Pozwala on na całkowite odcięcie się od backendu lub testowanie sytuacji ekstremalnych (np. błąd 500), których trudno doczekać się w prawdziwej aplikacji.

## 1. page.route() — Mózg operacji

Metoda `page.route` pozwala przechwycić każde zapytanie wychodzące z przeglądarki.

### Przykład: Mockowanie danych (Udawanie backendu)
Zamiast czekać na prawdziwe API, możemy zwrócić własny JSON:
```typescript
await page.route('**/api/v1/products', async route => {
  const mockJson = [{ id: 1, name: 'Sztuczny Produkt' }];
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(mockJson)
  });
});

await page.goto('/products');
// UI wyświetli "Sztuczny Produkt" niezależnie od tego, co jest w bazie!
```

## 2. Testowanie błędów (Negative Testing)

Jak sprawdzić, czy aplikacja wyświetla ładny komunikat, gdy serwer padnie? 
```typescript
await page.route('**/api/login', route => route.abort('failed'));
await page.getByRole('button', { name: 'Zaloguj' }).click();
await expect(page.getByText('Błąd połączenia')).toBeVisible();
```

## 3. Optymalizacja testów: Blokowanie zasobów

Jeśli Twoje testy są wolne, bo strona ładuje ciężkie obrazy, czcionki lub analitykę (Google Analytics, Facebook Pixel), zablokuj je:
```typescript
await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
await page.route('**/google-analytics.com/**', route => route.abort());
```
Twoje testy przyspieszą o 30-50%!

## 4. Modyfikowanie żądań w locie (Intercept & Modify)

Możesz przechwycić żądanie, zmienić w nim nagłówki lub parametry i puścić je dalej do prawdziwego serwera:
```typescript
await page.route('**/*', async route => {
  const headers = { ...route.request().headers(), 'x-test-header': 'playwright' };
  await route.continue({ headers });
});
```

## Perspektywa Ekspercka: Kiedy Mockować?
- **TAK**: Gdy backend jeszcze nie istnieje. Gdy chcesz przetestować błąd 500, 403, 429 (rate limiting). Gdy testujesz czysty frontend.
- **NIE**: W testach typu E2E (End-to-End), które mają potwierdzić, że cały system (razem z prawdziwą bazą i serwerem) działa poprawnie.

## Linki
- [Network Mocking](https://playwright.dev/docs/network)
