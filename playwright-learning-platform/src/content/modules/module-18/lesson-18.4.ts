import type { Lesson } from "../../../renderer/types";

export const lesson18_4: Lesson = {
  "id": "18.4",
  "moduleId": 18,
  "title": "Git workflow testera",
  "duration": "120 min",
  "description": "Branching, pull request, rebase vs merge, konflikty, git bisect, revert, cherry-pick, conventional commits i code review testów.",
  "order": 4,
  "difficulty": "beginner",
  "tags": [
    "git",
    "pull-request",
    "code-review",
    "rebase",
    "merge",
    "bisect",
    "conventional-commits"
  ],
  "content": {
    "objective": "Po ukończeniu lekcji potrafisz bezpiecznie pracować z Gitem w projekcie testowym, przygotować czytelny pull request, rozwiązać konflikt, cofnąć zmianę i użyć historii repozytorium do diagnozy regresji.",
    "theory": "# Git workflow testera\n\n## 1. Git jako narzędzie jakości\n\nGit nie jest wyłącznie narzędziem programistów. Tester automatyzujący pracuje z kodem, konfiguracją, danymi testowymi, pipeline’ami i dokumentacją. Każda zmiana w tych obszarach powinna być możliwa do przejrzenia, odtworzenia, cofnięcia i powiązania z decyzją projektową. Git jest pamięcią techniczną zespołu.\n\nDobra historia repozytorium pomaga odpowiedzieć na pytania: kiedy test zaczął być flaky, kto zmienił kontrakt API, dlaczego zwiększono timeout, co dokładnie zawierał release. Zła historia — pełna przypadkowych commitów i nieopisanych zmian — utrudnia diagnozę.\n\n## 2. Branching i pull request\n\nTypowy workflow wygląda następująco:\n\n1. Utwórz branch z nazwą opisującą cel, np. `test/checkout-smoke`.\n2. Wprowadź małą, spójną zmianę.\n3. Uruchom lokalnie właściwe testy.\n4. Otwórz pull request z opisem intencji, ryzyka i sposobu weryfikacji.\n5. Odpowiedz na review i popraw historię, jeśli trzeba.\n6. Scal zmianę dopiero po przejściu quality gate.\n\nPull request nie jest formalnością. Jest miejscem rozmowy o jakości zmiany. W testach warto opisywać nie tylko „co dodano”, ale również „jakie ryzyko ten test pokrywa” i „dlaczego wybrano taki poziom testu”.\n\n## 3. Commit jako jednostka sensu\n\nDobry commit jest mały i spójny. Zmienianie testów, konfiguracji CI, formatowania i danych produkcyjnych w jednym commicie utrudnia review i cofanie zmian. Tester powinien umieć podzielić pracę na logiczne kroki.\n\nConventional Commits pomagają utrzymać czytelną historię:\n\n```text\ntest(checkout): add smoke coverage for guest purchase\nfix(api): update order contract assertion after schema change\nchore(ci): publish playwright trace artifacts on failure\nrefactor(pom): extract cart summary component\n```\n\nNie chodzi o modę, lecz o wyszukiwalność i automatyzację changeloga.\n\n## 4. Merge, rebase i konflikty\n\n`merge` zachowuje historię gałęzi, `rebase` przepisuje commity na aktualną bazę. W wielu zespołach rebase służy do utrzymania liniowej historii przed mergem. Trzeba jednak pamiętać: nie należy rebasingować publicznych branchy, na których pracują inni, bez uzgodnienia.\n\nKonflikty są normalne. Przy konfliktach w testach szczególnie uważaj na:\n\n- usunięcie asercji dodanej przez inną osobę;\n- nadpisanie konfiguracji CI;\n- zdublowanie danych testowych;\n- przypadkowe przywrócenie starego selektora;\n- utratę zmian w lockfile.\n\nPo rozwiązaniu konfliktu zawsze uruchom testy dotyczące konfliktowanego obszaru.\n\n## 5. Revert, reset i cherry-pick\n\n`revert` tworzy nowy commit odwracający zmianę. Jest bezpieczny dla współdzielonej historii. `reset` przesuwa wskaźnik brancha i może usunąć commity z historii lokalnej; należy używać go ostrożnie. `cherry-pick` przenosi pojedynczy commit na inną gałąź, np. hotfix testu do release branch.\n\nTester powinien preferować `revert` przy cofaniu zmian już wypchniętych do repozytorium. Historia pozostaje wtedy czytelna.\n\n## 6. Git bisect jako narzędzie diagnozy regresji\n\n`git bisect` pozwala znaleźć commit, który wprowadził regresję, metodą wyszukiwania binarnego. To niedoceniane narzędzie testera. Jeżeli test przechodził tydzień temu, a dziś nie przechodzi, bisect może wskazać winny commit znacznie szybciej niż ręczne przeglądanie historii.\n\nSchemat:\n\n```bash\ngit bisect start\ngit bisect bad HEAD\ngit bisect good v1.24.0\n# uruchamiaj test i oznaczaj wynik:\ngit bisect good\n# albo:\ngit bisect bad\ngit bisect reset\n```\n\nMożna też zautomatyzować bisect skryptem uruchamiającym konkretny test.\n\n## 7. Code review testów\n\nReview testów powinno obejmować:\n\n- czy test pokrywa istotne ryzyko;\n- czy poziom testu jest właściwy;\n- czy dane są izolowane;\n- czy asercje sprawdzają rezultat, a nie implementacyjne szczegóły;\n- czy diagnostyka wystarczy do analizy awarii w CI;\n- czy test nie wprowadza ukrytej zależności od kolejności;\n- czy nazwy są zrozumiałe dla osoby spoza autora.\n\nDobry komentarz review nie brzmi: „źle”. Brzmi raczej: „Ten test sprawdza walidację przez E2E, ale ta reguła wydaje się deterministyczna. Czy możemy przenieść ją do testu jednostkowego i zostawić jeden E2E dla całego przepływu?”.\n\n## 8. Podsumowanie\n\nGit jest narzędziem technicznym, ale jego największa wartość jest komunikacyjna. Dobra historia zmian, małe commity, czytelne pull requesty i świadome review sprawiają, że testy są łatwiejsze do utrzymania. Full stack tester powinien korzystać z Gita nie tylko do zapisywania kodu, lecz także do diagnozy regresji i budowania kultury jakości.\n\n## Pytania kontrolne\n\n1. Dlaczego commit powinien być mały i spójny?\n2. Kiedy bezpieczniej użyć revert niż reset?\n3. Jak git bisect pomaga w diagnozie flaky lub regresyjnego testu?\n4. Co powinien zawierać opis pull requesta z testami?\n5. Jak wygląda konstruktywny komentarz code review?\n",
    "codeExamples": [
      "# Przykładowy opis pull requesta\n\n## Cel\nDodanie smoke testu dla zakupu gościa w checkout.\n\n## Ryzyko pokrywane przez zmianę\nAwaria krytycznego przepływu sprzedażowego po zmianach w koszyku lub płatności.\n\n## Zakres\n- jeden test E2E oznaczony @smoke,\n- helper do utworzenia produktu testowego przez API,\n- publikacja trace przy awarii.\n\n## Weryfikacja\n- npm run test:smoke\n- npm run lint\n- npx tsc --noEmit\n",
      "# Automatyczny git bisect dla regresji testu\n\ngit bisect start\ngit bisect bad HEAD\ngit bisect good v1.24.0\n\ngit bisect run npm run test:smoke -- --grep \"guest checkout\"\n\ngit bisect reset\n"
    ],
    "exercises": [
      {
        "id": "ex-18-4-1",
        "title": "Opis PR",
        "description": "Napisz opis pull requesta dodającego test API dla autoryzacji eksportu faktur."
      },
      {
        "id": "ex-18-4-2",
        "title": "Conventional commits",
        "description": "Zaproponuj pięć commit message dla zmian: test, fix, refactor, chore i docs."
      },
      {
        "id": "ex-18-4-3",
        "title": "Konflikt w testach",
        "description": "Opisz, jak rozwiążesz konflikt w pliku Page Object, aby nie utracić asercji dodanej przez inną osobę."
      },
      {
        "id": "ex-18-4-4",
        "title": "Revert czy reset",
        "description": "Dla czterech sytuacji zdecyduj, czy użyć revert, reset czy checkout, i uzasadnij wybór."
      },
      {
        "id": "ex-18-4-5",
        "title": "Git bisect",
        "description": "Przygotuj procedurę użycia git bisect do znalezienia commita psującego test logowania."
      },
      {
        "id": "ex-18-4-6",
        "title": "Review testu",
        "description": "Przygotuj checklistę code review dla testu E2E i zastosuj ją do przykładowego scenariusza."
      }
    ],
    "quiz": [
      {
        "id": "q18-4-1",
        "question": "Dlaczego małe commity są korzystne?",
        "options": [
          "Ułatwiają review, revert i analizę historii",
          "Zawsze przyspieszają testy",
          "Zastępują CI",
          "Nie mają znaczenia"
        ],
        "correctAnswer": 0,
        "explanation": "Mały, spójny commit jest łatwiejszy do zrozumienia i cofnięcia."
      },
      {
        "id": "q18-4-2",
        "question": "Kiedy preferować git revert?",
        "options": [
          "Gdy cofamy zmianę obecną we współdzielonej historii",
          "Zawsze przed pierwszym commitem",
          "Tylko lokalnie bez commitów",
          "Nigdy"
        ],
        "correctAnswer": 0,
        "explanation": "Revert tworzy nowy commit i nie niszczy wspólnej historii."
      },
      {
        "id": "q18-4-3",
        "question": "Do czego służy git bisect?",
        "options": [
          "Do znalezienia commita wprowadzającego regresję",
          "Do formatowania kodu",
          "Do instalacji zależności",
          "Do publikacji raportów"
        ],
        "correctAnswer": 0,
        "explanation": "Bisect używa wyszukiwania binarnego w historii commitów."
      },
      {
        "id": "q18-4-4",
        "question": "Co powinien zawierać PR z testem?",
        "options": [
          "Cel, ryzyko, zakres i sposób weryfikacji",
          "Tylko screenshot",
          "Same commity bez opisu",
          "Wyłącznie link do zadania"
        ],
        "correctAnswer": 0,
        "explanation": "Opis PR powinien pomóc reviewerowi zrozumieć sens zmiany."
      },
      {
        "id": "q18-4-5",
        "question": "Co jest ryzykiem przy rozwiązywaniu konfliktów w testach?",
        "options": [
          "Utrata asercji lub diagnostyki dodanej przez inną osobę",
          "Zawsze szybszy pipeline",
          "Automatyczne naprawienie flaky testów",
          "Brak konieczności uruchamiania testów"
        ],
        "correctAnswer": 0,
        "explanation": "Konflikty w testach mogą przypadkowo usunąć ważne zabezpieczenia."
      },
      {
        "id": "q18-4-6",
        "question": "Co oznacza conventional commit typu test?",
        "options": [
          "Zmianę dotyczącą testów",
          "Błąd produkcyjny",
          "Zmianę stylów",
          "Release aplikacji"
        ],
        "correctAnswer": 0,
        "explanation": "Typ test opisuje dodanie lub zmianę testów."
      },
      {
        "id": "q18-4-7",
        "question": "Dlaczego rebase publicznego brancha wymaga ostrożności?",
        "options": [
          "Przepisuje historię, z której mogą korzystać inni",
          "Usuwa Node.js",
          "Zawsze psuje testy",
          "Nie działa z GitHubem"
        ],
        "correctAnswer": 0,
        "explanation": "Rebase zmienia identyfikatory commitów i może utrudnić pracę innym osobom."
      },
      {
        "id": "q18-4-8",
        "question": "Jaki komentarz review jest najbardziej konstruktywny?",
        "options": [
          "Źle",
          "Czy możemy przenieść tę walidację na niższy poziom testu, bo dotyczy deterministycznej reguły?",
          "Nie podoba mi się",
          "Usuń wszystko"
        ],
        "correctAnswer": 1,
        "explanation": "Dobry komentarz wyjaśnia ryzyko i proponuje kierunek poprawy."
      }
    ],
    "references": [
      {
        "title": "TypeScript Handbook",
        "url": "https://www.typescriptlang.org/docs/",
        "description": "Oficjalny podręcznik języka TypeScript."
      },
      {
        "title": "Node.js Documentation",
        "url": "https://nodejs.org/docs/latest/api/",
        "description": "Dokumentacja runtime’u Node.js i jego standardowych modułów."
      },
      {
        "title": "Git Documentation",
        "url": "https://git-scm.com/doc",
        "description": "Oficjalna dokumentacja systemu kontroli wersji Git."
      },
      {
        "title": "Conventional Commits",
        "url": "https://www.conventionalcommits.org/",
        "description": "Standard opisywania zmian w historii repozytorium."
      }
    ],
    "tipsAndTricks": [
      "Opis PR powinien mówić o ryzyku, a nie tylko o plikach zmienionych w diffie.",
      "Po konflikcie w testach zawsze uruchom testy z konfliktowanego obszaru.",
      "git bisect jest jednym z najbardziej niedocenianych narzędzi diagnostycznych testera.",
      "Conventional commits ułatwiają filtrowanie historii i automatyczny changelog."
    ],
    "commonMistakes": [
      {
        "mistake": "Duże, mieszane commity",
        "solution": "Dziel zmiany według intencji: test, refactor, config, docs."
      },
      {
        "mistake": "PR bez opisu ryzyka",
        "solution": "Opisz, jaki problem jakościowy rozwiązuje zmiana."
      },
      {
        "mistake": "Reset współdzielonej historii",
        "solution": "Dla zmian wypchniętych używaj revert, chyba że zespół uzgodni inaczej."
      },
      {
        "mistake": "Review wyłącznie składni",
        "solution": "Oceniaj poziom testu, dane, asercje, diagnostykę i koszt utrzymania."
      }
    ]
  }
};
