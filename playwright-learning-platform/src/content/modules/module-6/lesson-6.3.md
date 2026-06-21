# Wzorzec komponentu

> Moduł szósty porządkuje architekturę kodu testowego. Wcześniejsze moduły uczyły, jak sterować przeglądarką i jak potwierdzać rezultat. Teraz pytanie brzmi: jak zorganizować ten kod, aby był czytelny, rozszerzalny i możliwy do utrzymania przez zespół.

## Jak czytać ten moduł

Nie traktuj wzorca obiektu strony jako obowiązkowego rytuału. POM jest narzędziem do zmniejszania kosztu zmiany, a nie celem samym w sobie. Dobry POM sprawia, że testy są bliżej języka domeny. Zły POM tylko przenosi chaos z testów do klas pomocniczych.

Trzy zasady modułu:

1. **Abstrakcja ma nazywać intencję.** Metoda `loginAs` jest lepsza niż `clickLoginButton`.
2. **Odpowiedzialność ma być mała.** Strona, komponent, journey i helper powinny mieć jasne granice.
3. **Czytelność testu jest nadrzędna.** Jeżeli abstrakcja utrudnia zrozumienie scenariusza, jest zła.


## Cel lekcji

Ta lekcja koncentruje się na: **komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia**. Główne ryzyko: **jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania**. Po lekturze powinieneś umieć ocenić, czy abstrakcja rzeczywiście pomaga, czy tylko ukrywa złożoność.

## Sytuacja przewodnia

ta sama tabela zamówień występuje w panelu administratora i panelu klienta, z różnymi akcjami w wierszach

## 1. Komponent jako część strony

Komponent reprezentuje powtarzalny fragment interfejsu: tabelę, modal, nagłówek, kartę produktu, paginację. Dzięki temu nie tworzysz monolitycznych klas stron.

## 2. Root locator

Komponent powinien mieć korzeń lokatora. Wszystkie jego lokatory są szukane wewnątrz tego korzenia, dzięki czemu komponent działa w różnych miejscach.

## 3. Kompozycja

Strona może składać się z komponentów. To zwykle elastyczniejsze niż głęboka hierarchia dziedziczenia.

## 4. Granice komponentu

Komponent powinien znać własne elementy i zachowania, ale nie cały proces biznesowy. Modal nie powinien wiedzieć, jak działa płatność.

## 5. Reużywalność z umiarem

Nie każdy fragment UI musi być komponentem. Twórz komponent, gdy widzisz realne powtórzenie lub złożoność.

## Przykład referencyjny

```typescript
import { expect, type Locator } from '@playwright/test';

export class OrdersTable {
  constructor(private readonly root: Locator) {}

  rowByOrderId(orderId: string) {
    return this.root.getByRole('row', { name: new RegExp(orderId) });
  }

  async openDetails(orderId: string) {
    await this.rowByOrderId(orderId).getByRole('button', { name: 'Szczegóły' }).click();
  }

  async expectStatus(orderId: string, status: string) {
    await expect(this.rowByOrderId(orderId)).toContainText(status);
  }
}
```

Przykład pokazuje kierunek projektowania: klasa lub komponent ma jedną odpowiedzialność, używa stabilnych lokatorów i nie ukrywa celu testu.

## Lista kontrolna

- Czy nazwa klasy odpowiada odpowiedzialności?
- Czy metoda opisuje zachowanie, a nie techniczny klik?
- Czy lokatory są semantyczne lub świadomie oparte o test id?
- Czy klasa nie zna zbyt wielu obszarów produktu?
- Czy test po użyciu abstrakcji nadal jest zrozumiały?
- Czy awaria prowadzi do czytelnej przyczyny?

## Warsztat 1: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 2: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 3: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 4: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 5: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 6: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 7: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 8: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 9: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 10: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 11: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 12: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 13: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 14: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 15: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 16: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 17: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 18: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 19: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 20: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 21: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 22: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 23: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 24: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 25: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 26: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 27: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 28: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 29: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 30: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 31: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 32: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 33: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 34: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 35: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 36: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 37: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 38: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 39: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 40: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 41: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 42: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 43: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 44: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 45: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 46: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 47: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 48: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 49: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 50: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 51: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 52: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 53: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 54: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 55: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 56: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 57: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 58: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 59: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 60: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 61: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 62: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 63: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 64: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 65: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 66: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 67: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 68: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 69: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 70: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 71: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 72: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 73: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 74: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 75: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 76: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 77: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 78: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 79: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 80: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 81: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 82: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 83: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 84: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 85: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 86: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 87: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 88: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 89: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 90: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 91: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 92: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 93: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 94: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 95: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 96: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 97: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 98: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 99: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 100: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 101: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 102: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 103: Utrzymanie

Po kilku miesiącach najdroższe są klasy, których nikt nie chce dotknąć. Jeśli page object jest zbyt duży, podziel go na komponenty. Jeśli BasePage rośnie, usuń z niego metody specyficzne dla domeny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 104: Ćwiczenie

Weź istniejącą klasę lub helper związany z tematem „Wzorzec komponentu”. Zaznacz metody, które nie pasują do odpowiedzialności klasy. Zaproponuj podział na stronę, komponent, asercję domenową lub fixture.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 105: Granica abstrakcji

Dla tematu „Wzorzec komponentu” najważniejsze jest określenie granicy. Obszar lekcji to komponenty interfejsu: modal, tabela, nagłówek, paginacja, root locator i kompozycja zamiast dziedziczenia. Abstrakcja powinna kończyć się tam, gdzie kończy się odpowiedzialność strony, komponentu albo procesu.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 106: Ryzyko ukrywania złożoności

Główne ryzyko brzmi: jedna ogromna klasa strony zna każdy przycisk, modal i tabelę, przez co staje się trudna do utrzymania. Jeżeli klasa pomocnicza ukrywa wszystko, test wygląda krótko, ale awaria jest trudna do zrozumienia. Krótki test nie zawsze jest czytelny.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 107: Nazewnictwo

Nazwy są architekturą. `CheckoutPage`, `PaymentForm`, `OrdersTable` i `loginAs` mówią więcej niż `Helper`, `CommonPage`, `clickButton` i `doAction`. Dobra nazwa ogranicza potrzebę komentarzy.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 108: Asercje w POM

Asercje mogą być w testach albo w page objectach. Najważniejsze, aby nie ukrywać sensu. `expectLoginError` jest czytelne. `validatePage` jest zbyt ogólne, jeśli nie wiadomo, co waliduje.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 109: Refaktoryzacja

Nie twórz pełnego frameworka przed pierwszym testem. Najpierw napisz kilka scenariuszy, zauważ powtórzenia i dopiero wtedy wydziel klasę, komponent albo fixture. Architektura powinna wynikać z obserwacji.

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.

## Warsztat 110: Review

Podczas review pytaj: czy ta abstrakcja będzie powielana? Czy ma jedną odpowiedzialność? Czy używa stabilnych lokatorów? Czy można ją przetestować lub zrozumieć w izolacji? Czy nie tworzy zależności cyklicznych?

Dobra architektura testów nie polega na liczbie wzorców, lecz na tym, że zmiana w aplikacji wymaga małej, przewidywalnej zmiany w kodzie testowym.
