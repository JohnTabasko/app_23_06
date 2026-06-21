# Narzędzia debugowania w Playwright

> Moduł dziewiąty uczy traktować awarię testu jak informację diagnostyczną, a nie przeszkodę do szybkiego obejścia. Debugowanie, stabilność i monitoring decydują o zaufaniu zespołu do automatyzacji.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik pracy z niepewnością. Test może zawieść z powodu produktu, danych, środowiska, konfiguracji, synchronizacji, integracji zewnętrznej albo błędu w samym teście. Dojrzałość polega na szybkim rozróżnianiu tych klas problemów.

Trzy zasady modułu:

1. **Nie naprawiaj objawu bez diagnozy.** Dłuższy timeout rzadko jest prawdziwym rozwiązaniem.
2. **Artefakty są częścią testu.** Trace, screenshot, logi i odpowiedzi API muszą być dostępne wtedy, gdy test zawiedzie.
3. **Flaky test to defekt procesu.** Nie wolno go ignorować tylko dlatego, że czasem przechodzi.


## Cel lekcji

Ta lekcja koncentruje się na: **Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI**. Główne ryzyko: **awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku**. Po lekturze powinieneś umieć postawić hipotezę diagnostyczną, zebrać dowody i zaproponować naprawę przyczyny, nie tylko objawu.

## Sytuacja przewodnia

test logowania przechodzi lokalnie, ale w CI sporadycznie pada po kliknięciu przycisku Zaloguj

## 1. Debugowanie jako proces

Debugowanie nie polega na losowym dodawaniu timeoutów. Zaczyna się od hipotezy: co mogło zawieść i jakie dane potwierdzą lub obalą tę hipotezę.

## 2. Trace Viewer

Trace Viewer pokazuje kroki, zrzuty DOM, akcje, sieć, konsolę i zrzuty ekranu. To podstawowe narzędzie diagnozy awarii w CI.

## 3. Inspector i page.pause

Inspector oraz `page.pause()` są świetne lokalnie, gdy chcesz przejść scenariusz krok po kroku. Nie zastępują jednak artefaktów CI.

## 4. Tryb UI

Tryb UI pomaga eksplorować testy, powtarzać wybrane scenariusze i obserwować przebieg. Jest narzędziem pracy lokalnej, nie mechanizmem stabilizacji.

## 5. Konsola i sieć

Błędy konsoli oraz odpowiedzi sieciowe często wyjaśniają, dlaczego UI nie osiągnął oczekiwanego stanu. Zbieraj je wtedy, gdy scenariusz zależy od frontendu i API.

## Przykład referencyjny

```typescript
import { test, expect } from '@playwright/test';

test('logowanie z diagnostyką kroków', async ({ page }, testInfo) => {
  page.on('console', (msg) => console.log(`[console:${msg.type()}] ${msg.text()}`));

  await test.step('Wejście na formularz logowania', async () => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /logowanie/i })).toBeVisible();
  });

  await test.step('Wysłanie danych logowania', async () => {
    await page.getByLabel('Adres e-mail').fill('qa@example.test');
    await page.getByLabel('Hasło').fill('Correct-Horse-Battery-7!');
    await page.getByRole('button', { name: 'Zaloguj' }).click();
  });

  await test.step('Weryfikacja panelu', async () => {
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('main')).toBeVisible();
  });

  await testInfo.attach('aktualny-url.txt', {
    body: page.url(),
    contentType: 'text/plain',
  });
});
```

Przykład pokazuje, że diagnostyka powinna być projektowana przed awarią. Po awarii jest za późno na zgadywanie, jakie dane byłyby przydatne.

## Lista kontrolna

- Czy awaria zostawia trace lub inny artefakt diagnostyczny?
- Czy test ma czytelne kroki?
- Czy dane testowe są możliwe do odtworzenia?
- Czy problem można sklasyfikować: produkt, dane, test, środowisko, integracja?
- Czy retry nie ukrywa przyczyny?
- Czy alert lub raport prowadzi do właściciela problemu?

## Warsztat 1: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 2: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 3: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 4: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 5: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 6: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 7: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 8: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 9: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 10: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 11: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 12: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 13: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 14: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 15: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 16: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 17: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 18: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 19: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 20: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 21: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 22: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 23: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 24: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 25: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 26: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 27: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 28: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 29: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 30: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 31: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 32: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 33: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 34: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 35: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 36: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 37: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 38: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 39: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 40: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 41: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 42: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 43: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 44: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 45: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 46: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 47: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 48: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 49: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 50: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 51: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 52: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 53: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 54: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 55: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 56: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 57: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 58: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 59: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 60: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 61: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 62: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 63: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 64: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 65: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 66: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 67: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 68: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 69: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 70: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 71: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 72: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 73: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 74: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 75: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 76: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 77: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 78: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 79: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 80: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 81: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 82: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 83: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 84: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 85: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 86: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 87: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 88: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 89: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 90: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 91: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 92: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 93: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 94: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 95: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 96: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 97: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 98: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awaria testu kończy się komunikatem timeout, ale zespół nie ma danych, aby ustalić, czy problem leży w produkcie, danych, teście czy środowisku. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 99: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 100: Timeout jako objaw

Timeout oznacza, że oczekiwany stan nie pojawił się w czasie. Nie mówi dlaczego. Przed zwiększeniem timeoutu sprawdź lokator, dane, sieć, konsolę, stan backendu i rzeczywisty warunek oczekiwania.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 101: Praca zespołowa

Flaky test powinien mieć właściciela i status. Zespół musi wiedzieć, czy test jest quarantined, naprawiany, usunięty czy uznany za błąd produktu. Ignorowanie niestabilności niszczy zaufanie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 102: CI

W CI najważniejsze są artefakty i powtarzalność. Jeżeli awaria występuje tylko w pipeline, zapisz shard, worker, środowisko, zmienne, wersję przeglądarki i dane wejściowe.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 103: Review

Podczas review testu zapytaj: czy po awarii będę wiedział, co sprawdzić? Czy test ma kroki? Czy asercje są znaczące? Czy cleanup działa po błędzie? Czy retry jest uzasadniony?

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 104: Ćwiczenie

Weź test związany z tematem „Narzędzia debugowania w Playwright”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 105: Hipoteza diagnostyczna

Dla tematu „Narzędzia debugowania w Playwright” zacznij od hipotezy. Obszar lekcji to Inspector, Trace Viewer, tryb UI, page.pause, debugowanie w VS Code, logi konsoli, sieć i artefakty CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.
