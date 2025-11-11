import { clear } from "appium-uiautomator2-driver/build/lib/commands/element";

describe('Qdelo App - Full Login & Logout Flow', () => {

    it('should launch the app and display the Welcome screen', async () => {
        await driver.execute('mobile: activateApp', { appId: 'com.qdelo' });
        console.log('✅ App launched successfully');

        await browser.pause(3000);

        const currentActivity = await driver.getCurrentActivity();
        console.log('📱 Current Activity:', currentActivity);
        expect(
            currentActivity === 'com.qdelo.MainActivity' || currentActivity === '.MainActivity'
        ).toBe(true);

        const welcomeText = await $('//android.widget.TextView[@text="Welcome to "]');
        await welcomeText.waitForDisplayed({ timeout: 15000 });
        console.log('✅ Welcome screen is visible');
    });

    it('should allow user to enter mobile number and tap Continue', async () => {
        const mobileField = await $('//android.widget.EditText');
        await mobileField.waitForDisplayed({ timeout: 10000 });
        await mobileField.clearValue();
        await mobileField.setValue('9990484248');
        console.log('📱 Entered mobile number');

        const continueBtn = await $('//android.widget.TextView[@text="Continue"]');
        await continueBtn.waitForDisplayed({ timeout: 10000 });
        await continueBtn.click();
        console.log('➡️ Continue button tapped');
    });

    it('should display OTP screen and verify phone number', async () => {
        const otpHeading = await $('//android.widget.TextView[@text="Enter the Code"]');
        await otpHeading.waitForDisplayed({ timeout: 15000 });
        console.log('🔢 OTP screen displayed');

        const displayedNumber = await $('//android.widget.TextView[@text="+91 9990484248"]');
        expect(await displayedNumber.isDisplayed()).toBe(true);
        console.log('✅ Correct phone number displayed on OTP screen');
    });

    it('should enter OTP and verify successfully', async () => {
        const otpInputs = await $$('//android.widget.EditText');
        const otp = '123456';
        for (let i = 0; i < otp.length; i++) {
            await otpInputs[i].setValue(otp[i]);
        }
        console.log('🔐 OTP entered: 123456');

        const verifyBtn = await $('//android.widget.Button');
        await verifyBtn.waitForDisplayed({ timeout: 10000 });
        await verifyBtn.click();
        console.log('✅ Verify button clicked');
    });

    it('should navigate to the Home screen', async () => {
        await browser.pause(5000);
        const homeIcon = await $('//android.view.View[@content-desc="Home"]');
        await homeIcon.waitForDisplayed({ timeout: 30000 });
        expect(await homeIcon.isDisplayed()).toBe(true);
        console.log('🎉 User successfully navigated to Home screen');
    });

});
