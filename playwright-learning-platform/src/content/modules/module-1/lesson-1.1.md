# Czym jest Playwright?

> Ten materiał jest częścią redakcyjnie dopracowanego modułu pierwszego. Moduł ma nauczyć nie tylko pierwszych komend, ale sposobu myślenia: jak budować projekt testowy, któremu zespół może zaufać. Czytaj lekcję jak rozdział książki: zatrzymuj się przy przykładach, porównuj dobre i złe decyzje, a po każdej większej sekcji odpowiedz sobie, jak zastosowałbyś ją w swoim projekcie.

## Cel lekcji

Po tej lekcji powinieneś rozumieć Playwrighta nie jako bibliotekę do klikania po stronie, lecz jako kompletną platformę automatyzacji przeglądarek. Celem jest zbudowanie modelu mentalnego: co Playwright robi, jak komunikuje się z przeglądarką, gdzie mieści się w strategii jakości i dlaczego jego architektura ułatwia pisanie stabilnych testów.

## Mapa mentalna modułu pierwszego

Pierwszy moduł jest fundamentem całego kursu. Jeżeli na tym etapie nauczysz się jedynie uruchamiać komendę `npx playwright test`, kolejne moduły będą wyglądały jak zbiór niepowiązanych sztuczek. Jeżeli jednak zrozumiesz architekturę narzędzia, rolę konfiguracji, znaczenie izolacji i sens asercji, późniejsze tematy będą naturalnym rozwinięciem jednego spójnego modelu.

W module pierwszym pracujemy na pięciu poziomach:

1. **Poziom narzędzia** — czym jest Playwright, jakie przeglądarki obsługuje i jak komunikuje się z nimi test.
2. **Poziom środowiska** — Node.js, npm, TypeScript, przeglądarki Playwright, edytor, system operacyjny i CI.
3. **Poziom projektu** — katalogi, konwencje nazw, pliki konfiguracyjne, dane testowe, raporty i artefakty.
4. **Poziom pojedynczego testu** — `test`, fixture `page`, lokatory, akcje, asercje, kroki i diagnostyka.
5. **Poziom zespołu** — standardy, review, powtarzalność, wersjonowanie i utrzymywalność.

Te poziomy stale się przenikają. Błąd w konfiguracji może wyglądać jak błąd testu. Zły lokator może być objawem złej struktury aplikacji. Brak raportu w CI może sprawić, że realny defekt produktu zostanie uznany za losową niestabilność. Dlatego od początku warto patrzeć na automatyzację jak na system naczyń połączonych.

## 1. Playwright w jednym zdaniu

Playwright to narzędzie do automatyzacji nowoczesnych aplikacji webowych, które pozwala sterować przeglądarkami Chromium, Firefox i WebKit przez spójne API oraz uruchamiać testy w zintegrowanym runnerze. To zdanie jest poprawne, ale nie wyczerpuje tematu. W praktyce Playwright jest również zestawem decyzji projektowych: jak izolować sesje, jak lokalizować elementy, jak czekać na stan aplikacji, jak zbierać diagnostykę i jak integrować testy z CI.

W starszym podejściu do automatyzacji tester często myślał w kategoriach: znajdź element, kliknij, poczekaj, sprawdź. Playwright przesuwa akcent. Zamiast ręcznie zarządzać każdym opóźnieniem, korzystasz z lokatorów, automatycznego oczekiwania i asercji webowych. Zamiast współdzielić jedną sesję użytkownika, tworzysz izolowane konteksty przeglądarki. Zamiast domyślać się przyczyny awarii, otwierasz trace viewer i widzisz przebieg testu krok po kroku.

## 2. Problem, który Playwright rozwiązuje

Testy end-to-end historycznie miały opinię wolnych, kruchych i trudnych w utrzymaniu. Część tej opinii wynikała z natury problemu: prawdziwa przeglądarka, sieć, asynchroniczny interfejs i zależności backendowe zawsze będą bardziej złożone niż test jednostkowy. Część wynikała jednak z narzędzi i złych praktyk: ręczne `sleep`, selektory oparte na strukturze DOM, współdzielone dane, brak izolacji i brak diagnostyki.

Playwright został zaprojektowany tak, aby ograniczyć te źródła niestabilności. Nie usuwa całej złożoności, ale daje lepsze mechanizmy: lokatory rozwiązywane w czasie akcji, actionability checks, izolowane konteksty, asercje z ponawianiem, przechwytywanie sieci, trace, screenshoty, wideo, projekty przeglądarek i konfigurację runnera.

Najważniejsze jest to, że Playwright zachęca do testowania zachowania użytkownika, a nie implementacji strony. `getByRole`, `getByLabel` i `getByText` prowadzą testera w stronę dostępności i semantyki. To nie tylko poprawia testy. Często ujawnia problemy w samej aplikacji: brak etykiet, niepoprawne role, przyciski bez nazw dostępnych albo modal niemożliwy do obsługi klawiaturą.

