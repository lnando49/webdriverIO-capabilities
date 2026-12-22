import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import DottedOptionPage from '../pageobjects/dottedOption.page.js'


// Run only this file: npx wdio run ./wdio.conf.js --spec test.dottedOption.e2e.js
    describe('Templates Three-Dot Menu Options', () => {
    it('should login and navigate to the Templates page', async () => {
        // test wouldnt pass on some files unless i added setWindowSize() webdriver io launches chrome un a smaller default window.
        await browser.setWindowSize(1440, 900);
        await LoginPage.openCasework();
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', '25674Mos!!!!');

        await DottedOptionPage.templatesLink.waitForDisplayed({ timeout: 120000 });
        await DottedOptionPage.templatesLink.click();

        await expect(browser).toHaveUrl(expect.stringContaining('templates'));
    });

    // test the 3 dotted option. click it and see that all messages appeared.
    it('should display Copy, Edit, and Delete options when clicking the three-dot menu', async () => {
    await DottedOptionPage.clickThreeDotBtn.waitForClickable({ timeout: 60000 });
    await DottedOptionPage.clickThreeDotBtn.click();

    await expect(DottedOptionPage.copyBtn).toBeDisplayed();
    await expect(DottedOptionPage.editBtn).toBeDisplayed();
    await expect(DottedOptionPage.deleteBtn).toBeDisplayed();
});

        //clicking delete, edit, or Copy to verify Confirm Copy pop-up message appear for each one, testing copy and clicking No
    it('should show Confirm pop up message after clicking copy and also closing when selecting no', async () => {

        // waitForClickable() is used to wait for the button to be displayed but also enabled for clicking. waitForDisplayed() only waits for the button to appear wether enabled or not
        await DottedOptionPage.copyBtn.waitForClickable({ timeout: 20000 });
        await DottedOptionPage.copyBtn.click();

        await expect(DottedOptionPage.confirmCopyTitle).toBeDisplayed();
        await expect(DottedOptionPage.confirmCopyTitle).toHaveText('Confirm Copy');

        await DottedOptionPage.noBtn.click();
        await expect(DottedOptionPage.confirmCopyTitle).not.toBeDisplayed();
    });

        //verify no copy, delete, or edit was created after clicking No on Confirm Copy
    it('should not create another template after clicking No on Confirm Copy pop up', async () => {
        const currentFirstRow = await DottedOptionPage.firstRowName.getText();

        await expect(currentFirstRow).not.toContain('-Copy');
        await expect(DottedOptionPage.confirmCopyTitle).not.toBeDisplayed();
    });


   

});