import { $ } from '@wdio/globals'
import CaseworkUrl from './caseworkUrl.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends CaseworkUrl {


get inputUsername () {
    return $('input[name="username"]')
}
get inputPassword () {
    return $('input[name="password"]')
}
get loginButton () {
    return $('[data-testid="login-submit"]')
}
get forgotPassword () {
    return $('[data-testid="login-forgot-password-link"]')
}
get invalidCredentialsError () {
    return $('[data-testid="login-error-text"]')
}
get headerAppLogo () {
    return $('[data-testid="app-logo"]')
}
// dont forget this selector is for the forgot password page
// no class, id, or data-testid, so we have to use the text matching selector
get forgotPasswordHeading () {
    return $('span=Forgot Password?')
}


async login(username, password) {
    await this.inputUsername.setValue(username);
    await this.inputPassword.setValue(password);
    await this.loginButton.click();


}




}

export default new LoginPage();
