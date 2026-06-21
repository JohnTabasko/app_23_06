# Struktura projektu Playwright

> Ten materiał jest częścią redakcyjnie dopracowanego modułu pierwszego. Moduł ma nauczyć nie tylko pierwszych komend, ale sposobu myślenia: jak budować projekt testowy, któremu zespół może zaufać. Czytaj lekcję jak rozdział książki: zatrzymuj się przy przykładach, porównuj dobre i złe decyzje, a po każdej większej sekcji odpowiedz sobie, jak zastosowałbyś ją w swoim projekcie.

## Cel lekcji

Celem tej lekcji jest zaprojektowanie struktury projektu, która będzie zrozumiała dziś i możliwa do utrzymania za rok. Struktura katalogów nie jest kwestią estetyki. Decyduje o tym, gdzie trafiają testy, dane, helpery, page objects, fixture'y, klienci API, konfiguracja i artefakty.

## Mapa mentalna modułu pierwszego

Pierwszy moduł jest fundamentem całego kursu. Jeżeli na tym etapie nauczysz się jedynie uruchamiać komendę `npx playwright test`, kolejne moduły będą wyglądały jak zbiór niepowiązanych sztuczek. Jeżeli jednak zrozumiesz architekturę narzędzia, rolę konfiguracji, znaczenie izolacji i sens asercji, późniejsze tematy będą naturalnym rozwinięciem jednego spójnego modelu.

W module pierwszym pracujemy na pięciu poziomach:

1. **Poziom narzędzia** — czym jest Playwright, jakie przeglądarki obsługuje i jak komunikuje się z nimi test.
2. **Poziom środowiska** — Node.js, npm, TypeScript, przeglądarki Playwright, edytor, system operacyjny i CI.
3. **Poziom projektu** — katalogi, konwencje nazw, pliki konfiguracyjne, dane testowe, raporty i artefakty.
4. **Poziom pojedynczego testu** — `test`, fixture `page`, lokatory, akcje, asercje, kroki i diagnostyka.
5. **Poziom zespołu** — standardy, review, powtarzalność, wersjonowanie i utrzymywalność.

Te poziomy stale się przenikają. Błąd w konfiguracji może wyglądać jak błąd testu. Zły lokator może być objawem złej struktury aplikacji. Brak raportu w CI może sprawić, że realny defekt produktu zostanie uznany za losową niestabilność. Dlatego od początku warto patrzeć na automatyzację jak na system naczyń połączonych.

## 1. Struktura jako architektura komunikacji

Dobra struktura projektu odpowiada na pytania: gdzie dodać nowy test, gdzie utworzyć dane, gdzie umieścić klienta API, gdzie trzymać page object, gdzie znaleźć konfigurację środowiska i czego nie commitować. Jeżeli odpowiedzi nie są oczywiste, zespół będzie tworzył duplikaty.

Struktura jest językiem komunikacji. Folder `tests/api` mówi, że test dotyczy API. Folder `pages` sugeruje obiekty stron. Folder `builders` wskazuje budowniczych danych. Folder `fixtures` pokazuje rozszerzenia runnera. Nazwy powinny pomagać, a nie ozdabiać.

## 2. Minimalna struktura dla początku

Dla małego projektu wystarczy:

```txt
playwright.config.ts
package.json
tests/
  smoke.spec.ts
```

Nie zaczynaj od rozbudowanego frameworka, jeśli masz dwa testy. Nadmierna struktura na początku prowadzi do pustych katalogów i abstrakcji bez powodu. Struktura powinna rosnąć wraz z potrzebą.

## 3. Struktura dla projektu zespołowego

Gdy projekt rośnie, warto rozdzielić warstwy:

```txt
tests/
  e2e/
    login.spec.ts
    checkout.spec.ts
  api/
    orders.api.spec.ts
    users.api.spec.ts
  visual/
    homepage.visual.spec.ts

src/
  pages/
    LoginPage.ts
    CheckoutPage.ts
  components/
    Header.ts
    Modal.ts
  clients/
    OrdersClient.ts
    UsersClient.ts
  builders/
    userBuilder.ts
    orderBuilder.ts
  fixtures/
    test.ts
  config/
    env.ts
  utils/
    dates.ts
    ids.ts
```

