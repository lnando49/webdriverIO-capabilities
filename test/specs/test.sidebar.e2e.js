import { browser, expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import SidebarPage from '../pageobjects/sidebar.page.js';


describe('Left Navigation Sidebar', () => {
    before(async () => {
        
        await LoginPage.open();
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', '25674Mos!!!!');
        await LoginPage.headerAppLogo.waitForDisplayed({ timeout: 300000 });
    });

    // 1. Verify sidebar items are visible after login
    it('should display the sidebar navigation buttons after login', async () => {
        await expect(SidebarPage.collapseSidebarBtn).toBeDisplayed();
        await expect(SidebarPage.recentCasesMenuBtn).toBeDisplayed();
        await expect(SidebarPage.templatesLink).toBeDisplayed();
    });

    // 2. Verify collapsing and expanding the sidebar hides and restores label text
    it('should collapse and expand the navigation sidebar', async () => {
        await SidebarPage.collapseSidebarBtn.click();
        await expect(SidebarPage.templatesLink).not.toHaveText('Templates');

        await SidebarPage.collapseSidebarBtn.click();
        await expect(SidebarPage.templatesLink).toHaveText('Templates');
    });


    
    it('should navigate to the Templates page when Templates is clicked', async () => {
        await SidebarPage.templatesLink.click();
        await expect(browser).toHaveUrl(expect.stringContaining('templates'));
    });
});
