# Integracja z GitHub Actions (Full Pipeline)

W profesjonalnym zespole testy są uruchamiane przy każdym Pull Requeście. Jeśli "pękną" – deweloper nie może zmergować kodu. Tak budujemy zaufanie do jakości.

## 1. Przykładowy workflow `.github/workflows/playwright.yml`

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: 18
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npx playwright test
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

## 2. Kluczowe elementy workflow

1.  **npm ci**: Używaj `ci` zamiast `install`. Gwarantuje to instalację dokładnie tych samych wersji bibliotek, które masz w pliku `package-lock.json`.
2.  **--with-deps**: Instaluje zależności systemowe Linuksa (np. biblioteki graficzne), bez których Chromium się nie uruchomi.
3.  **Artifacts**: Akcja `upload-artifact` sprawia, że po zakończeniu testów na GitHubie pojawi się przycisk do pobrania raportu HTML.

## 3. Sharding (Skalowanie)

Gdy Twoja suita testowa urośnie do 1000 testów i będzie trwać 2 godziny, musisz użyć shardingu. GitHub Actions pozwala na uruchomienie np. 10 maszyn równolegle, z których każda bierze 10% testów. 
*Wynik*: Testy trwają 12 minut zamiast 120.

## 4. Zarządzanie Sekretami

Nigdy nie commituj haseł!
1. Dodaj hasło w ustawieniach repozytorium: `Settings > Secrets and variables > Actions`.
2. Użyj w pliku YML:
```yaml
env:
  STAGING_PASSWORD: ${{ secrets.STAGING_PASSWORD }}
```

## Perspektywa Ekspercka
Dobry tester dba o koszt CI. Skonfiguruj `cache` dla `node_modules` oraz binariów przeglądarek, aby skrócić czas instalacji z 3 minut do 30 sekund. Pamiętaj: czas dewelopera jest droższy niż prąd serwera!

## Linki
- [GitHub Actions for Playwright](https://playwright.dev/docs/ci#github-actions)
