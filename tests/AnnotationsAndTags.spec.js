import page, {test, expect} from '@playwright/test'

test.skip('Test One', async({page})=> {

})


test('not yet ready', async({page})=> {
    await page.goto('https://kitchen.applitools.com/')
    await page.pause()

    test.fail()
});

test.fixme('feature not ready', async({page})=> {
    await page.goto('https://kitchen.applitools.com/')
    await page.pause()
});


test('slow test', async({page})=> {
    await page.goto('https://kitchen.applitools.com/')
    await page.pause()
    test.slow()
}, 20000);