import { browser, expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import SidebarPage from '../pageobjects/sidebar.page.js';

// to test this file only. npx wdio run ./wdio.conf.js --spec test.sidebar.e2e.js

describe('Left Navigation Sidebar', () => {
    before(async () => {
        await browser.setWindowSize(1440, 900);
        await LoginPage.openCasework();
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', '25674Mos!!!!');
        await SidebarPage.collapseSidebarBtn.waitForDisplayed({ timeout: 300000 });
    });

    //  Verify sidebar items are visible after login
    it('should display the sidebar navigation buttons after login', async () => {
        await expect(SidebarPage.collapseSidebarBtn).toBeDisplayed();
        await expect(SidebarPage.recentCasesMenuBtn).toBeDisplayed();
        await expect(SidebarPage.templatesLink).toBeDisplayed();
    });

    // Verify collapsing and expanding the sidebar hides label text and shows label text
    it('should collapse and expand the navigation sidebar', async () => {
        await SidebarPage.collapseSidebarBtn.click();
        await expect(SidebarPage.templatesLink).not.toHaveText('Templates');

        await SidebarPage.collapseSidebarBtn.click();
        await expect(SidebarPage.templatesLink).toHaveText('Templates');
    });


    //remember should work with all other links. this is to click any link and verify it clicks the right template.
    it('should navigate to the Templates page when Templates is clicked', async () => {
        await SidebarPage.templatesLink.click();
        await expect(browser).toHaveUrl(expect.stringContaining('templates'));
    });


    it('should display all sidebar navigation links after login', async () => {
        await expect(SidebarPage.collapseSidebarBtn).toBeDisplayed();
        await expect(SidebarPage.dashboardLink).toBeDisplayed();
        await expect(SidebarPage.casesLink).toBeDisplayed();
        await expect(SidebarPage.recentCasesMenuBtn).toBeDisplayed();
        await expect(SidebarPage.clientsLink).toBeDisplayed();
        await expect(SidebarPage.templatesLink).toBeDisplayed();
        await expect(SidebarPage.insightsLink).toBeDisplayed();
        await expect(SidebarPage.accountSettingsLink).toBeDisplayed();
    });


});
