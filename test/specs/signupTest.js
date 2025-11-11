// signupTest.js
describe('Qdelo App - Signup Flow', () => {

    // 🔹 Global variable to store the random mobile number for reuse
    let randomMobile = '';

    it('should launch the app and display the Welcome screen', async () => {
        // Launch the app
        await driver.execute('mobile: activateApp', { appId: 'com.qdelo' });
        console.log('✅ App launched successfully');
        await browser.pause(3000);

        // Verify current activity
        const currentActivity = await driver.getCurrentActivity();
        console.log('📱 Current Activity:', currentActivity);
        expect(
            currentActivity === 'com.qdelo.MainActivity' || currentActivity === '.MainActivity'
        ).toBe(true);

        // Verify Welcome text
        const welcomeText = await $('//android.widget.TextView[@text="Welcome to "]');
        await welcomeText.waitForDisplayed({ timeout: 15000 });
        console.log('✅ Welcome screen is visible');
    });

    // 🔹 Step 1: Enter random mobile number
    it('should allow user to enter mobile number and tap Continue', async () => {
        // Generate random 10-digit mobile number (starting 6–9)
        randomMobile = Math.floor(6000000000 + Math.random() * 4000000000).toString();
        console.log(`📱 Generated random mobile number: ${randomMobile}`);

        // Enter number
        const mobileField = await $('//android.widget.EditText');
        await mobileField.waitForDisplayed({ timeout: 10000 });
        await mobileField.clearValue();
        await mobileField.setValue(randomMobile);
        console.log(`✅ Entered mobile number: ${randomMobile}`);

        // Tap Continue
        const continueBtn = await $('//android.widget.TextView[@text="Continue"]');
        await continueBtn.waitForDisplayed({ timeout: 10000 });
        await continueBtn.click();
        console.log('➡️ Continue button tapped successfully');
    });

    // 🔹 Step 2: OTP verification screen
    it('should display OTP screen and verify phone number', async () => {
        // Wait for OTP screen heading
        const otpHeading = await $('//android.widget.TextView[@text="Enter the Code"]');
        await otpHeading.waitForDisplayed({ timeout: 15000 });
        console.log('🔢 OTP screen displayed');

        // Verify the correct random number appears
        const displayedNumber = await $(`//android.widget.TextView[@text="+91 ${randomMobile}"]`);
        expect(await displayedNumber.isDisplayed()).toBe(true);
        console.log(`✅ Correct phone number displayed on OTP screen: +91 ${randomMobile}`);
    });

    // 🔹 Step 3: Enter OTP and click Verify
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

    // 🔹 Step 4: Create Profile details
    it('should navigate to Create Profile screen and fill details', async () => {
        // Wait for Create Profile heading
        const createProfileHeading = await $('//android.widget.TextView[@text="Create Profile"]');
        await createProfileHeading.waitForDisplayed({ timeout: 15000 });
        console.log('📝 Create Profile screen displayed');

        // Generate random user details
        const randomNumber = Math.floor(1000 + Math.random() * 9000);
        const randomName = `Test Singh ${randomNumber}`;
        const randomEmail = `test${randomNumber}@gmail.com`;
        const randomAltNumber = `9${Math.floor(100000000 + Math.random() * 900000000)}`;

        // Enter Name
        const nameField = await $('(//android.widget.EditText)[1]');
        await nameField.setValue(randomName);
        console.log(`✅ Name entered: ${randomName}`);

        // Enter Email
        const emailField = await $('(//android.widget.EditText)[2]');
        await emailField.setValue(randomEmail);
        console.log(`✅ Email entered: ${randomEmail}`);

        // Enter Alternate Number
        const altNumberField = await $('(//android.widget.EditText)[3]');
        await altNumberField.setValue(randomAltNumber);
        console.log(`✅ Alternate number entered: ${randomAltNumber}`);

        // Referral code skipped
        console.log('ℹ️ Referral code field skipped (optional)');

        // Hide keyboard if open
        try {
            await driver.hideKeyboard();
            console.log('📱 Keyboard hidden');
        } catch {
            console.log('⚠️ No keyboard to hide');
        }

        // Tap Next
        const nextBtn = await $('//android.widget.TextView[@text="Next"]');
        await nextBtn.waitForDisplayed({ timeout: 10000 });
        await nextBtn.click();
        console.log('➡️ Next button clicked, moving forward');
    });

    // 🔹 Step 5: Diet Preference selection + verify Home screen
    it('should navigate to Diet Preference screen, select a random option, and verify Home screen', async () => {
        // Wait for Diet Preferences page
        const dietHeading = await $('//android.widget.TextView[@text="Diet Preferences"]');
        await dietHeading.waitForDisplayed({ timeout: 15000 });
        console.log('🥗 Diet Preferences screen displayed');

        // All diet options
        const dietOptions = [
            { name: 'Vegetarian', locator: '//android.widget.TextView[@text="Vegetarian "]' },
            { name: 'Non-Vegetarian', locator: '//android.widget.TextView[@text="Non-Vegetarian"]' },
            { name: 'Vegan', locator: '//android.widget.TextView[@text="Vegan"]' }
        ];

        // Choose one randomly
        const randomIndex = Math.floor(Math.random() * dietOptions.length);
        const selectedOption = dietOptions[randomIndex];
        const optionElement = await $(selectedOption.locator);

        // Click selected option
        await optionElement.waitForDisplayed({ timeout: 10000 });
        await optionElement.click();
        console.log(`✅ Selected diet option: ${selectedOption.name}`);

        // Click Submit
        const submitBtn = await $('//android.widget.Button');
        await submitBtn.waitForDisplayed({ timeout: 10000 });
        await submitBtn.click();
        console.log('➡️ Submit button clicked, diet preference submitted');

        // Verify Home screen appears
        const homeElement = await $('//android.view.View[@content-desc="Home"]');
        await homeElement.waitForDisplayed({ timeout: 20000 });
        console.log('🏠 Home screen displayed successfully — Signup flow complete!');
    });
});
