import { browser, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'

 // to run only this test file, run the following command in the terminal: npx wdio run ./wdio.conf.js --spec test.e2e.js

describe('login page', () => {

    it('should show error message with invalid credentials', async () => {
        await LoginPage.openCasework()
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', 'WrongPassword!');
        await expect(LoginPage.invalidCredentialsError).toBeDisplayed();

    }); 

    // i only did it for the username field, but just remember 
    // you can do it for the password field as well by changing the selector to the password input field

    it('should keep login button disabled when password is blank', async () => {
        await LoginPage.openCasework()
        await LoginPage.inputUsername.setValue('luis.mosqueda2737@stu.mtec.edu')
        await expect(LoginPage.loginButton).toBeDisabled();

    }); 
   

    
// rememeber when running npm run wdio test fails
    // to run only this test file, run the following command in the terminal: npx wdio run ./wdio.conf.js --spec test.e2e.js



    it(' it should show error message with invalid email or unregistered email', async () => {
    await LoginPage.openCasework();
    await LoginPage.login('notregisteredemail@stu.mtec.edu', '25674Mos!!!!');
    await expect(LoginPage.invalidCredentialsError).toBeDisplayed();
});

// it will log you in using this uppercase email address, but it will not log you out 
//reloadSession() is used to log you out after the test is done
// remember 2 passed test logging you in with uppercase email and valid email
    it('it should login with all uppercase email address', async () => {
    await LoginPage.openCasework();
    await LoginPage.login('LUIS.MOSQUEDA2737@STU.MTEC.EDU', '25674Mos!!!!');
    await expect(LoginPage.headerAppLogo).toBeDisplayed();
    await browser.reloadSession();
});

   it('should login to casework with valid credentials', async () => {
        await LoginPage.openCasework()
        await LoginPage.login('luis.mosqueda2737@stu.mtec.edu', '25674Mos!!!!');
        await expect(LoginPage.headerAppLogo).toBeDisplayed();

    }); 

    it(' it should navigate to forgot password page when link is clicked', async () => {
    await LoginPage.openCasework();
    await LoginPage.forgotPassword.click();
    await expect(LoginPage.forgotPasswordHeading).toBeDisplayed();
});




    
   
        
    });
