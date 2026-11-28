import { type Locator, type Page } from '@playwright/test';

export class DashboardShell {
  readonly navigation: Locator;
  readonly navigationToggle: Locator;
  readonly signOutButton: Locator;

  constructor(page: Page) {
    this.navigation = page.getByRole('navigation', { exact: true, name: 'Navigation' });
    this.navigationToggle = page.getByRole('button', { exact: true, name: 'Navigation' });
    this.signOutButton = page.getByRole('button', { exact: true, name: 'Sign out' });
  }

  navigationLink(name: string): Locator {
    return this.navigation.getByRole('link', { exact: true, name });
  }

  async signOut(): Promise<void> {
    await this.signOutButton.click();
  }
}
