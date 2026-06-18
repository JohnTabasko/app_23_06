import type { Lesson } from "../../../renderer/types";
export const lesson11_3: Lesson = {
  id: "11.3", moduleId: 11, title: "Jenkins Integration", duration: "90 min",
  description: "Jenkinsfile, Declarative Pipeline, parallel stages, JUnit, HTML Publisher, Docker agent, post actions",
  order: 3, difficulty: "advanced",
  tags: ["Jenkins","Jenkinsfile","pipeline","parallel","JUnit","Docker"],
  content: {
    objective: `Po ukonczeniu tej lekcji bedziesz umial: tworzyc Jenkinsfile, konfigurowac parallel stages z Docker agent, publikowac JUnit/HTML reports, dodawac post actions z powiadomieniami.`,
    theory: `# 11.3: Jenkins Integration

## Dlaczego Jenkins?

Jenkins to najstarszy i najbardziej elastyczny serwer CI/CD. **Jenkinsfile** (Declarative Pipeline) pozwala zdefiniowac caly proces CI/CD jako kod w repozytorium. Docker agent zapewnia spojne srodowisko.

## Jenkinsfile — struktura

Jenkinsfile uzywa jezyka Groovy. Declarative Pipeline jest prostszy i czytelniejszy niz Scripted Pipeline.

Agent Docker gwarantuje to samo srodowisko przy kazdym buildzie — koniec z problemami "u mnie dziala".

Parallel stage'e pozwalaja uruchamiac testy na wielu przegladarkach rownolegle.

Post actions wykonuja sie zawsze po buildzie (always, success, failure, unstable).

\`\`\`groovy
pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.60.0-focal' } }
  environment {
    PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'junit.xml'
  }
  stages {
    stage('Test') {
      parallel {
        stage('Chromium') {
          steps { sh 'npx playwright test --project=chromium' }
        }
        stage('Firefox') {
          steps { sh 'npx playwright test --project=firefox' }
        }
      }
    }
  }
  post {
    always {
      junit 'junit.xml'
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html'])
      cleanWs()
    }
    failure {
      emailext(body: 'Tests FAILED', subject: 'FAILED', to: 'team@test.pl')
    }
  }
}
\`\`\`

## Kluczowe elementy

- **agent { docker }** — spojne srodowisko (Playwright Docker image)
- **parallel** — rownolegle stage'e (Chromium + Firefox jednoczesnie)
- **post { always }** — publikuj wyniki nawet gdy testy failna
- **post { failure }** — powiadomienia email tylko przy failu (nie spamuj)
- **cleanWs()** — sprzataj workspace po buildzie`,
    codeExamples: [`pipeline {
  agent { docker { image "mcr.microsoft.com/playwright:v1.60.0-focal" } }
  stages {
    stage("Test") {
      parallel {
        stage("Chrome") { steps { sh "npx playwright test --project=chromium" } }
        stage("Firefox") { steps { sh "npx playwright test --project=firefox" } }
      }
    }
  }
  post { always { junit "junit.xml" } }
}`],
    exercises: [
      { id: "ex-11-3-1", title: "Jenkinsfile", description: "Stworz Declarative Pipeline." },
      { id: "ex-11-3-2", title: "Parallel stages", description: "2 przegladarki rownolegle." },
      { id: "ex-11-3-3", title: "JUnit reports", description: "Publikuj wyniki testow." },
      { id: "ex-11-3-4", title: "Docker agent", description: "Skonfiguruj Playwright image." },
      { id: "ex-11-3-5", title: "Post actions", description: "Dodaj emailext przy failure." }
    ],
    quiz: [
      { id: "q11-3-1", question: "Jenkins pipeline?", options: ["Nic","CI/CD jako kod w Jenkinsfile","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q11-3-2", question: "Declarative vs Scripted?", options: ["To samo","Declarative: prostszy. Scripted: wiecej kontroli","Scripted lepszy","Brak"], correctAnswer: 1 },
      { id: "q11-3-3", question: "Docker agent?", options: ["Nic","Kontener Docker jako srodowisko build","Nowy","Plugin"], correctAnswer: 1 },
      { id: "q11-3-4", question: "Post actions?", options: ["Nic","Akcje po buildzie: always, success, failure","Nowy","Plugin"], correctAnswer: 1 }
    ],
    references: [
      { title: "Jenkins Pipeline Docs", url: "https://www.jenkins.io/doc/book/pipeline/" }
    ],
    tipsAndTricks: [
      "Docker agent = spojne srodowisko — koniec z problemami ze rodowiskami.",
      "parallel dla shardingu — 4 stage'e = 4x szybciej.",
      "post { always { cleanWs() } } — nie zostawiaj smieci po buildzie.",
      "emailext tylko przy failure — nie spamuj przy sukcesie."
    ],
    commonMistakes: [
      { mistake: "Brak Docker agent", solution: "Roznice w srodowiskach — testy failuja przez brakujace zaleznosci systemowe." },
      { mistake: "Brak post actions", solution: "Brak powiadomien o failu — nikt nie wie ze testy nie przeszly." }
    ]
  }
};
