import { test, expect } from '@playwright/test';

const DRIVER_EMAIL = 'driver@solsiden.no';
const DRIVER_PASSWORD = 'driver123';

test.describe('Driver Portal', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test to ensure clean state
    await page.goto('/no/portal/driver');
    await page.evaluate(() => localStorage.clear());
  });

  test('should display login page', async ({ page }) => {
    await page.goto('/no/portal/driver');
    
    // Check for login form elements
    await expect(page.locator('h1')).toContainText('Log in to your portal');
    await expect(page.locator('input#email[type="email"]')).toBeVisible();
    await expect(page.locator('input#password[type="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    
    // Check for demo credentials
    await expect(page.getByText(DRIVER_EMAIL)).toBeVisible();
  });

  test('should login with demo credentials', async ({ page }) => {
    await page.goto('/no/portal/driver');
    
    // Fill login form
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for navigation to dashboard
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Verify dashboard is displayed
    await expect(page.locator('h1')).toContainText('Welcome');
  });

  test('should use demo credentials button', async ({ page }) => {
    await page.goto('/no/portal/driver');
    
    // Click "Use demo login" button
    await page.click('button:has-text("Use demo login")');
    
    // Verify credentials are filled
    await expect(page.locator('input#email[type="email"]')).toHaveValue(DRIVER_EMAIL);
    await expect(page.locator('input#password[type="password"]')).toHaveValue(DRIVER_PASSWORD);
  });

  test('should show error on invalid credentials', async ({ page }) => {
    await page.goto('/no/portal/driver');
    
    // Fill with invalid credentials
    await page.fill('input#email[type="email"]', 'wrong@email.com');
    await page.fill('input#password[type="password"]', 'wrongpassword');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await expect(page.getByText(/Incorrect email or password/i)).toBeVisible();
  });

  test('should display dashboard stats', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Check for stat cards
    await expect(page.getByText('Active products')).toBeVisible();
    await expect(page.getByText('Total energy used')).toBeVisible();
    await expect(page.getByText('CO₂ saved')).toBeVisible();
    await expect(page.getByText('Total spent')).toBeVisible();
    
    // Check for quick actions
    await expect(page.getByText('Quick Actions')).toBeVisible();
    await expect(page.getByText('Manage subscription')).toBeVisible();
    await expect(page.getByText('View invoices')).toBeVisible();
    
    // Check for recent activity
    await expect(page.getByText('Recent charging sessions')).toBeVisible();
    
    // Check for onboarding status
    await expect(page.getByText('Onboarding status')).toBeVisible();
  });

  test('should navigate to subscription page', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Click subscription link in sidebar
    await page.click('a[href="/no/portal/driver/subscription"]');
    await page.waitForURL('/no/portal/driver/subscription');
    
    // Verify subscription page content
    await expect(page.locator('h1')).toContainText('Subscription & Products');
    await expect(page.getByText('Active products')).toBeVisible();
    await expect(page.getByText('Subscription details')).toBeVisible();
  });

  test('should navigate to billing page', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Click billing link in sidebar
    await page.click('a[href="/no/portal/driver/billing"]');
    await page.waitForURL('/no/portal/driver/billing');
    
    // Verify billing page content
    await expect(page.locator('h1')).toContainText('Billing & Invoices');
    await expect(page.getByText('Monthly recurring')).toBeVisible();
    await expect(page.getByText('Invoice history')).toBeVisible();
  });

  test('should navigate to support page', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Click support link in sidebar (be more specific to avoid header links)
    await page.locator('nav a[href="/no/portal/driver/support"]').click();
    await page.waitForURL('/no/portal/driver/support');
    
    // Verify support page content
    await expect(page.locator('h1')).toContainText('Support');
    await expect(page.getByText('Email us').first()).toBeVisible();
    await expect(page.getByText('Call us').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Live chat/ })).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Click logout button
    await page.click('button:has-text("Log out")');
    
    // Verify redirected to login page
    await page.waitForURL('/no/portal/driver');
    await expect(page.locator('h1')).toContainText('Log in to your portal');
  });

  test('should protect routes with auth guard', async ({ page }) => {
    // Try to access dashboard without login
    await page.goto('/no/portal/driver/dashboard');
    
    // Should redirect to login page
    await page.waitForURL('/no/portal/driver');
    await expect(page.locator('h1')).toContainText('Log in to your portal');
  });

  test('should persist login state on page reload', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Reload page
    await page.reload();
    
    // Should still be on dashboard
    await expect(page.locator('h1')).toContainText('Welcome');
  });

  test('should display user info in sidebar', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Check for user info in sidebar (desktop) - look in the sidebar specifically
    const sidebar = page.locator('aside');
    await expect(sidebar.getByText('Erik Berg').first()).toBeVisible();
    await expect(sidebar.getByText(/Unit A101/)).toBeVisible();
  });

  test('should show active indicator on current page', async ({ page }) => {
    // Login first
    await page.goto('/no/portal/driver');
    await page.fill('input#email[type="email"]', DRIVER_EMAIL);
    await page.fill('input#password[type="password"]', DRIVER_PASSWORD);
    await page.click('button[type="submit"]');
    await page.waitForURL('/no/portal/driver/dashboard');
    
    // Dashboard link in nav should have active styling
    const dashboardLink = page.locator('nav a[href="/no/portal/driver/dashboard"]');
    await expect(dashboardLink).toHaveClass(/bg-white\/10/);
    
    // Navigate to subscription
    await page.locator('nav a[href="/no/portal/driver/subscription"]').click();
    await page.waitForURL('/no/portal/driver/subscription');
    
    // Subscription link should now have active styling
    const subscriptionLink = page.locator('nav a[href="/no/portal/driver/subscription"]');
    await expect(subscriptionLink).toHaveClass(/bg-white\/10/);
  });

  test('should toggle password visibility', async ({ page }) => {
    await page.goto('/no/portal/driver');
    
    const passwordInput = page.locator('input[id="password"]');
    const toggleButton = page.locator('button[aria-label*="password"]');
    
    // Initially password should be hidden
    await expect(passwordInput).toHaveAttribute('type', 'password');
    
    // Click toggle button
    await toggleButton.click();
    
    // Password should now be visible
    await expect(passwordInput).toHaveAttribute('type', 'text');
    
    // Click again to hide
    await toggleButton.click();
    
    // Password should be hidden again
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
