// Adds the contact email to the built page. The address is never stored in the code:
// set CONTACT_EMAIL in Vercel (Project → Settings → Environment Variables) and locally before building.
import fs from 'fs';
const to=(process.env.CONTACT_EMAIL||'').trim();
const file='dist/index.html';
let html=fs.readFileSync(file,'utf8');
if(!to){console.warn('CONTACT_EMAIL is not set: the page will show LinkedIn, GitHub, the CV and the form, but no email address.');process.exit(0)}
const safe=to.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=`<a href="mailto:${safe}">${safe}</a>`;
html=html
 .replace('<span data-contact="inline" hidden></span>',` or email ${link}`)
 .replace('<span data-contact="foot" hidden></span>',link);
fs.writeFileSync(file,html);
console.log('contact email added');
