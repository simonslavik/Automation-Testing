import page, {test, expect} from '@playwright/test'

test('login', async({page}) => {
    await page.goto('https://kitchen.applitools.com/')
    await page.pause()
    
})