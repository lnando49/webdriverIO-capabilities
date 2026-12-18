import { browser, expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import SearchFieldPage from '../pageobjects/searchField.page.js';
// run this file only using npx wdio run ./wdio.conf.js --spec test.searchField.e2e.js


describe('My Cases Search Field', () => {
    before(async () => {
         // test wouldnt pass on some files unless i added setWindowSize() webdriver io launches chrome un a smaller default window.
        await browser.setWindowSize(1440, 900);
        await LoginPage.open();
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', '25674Mos!!!!');
        await SearchFieldPage.searchField.waitForDisplayed({ timeout: 60000 });
        
    });

    // 1. Verify search input is displayed with the right placeholder
    it('should display the search input field', async () => {
        await expect(SearchFieldPage.searchField).toBeDisplayed();
        await expect(SearchFieldPage.searchField).toHaveAttribute('placeholder', 'Search Cases...');
    });

    // 2. Verify searching an existing case filters down to that case
    it('should filter cases when typing an existing case name', async () => {
        await SearchFieldPage.searchField.setValue('jsw');
        await expect(SearchFieldPage.caseByName('jsw')).toBeDisplayed();
        await expect(SearchFieldPage.caseByName('doesntExist')).not.toBeDisplayed();
    });

    // 3. Verify clicking the clear (X) button resets the search box and brings all cases back
    it('should clear the search input and restore all cases when X is clicked', async () => {
        await SearchFieldPage.clearSearchBtn.click();
        await expect(SearchFieldPage.searchField).toHaveValue('');
        await expect(SearchFieldPage.caseByName('jsw')).toBeDisplayed();
    });

    // 4. Verify searching a non-existent case displays the empty state message and Create Case button
    it('should show "You have no cases." when no cases match the search', async () => {
        await SearchFieldPage.searchField.setValue('sdfsfsdf');
        await expect(SearchFieldPage.noCasesMessage).toBeDisplayed();
        await expect(SearchFieldPage.createCaseBtn).toBeDisplayed();

        // Clean up by clearing the search field at the end
        await SearchFieldPage.clearSearchBtn.click();

            });
});