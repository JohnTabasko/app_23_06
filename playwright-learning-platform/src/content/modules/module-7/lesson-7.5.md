# Organizacja i utrzymanie danych testowych

> Moduł siódmy dotyczy jednego z najczęstszych źródeł niestabilności automatyzacji: danych testowych. Test może mieć idealne lokatory i asercje, ale jeśli opiera się na przypadkowym stanie środowiska, nie będzie wiarygodny.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik projektowania stanu. Dane nie są dodatkiem do testu; są częścią scenariusza. Każdy test ma stan początkowy, dane wejściowe i oczekiwany stan końcowy. Im bardziej jawnie je opiszesz, tym łatwiej utrzymać automatyzację.

Trzy zasady modułu:

1. **Dane muszą być deterministyczne.** Nawet jeśli są generowane, muszą dać się odtworzyć.
2. **Dane muszą być izolowane.** Równoległe testy nie mogą walczyć o ten sam rekord, konto lub koszyk.
3. **Dane muszą być bezpieczne.** Sekrety i prawdziwe dane osobowe nie należą do repozytorium testowego.


## Cel lekcji

Ta lekcja koncentruje się na: **struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi**. Główne ryzyko: **dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane**. Po lekturze powinieneś umieć dobrać strategię danych do poziomu testu, ryzyka i kosztu utrzymania.

## Sytuacja przewodnia

po roku projekt ma setki fixture JSON, wiele builderów i kilka środowisk, a usunięcie jednego pola psuje losowe testy

## 1. Dane mają właściciela

Dane testowe powinny mieć jasną odpowiedzialność. Kto utrzymuje seed? Kto aktualizuje schemat? Kto usuwa stare dane? Bez właściciela dane gniją.

## 2. Struktura folderów

Oddziel dane referencyjne, buildery, generatory, fixture JSON i setup środowiska. Jeden folder `data` bez zasad szybko staje się śmietnikiem.

## 3. Dane wrażliwe

Nie trzymaj prawdziwych danych osobowych ani sekretów w repozytorium. Używaj danych syntetycznych, anonimizacji i sekretów platformy CI.

## 4. Walidacja schematów

Fixture JSON powinny być walidowane. Schemat wykrywa brak pola wcześniej niż test UI, który padnie dopiero kilka kroków później.

## 5. Refaktoryzacja danych

Dane testowe wymagają refaktoryzacji jak kod. Usuwaj nieużywane fixture, łącz duplikaty i dokumentuj warianty domenowe.

## Przykład referencyjny

```typescript
import { z } from 'zod';

const UserFixtureSchema = z.object({
  email: z.string().email(),
  role: z.enum(['customer', 'admin']),
  active: z.boolean(),
});

export function parseUserFixture(input: unknown) {
  return UserFixtureSchema.parse(input);
}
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

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 2: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 9: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 10: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 17: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 18: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 25: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 26: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 33: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 34: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 41: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 42: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 49: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 50: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 57: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 58: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 65: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 66: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 73: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 74: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 81: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 82: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 89: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 90: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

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

Weź test związany z tematem „Organizacja i utrzymanie danych testowych”. Wypisz wszystkie dane, od których zależy. Następnie oznacz je jako statyczne, generowane, tworzone przez API, tworzone przez bazę albo ręczne. Ręczne zależności usuń jako pierwsze.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 97: Model danych

Dla tematu „Organizacja i utrzymanie danych testowych” zacznij od modelu danych: struktura folderów, nazewnictwo, dane wrażliwe, walidacja schematów JSON, refaktoryzacja i zarządzanie danymi testowymi. Narysuj, jakie encje są potrzebne, kto je tworzy, kto je modyfikuje i co musi istnieć po zakończeniu testu.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 98: Ryzyko danych

Ryzyko tej lekcji brzmi: dane testowe rozrastają się bez właściciela, zawierają sekrety albo prawdziwe dane osobowe i nikt nie wie, które pliki są używane. To ryzyko jest często niewidoczne, dopóki testy nie zaczną działać równolegle albo dopóki środowisko nie zostanie wyczyszczone.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.

## Warsztat 99: Izolacja

Izolacja może oznaczać unikalne identyfikatory, osobne konta, osobne tenanty, transakcje, cleanup albo środowisko per branch. Nie ma jednej strategii dla wszystkich projektów.

Dane testowe są częścią architektury jakości. Gdy są zaprojektowane dobrze, testy są krótsze, stabilniejsze i łatwiejsze do diagnozy. Gdy są przypadkowe, nawet najlepszy kod Playwright będzie zawodny.
