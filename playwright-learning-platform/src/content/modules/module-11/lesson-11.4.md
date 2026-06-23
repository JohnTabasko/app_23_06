# Azure DevOps i inne platformy CI/CD

> Moduł jedenasty przenosi automatyzację z komputera autora do procesu dostarczania oprogramowania. Dopiero w CI/CD testy stają się wspólną bramką jakości, a nie prywatnym skryptem uruchamianym lokalnie.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat feedbacku. Pipeline ma odpowiedzieć szybko i wiarygodnie: czy zmiana jest bezpieczna, co się zepsuło, gdzie są dowody i kto powinien zareagować. Składnia konkretnej platformy jest drugorzędna wobec zasad: powtarzalność, sekrety, artefakty, równoległość i koszt.

Trzy zasady modułu:

1. **CI musi być odtwarzalne.** Każda zależność powinna być jawna.
2. **Artefakty muszą istnieć po awarii.** Czerwony pipeline bez raportu jest prawie bezużyteczny.
3. **Nie każdy test działa zawsze.** Zestaw testów dobieraj do ryzyka i momentu procesu.


## Cel lekcji

Ta lekcja koncentruje się na: **Azure Pipelines, CircleCI, Bitbucket, testowanie w chmurze, BrowserStack/Sauce Labs, matrix i cross-browser cloud**. Główne ryzyko: **zespół przenosi pipeline między platformami przez kopiowanie składni, zamiast rozumieć wspólne zasady CI/CD**. Po lekturze powinieneś umieć zaprojektować pipeline, który daje szybki feedback, publikuje diagnostykę i bezpiecznie obsługuje konfigurację.

## Sytuacja przewodnia

firma używa Azure DevOps, ale część testów wieloprzeglądarkowych ma działać w BrowserStack

## 1. Zasady ponad składnią

GitHub Actions, GitLab, Jenkins, Azure i CircleCI różnią się składnią, ale problemy są te same: instalacja, cache, sekrety, artefakty, równoległość i raporty.

## 2. Azure Pipelines

Azure Pipelines dobrze integruje się z ekosystemem Microsoft i ma własny model zadań, zmiennych oraz artefaktów.

## 3. CircleCI i Bitbucket

Inne platformy mają własne mechanizmy cache i artefaktów. Nie kopiuj pipeline bez zrozumienia warunków uruchamiania.

## 4. Chmura przeglądarek

BrowserStack i Sauce Labs pomagają testować konfiguracje niedostępne lokalnie, ale zwiększają koszt, czas i zależność od usługi zewnętrznej.

## 5. Cross-browser cloud

Testy w chmurze powinny być wybrane według ryzyka. Nie każdy test musi działać na każdej przeglądarce i urządzeniu.

## Przykład referencyjny

```yaml
trigger:
  - main

pool:
  vmImage: ubuntu-latest

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '22.x'
  - script: npm ci
  - script: npx playwright install --with-deps
  - script: npx playwright test --reporter=line,junit,html
    env:
      BASE_URL: $(BASE_URL)
  - publish: playwright-report
    artifact: playwright-report
    condition: always()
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
