import fs from 'node:fs';
import {contactLinks} from '../assets/astro/src/contact/contact-links.mjs';
const [file, output] = process.argv.slice(2);
if (!file || !output) { console.error('Usage: node scripts/render-html.mjs CONFIG.json OUTPUT.html'); process.exit(2); }
const links = contactLinks(JSON.parse(fs.readFileSync(file,'utf8')));
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const nav = (place, entries) => `<nav aria-label="${place==='footer'?'Business contacts':'Quick contact'}" class="contact-list"><ul>${entries.map(c=>`<li><a href="${esc(c.href)}" data-contact-channel="${esc(c.id)}" data-contact-placement="${place}">${esc(c.display)}</a></li>`).join('')}</ul></nav>`;
const footer = links.length ? nav('footer',links) : '<!-- No approved contacts; retain existing contact information. -->';
const railLinks = links.filter(c=>c.sidebar);
const rail = railLinks.length ? `<aside class="contact-rail" aria-label="Sales contact shortcuts"><p>Contact sales</p>${nav('sidebar',railLinks)}</aside>` : '<!-- No approved sidebar contacts. -->';
fs.writeFileSync(output,`<!-- Copy these fragments into the existing layout; never overwrite an existing footer. -->\n<style>\n.contact-list ul{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.5rem}.contact-list li{min-width:0;max-width:100%}.contact-list a{display:inline-flex;align-items:center;min-height:44px;max-width:100%;overflow-wrap:anywhere;color:inherit;text-decoration:underline}.contact-list a:focus-visible{outline:2px solid currentColor;outline-offset:3px}.contact-rail{border:1px solid #c6cbd2;padding:.65rem;border-radius:.5rem;background:#fff;color:#172b3b;box-sizing:border-box;max-width:100%}@media(min-width:1200px) and (min-height:650px){.contact-rail{position:fixed;inset-inline-end:1rem;top:45%;width:12rem;z-index:10}.contact-rail ul{flex-direction:column}}\n</style>\n<!-- Sidebar fragment: reserve space or switch to in-flow if it overlaps. -->\n${rail}\n<!-- Footer fragment: insert inside existing footer. -->\n${footer}\n`);
console.log(`Wrote ${output}; validate layout and real endpoints before publication.`);
