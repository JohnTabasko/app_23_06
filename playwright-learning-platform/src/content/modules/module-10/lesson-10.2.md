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

## Warsztat 1: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 2: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 3: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 4: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 5: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 6: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 7: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 8: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 9: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 10: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 11: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 12: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 13: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 14: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 15: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 16: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 17: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 18: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 19: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 20: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 21: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 22: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 23: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 24: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 25: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 26: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 27: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 28: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 29: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 30: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 31: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 32: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 33: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 34: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 35: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 36: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 37: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 38: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 39: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 40: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 41: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 42: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 43: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 44: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 45: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 46: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 47: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 48: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 49: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 50: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 51: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 52: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 53: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 54: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 55: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 56: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 57: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 58: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 59: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 60: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 61: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 62: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 63: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 64: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 65: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 66: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 67: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 68: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 69: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 70: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 71: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 72: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 73: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 74: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 75: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 76: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 77: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 78: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 79: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 80: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 81: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 82: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 83: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 84: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 85: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 86: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 87: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 88: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 89: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 90: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 91: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 92: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 93: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 94: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 95: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 96: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 97: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 98: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 99: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 100: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 101: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 102: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 103: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 104: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 105: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 106: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 107: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 108: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 109: Quality gate

Quality gate powinien być prosty i uzasadniony. Jeśli blokuje wydanie, zespół musi rozumieć dlaczego. Jeśli niczego nie blokuje, nie jest bramką jakości.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 110: Alerty

Alert powinien mieć próg, właściciela i link do raportu. Alert wysłany do wszystkich bez kontekstu szybko stanie się ignorowanym hałasem.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 111: Utrzymanie raportowania

Raportowanie też wymaga utrzymania. Zmieniają się moduły, tagi, właściciele, formaty i narzędzia CI. Przeglądaj raporty tak samo jak testy.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 112: Ćwiczenie

Weź raport z przebiegu testów i przygotuj trzy wersje: techniczną dla programisty, syntetyczną dla lidera QA i decyzyjną dla product ownera. Każda powinna odpowiadać na inne pytanie.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 113: Odbiorca raportu

Dla tematu „Niestandardowe reportery” najpierw określ odbiorcę. Obszar lekcji to interfejs custom reporter, webhook Slack/Teams, wyjście CSV/JSON/Markdown i integracje wewnętrzne. Ten sam wynik trzeba inaczej pokazać autorowi testu, programiście, liderowi QA i osobie decydującej o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 114: Ryzyko raportowania

Ryzyko tej lekcji brzmi: zespół buduje własny reporter bez jasnego celu, a potem utrzymuje kosztowną integrację, która dubluje funkcje wbudowane. Zły raport może ukryć problem albo zalać zespół szumem. Raport dobry skraca czas od awarii do decyzji.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 115: Artefakty

Trace, screenshot, wideo, JUnit, JSON, HTML, logi konsoli i odpowiedzi API mają różne zastosowania. Nie chodzi o zbieranie wszystkiego, lecz o dobranie artefaktów do typu awarii.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.

## Warsztat 116: Metryki

Metryka bez interpretacji jest liczbą. Pass rate, flaky rate, P95 czasu trwania i liczba retry powinny prowadzić do działań: stabilizacji testu, refaktoryzacji, zmiany pipeline albo decyzji o wydaniu.

Dobre raportowanie jest częścią systemu jakości. Nie kończy testów, lecz rozpoczyna właściwą rozmowę o ryzyku, odpowiedzialności i następnych działaniach.
