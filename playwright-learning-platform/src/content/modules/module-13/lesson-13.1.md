# Optymalizacja wydajności testów

W dużych projektach czas trwania testów to pieniądz. Jeśli suita trwa 40 minut, programiści przestaną ją uruchamiać. Jako Full Stack Tester musisz dbać o szybkość i efektywność wykonania.

## 1. Równoległość (Parallelism)

Playwright natywnie wspiera uruchamianie testów w wielu procesach (Workers).
- **Lokalnie**: `workers: process.env.CI ? 2 : undefined` (wykorzystaj wszystkie rdzenie procesora).
- **Fully Parallel**: Włącz `fullyParallel: true`, aby testy wewnątrz jednego pliku również działały równolegle.

## 2. Blokowanie zbędnych zasobów (Resource Blocking)

Aplikacja często pobiera dane, których nie potrzebujesz do testu funkcjonalnego:
- Obrazy (.jpg, .png)
- Czcionki
- Skrypty analityczne (Google Analytics, GTM)
- Filmy i reklamy

Użyj `page.route()`, aby je zablokować i zaoszczędzić 30-50% transferu i czasu renderowania.

## 3. Reuse State (Omijanie logowania)

Używaj `storageState`, aby logować się tylko raz na całą suitę (lub raz na dany typ użytkownika). Logowanie przez formularz UI w każdym teście to najczęstszy "zabójca wydajności".

## 4. Strategia Tracingu i Video

Zapisywanie wideo i śladów (Trace) zużywa procesor i miejsce na dysku.
- **ŹLE**: `trace: 'on'` (zawsze).
- **DOBRZE**: `trace: 'on-first-retry'` lub `'retain-on-failure'`. Dzięki temu zasoby są zużywane tylko wtedy, gdy test faktycznie sprawia problem.

## 5. Sharding (Dzielenie suity)

W środowisku CI (np. GitHub Actions) możesz podzielić testy na wiele maszyn:
`npx playwright test --shard=1/4`
`npx playwright test --shard=2/4` ...
Każdy shard wykonuje tylko swoją część testów równolegle z pozostałymi.

## Perspektywa Ekspercka
Wydajność testów to nie tylko ich szybkość. To także ich **stabilność**. Test, który przechodzi w 5 sekund, ale wywala się co trzeci raz, jest gorszy niż taki, który trwa 10 sekund, ale jest w 100% pewny.

## Linki
- [Playwright Performance Tips](https://playwright.dev/docs/test-parallel)
