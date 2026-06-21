# Konfiguracja `playwright.config.ts` — omówienie szczegółowe

> Ten materiał jest częścią redakcyjnie dopracowanego modułu pierwszego. Moduł ma nauczyć nie tylko pierwszych komend, ale sposobu myślenia: jak budować projekt testowy, któremu zespół może zaufać. Czytaj lekcję jak rozdział książki: zatrzymuj się przy przykładach, porównuj dobre i złe decyzje, a po każdej większej sekcji odpowiedz sobie, jak zastosowałbyś ją w swoim projekcie.

## Cel lekcji

Celem tej lekcji jest zrozumienie konfiguracji jako zapisu decyzji projektowych. `playwright.config.ts` nie jest miejscem na przypadkowe opcje. To centrum sterowania testami: katalogi, timeouty, przeglądarki, baseURL, diagnostyka, retry, workers, reportery i ustawienia CI.

## Mapa mentalna modułu pierwszego

Pierwszy moduł jest fundamentem całego kursu. Jeżeli na tym etapie nauczysz się jedynie uruchamiać komendę `npx playwright test`, kolejne moduły będą wyglądały jak zbiór niepowiązanych sztuczek. Jeżeli jednak zrozumiesz architekturę narzędzia, rolę konfiguracji, znaczenie izolacji i sens asercji, późniejsze tematy będą naturalnym rozwinięciem jednego spójnego modelu.

W module pierwszym pracujemy na pięciu poziomach:

1. **Poziom narzędzia** — czym jest Playwright, jakie przeglądarki obsługuje i jak komunikuje się z nimi test.
2. **Poziom środowiska** — Node.js, npm, TypeScript, przeglądarki Playwright, edytor, system operacyjny i CI.
3. **Poziom projektu** — katalogi, konwencje nazw, pliki konfiguracyjne, dane testowe, raporty i artefakty.
4. **Poziom pojedynczego testu** — `test`, fixture `page`, lokatory, akcje, asercje, kroki i diagnostyka.
5. **Poziom zespołu** — standardy, review, powtarzalność, wersjonowanie i utrzymywalność.

Te poziomy stale się przenikają. Błąd w konfiguracji może wyglądać jak błąd testu. Zły lokator może być objawem złej struktury aplikacji. Brak raportu w CI może sprawić, że realny defekt produktu zostanie uznany za losową niestabilność. Dlatego od początku warto patrzeć na automatyzację jak na system naczyń połączonych.

## 1. Konfiguracja jako kontrakt zespołu

Konfiguracja mówi zespołowi, jak testy mają działać. Jeżeli jest niejawna albo chaotyczna, każdy autor będzie uruchamiał testy inaczej. Jeden użyje `--headed`, drugi innego `baseURL`, trzeci zwiększy timeout lokalnie, a czwarty uruchomi tylko Chromium. Po kilku tygodniach nikt nie wie, który wynik jest wiarygodny.

Dobry plik konfiguracyjny jest krótki, czytelny i uzasadniony. Nie musi komentować każdej domyślnej opcji, ale powinien wyjaśniać decyzje nietypowe: wysokie timeouty, retry, wyłączenie przeglądarki, niestandardowe reportery czy specjalne uprawnienia.