To nie jest jedyna poprawna struktura. Jest przykładem rozdzielenia odpowiedzialności. Testy opisują scenariusze. Page objects i komponenty ukrywają szczegóły UI. Klienci API przygotowują dane i wykonują operacje usługowe. Builders tworzą spójne dane. Fixtures dostarczają zależności testom.

## 4. Organizacja według domeny czy typu testu?

Są dwa popularne podejścia.

Organizacja według typu:

```txt
tests/e2e
tests/api
tests/visual
```

Organizacja według domeny:

```txt
tests/orders
tests/users
tests/billing
```

Pierwsze podejście jest proste i dobre na start. Drugie lepiej skaluje się w dużych produktach domenowych. Można też łączyć oba podejścia:

```txt
tests/
  orders/
    orders.e2e.spec.ts
    orders.api.spec.ts
  billing/
    invoices.e2e.spec.ts
    invoices.api.spec.ts
```

Najważniejsza zasada: struktura ma pomagać znaleźć test i zrozumieć jego odpowiedzialność.

## 5. Konwencje nazw

Nazwy plików powinny być konsekwentne. Przykłady:

```txt
login.spec.ts
checkout.e2e.spec.ts
orders.api.spec.ts
homepage.visual.spec.ts
```

Unikaj nazw typu `test1.spec.ts`, `new.spec.ts`, `final.spec.ts`, `copy.spec.ts`. Nazwa jest pierwszą dokumentacją. Powinna powiedzieć, czego dotyczy test.

Nazwy testów powinny opisywać zachowanie:

```typescript
test('klient może dodać produkt do koszyka', async ({ page }) => {});
test('API odrzuca zamówienie bez autoryzacji', async ({ request }) => {});
```

Złe nazwy:

```typescript
test('kliknięcie działa', async ({ page }) => {});
test('test endpointu', async ({ request }) => {});
```

## 6. Page objects i komponenty

Page Object Model jest przydatny, ale nie powinien być religią. Obiekt strony ma ukrywać powtarzalne lokatory i operacje, a nie zaciemniać test. Dobra metoda ma nazwę domenową:

```typescript
await loginPage.loginAs(customer);
await checkoutPage.confirmOrder();
```

Zła metoda opisuje kolor albo strukturę:

```typescript
await loginPage.clickBlueButton();
await page.locator('div > div:nth-child(3)').click();
```

W aplikacjach komponentowych warto tworzyć komponenty: `Header`, `Sidebar`, `ProductCard`, `Modal`, `DataTable`. Komponent powinien mieć własny korzeń lokatora, aby można było użyć go w różnych widokach.

## 7. Fixtures jako miejsce zależności

Fixture'y pozwalają dostarczać testom gotowe zależności:

```typescript
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});
```

Fixture jest dobra, gdy jawnie opisuje zasób. Jest zła, gdy ukrywa skomplikowane akcje biznesowe. Jeżeli fixture tworzy użytkownika, loguje go, ustawia flagi i otwiera stronę, test może wyglądać prosto, ale diagnoza będzie trudna.

## 8. Dane testowe

Dane warto trzymać oddzielnie od scenariuszy. Builder danych pozwala tworzyć poprawny obiekt domyślnie:

```typescript
export function buildUser(overrides: Partial<User> = {}): User {
  return {
    email: `qa+${crypto.randomUUID()}@example.test`,
    password: 'Correct-Horse-Battery-7!',
    role: 'customer',
    ...overrides,
  };
}
```

Dzięki temu test pokazuje tylko to, co istotne:

```typescript
const admin = buildUser({ role: 'admin' });
```

Nie zapisuj danych w losowych plikach `data.ts` bez struktury. W większym projekcie szybko zrobi się z tego magazyn wszystkiego.

## 9. Artefakty i `.gitignore`

Repozytorium nie powinno zawierać artefaktów uruchomień:

```txt
node_modules/
playwright-report/
test-results/
.env
.env.*
```

Raporty i trace powinny być publikowane w CI jako artefakty, ale nie commitowane. Commitowanie raportów utrudnia review i zaśmieca historię.

## 10. README struktury

Projekt powinien mieć krótką dokumentację:

- gdzie dodawać testy UI;
- gdzie dodawać testy API;
- jak tworzyć dane;
- kiedy tworzyć page object;
- kiedy tworzyć fixture;
- gdzie trzymać konfigurację środowiska;
- jak uruchamiać wybrane zestawy testów.