## 3. Architektura: Browser, Context, Page, Locator

Najważniejsze pojęcia Playwrighta tworzą hierarchię.

**Browser** to proces przeglądarki. Może to być Chromium, Firefox lub WebKit. W typowym teście korzystasz z niego pośrednio przez fixture `page`, ale zrozumienie procesu przeglądarki jest ważne, gdy tworzysz własne konteksty, testujesz wielu użytkowników albo optymalizujesz uruchomienia.

**BrowserContext** to izolowana sesja, podobna do osobnego profilu użytkownika. Ma własne cookies, localStorage, sessionStorage, uprawnienia, ustawienia geolokalizacji, język i viewport. Dwa konteksty w tej samej przeglądarce nie współdzielą sesji. To fundament testowania wielu użytkowników i równoległości.

**Page** to karta w przeglądarce. Większość początkujących zaczyna od `page.goto`, `page.getByRole` i `page.locator`. Page reprezentuje dokument, nawigację, zdarzenia, konsolę, sieć i interakcje.

**Locator** to opis elementu, nie sam element. Playwright rozwiązuje lokator dopiero wtedy, gdy wykonujesz akcję lub asercję. Dzięki temu test nie trzyma przestarzałego uchwytu do elementu, który mógł zostać przebudowany przez React, Vue lub Angular.

```typescript
import { test, expect } from '@playwright/test';

test('użytkownik widzi panel po zalogowaniu', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Adres e-mail').fill('anna@example.test');
  await page.getByLabel('Hasło').fill('Poprawne-Hasło-2026!');
  await page.getByRole('button', { name: 'Zaloguj' }).click();

  await expect(page.getByRole('heading', { name: 'Panel użytkownika' })).toBeVisible();
});
```

Ten krótki test pokazuje filozofię narzędzia: lokatory opisują elementy językiem użytkownika, akcje prowadzą do skutku, a asercja potwierdza rezultat.

## 4. Playwright jako element strategii jakości

Playwright nie zastępuje testów jednostkowych, integracyjnych, kontraktowych ani wydajnościowych. Jeżeli próbujesz sprawdzić każdą regułę biznesową przez UI, zbudujesz wolny i kruchy pakiet. Jego naturalne miejsce to krytyczne przepływy użytkownika, testy integrujące wiele warstw, testy regresji wizualnej, podstawowe sprawdzenia dostępności, testy wieloprzeglądarkowe oraz scenariusze wymagające prawdziwego silnika przeglądarki.

Dobra strategia może wyglądać tak:

- reguły obliczeniowe sprawdzane są testami jednostkowymi;
- kontrakty między usługami sprawdzane są testami API i kontraktowymi;
- przygotowanie danych odbywa się przez API lub bazę;
- Playwright potwierdza, że najważniejsze przepływy działają z perspektywy użytkownika;
- CI uruchamia szybki smoke na pull request i szerszą regresję przed wydaniem.

Playwright jest szczególnie mocny tam, gdzie liczy się realizm przeglądarki. Może wykryć problem z dostępnością przycisku, błędny overlay, nieprawidłową obsługę focusu, regresję layoutu, problem z CORS, błąd w routingu SPA albo konflikt między frontendem a backendem.

## 5. Porównanie z Selenium, Cypress i Puppeteer

Nie ma jednego narzędzia najlepszego zawsze. Selenium jest wieloletnim standardem i działa w wielu językach. Cypress zapewnia bardzo dobre doświadczenie developerskie w wielu aplikacjach frontendowych. Puppeteer jest blisko Chromium i świetnie sprawdza się w automatyzacji Chrome. Playwright wyróżnia się połączeniem wieloprzeglądarkowości, izolowanych kontekstów, auto-waitingu, mocnego runnera, trace viewera i wygodnego API dla UI oraz API.

W praktyce wybór narzędzia powinien wynikać z potrzeb projektu. Jeśli zespół potrzebuje testów w Chromium, Firefox i WebKit, Playwright ma przewagę. Jeśli ważna jest izolacja wielu użytkowników w jednym teście, Playwright ma bardzo wygodny model kontekstów. Jeśli pipeline ma działać równolegle i zostawiać bogate artefakty, Playwright dostarcza gotowe mechanizmy.

## 6. Ekosystem Playwright

Playwright to nie tylko pakiet `@playwright/test`. W ekosystemie znajdują się:

- runner testów;
- fixture'y i projekty;
- asercje webowe;
- trace viewer;
- codegen;
- tryb UI;
- raport HTML;
- obsługa screenshotów i wideo;
- APIRequestContext do testów API;
- emulacja urządzeń;
- przechwytywanie sieci;
- integracje z CI.

