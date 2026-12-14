const https = require('https');

const SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
if (!SECRET_KEY) {
  console.error('Missing SUPABASE_SECRET_KEY environment variable.');
  process.exit(1);
}

const options = {
  hostname: 'qlbnhpbblakkytwqxvbl.supabase.co',
  path: '/rest/v1/',
  method: 'GET',
  headers: {
    'apikey': SECRET_KEY,
    'Authorization': `Bearer ${SECRET_KEY}`
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      console.log('Definitions/Tables in DB:', Object.keys(json.definitions || {}));
    } catch (e) {
      console.error('Parse error:', e);
    }
  });
});

req.on('error', (e) => console.error(e));
req.end();