Jeżeli zespół nie ma tych zasad, każdy pull request będzie wprowadzał własną architekturę.

## 11. Ewolucja struktury

Nie próbuj przewidzieć wszystkiego pierwszego dnia. Dobra struktura jest gotowa na refaktoryzację. Gdy pojawia się trzeci podobny helper, rozważ abstrakcję. Gdy page object przekracza kilkaset linii, wydziel komponenty. Gdy testy API zaczynają powielać setup, stwórz klienta API. Architektura testów powinna rosnąć przez obserwację powtórzeń, a nie przez zgadywanie przyszłości.

## Rozdział pogłębiający: jak myśleć o temacie „Struktura projektu Playwright” w prawdziwym zespole

W projekcie komercyjnym temat „Struktura projektu Playwright” nie istnieje w izolacji. Dotyka organizacji pracy, sposobu zgłaszania błędów, tempa wydań, jakości danych oraz zaufania do pipeline'u. Najczęstszy błąd początkujących polega na tym, że uczą się narzędzia przez kopiowanie krótkich przykładów. Krótkie przykłady są dobre do demonstracji składni, ale nie uczą konsekwencji. A konsekwencje są tym, co odróżnia kod szkoleniowy od kodu utrzymywanego przez zespół przez kilka lat.

### Perspektywa testera

Tester powinien pytać: jakie ryzyko ograniczam? W kontekście tej lekcji szczególnie ważne jest: czytelna organizacja katalogów, rozdzielenie odpowiedzialności i przygotowanie repozytorium do pracy zespołowej. Jeżeli test lub konfiguracja nie ogranicza żadnego ryzyka, prawdopodobnie jest tylko technicznym ćwiczeniem. To nie znaczy, że ćwiczenia są złe. Oznacza to, że w projekcie produkcyjnym każdy element automatyzacji powinien mieć uzasadnienie.

Tester nie powinien akceptować wyniku „zielony” bez zrozumienia, co zostało sprawdzone. Zielony test bez dobrej asercji jest złudzeniem. Czerwony test bez diagnostyki jest kosztem. Najcenniejszy test to taki, który w razie regresji szybko wskazuje obszar awarii: dane, interfejs, API, konfigurację, uprawnienia, środowisko albo sam test.

### Perspektywa programisty

Programista czytający test powinien zobaczyć intencję. Nazwa testu, nazwy kroków i asercje powinny mówić językiem zachowania systemu. Jeżeli test jest pełen przypadkowych selektorów, magicznych timeoutów i komentarzy typu „czekamy aż zadziała”, programista nie będzie traktował go jak wiarygodnej dokumentacji. Dobrze napisany test pomaga zrozumieć wymaganie. Źle napisany test jest kolejną warstwą szumu.

### Perspektywa lidera technicznego

Lider techniczny patrzy na koszt utrzymania. Pyta, czy standard można skalować na kilkaset testów, czy nowa osoba w zespole zrozumie strukturę, czy pipeline pozostanie szybki, czy awarie będą klasyfikowane, czy artefakty wystarczą do diagnozy bez uruchamiania lokalnego. W tym sensie każdy plik konfiguracyjny i każdy pierwszy przykład w projekcie są decyzją architektoniczną.

### Perspektywa CI/CD

W CI znikają wygodne założenia lokalnego środowiska. Masz mniej zasobów, inną sieć, często inny system operacyjny, świeżą instalację zależności, równoległe uruchomienia i brak ręcznej interwencji. Dlatego wszystko, co lokalnie było „oczywiste”, w CI musi być jawne: wersja Node.js, instalacja przeglądarek, zmienne środowiskowe, `baseURL`, dane testowe, raporty, trace i zrzuty ekranu.

### Perspektywa utrzymania

Wyobraź sobie, że wracasz do tego projektu po roku. Czy wiesz, dlaczego ustawiono konkretne timeouty? Czy wiesz, czemu test działa tylko na Chromium? Czy wiesz, skąd pochodzi użytkownik testowy? Czy wiesz, czy porażka testu oznacza błąd produktu, brak danych czy problem środowiska? Jeżeli odpowiedzi nie są zapisane w kodzie, konfiguracji albo dokumentacji, wiedza istnieje tylko w głowach ludzi — a to najkruchszy nośnik dokumentacji.

## Antywzorce modułu pierwszego

### Antywzorzec 1: „najpierw niech kliknie”

