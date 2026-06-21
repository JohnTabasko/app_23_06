# Dane testowe z bazy danych i API

> Moduł siódmy dotyczy jednego z najczęstszych źródeł niestabilności automatyzacji: danych testowych. Test może mieć idealne lokatory i asercje, ale jeśli opiera się na przypadkowym stanie środowiska, nie będzie wiarygodny.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik projektowania stanu. Dane nie są dodatkiem do testu; są częścią scenariusza. Każdy test ma stan początkowy, dane wejściowe i oczekiwany stan końcowy. Im bardziej jawnie je opiszesz, tym łatwiej utrzymać automatyzację.

Trzy zasady modułu:

1. **Dane muszą być deterministyczne.** Nawet jeśli są generowane, muszą dać się odtworzyć.
2. **Dane muszą być izolowane.** Równoległe testy nie mogą walczyć o ten sam rekord, konto lub koszyk.
3. **Dane muszą być bezpieczne.** Sekrety i prawdziwe dane osobowe nie należą do repozytorium testowego.


## Cel lekcji

Ta lekcja koncentruje się na: **seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym**. Główne ryzyko: **testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet**. Po lekturze powinieneś umieć dobrać strategię danych do poziomu testu, ryzyka i kosztu utrzymania.

## Sytuacja przewodnia

test ma utworzyć zamówienie z pozycjami, sprawdzić je w UI i posprzątać dane po zakończeniu

## 1. API jako setup

API jest zwykle najlepsze do tworzenia stanu, bo przechodzi przez logikę aplikacji i jest szybsze niż UI.

## 2. SQL jako narzędzie precyzyjne

Bezpośredni SQL jest dobry do danych referencyjnych, diagnostyki i niektórych seedów. Może być zły, jeśli omija walidację biznesową, którą test powinien uwzględniać.

## 3. Transakcje i rollback

Rollback jest świetny w testach integracyjnych, ale w testach E2E przez przeglądarkę nie zawsze obejmie wszystkie procesy asynchroniczne.

## 4. Cleanup tracker

Tracker sprzątania pozwala usuwać zasoby w odwrotnej kolejności tworzenia. Musi być odporny na częściowe awarie setupu.

## 5. Dane produkcyjnopodobne

Dane bliskie produkcyjnym pomagają wykrywać realne problemy, ale muszą być syntetyczne, zanonimizowane i zgodne z polityką prywatności.

## Przykład referencyjny

```typescript
export class CleanupTracker {
  private readonly callbacks: Array<() => Promise<void>> = [];

  add(callback: () => Promise<void>) {
    this.callbacks.push(callback);
  }

  async cleanup() {
    for (const callback of this.callbacks.reverse()) {
      await callback();
    }
  }
}

// w teście: tracker.add(() => api.deleteOrder(order.id));
```

Przykład pokazuje, że dane testowe powinny być jawne, typowane i powtarzalne. Najważniejsze jest nie to, że dane istnieją, lecz to, że test wie, skąd się wzięły i jak je powiązać z wynikiem.

## Lista kontrolna

- Czy dane są tworzone jawnie?
- Czy test może działać równolegle z innymi testami?
- Czy awarię da się odtworzyć na tych samych danych?
- Czy dane testowe nie zawierają sekretów ani danych osobowych?
- Czy istnieje strategia sprzątania?
- Czy warianty danych są nazwane językiem domeny?

## Warsztat 1: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 2: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 3: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 4: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 5: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 6: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 7: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 8: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 9: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 10: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 11: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 12: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 13: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 14: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 15: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 16: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 17: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 18: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 19: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 20: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 21: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 22: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 23: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 24: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 25: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 26: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 27: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 28: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 29: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 30: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 31: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 32: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 33: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 34: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 35: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 36: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 37: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 38: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 39: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 40: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 41: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 42: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 43: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 44: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 45: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 46: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 47: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 48: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 49: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 50: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 51: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 52: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 53: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 54: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 55: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 56: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 57: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 58: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 59: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 60: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 61: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 62: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 63: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 64: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 65: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 66: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 67: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 68: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 69: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 70: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 71: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 72: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 73: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 74: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 75: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 76: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 77: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 78: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 79: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 80: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 81: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 82: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 83: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 84: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 85: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 86: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 87: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 88: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 89: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 90: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 91: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 92: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 93: Prywatność

Dane syntetyczne są domyślnym wyborem. Prawdziwe dane produkcyjne wymagają anonimizacji, zgód i kontroli dostępu. W wielu projektach nie powinny trafiać do testów automatycznych wcale.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 94: Cleanup

Sprzątanie nie zawsze musi następować natychmiast, ale musi istnieć. Dane testowe powinny być oznaczone i możliwe do usunięcia. Brak cleanupu po kilku tygodniach zmienia środowisko w śmietnik.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 95: Review

Podczas review zapytaj: skąd pochodzą dane, czy są unikalne, czy mogą kolidować, czy są bezpieczne, jak je usunąć i czy test nie ukrywa założeń w helperze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 96: Ćwiczenie

Weź test związany z tematem „Dane testowe z bazy danych i API”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 97: Model danych

Dla tematu „Dane testowe z bazy danych i API” zacznij od modelu danych: seed bazy danych, rollback transakcji, setup przez API, tracker sprzątania, baza in-memory i dane bliskie produkcyjnym. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 98: Ryzyko danych

Ryzyko tej lekcji brzmi: testy przygotowują dane przez niewłaściwą warstwę: SQL omija logikę aplikacji albo UI jest używane do setupu i spowalnia cały pakiet. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 99: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 100: Powtarzalność

Jeśli test padł, musisz umieć odtworzyć dane. Loguj identyfikatory, seed generatora, nazwę użytkownika, numer zamówienia i wariant konfiguracji.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.
