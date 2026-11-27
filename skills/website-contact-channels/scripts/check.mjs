import assert from 'node:assert/strict';
import fs from 'node:fs';
import {contactLinks} from '../assets/astro/src/contact/contact-links.mjs';
const c = (id,value,extra={})=>({id,value,enabled:true,approved:true,owner:'sales',sidebar:false,...extra});
const cfg = (...channels)=>({channels});
const one = (channel, demo=false)=>contactLinks(cfg(channel),{demo})[0];
let checks = 0;
const test = (run) => { run(); checks++; };
test(()=>assert.equal(one(c('email','sales@example.com'),true).href,'mailto:sales@example.com'));
test(()=>assert.equal(one(c('phone','+12025550123'),true).href,'tel:+12025550123'));
test(()=>assert.equal(one(c('whatsapp','+12025550123',{message:'Hello & quote?'}),true).href,'https://wa.me/12025550123?text=Hello%20%26%20quote%3F'));
test(()=>assert.equal(one(c('line','https://line.me/R/oaMessage/%40demo')).href,'https://line.me/R/oaMessage/%40demo'));
test(()=>assert.equal(one(c('linkedin','https://www.linkedin.com/company/demo')).kind,'profile'));
for (const x of [c('whatsapp','0012025550123'),c('email','a@b.com?cc=foo'),c('facebook','javascript:alert(1)'),c('facebook','https://facebook.com.evil.test/page'),c('linkedin','https://www.linkedin.com/in/person'),c('telegram','https://user:pass@t.me/test'),c('phone','+12025550123'),c('email','sales@example.com'),c('phone','+442079460000',{approved:false}),c('facebook','https://www.facebook.com/demo',{sidebar:true})]) test(()=>assert.throws(()=>one(x)));
test(()=>assert.throws(()=>contactLinks(cfg(c('phone','+442079460000'),c('phone','+442079460001')))));
test(()=>assert.deepEqual(contactLinks(cfg(c('email','',{enabled:false}))),[]));
// Synthetic fragments are test fixtures, not verified contact destinations.
test(()=>assert.equal(one(c('signal','https://signal.me/#eu/SyntheticFixture_123-abc')).href,'https://signal.me/#eu/SyntheticFixture_123-abc'));
test(()=>assert.equal(one(c('signal','https://signal.me/#p/+12025550123'),true).href,'https://signal.me/#p/+12025550123'));
for (const x of [
  c('line','https://line.me/R/oaMessage/%40YOUR_ID'),
  c('line','https://line.me/R/oaMessage/%40%59%4F%55%52%5F%49%44'),
  c('signal','https://signal.me/#eu/YOUR_SIGNAL_USERNAME'),
  c('signal','https://signal.me/'), c('signal','https://signal.me/#eu/'),
  c('signal','https://signal.me/#unexpected/abc'), c('signal','https://signal.me/username'),
  c('signal','https://signal.me/#p/not-a-number'),
  c('email','a@-bad.com'), c('email','a@bad-.com'), c('email','a@bad..com'),
  c('email','.a@valid.invalid'), c('email','a..b@valid.invalid'), c('email','a.@valid.invalid'),
  c('email','a@'+'a'.repeat(64)+'.invalid')
]) test(()=>assert.throws(()=>one(x)));
if (process.argv[2]) { const list = contactLinks(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))); console.log(`Config validated: ${list.length} enabled channels (syntax only)`); }
console.log(`PASS: ${checks} bundled checks; endpoint ownership and message delivery require manual verification.`);
