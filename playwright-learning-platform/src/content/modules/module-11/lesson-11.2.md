# Integracja z GitLab CI/CD

> Moduł jedenasty przenosi automatyzację z komputera autora do procesu dostarczania oprogramowania. Dopiero w CI/CD testy stają się wspólną bramką jakości, a nie prywatnym skryptem uruchamianym lokalnie.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat feedbacku. Pipeline ma odpowiedzieć szybko i wiarygodnie: czy zmiana jest bezpieczna, co się zepsuło, gdzie są dowody i kto powinien zareagować. Składnia konkretnej platformy jest drugorzędna wobec zasad: powtarzalność, sekrety, artefakty, równoległość i koszt.

Trzy zasady modułu:

1. **CI musi być odtwarzalne.** Każda zależność powinna być jawna.
2. **Artefakty muszą istnieć po awarii.** Czerwony pipeline bez raportu jest prawie bezużyteczny.
3. **Nie każdy test działa zawsze.** Zestaw testów dobieraj do ryzyka i momentu procesu.


## Cel lekcji

Ta lekcja koncentruje się na: **.gitlab-ci.yml, stages, cache, parallel, artifacts, GitLab Pages i pipeline merge requestów**. Główne ryzyko: **GitLab uruchamia długą regresję bez podziału etapów, a raport po awarii znika razem z jobem**. Po lekturze powinieneś umieć zaprojektować pipeline, który daje szybki feedback, publikuje diagnostykę i bezpiecznie obsługuje konfigurację.

## Sytuacja przewodnia

merge request ma uruchamiać lint, typy, smoke Playwright i publikować raport jako artefakt oraz przez GitLab Pages

## 1. Etapy pipeline

Etapy GitLab CI pomagają rozdzielić szybkie walidacje od kosztownych testów E2E. Lint i typy powinny zawieść szybciej niż pełna regresja.

## 2. Obraz Playwright

Oficjalny obraz Playwright zawiera przeglądarki i zależności systemowe. To zmniejsza liczbę problemów instalacyjnych.

## 3. Artifacts

Artifacts w GitLab muszą mieć `when: always`, jeśli mają pomagać przy awarii. Raport potrzebny jest najbardziej wtedy, gdy job jest czerwony.

## 4. Parallel

Równoległość i parallel matrix przyspieszają feedback, ale wymagają danych odpornych na konflikty. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 5. GitLab Pages

GitLab Pages może hostować raport HTML, ale trzeba przemyśleć dostęp, retencję i linkowanie z merge requestów.

## Przykład referencyjny

```yaml
stages:
  - verify
  - e2e

playwright:smoke:
  stage: e2e
  image: mcr.microsoft.com/playwright:v1.61.0-jammy
  script:
    - npm ci
    - npx playwright test --grep @smoke --reporter=line,html,junit
  artifacts:
    when: always
    paths:
      - playwright-report/
      - test-results/
    reports:
      junit: test-results/junit.xml
```

Przykład pokazuje wzorzec pipeline: deterministyczna instalacja, uruchomienie testów, zmienne środowiskowe i publikacja artefaktów zawsze, także po awarii.

## Lista kontrolna

- Czy pipeline używa deterministycznej instalacji zależności?
- Czy przeglądarki i zależności systemowe są jawnie instalowane albo dostarczone przez obraz?
- Czy sekrety są bezpieczne i nie trafiają do logów?
- Czy raporty i trace są publikowane przy awarii?
- Czy zestaw testów pasuje do typu zdarzenia: PR, main, nightly, release?
- Czy koszty i czas wykonania są monitorowane?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
