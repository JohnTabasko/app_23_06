# Analityka testów i metryki

> Moduł dziesiąty zamienia wyniki testów w informację. Testy nie są uruchamiane po to, aby wygenerować pliki, lecz po to, aby zespół mógł podjąć decyzję: naprawiamy, wydajemy, analizujemy, cofamy zmianę albo stabilizujemy środowisko.

## Jak czytać ten moduł

Czytaj ten moduł z perspektywy odbiorcy raportu. Innych danych potrzebuje autor testu, innych programista naprawiający błąd, innych lider QA, a jeszcze innych osoba decydująca o wydaniu. Dobre raportowanie dostarcza właściwy poziom szczegółowości właściwej osobie.

Trzy zasady modułu:

1. **Raport ma prowadzić do decyzji.** Jeśli raport nie zmienia działania zespołu, jest tylko archiwum.
2. **Artefakty muszą być dostępne po awarii.** Najbardziej potrzebujesz raportu wtedy, gdy testy nie przeszły.
3. **Metryki wymagają interpretacji.** Liczba testów nie jest miarą jakości. Trendy i ryzyko są ważniejsze.


## Cel lekcji

Ta lekcja koncentruje się na: **zbieranie metryk, pass rate, flaky rate, p95 czasu trwania, Grafana, analiza trendów i kondycja pakietu testów**. Główne ryzyko: **zespół ocenia jakość po liczbie testów albo pojedynczym zielonym przebiegu, ignorując trendy niestabilności i wydłużający się feedback**. Po lekturze powinieneś umieć zaprojektować raportowanie tak, aby wspierało diagnozę i decyzje, a nie tylko przechowywało wynik.

## Sytuacja przewodnia

pakiet regresji rośnie z 20 do 600 testów i zespół chce wiedzieć, które obszary są najwolniejsze oraz najbardziej niestabilne

## 1. Metryki jako trend

Pojedynczy wynik mówi mało. Trend czasu trwania, odsetka awarii i ponowień pokazuje kondycję pakietu testów.

## 2. Pass rate

Pass rate jest użyteczny, ale może ukrywać flaky testy, jeśli test przechodzi po retry. Dlatego mierz także ponowienia.

## 3. Flaky rate

Flaky rate pokazuje, ile testów wymaga ponowienia albo daje zmienne wyniki. To jedna z najważniejszych metryk zaufania.

## 4. P95 czasu trwania

Średni czas testu ukrywa ogon rozkładu. P95 pomaga znaleźć wolne scenariusze i wąskie gardła pipeline.

## 5. Dashboard jakości

Grafana lub inne narzędzie powinno pokazywać trendy według modułu, projektu, przeglądarki, środowiska i właściciela.

## Przykład referencyjny

```typescript
type TestMetric = {
  testId: string;
  status: 'passed' | 'failed' | 'flaky' | 'skipped';
  durationMs: number;
  project: string;
  module: string;
  commitSha: string;
};

function classify(status: string, retry: number): TestMetric['status'] {
  if (status === 'passed' && retry > 0) return 'flaky';
  if (status === 'passed') return 'passed';
  if (status === 'skipped') return 'skipped';
  return 'failed';
}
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
