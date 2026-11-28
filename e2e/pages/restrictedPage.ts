import { type Locator, type Page } from '@playwright/test';
import { DashboardShell } from '../components/dashboardShell.ts';
import { BasePage } from './basePage.ts';

export class RestrictedPage extends BasePage {
  readonly dashboardShell: DashboardShell;
  readonly result: Locator;

  constructor(page: Page) {
    super(page, '/restricted', 'Restricted example');
    this.dashboardShell = new DashboardShell(page);
    this.result = page.getByText('You have access to the restricted example.', { exact: true });
  }
}
