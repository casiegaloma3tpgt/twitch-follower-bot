function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitWithJitter(min, max) {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min;
    await wait(delay);
}

module.exports = { waitWithJitter };