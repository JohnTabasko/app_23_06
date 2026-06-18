import type { Lesson } from "../../../renderer/types";
export const lesson10_1: Lesson = {
  id: "10.1", moduleId: 10, title: "Raportowanie wbudowane", duration: "90 min",
  description: "HTML, JSON, JUnit, GitHub, List, Dot, Line, Blob reporters + attachments",
  order: 1, difficulty: "intermediate",
  tags: ["reporters","HTML","JSON","JUnit","GitHub","blob"],
  content: {
    objective: "Po ukonczeniu tej lekcji bedziesz umial: konfigurowac wszystkie wbudowane reporters, dodawac attachments, dobierac strategie raportowania per srodowisko.",
    theory: "# 10.1: Raportowanie wbudowane\n\n## Reporter configuration\n\nPlaywright oferuje 8 wbudowanych reporterow. Kazdy sluzy innemu celowi:\n\n- **HTML** - interaktywny raport dla developerow (filtrowanie, screenshoty, trace)\n- **JSON** - dane maszynowe do wlasnych dashboardow\n- **JUnit** - standardowy XML dla CI/CD (Jenkins, GitLab, Azure)\n- **GitHub** - adnotacje w Pull Requestach\n- **List** - czytelny output konsoli (domyslny)\n- **Dot** - minimalistyczny (kropki)\n- **Line** - jeden wiersz na test\n- **Blob** - do shardingu (merge wielu raportow)\n\n```typescript\nreporter: [\n  ['html', { outputFolder: 'playwright-report', open: 'on-failure' }],\n  ['json', { outputFile: 'test-results.json' }],\n  ['junit', { outputFile: 'junit.xml' }],\n  ['github'],\n  ['line'],\n],\n```\n\n## HTML Reporter\n\nNajbogatszy wizualnie reporter: filtrowanie po statusie, wyszukiwarka testow, podglad screenshotow, video i trace bezposrednio w raporcie. Opcja `open: 'on-failure'` otwiera raport tylko gdy testy failna - oszczedza czas.\n\n## JSON Reporter\n\nStrukturalny format do wlasnych pipeline'ow analitycznych i integracji z narzedziami typu Grafana.\n\n## JUnit Reporter\n\nFormat XML rozumiany przez wszystkie platformy CI/CD. Automatycznie pokazuje wyniki w interfejsie CI.\n\n## GitHub Reporter\n\nAutomatycznie dodaje adnotacje w PR pokazujac ktore testy failnely i gdzie w kodzie.\n\n## Blob Reporter\n\nNiezbedny przy shardingu - kazdy shard tworzy wlasny blob report. Na koncu merge:\n```bash\nnpx playwright merge-reports --reporter=html ./blob-reports\n```\n\n## Attachments\n\n```typescript\nawait testInfo.attach('screenshot', { body: await page.screenshot(), contentType: 'image/png' });\n```\n\n## Environment-based\n\n```typescript\nconst isCI = !!process.env.CI;\nreporter: isCI ? [['github'], ['junit']] : [['html', { open: 'on-failure' }], ['line']],\n```",
    codeExamples: [
      "reporter: [['html',{open:'on-failure'}],['json'],['junit'],['github'],['line']]",
      "const isCI=!!process.env.CI; reporter: isCI?[['github'],['junit']]:[['html'],['line']]"
    ],
    exercises: [
      { id: "ex-10-1-1", title: "HTML reporter", description: "Skonfiguruj z open:'on-failure'." },
      { id: "ex-10-1-2", title: "JSON reporter", description: "Dla analytics pipeline." },
      { id: "ex-10-1-3", title: "JUnit reporter", description: "Dla CI/CD." },
      { id: "ex-10-1-4", title: "GitHub reporter", description: "Adnotacje w PR." },
      { id: "ex-10-1-5", title: "Blob reporter", description: "Sharding + merge." }
    ],
    quiz: [
      { id: "q10-1-1", question: "HTML reporter?", options: ["Nic","Interaktywny raport z podgladem screenshot/video/trace","Format","Plugin"], correctAnswer: 1 },
      { id: "q10-1-2", question: "JUnit reporter?", options: ["Nic","XML standardowy dla CI/CD","Format","Plugin"], correctAnswer: 1 },
      { id: "q10-1-3", question: "Blob reporter?", options: ["Nic","Do shardingu - merge wielu raportow w jeden","Format","Plugin"], correctAnswer: 1 },
      { id: "q10-1-4", question: "GitHub reporter?", options: ["Nic","Adnotacje w GitHub PR","Format","Plugin"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright Reporters", url: "https://playwright.dev/docs/test-reporters" }
    ],
    tipsAndTricks: [
      "HTML dla dev, JSON dla analytics, JUnit dla CI, GitHub dla PR.",
      "Blob przy shardingu - merge na koniec.",
      "open: 'on-failure' - raport otwiera sie tylko gdy potrzebny."
    ],
    commonMistakes: [
      { mistake: "Brak JUnit w CI", solution: "CI nie pokazuje wynikow testow." },
      { mistake: "Tylko jeden reporter", solution: "Uzywaj wielu: HTML+JSON+JUnit+GitHub." }
    ]
  }
};