Początkujący często zaczynają od nagrania kilku kliknięć albo przepisania przykładu z dokumentacji. To dobry eksperyment, ale zły fundament. Test powinien zaczynać się od pytania o zachowanie, nie od pytania o kliknięcie. Kliknięcie jest narzędziem, a nie celem. Jeżeli po kliknięciu nie ma asercji skutku, test nie daje dowodu.

### Antywzorzec 2: konfiguracja jako śmietnik

Do `playwright.config.ts` łatwo dopisywać kolejne opcje bez zrozumienia. Po kilku miesiącach nikt nie wie, dlaczego retry wynosi 3, dlaczego timeout wynosi 120 sekund, dlaczego raport HTML nie zapisuje się w CI i dlaczego testy mobilne działają w każdym pull requeście. Konfiguracja powinna być krótka, jawna i komentowana wtedy, gdy decyzja nie jest oczywista.

### Antywzorzec 3: jeden użytkownik do wszystkiego

Wiele projektów zaczyna od jednego konta testowego. To wygodne przez tydzień, a potem staje się źródłem niestabilności. Testy równoległe zmieniają sobie nawzajem stan konta, koszyka, ustawień i danych. Od pierwszego modułu warto myśleć o izolacji: osobne konta, fabryki danych, prefiksy, tenanty albo reset stanu.

### Antywzorzec 4: brak diagnostyki na początku

Trace, screenshoty i raporty bywają odkładane „na później”. To błąd. Diagnostyka jest najpotrzebniejsza wtedy, gdy projekt dopiero dojrzewa i awarie są częste. Włączenie diagnostyki po fakcie oznacza, że pierwsze problemy będą diagnozowane ręcznie, wolno i chaotycznie.

### Antywzorzec 5: kopiowanie struktury z innego projektu

Struktura katalogów powinna wynikać z typu aplikacji, zespołu i ryzyk. Projekt e-commerce, panel administracyjny, platforma SaaS i aplikacja bankowa będą potrzebowały innej organizacji danych, innych helperów i innych zestawów testów. Kopiowanie struktury bez zrozumienia prowadzi do folderów, których nikt nie używa, i helperów, których nikt nie rozumie.

## Pytania kontrolne do rozmowy technicznej

1. Jak wyjaśnisz różnicę między `Browser`, `BrowserContext` i `Page` osobie, która zna przeglądarkę tylko jako użytkownik?
2. Dlaczego lokator Playwrighta jest stabilniejszy niż jednorazowo pobrany element DOM?
3. Kiedy warto używać testu end-to-end, a kiedy lepiej przenieść sprawdzenie do API lub testu jednostkowego?
4. Co powinno znaleźć się w minimalnym `playwright.config.ts` dla zespołu pracującego w CI?
5. Jakie artefakty powinien zostawić test, który pada tylko w pipeline?
6. Jak rozpoznasz, że problemem jest środowisko, a nie test?
7. Jak zaprojektujesz dane testowe, aby testy mogły działać równolegle?
8. Co zrobisz, gdy pierwszy test przechodzi lokalnie, ale w CI kończy się timeoutem?
9. Jak uzasadnisz wybór struktury katalogów w nowym repozytorium testowym?
10. Jakie informacje powinny znaleźć się w README projektu Playwright?

## Ćwiczenia redakcyjne i praktyczne

1. Napisz krótkie README dla nowego projektu Playwright. Uwzględnij instalację, uruchomienie, debugowanie, raporty i wymagane zmienne środowiskowe.
2. Przygotuj checklistę pierwszego pull requestu z testem Playwright.
3. Weź dowolny test z internetu i oceń go według kryteriów: cel, dane, lokatory, asercje, diagnostyka, utrzymywalność.
4. Zaprojektuj minimalną konfigurację dla projektu lokalnego i osobną dla CI. Uzasadnij różnice.
5. Opisz, jak zespół powinien reagować na flaky test w pierwszym miesiącu istnienia automatyzacji.

## Podsumowanie pogłębione

Dobrze rozpoczęty projekt Playwright nie polega na tym, że pierwszy test uruchomi się na zielono. To dopiero początek. Prawdziwy sukces oznacza, że zespół rozumie, co test sprawdza, potrafi go uruchomić w powtarzalnym środowisku, wie, gdzie szukać raportu po awarii i ma standard, który można bezpiecznie powielać. Moduł pierwszy ma zbudować właśnie ten standard.

