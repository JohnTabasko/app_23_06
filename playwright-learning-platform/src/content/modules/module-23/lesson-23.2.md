# Identyfikatory korelacji (Full Stack Debugging)

W systemach mikroserwisowych znalezienie przyczyny błędu jest jak szukanie igły w stogu siana. Jeden błąd w UI może wynikać z awarii piątego serwisu w kolejce. Rozwiązaniem jest **Correlation ID**.

## 1. Co to jest Correlation ID?

To unikalny ciąg znaków (np. UUID) generowany przez frontend dla każdego żądania. Ten ID "podróżuje" przez wszystkie serwisy, bazy danych i logi.

## 2. Rola testera

Jako Full Stack Tester powinieneś:
1.  **Wstrzykiwać ID**: Twoje testy automatyczne powinny wysyłać nagłówek `X-Correlation-ID`.
2.  **Logować ID**: Jeśli test padnie, Twój raport powinien wyświetlić ten identyfikator.
3.  **Łączyć kropki**: Mając ID z raportu testowego, idziesz do narzędzi takich jak **Kibana** czy **Grafana Loki**, wklejasz ID i widzisz pełną ścieżkę błędu na backendzie.

## 3. Przykład w Playwright

Możesz automatycznie dodawać nagłówek do każdego żądania:
```typescript
test.beforeEach(async ({ page }) => {
  const correlationId = `test-run-${Date.now()}`;
  await page.setExtraHTTPHeaders({
    'X-Correlation-ID': correlationId
  });
  console.log(`Zaczynam test. Correlation ID: ${correlationId}`);
});
```

## 4. Perspektywa Ekspercka
Umiejętność samodzielnej analizy logów backendowych przy użyciu identyfikatorów korelacji odróżnia "Testera Manualnego" od "Inżyniera QA". Zamiast pisać w zgłoszeniu "nie działa", piszesz "wystąpił błąd 500 w serwisie Płatności, szczegóły w logach pod ID: abc-123". Programiści Cię pokochają!

## Linki
- [Distributed Tracing Concepts](https://opentelemetry.io/docs/concepts/signals/traces/)
- [Microservices Patterns: Correlation ID](https://microservices.io/patterns/observability/correlation-id.html)
