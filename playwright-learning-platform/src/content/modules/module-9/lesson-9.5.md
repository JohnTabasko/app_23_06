# Logowanie, monitoring i alerty

> Moduł dziewiąty uczy traktować awarię testu jak informację diagnostyczną, a nie przeszkodę do szybkiego obejścia. Debugowanie, stabilność i monitoring decydują o zaufaniu zespołu do automatyzacji.

## Jak czytać ten moduł

Czytaj ten moduł jak podręcznik pracy z niepewnością. Test może zawieść z powodu produktu, danych, środowiska, konfiguracji, synchronizacji, integracji zewnętrznej albo błędu w samym teście. Dojrzałość polega na szybkim rozróżnianiu tych klas problemów.

Trzy zasady modułu:

1. **Nie naprawiaj objawu bez diagnozy.** Dłuższy timeout rzadko jest prawdziwym rozwiązaniem.
2. **Artefakty są częścią testu.** Trace, screenshot, logi i odpowiedzi API muszą być dostępne wtedy, gdy test zawiedzie.
3. **Flaky test to defekt procesu.** Nie wolno go ignorować tylko dlatego, że czasem przechodzi.


## Cel lekcji

Ta lekcja koncentruje się na: **logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI**. Główne ryzyko: **awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić**. Po lekturze powinieneś umieć postawić hipotezę diagnostyczną, zebrać dowody i zaproponować naprawę przyczyny, nie tylko objawu.

## Sytuacja przewodnia

nocna regresja pada na wielu testach płatności i zespół musi szybko ustalić, czy to awaria aplikacji, bramki płatniczej czy danych

## 1. Logi strukturalne

Log strukturalny ma pola, które można filtrować: test, środowisko, correlation id, użytkownik testowy, status, czas. To lepsze niż luźny tekst.

## 2. Metryki

Metryki pokazują trendy: czas testów, liczba retry, najczęstsze awarie, flakiness rate, czas diagnostyki. Trend jest ważniejszy niż pojedynczy incydent.

## 3. Alerty

Alert powinien trafiać do właściwych osób i zawierać kontekst. Alert bez linku do raportu i artefaktów powoduje tylko hałas.

## 4. Console logs

Logi konsoli przeglądarki pomagają diagnozować błędy frontendu. Warto je zbierać przy awariach UI, ale nie zalewać nimi raportu bez potrzeby.

## 5. Integracja z CI

CI powinno publikować raporty, trace, screenshoty, wideo i dane diagnostyczne zawsze przy awarii. Bez artefaktów monitoring testów jest niepełny.

## Przykład referencyjny

```typescript
test('płatność ma kontekst diagnostyczny', async ({ page }, testInfo) => {
  const correlationId = `e2e-${crypto.randomUUID()}`;
  await page.context().setExtraHTTPHeaders({ 'x-correlation-id': correlationId });

  await testInfo.attach('correlation-id.txt', {
    body: correlationId,
    contentType: 'text/plain',
  });

  await page.goto('/checkout');
  await expect(page.getByRole('heading', { name: 'Płatność' })).toBeVisible();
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

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 2: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 9: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 10: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 17: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 18: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 25: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 26: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 33: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 34: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 41: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 42: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 49: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 50: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 57: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 58: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 65: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 66: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 73: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 74: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 81: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 82: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 89: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 90: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 97: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 98: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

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

Weź test związany z tematem „Logowanie, monitoring i alerty”. Usuń z niego jeden zgadywany timeout, dodaj krok diagnostyczny, załącznik albo correlation id, a następnie opisz, jak sklasyfikowałbyś trzy możliwe awarie.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 105: Hipoteza diagnostyczna

Dla tematu „Logowanie, monitoring i alerty” zacznij od hipotezy. Obszar lekcji to logi strukturalne, zbieranie metryk, alerty Slack, zbieranie console logów i integracja z CI. Hipoteza powinna być sprawdzalna: na przykład „element jest zasłonięty”, „API zwraca 500”, „sesja wygasła”, „dane są współdzielone”.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 106: Klasyfikacja problemu

Ryzyko tej lekcji brzmi: awarie testów są widoczne dopiero jako czerwony pipeline, bez kontekstu, trendów i informacji, kogo należy powiadomić. Klasyfikuj awarie na produkt, test, dane, środowisko, konfigurację i zależność zewnętrzną. Bez klasyfikacji zespół będzie naprawiał losowe fragmenty kodu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.

## Warsztat 107: Artefakty

Trace, screenshot, wideo, log konsoli, request/response, aktualny URL i identyfikator korelacji odpowiadają na różne pytania. Dobierz artefakt do typu scenariusza, zamiast zbierać wszystko bez celu.

Debugowanie jest umiejętnością systemową. Im lepiej test opisuje swój stan i zostawia dowody, tym mniej czasu zespół traci na odtwarzanie problemów lokalnie.
