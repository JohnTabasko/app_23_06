# Integracja z Jenkinsem

> Moduł jedenasty przenosi automatyzację z komputera autora do procesu dostarczania oprogramowania. Dopiero w CI/CD testy stają się wspólną bramką jakości, a nie prywatnym skryptem uruchamianym lokalnie.

## Jak czytać ten moduł

Czytaj ten moduł przez pryzmat feedbacku. Pipeline ma odpowiedzieć szybko i wiarygodnie: czy zmiana jest bezpieczna, co się zepsuło, gdzie są dowody i kto powinien zareagować. Składnia konkretnej platformy jest drugorzędna wobec zasad: powtarzalność, sekrety, artefakty, równoległość i koszt.

Trzy zasady modułu:

1. **CI musi być odtwarzalne.** Każda zależność powinna być jawna.
2. **Artefakty muszą istnieć po awarii.** Czerwony pipeline bez raportu jest prawie bezużyteczny.
3. **Nie każdy test działa zawsze.** Zestaw testów dobieraj do ryzyka i momentu procesu.


## Cel lekcji

Ta lekcja koncentruje się na: **Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions**. Główne ryzyko: **Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii**. Po lekturze powinieneś umieć zaprojektować pipeline, który daje szybki feedback, publikuje diagnostykę i bezpiecznie obsługuje konfigurację.

## Sytuacja przewodnia

organizacja ma własny Jenkins i chce uruchamiać Playwright w kontenerze z publikacją JUnit oraz raportu HTML

## 1. Jenkinsfile jako kod

Pipeline w Jenkinsie powinien być wersjonowany w repozytorium. Ręczna konfiguracja joba utrudnia review i odtworzenie środowiska.

## 2. Agent Docker

Agent Docker stabilizuje środowisko: Node.js, przeglądarki i zależności systemowe są częścią obrazu.

## 3. Post actions

Sekcja post/always jest kluczowa. Raporty i JUnit muszą być publikowane niezależnie od wyniku testów.

## 4. Etapy równoległe

Parallel stages mogą uruchamiać shardy lub przeglądarki. Wymagają jasnego nazewnictwa artefaktów.

## 5. HTML Publisher

HTML Publisher ułatwia dostęp do raportu, ale trzeba kontrolować ścieżki, retencję i bezpieczeństwo dostępu.

## Przykład referencyjny

```groovy
pipeline {
  agent {
    docker { image 'mcr.microsoft.com/playwright:v1.61.0-jammy' }
  }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('E2E') { steps { sh 'npx playwright test --reporter=line,html,junit' } }
  }
  post {
    always {
      junit 'test-results/junit.xml'
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright Report'])
    }
  }
}
```

Przykład pokazuje wzorzec pipeline: deterministyczna instalacja, uruchomienie testów, zmienne środowiskowe i publikacja artefaktów zawsze, także po awarii.

## Lista kontrolna

- Czy pipeline używa deterministycznej instalacji zależności?
- Czy przeglądarki i zależności systemowe są jawnie instalowane albo dostarczone przez obraz?
- Czy sekrety są bezpieczne i nie trafiają do logów?
- Czy raporty i trace są publikowane przy awarii?
- Czy zestaw testów pasuje do typu zdarzenia: PR, main, nightly, release?
- Czy koszty i czas wykonania są monitorowane?

## Warsztat 1: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 2: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 3: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 4: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 5: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 6: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 7: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 8: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 9: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 10: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 11: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 12: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 13: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 14: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 15: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 16: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 17: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 18: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 19: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 20: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 21: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 22: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 23: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 24: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 25: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 26: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 27: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 28: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 29: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 30: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 31: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 32: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 33: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 34: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 35: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 36: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 37: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 38: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 39: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 40: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 41: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 42: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 43: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 44: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 45: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 46: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 47: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 48: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 49: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 50: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 51: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 52: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 53: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 54: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 55: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 56: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 57: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 58: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 59: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 60: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 61: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 62: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 63: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 64: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 65: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 66: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 67: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 68: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 69: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 70: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 71: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 72: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 73: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 74: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 75: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 76: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 77: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 78: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 79: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 80: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 81: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 82: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 83: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 84: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 85: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 86: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 87: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 88: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 89: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 90: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 91: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 92: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 93: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 94: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 95: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 96: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 97: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 98: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 99: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 100: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 101: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 102: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 103: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 104: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 105: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 106: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 107: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 108: Sekrety

Sekrety powinny pochodzić z bezpiecznego magazynu platformy. Nie wypisuj ich w logach, nie zapisuj w artefaktach i uważaj na pipeline uruchamiany z forków.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 109: Równoległość

Dzielenie testów i matrix skracają feedback, ale wymagają izolacji danych. Jeżeli testy walczą o ten sam stan, CI tylko szybciej ujawni problem.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 110: Strategia zestawów

Pull request potrzebuje szybkiego smoke. Main może uruchamiać szerszy zestaw. Nocna regresja może być pełna i kosztowna. Release powinien mieć bramkę jakości opartą o ryzyko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 111: Koszt

CI ma koszt finansowy i koszt uwagi zespołu. Optymalizuj cache, sharding i zakres testów, ale nie kosztem wiarygodności wyniku.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 112: Ćwiczenie

Weź pipeline dotyczący „Integracja z Jenkinsem”. Sprawdź, czy publikuje artefakty po awarii, czy sekrety są bezpieczne i czy zestaw testów jest dopasowany do zdarzenia. Zaproponuj jedną optymalizację czasu i jedną poprawę diagnostyki.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 113: Projekt pipeline

Dla tematu „Integracja z Jenkinsem” zaprojektuj pipeline od celu, nie od składni. Obszar lekcji to Jenkinsfile, Declarative Pipeline, etapy równoległe, JUnit, HTML Publisher, agent Docker i post actions. Najpierw zdecyduj, jaki feedback ma dostać zespół i jak szybko.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 114: Ryzyko CI/CD

Ryzyko tej lekcji brzmi: Jenkins uruchamia testy na niekontrolowanym agencie, a raporty nie są archiwizowane po awarii. Pipeline może być zielony bez wartości, czerwony bez diagnostyki albo tak wolny, że zespół przestaje go traktować jako część procesu.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.

## Warsztat 115: Artefakty

Raport HTML, JUnit, trace, screenshoty, wideo i logi są częścią wyniku testów. Jeśli nie są publikowane przy awarii, zespół traci najważniejsze dowody.

Dobre CI/CD nie polega na uruchamianiu wszystkiego zawsze. Polega na dostarczaniu właściwej informacji we właściwym momencie procesu wytwarzania oprogramowania.
