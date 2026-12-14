const https = require('https');
const fs = require('fs');

const SUPABASE_URL = 'qlbnhpbblakkytwqxvbl.supabase.co';
const SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
if (!SECRET_KEY) {
  console.error('Missing SUPABASE_SECRET_KEY environment variable.');
  process.exit(1);
}

// Read default profiles from state.js
const stateContent = fs.readFileSync('js/core/state.js', 'utf8');
const profilesMatch = stateContent.match(/profiles:\s*\[([\s\S]*?)\n\s*\]\s*,\s*chats:/);

if (!profilesMatch) {
  console.error('Could not find profiles array in state.js');
  process.exit(1);
}

// Evaluate profiles safely
const sandbox = {};
const fn = new Function(`return [${profilesMatch[1]}];`);
const profiles = fn();

console.log(`Extracted ${profiles.length} profiles from state.js`);

const dbProfiles = profiles.map(p => ({
  id: p.id,
  name: p.name,
  age: p.age || 23,
  bio: p.bio || '',
  city: p.city || 'Mumbai',
  avatar: p.avatar || '',
  interests: p.languages || ['Hindi', 'English'],
  badges: [p.vibe || 'Verified'],
  is_verified: true,
  is_vip: false,
  coins: 100,
  lat: 19.0760,
  lng: 72.8777,
  is_online: true
}));

const postData = JSON.stringify(dbProfiles);

const options = {
  hostname: SUPABASE_URL,
  path: '/rest/v1/profiles',
  method: 'POST',
  headers: {
    'apikey': SECRET_KEY,
    'Authorization': `Bearer ${SECRET_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': 'resolution=merge-duplicates'
  }
};

const req = https.request(options, (res) => {
  console.log('Seed status code:', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      console.log('Successfully seeded all profiles into Supabase!');
    } else {
      console.error('Error seeding:', data);
    }
  });
});

req.on('error', err => console.error('Request error:', err));
req.write(postData);
req.end();

