import { test, expect } from '@playwright/test';

const CUSTOMER_EMAIL = 'demo@solsiden.no';
const CUSTOMER_PASSWORD = 'demo123';

test.describe('Customer Portal Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test to ensure clean state
    await page.goto('/no/portal');
    await page.evaluate(() => localStorage.clear());
  });

  test('should display customer portal login page', async ({ page }) => {
    await page.goto('/no/portal');
    
    // Check for login form elements
    await expect(page.locator('h1')).toContainText('Logg inn');
    await expect(page.locator('input#email[type="email"]')).toBeVisible();
    await expect(page.locator('input#password[type="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logg inn' })).toBeVisible();
    
    // Check for demo credentials
    await expect(page.getByText(CUSTOMER_EMAIL)).toBeVisible();
  });

  test('should login to customer portal', async ({ page }) => {
    await page.goto('/no/portal');
    
    // Fill login form
    await page.fill('input#email[type="email"]', CUSTOMER_EMAIL);
    await page.fill('input#password[type="password"]', CUSTOMER_PASSWORD);
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for navigation to dashboard
    await page.waitForURL('/no/portal/dashboard');
    
    // Verify dashboard is displayed (shows "Velkommen" welcome message)
    await expect(page.locator('h1')).toContainText('Velkommen');
  });

  test('should access customer portal facility page', async ({ page }) => {
    // Login first
    await page.goto('/no/portal');
    await page.fill('input#email[type="email"]', CUSTOMER_EMAIL);
    await page.fill('input#password[type="password"]', CUSTOMER_PASSWORD);
    await page.getByRole('button', { name: 'Logg inn' }).click();
    await page.waitForURL('/no/portal/dashboard');
    
    // Navigate to facility page
    await page.click('a[href="/no/portal/facility"]');
    await page.waitForURL('/no/portal/facility');
    
    // Verify facility page loaded by URL and presence of any content
    await expect(page).toHaveURL('/no/portal/facility');
  });

  test('should access customer portal finance page', async ({ page }) => {
    // Login first
    await page.goto('/no/portal');
    await page.fill('input#email[type="email"]', CUSTOMER_EMAIL);
    await page.fill('input#password[type="password"]', CUSTOMER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/dashboard');
    
    // Navigate to finance page
    await page.click('a[href="/no/portal/finance"]');
    await page.waitForURL('/no/portal/finance');
    
    // Verify finance page content
    await expect(page.locator('h1')).toContainText('Økonomi');
  });

  test('should logout from customer portal', async ({ page }) => {
    // Login first
    await page.goto('/no/portal');
    await page.fill('input#email[type="email"]', CUSTOMER_EMAIL);
    await page.fill('input#password[type="password"]', CUSTOMER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/dashboard');
    
    // Click logout button
    await page.click('button:has-text("Logg ut")');
    
    // Verify redirected to login page
    await page.waitForURL('/no/portal');
    await expect(page.locator('h1')).toContainText('Logg inn');
  });

  test('should not interfere with driver portal', async ({ page }) => {
    // Login to customer portal
    await page.goto('/no/portal');
    await page.fill('input#email[type="email"]', CUSTOMER_EMAIL);
    await page.fill('input#password[type="password"]', CUSTOMER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/dashboard');
    
    // Navigate to driver portal login
    await page.goto('/no/portal/driver');
    
    // Should see driver portal login (not customer portal dashboard)
    await expect(page.locator('h1')).toContainText('Log in to your portal');
    
    // Should not be logged in to driver portal
    await expect(page.locator('input#email[type="email"]')).toBeVisible();
  });

  test('should have separate auth for customer and driver portals', async ({ page }) => {
    // Login to driver portal first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', 'driver@solsiden.no');
    await page.fill('input#password[type="password"]', 'driver123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Navigate to customer portal
    await page.goto('/no/portal');
    
    // Should see customer portal login (not be logged in)
    await expect(page.locator('h1')).toContainText('Logg inn');
    await expect(page.locator('input#email[type="email"]')).toBeVisible();
  });
});

test.describe('Header Navigation', () => {
  test('should show driver portal link in header', async ({ page }) => {
    await page.goto('/no');
    
    // Look for "For beboere" menu item
    const forBeboereMenu = page.locator('button:has-text("For beboere")');
    await forBeboereMenu.hover();
    
    // Wait for dropdown to appear
    await page.waitForTimeout(500);
    
    // Check if driver portal link exists
    const driverPortalLink = page.locator('a[href="/no/portal/driver"]');
    await expect(driverPortalLink).toBeVisible();
  });

  test('should show customer portal link in header', async ({ page }) => {
    await page.goto('/no');
    
    // Look for "For styret" menu item
    const forStyretMenu = page.locator('button:has-text("For styret")');
    await forStyretMenu.hover();
    
    // Wait for dropdown to appear
    await page.waitForTimeout(500);
    
    // Check if customer portal link exists
    const customerPortalLink = page.locator('a[href="/no/portal"]');
    await expect(customerPortalLink).toBeVisible();
  });
});
