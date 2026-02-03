const { runFollowFlow } = require('./followFlow');
const config = require('../config/defaults.json');

async function run() {
    console.log('Starting twitch follower automation run');
    await runFollowFlow(config);
    console.log('Run completed');
}

run().catch(err => {
    console.error('Runner error:', err);
});