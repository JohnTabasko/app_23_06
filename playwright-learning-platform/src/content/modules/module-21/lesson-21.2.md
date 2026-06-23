# Testy kontraktowe sterowane przez konsumenta z Pact

> Moduł dwudziesty pierwszy dotyczy API jako umowy między zespołami. Testy kontraktowe, OpenAPI, Pact i wersjonowanie pomagają wykrywać zmiany łamiące zanim dotrą do użytkownika lub innego zespołu.

## Jak czytać ten moduł

Czytaj ten moduł jak materiał o odpowiedzialności między dostawcą a konsumentem API. Endpoint nie jest tylko implementacją backendu. Jest obietnicą złożoną innym częściom systemu. Im więcej zespołów i usług, tym ważniejsze staje się zarządzanie kontraktem.

Trzy zasady modułu:

1. **Kontrakt musi być wykonywalny.** Dokumentacja bez walidacji szybko się dezaktualizuje.
2. **Konsument definiuje realną potrzebę.** Pact chroni to, czego faktycznie używa klient API.
3. **Breaking change wymaga procesu.** Niekompatybilna zmiana powinna być wykryta i komunikowana przed wdrożeniem.


## Cel lekcji

Ta lekcja koncentruje się na: **consumer, provider, Pact Broker, publikacja kontraktów, provider verification i workflow kontraktów między zespołami**. Główne ryzyko: **dostawca API zmienia zachowanie zgodnie z własnymi testami, ale łamie realną potrzebę konkretnego konsumenta**. Po lekturze powinieneś umieć projektować kontrakty API tak, aby chroniły konsumentów i wspierały bezpieczne wdrożenia.

## Sytuacja przewodnia

frontend checkout potrzebuje tylko kilku pól zamówienia, a backend chce zrefaktoryzować model odpowiedzi bez uruchamiania pełnych testów E2E

## 1. Consumer-driven contract testing

W testach kontraktowych sterowanych przez konsumenta to konsument opisuje, czego potrzebuje. Dostawca weryfikuje, czy nadal spełnia tę potrzebę.

## 2. Consumer i provider

Consumer to klient API, np. frontend lub inna usługa. Provider to usługa dostarczająca API. Kontrakt opisuje ich wspólne oczekiwania.

## 3. Pact Broker

Pact Broker przechowuje kontrakty i wyniki weryfikacji. Pozwala sprawdzić, czy konkretna wersja dostawcy może zostać wdrożona.

## 4. Provider verification

Provider verification uruchamia kontrakty konsumentów przeciwko dostawcy. Dzięki temu dostawca wykrywa zmianę łamiącą przed wdrożeniem.

## 5. Granice Pact

Pact nie zastępuje testów funkcjonalnych API ani E2E. Chroni kontrakt komunikacji między usługami. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## Przykład referencyjny

```typescript
import { PactV3, MatchersV3 } from '@pact-foundation/pact';

const provider = new PactV3({ consumer: 'checkout-ui', provider: 'orders-api' });

provider
  .given('order 1001 exists')
  .uponReceiving('request for order details')
  .withRequest({ method: 'GET', path: '/orders/1001' })
  .willRespondWith({
    status: 200,
    headers: { 'content-type': 'application/json' },
    body: {
      id: '1001',
      status: MatchersV3.regex('PAID', 'NEW|PAID|CANCELLED'),
      total: MatchersV3.decimal(199.99),
    },
  });
```

Przykład pokazuje, że kontrakt powinien być zapisany w formie możliwej do weryfikacji. Sam opis w dokumentacji nie wystarcza, jeśli pipeline nie potrafi wykryć rozjazdu z implementacją.

## Lista kontrolna

- Czy wiadomo, kto jest konsumentem API?
- Czy kontrakt opisuje sukces i błędy?
- Czy zmiana jest kompatybilna wstecz?
- Czy kontrakt jest publikowany i weryfikowany w CI?
- Czy breaking change blokuje wdrożenie lub wymaga procesu deprecacji?
- Czy raport wskazuje, który konsument jest dotknięty zmianą?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
