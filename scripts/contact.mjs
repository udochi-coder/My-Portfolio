// Adds the contact email to the built pages. The address is never stored in the code:
// set CONTACT_EMAIL in Vercel (Project → Settings → Environment Variables) and locally before building.
import fs from 'fs';
const to=(process.env.CONTACT_EMAIL||'').trim();
if(!to){console.warn('CONTACT_EMAIL is not set: the pages will show LinkedIn, GitHub, the CV and the form, but no email address.');process.exit(0)}
const safe=to.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=`<a href="mailto:${safe}">${safe}</a>`;
const edit=(file,f)=>{if(!fs.existsSync(file))return;fs.writeFileSync(file,f(fs.readFileSync(file,'utf8')))};
edit('dist/index.html',h=>h
 .replace('<span data-contact="inline" hidden></span>',` or email ${link}`)
 .replace('<span data-contact="foot" hidden></span>',link));
edit('dist/links.html',h=>h
 .replace('<div data-contact="links" hidden></div>',`<div class="mail"><div class="row"><code>${safe}</code><span><a class="btn-mail" href="mailto:${safe}" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;margin-right:6px;border-radius:999px;background:#ff9a6a;color:#0e0819;font:700 14px/1 Hanken,sans-serif;text-decoration:none">Email me</a><button type="button" data-copy="${safe}">Copy</button></span></div><small>Brand collabs and roles welcome. I reply by email.</small></div>`));
console.log('contact email added');
