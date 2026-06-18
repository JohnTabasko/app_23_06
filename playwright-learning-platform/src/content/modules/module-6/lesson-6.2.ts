import type { Lesson } from "../../../renderer/types";
export const lesson6_2: Lesson = {
  id: "6.2", moduleId: 6, title: "Wzorzec BasePage", duration: "90 min",
  description: "Wspolna klasa bazowa: nawigacja, wait, screenshot, scroll, logging - dziedziczenie w akcji",
  order: 2, difficulty: "intermediate",
  tags: ["BasePage","inheritance","utilities","navigation","logging"],
  content: {
    objective: "Po ukonczeniu tej lekcji bedziesz umial: tworzyc klase BasePage z wspolna funkcjonalnoscia, dziedziczyc we wszystkich stronach, implementowac utility methods.",
    theory: "# 6.2: Wzorzec BasePage\n\n## Dlaczego BasePage?\n\nKazda strona w aplikacji potrzebuje tych samych podstawowych operacji: nawigacji (goto), czekania na zaladowanie, robienia screenshotow przy bledach. Zamiast kopiowac ten sam kod do kazdej klasy PageObject - **wydziel go do wspolnej klasy bazowej**. To fundament zasady DRY.\n\n## Struktura BasePage\n\nBasePage zawiera wszystko co jest wspolne dla wszystkich stron: odniesienie do page (protected), goto(), waitForPageLoad(), gettery dla headera/footera, screenshot, scroll, localStorage helpers.\n\n```typescript\nimport { Page, Locator } from '@playwright/test';\n\nexport class BasePage {\n  protected page: Page;\n\n  constructor(page: Page) { this.page = page; }\n\n  async goto(path: string = ''): Promise<void> {\n    await this.page.goto(path);\n    await this.page.waitForLoadState('networkidle');\n  }\n\n  async waitForPageLoad(): Promise<void> {\n    await this.page.waitForLoadState('networkidle');\n    await this.page.locator('.spinner').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});\n  }\n\n  get header(): Locator { return this.page.locator('header'); }\n  get footer(): Locator { return this.page.locator('footer'); }\n\n  async takeScreenshot(name: string): Promise<string> {\n    const path = `screenshots/${name}-${Date.now()}.png`;\n    await this.page.screenshot({ path, fullPage: true });\n    return path;\n  }\n\n  async scrollToBottom(): Promise<void> {\n    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));\n  }\n}\n```\n\n## Dziedziczenie - LoginPage extends BasePage\n\n```typescript\nexport class LoginPage extends BasePage {\n  private emailInput = () => this.page.getByTestId('email-input');\n  private passwordInput = () => this.page.getByTestId('password-input');\n  private submitButton = () => this.page.getByTestId('login-submit');\n\n  constructor(page: Page) { super(page); } // KONIECZNIE wywolaj super!\n\n  async goto(): Promise<void> { await super.goto('/login'); }\n\n  async login(email: string, password: string): Promise<void> {\n    await this.emailInput().fill(email);\n    await this.passwordInput().fill(password);\n    await this.submitButton().click();\n    await this.waitForPageLoad(); // metoda z BasePage!\n  }\n}\n```\n\n## protected vs private\n\n- **protected** - dostepne w klasach potomnych (page, header, footer)\n- **private** - tylko wewnatrz BasePage (wewnetrzna logika)\n\n## Template Method Pattern\n\nBasePage definiuje szkielet algorytmu, klasy potomne implementuja szczegoly:\n\n```typescript\nexport abstract class BasePage {\n  protected abstract url: string; // kazda strona MUSI podac URL\n\n  async navigateAndVerify(): Promise<void> {\n    await this.goto();\n    await this.beforeVerify();\n    await this.verifyPageLoaded();\n    await this.afterVerify();\n  }\n\n  protected abstract goto(): Promise<void>;\n  protected abstract verifyPageLoaded(): Promise<void>;\n  protected async beforeVerify(): Promise<void> {}  // opcjonalny hook\n  protected async afterVerify(): Promise<void> {}   // opcjonalny hook\n}\n```",
    codeExamples: [ "export class BasePage {\n  protected page: Page;\n  constructor(page: Page) { this.page = page; }\n  async goto(path: string) { await this.page.goto(path); await this.page.waitForLoadState('networkidle'); }\n  async takeScreenshot(name: string) { return await this.page.screenshot({ path: name + '.png', fullPage: true }); }\n  get header() { return this.page.locator('header'); }\n}\nexport class LoginPage extends BasePage {\n  private email = () => this.page.getByTestId('email');\n  constructor(page: Page) { super(page); }\n  async goto() { await super.goto('/login'); }\n  async login(e: string, p: string) { await this.email().fill(e); }\n}" ],
    exercises: [
      { id: "ex-6-2-1", title: "Stworz BasePage", description: "Dodaj goto(), waitForPageLoad(), takeScreenshot()." },
      { id: "ex-6-2-2", title: "LoginPage extends BasePage", description: "Niech LoginPage dziedziczy z BasePage." },
      { id: "ex-6-2-3", title: "Abstract BasePage", description: "Zdefiniuj abstract url." },
      { id: "ex-6-2-4", title: "Template method", description: "Zaimplementuj navigateAndVerify()." },
      { id: "ex-6-2-5", title: "Common locators", description: "Dodaj header, footer jako gettery." }
    ],
    quiz: [
      { id: "q6-2-1", question: "Dlaczego BasePage?", options: ["Niepotrzebna","DRY - wspolny kod w jednym miejscu","Estetyka","Plugin"], correctAnswer: 1 },
      { id: "q6-2-2", question: "protected vs private?", options: ["To samo","protected: dostepne w potomnych. private: tylko BasePage","Private wszedzie","Protected wszedzie"], correctAnswer: 1 },
      { id: "q6-2-3", question: "Co robi super()?", options: ["Nic","Wywoluje konstruktor klasy nadrzednej - konieczne!","Tworzy strone","Usuwa strone"], correctAnswer: 1 },
      { id: "q6-2-4", question: "Template method?", options: ["Szablon HTML","Metoda definiujaca szkielet algorytmu z hookami","Nowy jezyk","Plugin"], correctAnswer: 1 },
      { id: "q6-2-5", question: "Ile kodu w BasePage?", options: ["Wszystko","Tylko rzeczywiscie wspolny - min 2 strony go uzywaja","Nic","Max 100 linii"], correctAnswer: 1 }
    ],
    references: [
      { title: "Playwright POM Guide", url: "https://playwright.dev/docs/pom" }
    ],
    tipsAndTricks: [
      "BasePage to inwestycja - kazda wspolna metoda to mniej kodu w podklasach.",
      "Lazy gettery (() => page.locator(...)) w klasach potomnych - zawsze swieze.",
      "Template method: definiuj szkielet w BasePage, nadpisuj hooki w podklasach."
    ],
    commonMistakes: [
      { mistake: "Zapominanie super(page)", solution: "Zawsze wywoluj super(page) jako pierwsza linie konstruktora." },
      { mistake: "Zbyt duzy BasePage (God Object)", solution: "BasePage tylko dla rzeczywiscie wspolnych metod." }
    ]
  }
};
