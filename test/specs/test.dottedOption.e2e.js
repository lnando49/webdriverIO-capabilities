import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import DottedOptionPage from '../pageobjects/dottedOption.page.js'


// Run only this file: npx wdio run ./wdio.conf.js --spec test.dottedOption.e2e.js
describe('Templates Three-Dot Menu Options', () => {
    it('should login and navigate to the Templates page', async () => {
        // test wouldnt pass on some files unless i added setWindowSize() webdriver io launches chrome un a smaller default window.
        await browser.setWindowSize(1440, 900);
        await LoginPage.open();
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', '25674Mos!!!!');

        await DottedOptionPage.templatesLink.waitForDisplayed({ timeout: 4500 });
        await DottedOptionPage.templatesLink.click();

        await expect(browser).toHaveUrl(expect.stringContaining('templates'));
    });

      
   

});