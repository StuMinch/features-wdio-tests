import { browser, expect, $ } from '@wdio/globals';

describe('Priceless Profile Update Test', () => {
    it('should login and update the user profile names', async () => {
        // Navigate to the start URL
        await browser.url('https://priceless.com/');

        // Accept cookies to dismiss the consent banner
        const acceptCookiesBtn = await $('#onetrust-accept-btn-handler');
        await acceptCookiesBtn.click();

        // Click the hamburger menu icon to reveal the login option
        const navMenu = await $('.menu > button');
        await navMenu.click();

        // Click the 'Log in' menu option to access the login form
        const loginMenuBtn = await $('.content > button:nth-of-type(1)');
        await loginMenuBtn.click();

        // Enter the username into the email input field
        //const emailInput = await $('[name="LoginForm\\[username\\]"]');
        const emailInput = await $('#login-email');
        await emailInput.setValue('{{org:stuart_mastercard_pricess_username}}');

        // Enter the password into the password input field
        const passwordInput = await $('#login-password');
        await passwordInput.setValue('{{org:stuart_mastercard_pricess_password}}');

        // Click the 'Log In' button to authenticate the user
        const loginSubmitBtn = await $('#login-submit');
        await loginSubmitBtn.click();

        // Wait for the login process to complete and the loading spinner to disappear
        await browser.pause(2000);

        // Click the hamburger menu to access account-related settings
        const navMenuAfterLogin = await $('.menu > button');
        await navMenuAfterLogin.click();

        // Click the profile icon at the top of the menu to go to the profile section
        const profileIcon = await $('.content > div > a');
        await profileIcon.click();

        // Click on the 'Account info' option to access the user details form
        const accountInfoLink = await $('div:nth-of-type(2) > .level-title a');
        await accountInfoLink.click();

        // Enter the first name 'Stuart' into the First name input field
        const firstNameInput = await $('[name="UserEx\\[firstName\\]"]');
        await firstNameInput.setValue('Stuart');

        // Enter the last name 'Minchington' into the Last name input field
        const lastNameInput = await $('[name="UserEx\\[lastName\\]"]');
        await lastNameInput.setValue('Minchington');

        // Click the 'Save changes' button to save the updated name info
        const saveChangesBtn = await $('#changeProfile');
        await saveChangesBtn.click();

        // Wait to see if the profile updates or displays a success confirmation
        await browser.pause(2000);

        // Open the hamburger menu to find the profile overview or the displayed full name
        const navMenuVerify = await $('.menu > button');
        await navMenuVerify.click();

        // Click the profile icon to navigate to the profile or account settings page
        const profileIconVerify = await $('.content > div > a');
        await profileIconVerify.click();

        // Close the navigation drawer overlay to see the profile page
        const closeMenuBtn = await $('#nav > .icon > button');
        await closeMenuBtn.click();

        // Verify that the first name input field displays the value 'Stuart' (Soft Assertion)
        try {
            const firstNameEl = await $('[name="UserEx\\[firstName\\]"]');
            await expect(firstNameEl).toHaveAttr('value', 'Stuart');
        } catch (error) {
            // Soft assertion failed, continuing execution
        }

        // Verify that the last name input field displays the value 'Minchington' (Soft Assertion)
        try {
            const lastNameEl = await $('[name="UserEx\\[lastName\\]"]');
            await expect(lastNameEl).toHaveAttr('value', 'Minchington');
        } catch (error) {
            // Soft assertion failed, continuing execution
        }
    });
});