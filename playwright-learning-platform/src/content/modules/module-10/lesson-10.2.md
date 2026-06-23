# Niestandardowe reportery

> Moduł dziesiąty zamienia wyniki testów w informację. Testy nie są uruchamiane po to, aby wygenerować pliki, lecz po to, aby zespół mógł podjąć decyzję: naprawiamy, wydajemy, analizujemy, cofamy zmianę albo stabilizujemy środowisko.

## Jak czytać ten moduł

Czytaj ten moduł z perspektywy odbiorcy raportu. Innych danych potrzebuje autor testu, innych programista naprawiający błąd, innych lider QA, a jeszcze innych osoba decydująca o wydaniu. Dobre raportowanie dostarcza właściwy poziom szczegółowości właściwej osobie.

Trzy zasady modułu:

1. **Raport ma prowadzić do decyzji.** Jeśli raport nie zmienia działania zespołu, jest tylko archiwum.
2. **Artefakty muszą być dostępne po awarii.** Najbardziej potrzebujesz raportu wtedy, gdy testy nie przeszły.
3. **Metryki wymagają interpretacji.** Liczba testów nie jest miarą jakości. Trendy i ryzyko są ważniejsze.


## Cel lekcji

Ta lekcja koncentruje się na: **interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne**. Główne ryzyko: **zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane**. Po lekturze powinieneś umieć zaprojektować raportowanie tak, aby wspierało diagnozę i decyzje, a nie tylko przechowywało wynik.

## Sytuacja przewodnia

organizacja chce wysyłać po regresji krótkie podsumowanie do Slacka i zapisywać metryki do wewnętrznej bazy jakości

## 1. Kiedy pisać własny reporter

Własny reporter ma sens, gdy istnieje konkretna potrzeba integracji, której nie pokrywają HTML, JSON, JUnit ani narzędzia zewnętrzne.

## 2. Interfejs reportera

Reporter reaguje na zdarzenia runnera: początek testu, koniec testu, błąd, koniec przebiegu. Nie powinien zmieniać logiki testów.

## 3. Slack i Teams

Powiadomienie powinno być krótkie i zawierać link do raportu. Wysyłanie pełnych logów do komunikatora tworzy szum.

## 4. Formaty własne

CSV, JSON i Markdown są przydatne dla różnych odbiorców. Format powinien wynikać z tego, kto i jak będzie czytał dane.

## 5. Koszt utrzymania

Reporter jest kodem produkcyjnym. Trzeba go testować, wersjonować i utrzymywać przy zmianach Playwrighta oraz narzędzi integracyjnych.

## Przykład referencyjny

```typescript
import type { Reporter, FullResult } from '@playwright/test/reporter';

class SummaryReporter implements Reporter {
  async onEnd(result: FullResult) {
    const summary = {
      status: result.status,
      startedAt: new Date().toISOString(),
    };
    console.log('[quality-summary]', JSON.stringify(summary));
  }
}

export default SummaryReporter;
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
