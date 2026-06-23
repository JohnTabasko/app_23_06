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

Agent Docker stabilizuje środowisko: Node.js, przeglądarki i zależności systemowe są częścią obrazu. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

## 3. Post actions

Sekcja post/always jest kluczowa. Raporty i JUnit muszą być publikowane niezależnie od wyniku testów.

## 4. Etapy równoległe

Parallel stages mogą uruchamiać shardy lub przeglądarki. Wymagają jasnego nazewnictwa artefaktów. W profesjonalnej pracy z Playwrightem, to zagadnienie jest kluczowe dla stabilności i wydajności całego procesu. Należy pamiętać o izolacji, odpowiednim doborze API oraz unikaniu typowych antywzorców, takich jak sztywne timeouty czy nadmierne poleganie na strukturze DOM.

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


## Dobre praktyki i perspektywa inżynierska
Automatyzacja to proces ciągłego doskonalenia. Aby Twoje testy niosły realną wartość, stosuj się do poniższych zasad:
- **Testuj zachowanie, nie kod**: Skup się na tym, co widzi i robi użytkownik. Zmienne nazwy klas CSS nie powinny psuć Twoich testów.
- **Fail-fast**: Test powinien dawać jasny sygnał o błędzie tak szybko, jak to możliwe. Unikaj "wiszących" testów, które blokują kolejkę CI.
- **Ewoluuj**: Regularnie przeglądaj swoje testy. Usuwaj te, które są niestabilne i nie dają wartości, a refaktoryzuj te, które stają się zbyt skomplikowane.

## Głębsza analiza: Bezpieczeństwo

Testowanie bezpieczeństwa w Playwright może obejmować:
- **XSS**: Sprawdzanie czy formularze filtrują złośliwe skrypty.
- **Autoryzacja**: Weryfikacja czy użytkownik bez uprawnień nie ma dostępu do chronionych tras (nawet jeśli przycisk w menu jest ukryty).
- **Nagłówki**: Sprawdzanie obecności nagłówków bezpieczeństwa (CSP, HSTS) w odpowiedziach serwera.
