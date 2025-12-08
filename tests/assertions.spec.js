import test, { page, expect } from '@playwright/test'

test('Assertions Demo', async ({ page }) => {
    await page.goto('https://kitchen.applitools.com/')
    await page.pause()
    await expect(page.locator('text=Sign In')).toHaveCount(1)
    if( await page.$('text=The Kitchen') ) {
        await page.locator('text=The Kitchen').click()
    }

    // check element hidden or visible
    await expect(page.locator('text=Sign In')).toBeVisible()
    await expect(page.locator('text=Sign Out')).toBeHidden()

    await expect(page.locator('text=Sign In')).toBeEnabled()
    await expect.soft(page.locator('text=The Kitchen')).toBeDisabled()

    await expect(page.locator('text=Sign In')).toHaveText('Sign In')
    await expect(page.locator('text=Sign In')).toHaveAttribute('class', 'nav-link')
    await page.$('text=The Kitchen')
    await expect(page.locator('text=The Kitchen')).toHaveURL(/kitchen/)
    await expect(page).toHaveURL(/kitchen/)



    await expect(page).toHaveScreenshot()
})