## 2. Minimalna konfiguracja

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
  },
});
```

To wystarczy na początek. `testDir` określa katalog testów. `baseURL` pozwala pisać `page.goto('/login')` zamiast powtarzać pełny adres. Już tutaj pojawia się decyzja: domyślny adres jest wygodny lokalnie, ale w CI warto wymagać jawnej zmiennej.

## 3. Timeouty

Playwright ma kilka rodzajów limitów czasu. Najważniejsze:

- timeout całego testu;
- timeout asercji `expect`;
- timeout akcji;
- timeout nawigacji;
- timeout fixture'a.

Nie zwiększaj timeoutu tylko dlatego, że test czasem pada. Najpierw ustal, na co test czeka. Jeżeli po kliknięciu „Zapisz” czekasz na widoczny komunikat, asercja powinna dotyczyć komunikatu. Jeżeli czekasz na proces backendowy, być może potrzebujesz polling API albo weryfikacji statusu w bazie.

Przykład rozsądnego startu:

```typescript
export default defineConfig({
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
});
```

Timeout testu nie powinien maskować wolnego scenariusza. Jeżeli test regularnie potrzebuje 90 sekund, zapytaj, czy nie sprawdza zbyt wielu rzeczy naraz.

## 4. `use` — domyślne ustawienia testów

Sekcja `use` ustawia domyślne opcje kontekstu i strony:

```typescript
use: {
  baseURL: process.env.BASE_URL,
  trace: 'retain-on-failure',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  locale: 'pl-PL',
  timezoneId: 'Europe/Warsaw',
}
```

To bardzo ważna część konfiguracji. `trace`, `screenshot` i `video` wpływają na diagnostykę. `locale` i `timezoneId` stabilizują daty, formaty liczb i komunikaty. `baseURL` oddziela test od konkretnego środowiska.

Nie ustawiaj globalnie rzeczy, które powinny być świadomą decyzją testu. Jeśli tylko jeden scenariusz potrzebuje geolokalizacji, nie ustawiaj jej dla wszystkich.

## 5. Projekty

Projekty pozwalają uruchamiać ten sam zestaw testów w różnych konfiguracjach:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
```

Nie każdy test musi działać w każdym projekcie. Smoke może działać na Chromium w pull request, a pełna regresja wieloprzeglądarkowa przed wydaniem. Projekty są narzędziem strategii, nie obowiązkiem uruchamiania wszystkiego zawsze.

## 6. Retry

Retry pomaga wykrywać niestabilność, ale nie powinno jej ukrywać:

```typescript
retries: process.env.CI ? 2 : 0,
```

Jeżeli test przechodzi dopiero za drugim razem, nadal jest problem. Retry może zmniejszyć liczbę fałszywych blokad pipeline'u, ale zespół powinien mierzyć flaky testy i naprawiać przyczynę.

W raportach Playwright widać ponowienia. Traktuj je jako sygnał jakości procesu.

## 7. Workers i równoległość

```typescript
workers: process.env.CI ? 4 : undefined,
fullyParallel: true,
```

Równoległość skraca czas feedbacku, ale wymaga izolacji danych. Jeżeli testy używają tego samego użytkownika, koszyka albo rekordu, równoległość ujawni konflikty. Nie wyłączaj równoległości tylko dlatego, że dane są źle zaprojektowane. Napraw dane.

## 8. Reportery

Typowa konfiguracja:

```typescript
reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
],
```

Reporter `list` jest czytelny lokalnie. HTML pomaga analizować przebieg. JUnit jest potrzebny wielu platformom CI. JSON przydaje się do własnej analityki. Wybór reportera powinien wynikać z odbiorców: programista, tester, CI, lider, system raportowania.

## 9. Web server

Jeżeli aplikacja ma być uruchamiana razem z testami:

```typescript
webServer: {
  command: 'npm run dev',
  url: 'http://localhost:3000',
  reuseExistingServer: !process.env.CI,
  timeout: 120_000,
},
```

To wygodne lokalnie, ale w CI trzeba uważać. Serwer musi być gotowy, port wolny, logi dostępne, a błędy startu widoczne. `reuseExistingServer` jest dobre lokalnie, ale w CI zwykle chcesz świeży proces.

## 10. Konfiguracja zależna od środowiska

Nie twórz pięciu niemal identycznych plików konfiguracyjnych, jeśli wystarczy kilka warunków:

```typescript
const isCI = Boolean(process.env.CI);

export default defineConfig({
  retries: isCI ? 2 : 0,
  workers: isCI ? 4 : undefined,
  use: {
    trace: isCI ? 'retain-on-failure' : 'on-first-retry',
  },
});
```

Warunki powinny być czytelne. Jeśli konfiguracja zaczyna przypominać program z wieloma gałęziami, rozważ podział albo helpery.

## 11. Przykład kompletnej konfiguracji startowej

