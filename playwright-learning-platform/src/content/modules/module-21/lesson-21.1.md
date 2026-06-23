# OpenAPI jako kontrakt

> Moduł dwudziesty pierwszy dotyczy API jako umowy między zespołami. Testy kontraktowe, OpenAPI, Pact i wersjonowanie pomagają wykrywać zmiany łamiące zanim dotrą do użytkownika lub innego zespołu.

## Jak czytać ten moduł

Czytaj ten moduł jak materiał o odpowiedzialności między dostawcą a konsumentem API. Endpoint nie jest tylko implementacją backendu. Jest obietnicą złożoną innym częściom systemu. Im więcej zespołów i usług, tym ważniejsze staje się zarządzanie kontraktem.

Trzy zasady modułu:

1. **Kontrakt musi być wykonywalny.** Dokumentacja bez walidacji szybko się dezaktualizuje.
2. **Konsument definiuje realną potrzebę.** Pact chroni to, czego faktycznie używa klient API.
3. **Breaking change wymaga procesu.** Niekompatybilna zmiana powinna być wykryta i komunikowana przed wdrożeniem.


## Cel lekcji

Ta lekcja koncentruje się na: **specyfikacja OpenAPI jako wykonywalna umowa API: schematy, przykłady, walidacja, lintowanie i dokumentowanie scenariuszy błędów**. Główne ryzyko: **dokumentacja API rozjeżdża się z implementacją, a konsumenci dowiadują się o zmianie dopiero po awarii frontendu albo integracji zewnętrznej**. Po lekturze powinieneś umieć projektować kontrakty API tak, aby chroniły konsumentów i wspierały bezpieczne wdrożenia.

## Sytuacja przewodnia

frontend zamówień oczekuje pola total jako number i statusu PAID, ale backend po zmianie zaczyna zwracać total jako string oraz nowy nieopisany status

## 1. OpenAPI jako źródło prawdy

OpenAPI powinno być traktowane jak kontrakt, nie jak dokumentacja tworzona po fakcie. Jeśli specyfikacja i implementacja mówią co innego, konsumenci nie wiedzą, czemu ufać.

## 2. Schematy żądań i odpowiedzi

Schemat powinien opisywać wymagane pola, typy, enumy, formaty, błędy i przykłady. Im dokładniejszy schemat, tym szybciej wykryjesz niekompatybilną zmianę.

## 3. Scenariusze błędów

Kontrakt obejmuje nie tylko 200 OK. Błędy 400, 401, 403, 404, 409 i 422 powinny mieć opisany format odpowiedzi.

## 4. Lintowanie specyfikacji

Lint OpenAPI pomaga utrzymać spójne nazewnictwo, opisy, formaty i wymagane pola. To pierwszy quality gate kontraktu.

## 5. Walidacja implementacji

Specyfikację można porównać z prawdziwą odpowiedzią API w pipeline. Dzięki temu dokumentacja staje się wykonywalna.

## Przykład referencyjny

```yaml
openapi: 3.1.0
info:
  title: Orders API
  version: 1.0.0
paths:
  /orders/{orderId}:
    get:
      parameters:
        - name: orderId
          in: path
          required: true
          schema: { type: string }
      responses:
        '200':
          description: Order details
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Order'
        '404':
          description: Order not found
components:
  schemas:
    Order:
      type: object
      required: [id, status, total]
      properties:
        id: { type: string }
        status: { enum: [NEW, PAID, CANCELLED] }
        total: { type: number }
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
