import type { Lesson } from "../../../renderer/types";
export const lesson6_3: Lesson = {
  id: "6.3", moduleId: 6, title: "Wzorzec komponentu", duration: "90 min",
  description: "Reusable komponenty UI: Modal, Table, Header, Pagination — kompozycja ponad dziedziczenie", order: 3, difficulty: "intermediate", tags: ["component", "reusable", "modal", "table", "composition"],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał: identyfikować powtarzalne fragmenty UI i wyodrębniać je jako komponenty, tworzyć komponenty z root locator dla pełnej izolacji, komponować strony z komponentów zamiast dziedziczenia.`,
    theory: `# 6.3: Wzorzec komponentu (Component Pattern)

## Component vs Page — kluczowa różnica

Page Object reprezentuje całą stronę. Component reprezentuje fragment UI który powtarza się na wielu stronach.

**Zasada**: jeśli ten sam fragment występuje na 2+ stronach — wyodrębnij go jako komponent.

| Page Object | Component |
|-------------|-----------|
| Cała strona | Fragment UI |
| Ma URL | Osadzony |
| 1 instancja | Wiele instancji |
| Przyjmuje Page | Przyjmuje Locator (root) |

## Root locator — fundament izolacji

Komponent dostaje Locator jako root. Wszystkie wewnętrzne selektory są scoped. Dzięki temu nie kolidują z innymi elementami.

\`\`\`typescript
export class ModalComponent {
  readonly root: Locator;
  constructor(root: Locator) { this.root = root; }
  private confirmBtn = () => this.root.getByRole('button', { name: 'OK' });
  async confirm() { await this.confirmBtn().click(); }
  async isVisible() { return await this.root.isVisible(); }
}
\`\`\`

## Komponowanie strony

\`\`\`typescript
export class ProductsPage {
  readonly header: HeaderComponent;
  readonly table: TableComponent;
  constructor(page: Page) {
    this.header = new HeaderComponent(page.locator('header'));
    this.table = new TableComponent(page.locator('table'));
  }
}
\`\`\`

## Dynamiczne listy

\`\`\`typescript
async function getCards(container: Locator): Promise<ProductCard[]> {
  const count = await container.count();
  return Array.from({ length: count }, (_, i) => new ProductCard(container.nth(i)));
}
\`\`\`

## Kiedy tworzyć komponent?
- ✅ Header/footer — na KAŻDEJ stronie
- ✅ Modal/tabela — powtarzają się
- ❌ Unikalny formularz — nie warto`,
    codeExamples: [`const modal = new ModalComponent(page.locator('.modal'));
await expect(modal.root).toBeVisible();
await modal.confirm();
await expect(modal.root).toBeHidden();`,`export class ProductsPage {
  readonly header: HeaderComponent;
  readonly table: TableComponent;
  constructor(page: Page) {
    this.header = new HeaderComponent(page.locator('header'));
    this.table = new TableComponent(page.locator('table'));
  }
}`],
    exercises: [{ id: "ex-6-3-1", title: "HeaderComponent", description: "Wyodrębnij header." },{ id: "ex-6-3-2", title: "ModalComponent", description: "confirm/cancel." },{ id: "ex-6-3-3", title: "TableComponent", description: "getRowCount/getCell." },{ id: "ex-6-3-4", title: "Kompozycja", description: "Zbuduj stronę." },{ id: "ex-6-3-5", title: "Lista", description: "Fabryka kart." }],
    quiz: [{ id: "q6-3-1", question: "Component vs Page?", options: ["To samo", "Page=ca\u0142a, Component=fragment", "Component wi\u0119kszy", "Page to komponent"], correctAnswer: 1 },{ id: "q6-3-2", question: "Root locator?", options: ["URL", "Bazowy lokator \u2014 child scoped", "Selektor", "HTML"], correctAnswer: 1 },{ id: "q6-3-3", question: "Kiedy komponent?", options: ["Zawsze", "Gdy UI na 2+ stronach", "Nigdy", "Formularze"], correctAnswer: 1 }],
    references: [{ title: "POM Guide", url: "https://playwright.dev/docs/pom" }],
    tipsAndTricks: ["Root locator to klucz.","Komponent z Locator, nie Page.","Fabryka dla list.","Kompozycja > dziedziczenie: komponenty mozna latwo podmieniac bez zmian hierarchii."],
    commonMistakes: [{ mistake: "Komponent z Page", solution: "Locator, nie Page." },{ mistake: "Jednorazowy", solution: "Wyodrębniaj przy drugim użyciu." }],
  },
};