Początkujący często używa tylko `page.goto` i `click`. Profesjonalny projekt wykorzystuje znacznie więcej: `storageState` do logowania, projekty do przeglądarek, trace do diagnostyki, request fixture do setupu danych, reporter JUnit do CI i konfigurację zależną od środowiska.

## 7. Minimalny przykład i jego interpretacja

```typescript
import { test, expect } from '@playwright/test';

test('strona główna pokazuje główną treść', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
});
```

Ten test jest krótki, ale zawiera kilka ważnych decyzji. Importujemy `test` i `expect` z jednego pakietu, więc korzystamy z runnera i asercji Playwright. Fixture `page` dostarcza izolowaną kartę. `goto('/')` zakłada, że `baseURL` będzie skonfigurowany. `getByRole('main')` sprawdza semantyczną strukturę strony. `toBeVisible()` jest asercją webową, która ponawia sprawdzenie przez określony czas.

Taki przykład jest dobry na początek, ale w projekcie produkcyjnym trzeba zadać dalsze pytania: co oznacza „strona działa”? Czy wystarczy element `main`? Czy powinniśmy sprawdzić nagłówek, status API, widoczność menu, brak błędu 500, a może konkretną treść zależną od użytkownika? Minimalny test jest punktem startu, nie definicją jakości.

## 8. Case study: niestabilny test logowania

Zespół ma test logowania, który lokalnie zwykle przechodzi, ale w CI losowo pada. Test używa selektora `.btn-primary`, wpisuje dane, klika i czeka 3 sekundy. Potem sprawdza, czy URL zawiera `/dashboard`.

Problem nie jest jeden. Selektor `.btn-primary` może pasować do kilku przycisków. Stałe czekanie 3 sekundy jest jednocześnie zbyt długie, gdy aplikacja działa szybko, i zbyt krótkie, gdy backend odpowiada wolniej. Brakuje asercji komunikatu błędu, brakuje diagnostyki, a dane użytkownika mogą być współdzielone.

Lepsza wersja:

```typescript
test('użytkownik może zalogować się poprawnymi danymi', async ({ page }) => {
  await page.goto('/login');

  await page.getByLabel('Adres e-mail').fill('qa+login@example.test');
  await page.getByLabel('Hasło').fill('Correct-Horse-Battery-7!');
  await page.getByRole('button', { name: 'Zaloguj' }).click();

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole('heading', { name: 'Panel' })).toBeVisible();
});
```

Jeszcze lepsza wersja przygotowuje użytkownika przez API, dodaje `test.step`, zapisuje trace w CI i ma osobny test negatywny dla błędnego hasła.

## 9. Co zapamiętać

Playwright jest narzędziem do budowania zaufania do aplikacji webowej, ale sam nie gwarantuje jakości. Jakość powstaje z decyzji: co testujemy, na jakim poziomie, jakimi danymi, z jakimi asercjami i z jaką diagnostyką. Jeśli z tej lekcji zapamiętasz tylko jedno zdanie, niech będzie to: Playwright nie służy do klikania po stronie; służy do wiarygodnego potwierdzania zachowania aplikacji w prawdziwej przeglądarce.

## Rozdział pogłębiający: jak myśleć o temacie „Czym jest Playwright?” w prawdziwym zespole

W projekcie komercyjnym temat „Czym jest Playwright?” nie istnieje w izolacji. Dotyka organizacji pracy, sposobu zgłaszania błędów, tempa wydań, jakości danych oraz zaufania do pipeline'u. Najczęstszy błąd początkujących polega na tym, że uczą się narzędzia przez kopiowanie krótkich przykładów. Krótkie przykłady są dobre do demonstracji składni, ale nie uczą konsekwencji. A konsekwencje są tym, co odróżnia kod szkoleniowy od kodu utrzymywanego przez zespół przez kilka lat.

### Perspektywa testera

Tester powinien pytać: jakie ryzyko ograniczam? W kontekście tej lekcji szczególnie ważne jest: zrozumienie architektury narzędzia i miejsca testów przeglądarkowych w całej strategii jakości. Jeżeli test lub konfiguracja nie ogranicza żadnego ryzyka, prawdopodobnie jest tylko technicznym ćwiczeniem. To nie znaczy, że ćwiczenia są złe. Oznacza to, że w projekcie produkcyjnym każdy element automatyzacji powinien mieć uzasadnienie.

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

## Warsztat rozszerzony 1: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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


## Warsztat rozszerzony 2: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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


## Warsztat rozszerzony 3: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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


## Warsztat rozszerzony 4: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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


## Warsztat rozszerzony 5: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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


## Warsztat rozszerzony 6: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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


## Warsztat rozszerzony 7: Playwright jako platforma automatyzacji

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: architekturę Browser/Context/Page, lokatory, runner, asercje, trace viewer i miejsce testów E2E w strategii jakości.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Playwright jako platforma automatyzacji” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Playwright jako platforma automatyzacji” recenzent powinien zapytać:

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

