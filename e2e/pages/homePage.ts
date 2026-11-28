import { type Locator, type Page } from '@playwright/test';
import { DashboardShell } from '../components/dashboardShell.ts';
import { BasePage } from './basePage.ts';

export class HomePage extends BasePage {
  private readonly exampleButton: Locator;
  readonly dashboardShell: DashboardShell;
  readonly exampleStatus: Locator;

  constructor(page: Page) {
    super(page, '/', 'Welcome to Mantine');
    this.dashboardShell = new DashboardShell(page);
    this.exampleButton = page.getByRole('button', { exact: true, name: 'Load API example' });
    this.exampleStatus = page.getByRole('status');
  }

  async loadExample(): Promise<void> {
    await this.exampleButton.click();
  }

  async signOut(): Promise<void> {
    await this.dashboardShell.signOut();
  }
}
