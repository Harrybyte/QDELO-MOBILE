// Utility function: scroll until the element is visible
async function scrollToElement(elementSelector, maxSwipes = 20) {
    for (let i = 0; i < maxSwipes; i++) {
        const element = await $(elementSelector);
        if (await element.isDisplayed()) {
            return element; // Element is visible
        }

        // Get device screen size
        const { width, height } = await driver.getWindowRect();
        const startX = width / 2;
        const startY = height * 0.8; // swipe from 80% of screen
        const endY = height * 0.2;   // swipe to 20% of screen

        // Perform swipe using W3C Actions
        await driver.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: startX, y: startY },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration: 300 },
                { type: 'pointerMove', duration: 800, x: startX, y: endY },
                { type: 'pointerUp', button: 0 }
            ],
        }]);

        await driver.releaseActions(); // release the pointer
        await browser.pause(800); // wait for scroll animation
    }

    throw new Error(`Element ${elementSelector} not found after ${maxSwipes} swipes`);
}

describe('Qdelo App - Logout Flow', () => {

    it('should navigate to Profile screen', async () => {
        const profileIcon = await $('//android.view.View[@content-desc="Profile"]');
        await profileIcon.waitForDisplayed({ timeout: 10000 });
        await profileIcon.click();
        console.log('👤 Profile icon tapped');
        await browser.pause(2000); // wait for side menu to open
    });

    it('should scroll to Account Setting', async () => {
        const accountSetting = await scrollToElement('//android.widget.TextView[@text="Account Setting"]');
        await accountSetting.click();
        console.log('⚙️ Account Setting tapped');
        await browser.pause(1000); // wait for Account Setting screen
    });

    it('should tap Logout button', async () => {
        const logoutBtn = await scrollToElement('//android.widget.TextView[@text="Logout"]');
        await logoutBtn.click();
        console.log('🚪 Logout button tapped');
    });

    it('should verify user is logged out and Welcome screen is displayed', async () => {
        const welcomeText = await scrollToElement('//android.widget.TextView[contains(@text,"Welcome")]');
        expect(await welcomeText.isDisplayed()).toBe(true);
        console.log('✅ User successfully logged out, Welcome screen visible');
    });

});