## Warsztat rozszerzony 1: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.


## Warsztat rozszerzony 2: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.


## Warsztat rozszerzony 3: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.


## Warsztat rozszerzony 4: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.


## Warsztat rozszerzony 5: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.


## Warsztat rozszerzony 6: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.


## Warsztat rozszerzony 7: Struktura projektu

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: organizację katalogów, konwencje nazw, page objects, komponenty, fixture, dane testowe, artefakty i README projektu.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Struktura projektu” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

### Decyzje, które trzeba zapisać

W pierwszym tygodniu projektu warto zapisać przynajmniej następujące decyzje:

- jaka wersja Node.js jest wspierana i gdzie jest zapisana;
- jak instalujemy zależności i przeglądarki;
- które skrypty npm są oficjalnym sposobem uruchamiania testów;
- gdzie są testy smoke, a gdzie pełniejsza regresja;
- jak tworzymy dane testowe i jak je sprzątamy;
- jakie lokatory preferujemy;
- kiedy wolno używać `getByTestId`;
- czy testy logują się przez UI, API czy `storageState`;
- jakie artefakty są obowiązkowe po awarii;
- jak zgłaszamy i klasyfikujemy flaky testy.

Brak decyzji też jest decyzją — zwykle złą. Gdy standard nie jest zapisany, każdy autor tworzy własny styl. Po miesiącu projekt ma kilka sposobów logowania, kilka struktur danych, różne nazwy testów i niespójne raporty. Refaktoryzacja takiego chaosu jest droższa niż spisanie zasad na początku.

### Przykład dobrego komentarza architektonicznego

Komentarz w kodzie nie powinien tłumaczyć oczywistości. Nie pisz komentarza „klikamy przycisk”, jeśli następna linia robi `click()`. Dobry komentarz wyjaśnia decyzję:

```typescript
// W CI włączamy retry, aby oznaczyć niestabilność, ale nie ukrywamy jej:
// raport nadal pokazuje testy, które przeszły dopiero po ponowieniu.
retries: process.env.CI ? 2 : 0,
```

Albo:

```typescript
// Używamy getByRole, bo ten przycisk jest częścią kontraktu dostępności.
// Jeśli lokator przestanie działać, prawdopodobnie aplikacja straciła nazwę dostępną.
await page.getByRole('button', { name: 'Zapisz' }).click();
```

Takie komentarze uczą przyszłych autorów, dlaczego projekt wygląda tak, a nie inaczej.

### Jak recenzować rozwiązanie

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Struktura projektu” recenzent powinien zapytać:

1. Czy rozwiązanie jest zrozumiałe dla osoby, która nie pisała kodu?
2. Czy nazwy opisują zachowanie i odpowiedzialność?
3. Czy nie ma ukrytych zależności od lokalnego środowiska?
4. Czy dane testowe są deterministyczne?
5. Czy test lub konfiguracja zostawia wystarczające informacje po awarii?
6. Czy rozwiązanie będzie działało w równoległym uruchomieniu?
7. Czy nie przeniesiono zbyt dużej odpowiedzialności do jednego helpera?
8. Czy można łatwo uruchomić tylko ten fragment lokalnie?
9. Czy wynik w CI będzie jednoznaczny?
10. Czy dokumentacja mówi, jak utrzymać ten element za kilka miesięcy?

### Typowy błąd początkującego

Początkujący często myli „działa u mnie” z „jest gotowe dla zespołu”. Lokalnie można mieć pobraną przeglądarkę, ustawiony sekret, uruchomiony backend i ręcznie przygotowane konto. CI nie ma tej wiedzy. Nowa osoba w zespole też jej nie ma. Dlatego prawdziwym kryterium gotowości jest odtworzenie: czy inna osoba może sklonować projekt, wykonać opisane kroki i uzyskać ten sam wynik?

### Zadanie do wykonania

Weź aktualny projekt lub dowolny projekt ćwiczeniowy i przygotuj krótką notatkę architektoniczną. Powinna zawierać: cel automatyzacji, zakres pierwszego smoke testu, sposób uruchamiania, wymagane zmienne, dane testowe, raporty i zasady diagnostyki. Następnie porównaj notatkę z kodem. Jeśli kod robi coś, czego notatka nie opisuje, albo notatka obiecuje coś, czego kod nie zapewnia, masz miejsce do poprawy.

