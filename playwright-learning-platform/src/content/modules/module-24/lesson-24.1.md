# Testy wydajnościowe i obciążeniowe (Load Testing)

Full Stack Tester wie, że aplikacja, która działa dla 1 użytkownika, może paść dla 1000. Playwright nie służy do testów obciążeniowych, ale standardem rynkowym w tym obszarze jest **k6** (również oparty na JavaScript/TypeScript).

## 1. Dlaczego Playwright to za mało?

Playwright uruchamia prawdziwą przeglądarkę, która zużywa ogromne ilości RAM (~100MB na instancję). Symulacja 1000 użytkowników wymagałaby potężnego serwera. Narzędzia takie jak **k6** symulują ruch na poziomie protokołu HTTP, co pozwala na generowanie tysięcy żądań z jednego laptopa.

## 2. Podstawy k6

Skrypt k6 wygląda bardzo podobnie do testu Playwright:
```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10, // Virtual Users
  duration: '30s', // Czas trwania
};

export default function () {
  const res = http.get('https://test-api.com/products');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
```

## 3. Metryki, które musisz znać

- **VUs (Virtual Users)**: Liczba jednocześnie działających instancji testu.
- **RPS (Requests Per Second)**: Przepustowość systemu.
- **Latency (p95 / p99)**: Czas odpowiedzi dla 95% lub 99% użytkowników. (Średnia jest oszukańcza!).
- **Error Rate**: Procent nieudanych żądań.

## 4. Perspektywa Ekspercka: Budżety wydajnościowe
Zintegruj k6 z CI/CD. Jeśli średni czas odpowiedzi API wzrośnie o więcej niż 10% w porównaniu do poprzedniego tygodnia – oznacz test jako nieudany. To pozwoli Ci wykryć regresję wydajnościową zanim trafi na produkcję.

## Linki
- [k6 Documentation](https://k6.io/docs/)
- [Performance Testing vs. Load Testing](https://www.blazemeter.com/blog/performance-testing-vs-load-testing-vs-stress-testing)
