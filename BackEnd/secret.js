const crypto = require('crypto');

const secret = 'FullStack26SergioRefresh';
const secret2 = 'MasTextoRandom';
const hash = crypto.createHmac('sha256', secret).update(secret2).digest("hex");

console.log(hash);
