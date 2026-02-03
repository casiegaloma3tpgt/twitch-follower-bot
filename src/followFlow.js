const { chromium } = require('playwright');
const { waitWithJitter } = require('./rateLimiter');
const { log } = require('./logger');

async function runFollowFlow(config) {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    log('Opening Twitch homepage');
    await page.goto('https://www.twitch.tv');

    for (let i = 0; i < config.maxFollows; i++) {
        log(`Simulating follow action ${i + 1}`);
        await waitWithJitter(config.minDelayMs, config.maxDelayMs);
    }

    await browser.close();
}

module.exports = { runFollowFlow };