```typescript
import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  retries: isCI ? 2 : 0,
  workers: isCI ? 4 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    locale: 'pl-PL',
    timezoneId: 'Europe/Warsaw',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

To nie jest konfiguracja idealna dla każdego projektu. Jest dobrą bazą do rozmowy.

## 12. Review konfiguracji

Podczas review `playwright.config.ts` zapytaj:

- czy `baseURL` jest jawny;
- czy timeouty są uzasadnione;
- czy retry nie ukrywa problemów;
- czy reportery wspierają CI;
- czy artefakty diagnostyczne są włączone;
- czy projekty odpowiadają strategii testów;
- czy konfiguracja lokalna i CI różnią się świadomie;
- czy sekrety nie są zapisane w kodzie.

## Rozdział pogłębiający: jak myśleć o temacie „Konfiguracja playwright.config.ts” w prawdziwym zespole

W projekcie komercyjnym temat „Konfiguracja playwright.config.ts” nie istnieje w izolacji. Dotyka organizacji pracy, sposobu zgłaszania błędów, tempa wydań, jakości danych oraz zaufania do pipeline'u. Najczęstszy błąd początkujących polega na tym, że uczą się narzędzia przez kopiowanie krótkich przykładów. Krótkie przykłady są dobre do demonstracji składni, ale nie uczą konsekwencji. A konsekwencje są tym, co odróżnia kod szkoleniowy od kodu utrzymywanego przez zespół przez kilka lat.

### Perspektywa testera

Tester powinien pytać: jakie ryzyko ograniczam? W kontekście tej lekcji szczególnie ważne jest: jawne decyzje o timeoutach, projektach, diagnostyce, reporterach, równoległości i zachowaniu testów w CI. Jeżeli test lub konfiguracja nie ogranicza żadnego ryzyka, prawdopodobnie jest tylko technicznym ćwiczeniem. To nie znaczy, że ćwiczenia są złe. Oznacza to, że w projekcie produkcyjnym każdy element automatyzacji powinien mieć uzasadnienie.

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

## Warsztat rozszerzony 1: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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


## Warsztat rozszerzony 2: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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


## Warsztat rozszerzony 3: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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


## Warsztat rozszerzony 4: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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


## Warsztat rozszerzony 5: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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


## Warsztat rozszerzony 6: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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


## Warsztat rozszerzony 7: Konfiguracja Playwright

Ta część rozszerza materiał o praktyczne sytuacje, które pojawiają się w pierwszych tygodniach budowania automatyzacji. Jej celem nie jest dodanie kolejnej definicji, ale pokazanie, jak podejmować decyzje, gdy projekt przestaje być ćwiczeniem i zaczyna być narzędziem zespołu. W centrum pozostaje: timeouty, projekty, baseURL, use, trace, screenshoty, wideo, retry, workers, reportery i konfigurację CI.

### Sytuacja projektowa

Wyobraź sobie zespół, który dopiero wprowadza Playwright. Aplikacja ma logowanie, panel użytkownika, kilka formularzy i API używane przez frontend. Manualna regresja zajmuje kilka godzin, a zespół chce zacząć od automatyzacji najważniejszych ścieżek. Pierwsza pokusa to napisać jak najwięcej testów. Lepsze podejście to napisać niewiele testów, ale takich, które ustanawiają standard: czytelne nazwy, stabilne lokatory, jawne dane, jednoznaczne asercje i diagnostyka.

Dla tematu „Konfiguracja Playwright” oznacza to, że każda decyzja powinna mieć uzasadnienie. Jeśli używasz konkretnej konfiguracji, zapisz dlaczego. Jeśli tworzysz katalog, określ co do niego trafia. Jeśli wybierasz lokator, sprawdź czy opisuje intencję użytkownika. Jeśli dodajesz retry, traktuj go jako mechanizm obserwacji niestabilności, a nie jako sposób ukrycia problemu.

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

Review powinno sprawdzać nie tylko to, czy kod działa. Dla tematu „Konfiguracja Playwright” recenzent powinien zapytać:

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

