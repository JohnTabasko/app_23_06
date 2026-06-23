# Raportowanie wbudowane

> Moduł dziesiąty zamienia wyniki testów w informację. Testy nie są uruchamiane po to, aby wygenerować pliki, lecz po to, aby zespół mógł podjąć decyzję: naprawiamy, wydajemy, analizujemy, cofamy zmianę albo stabilizujemy środowisko.

## Jak czytać ten moduł

Czytaj ten moduł z perspektywy odbiorcy raportu. Innych danych potrzebuje autor testu, innych programista naprawiający błąd, innych lider QA, a jeszcze innych osoba decydująca o wydaniu. Dobre raportowanie dostarcza właściwy poziom szczegółowości właściwej osobie.

Trzy zasady modułu:

1. **Raport ma prowadzić do decyzji.** Jeśli raport nie zmienia działania zespołu, jest tylko archiwum.
2. **Artefakty muszą być dostępne po awarii.** Najbardziej potrzebujesz raportu wtedy, gdy testy nie przeszły.
3. **Metryki wymagają interpretacji.** Liczba testów nie jest miarą jakości. Trendy i ryzyko są ważniejsze.


## Cel lekcji

Ta lekcja koncentruje się na: **reportery HTML, JSON, JUnit, GitHub, list, dot, line, blob oraz załączniki testInfo**. Główne ryzyko: **po awarii CI zespół widzi tylko czerwony status, bez informacji potrzebnych do diagnozy i decyzji o wydaniu**. Po lekturze powinieneś umieć zaprojektować raportowanie tak, aby wspierało diagnozę i decyzje, a nie tylko przechowywało wynik.

## Sytuacja przewodnia

pipeline pull request uruchamia testy Playwright i musi opublikować raport dla programisty oraz plik JUnit dla systemu CI

## 1. Raport jako narzędzie diagnozy

Raport nie jest ozdobą po teście. Jest podstawowym narzędziem odpowiedzi na pytania: co zawiodło, gdzie, w jakim środowisku i z jakimi dowodami.

## 2. HTML

Raport HTML jest najlepszy dla człowieka. Pozwala przeglądać testy, błędy, kroki, załączniki i ślady wykonania.

## 3. JUnit i JSON

JUnit jest formatem dla CI, a JSON dla dalszej analityki. Te formaty są mniej wygodne dla człowieka, ale ważne dla integracji.

## 4. Reportery konsolowe

List, line i dot pomagają lokalnie oraz w logach CI. Wybór zależy od tego, czy chcesz szczegółowość, czy zwięzłość.

## 5. Załączniki

Załączniki przez `testInfo.attach` pozwalają dodać odpowiedź API, identyfikator korelacji, dane testowe albo własny plik diagnostyczny.

## Przykład referencyjny

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
```

Przykład pokazuje, że raportowanie powinno być projektowane z myślą o odbiorcy. Format i szczegółowość zależą od pytania, na które raport ma odpowiedzieć.

## Lista kontrolna

- Kto jest odbiorcą raportu?
- Jaką decyzję ma wspierać raport?
- Czy raport zawiera linki do artefaktów?
- Czy awarie są klasyfikowane?
- Czy flaky testy są widoczne jako osobny sygnał?
- Czy metryki pokazują trend, a nie tylko pojedynczy przebieg?


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.
