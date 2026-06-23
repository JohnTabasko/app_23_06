# Testy kontraktowe w CI/CD

> Moduł dwudziesty pierwszy dotyczy API jako umowy między zespołami. Testy kontraktowe, OpenAPI, Pact i wersjonowanie pomagają wykrywać zmiany łamiące zanim dotrą do użytkownika lub innego zespołu.

## Jak czytać ten moduł

Czytaj ten moduł jak materiał o odpowiedzialności między dostawcą a konsumentem API. Endpoint nie jest tylko implementacją backendu. Jest obietnicą złożoną innym częściom systemu. Im więcej zespołów i usług, tym ważniejsze staje się zarządzanie kontraktem.

Trzy zasady modułu:

1. **Kontrakt musi być wykonywalny.** Dokumentacja bez walidacji szybko się dezaktualizuje.
2. **Konsument definiuje realną potrzebę.** Pact chroni to, czego faktycznie używa klient API.
3. **Breaking change wymaga procesu.** Niekompatybilna zmiana powinna być wykryta i komunikowana przed wdrożeniem.


## Cel lekcji

Ta lekcja koncentruje się na: **publikacja kontraktów, provider verification, can-i-deploy, blokowanie zmian łamiących i raportowanie driftu kontraktów**. Główne ryzyko: **kontrakty istnieją lokalnie, ale nie blokują wdrożeń, więc niekompatybilna zmiana nadal trafia na środowisko testowe lub produkcję**. Po lekturze powinieneś umieć projektować kontrakty API tak, aby chroniły konsumentów i wspierały bezpieczne wdrożenia.

## Sytuacja przewodnia

frontend publikuje kontrakt do Pact Broker, backend weryfikuje go w pipeline i deployment jest blokowany, jeśli can-i-deploy zwraca błąd

## 1. Kontrakt w pipeline

Test kontraktowy ma wartość dopiero wtedy, gdy jest częścią procesu dostarczania. Lokalny kontrakt bez CI jest tylko ćwiczeniem.

## 2. Publikacja kontraktów

Konsumenci publikują kontrakty z informacją o wersji. Dostawcy pobierają je i weryfikują swoją implementację.

## 3. can-i-deploy

can-i-deploy odpowiada na pytanie, czy konkretna wersja usługi może zostać wdrożona bez łamania znanych konsumentów.

## 4. Drift kontraktów

Drift oznacza rozjazd między dokumentacją, kontraktami, implementacją i realnym użyciem. Raportowanie driftu pomaga utrzymać zaufanie.

## 5. Quality gate

Bramka kontraktowa powinna blokować breaking changes, ale nie powinna blokować bez jasnego raportu, który kontrakt i który konsument zawiódł.

## Przykład referencyjny

```yaml
contract:verify:
  stage: test
  script:
    - npm ci
    - npm run pact:verify
    - npx pact-broker can-i-deploy         --pacticipant orders-api         --version $CI_COMMIT_SHA         --to-environment staging
  artifacts:
    when: always
    paths:
      - pact-results/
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
