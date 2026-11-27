// Public config only. Validation is a syntactic gate, not proof of ownership or delivery.
const spec = {
  email: ['Email', 'direct'], phone: ['Call', 'direct'], whatsapp: ['WhatsApp', 'direct'],
  linkedin: ['LinkedIn company page', 'profile'], facebook: ['Facebook page', 'profile'],
  messenger: ['Messenger', 'direct'], instagram: ['Instagram profile', 'profile'],
  telegram: ['Telegram', 'direct'], line: ['LINE', 'direct'], signal: ['Signal', 'direct'],
  youtube: ['YouTube channel', 'profile'], x: ['X profile', 'profile'],
  tiktok: ['TikTok profile', 'profile'], other: ['Other contact', 'profile']
};
const hosts = {
  linkedin: ['linkedin.com','www.linkedin.com'], facebook: ['facebook.com','www.facebook.com'],
  messenger: ['m.me'], instagram: ['instagram.com','www.instagram.com'],
  telegram: ['t.me'], line: ['line.me','lin.ee'], signal: ['signal.me'],
  youtube: ['youtube.com','www.youtube.com'], x: ['x.com','www.x.com'],
  tiktok: ['tiktok.com','www.tiktok.com']
};
const bad = /[\u0000-\u0020\u007f]/;
const placeholder = /(?:replace[-_ ]?me|your[-_ ]?(?:company|id|username|signal[-_ ]?username)|example\.(?:com|org|net)|\+120255501\d\d)/i;
function hasPlaceholder(value) {
  if (typeof value !== 'string') return true;
  try { return placeholder.test(value) || placeholder.test(decodeURIComponent(value)); }
  catch { return true; }
}
function requireValue(ok, msg) { if (!ok) throw new Error(msg); }
function urlFor(id, value, message) {
  requireValue(typeof value === 'string' && value && !bad.test(value), `${id}: invalid value`);
  if (id === 'email') {
    requireValue(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value) && !value.includes('%'), 'email: use a simple ASCII business mailbox');
    const [local, domain] = value.split('@');
    requireValue(value.length <= 254 && local.length <= 64 && !local.startsWith('.') && !local.endsWith('.') && !local.includes('..'), 'email: invalid mailbox local part');
    requireValue(domain.length <= 253 && domain.split('.').every(label => /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(label)), 'email: invalid DNS label');
    return `mailto:${value}`;
  }
  if (id === 'phone' || id === 'whatsapp') {
    requireValue(/^\+[1-9]\d{6,14}$/.test(value), `${id}: use +countrycode and digits (international E.164-style)`);
    if (id === 'phone') return `tel:${value}`;
    return `https://wa.me/${value.slice(1)}${message ? '?text='+encodeURIComponent(message) : ''}`;
  }
  const u = new URL(value);
  requireValue(u.protocol === 'https:' && !u.username && !u.password && !u.port, `${id}: require public HTTPS URL without credentials or port`);
  requireValue(!hosts[id] || hosts[id].includes(u.hostname), `${id}: unexpected provider host`);
  if (id === 'signal') {
    // Signal shares carry their opaque recipient reference in the fragment.
    // Copy the actual app-generated URL; structural acceptance is not delivery verification.
    requireValue(u.pathname === '/' && !u.search && (/^#eu\/[A-Za-z0-9_-]+$/.test(u.hash) || /^#p\/\+[1-9]\d{6,14}$/.test(u.hash)), 'signal: use the complete app-generated sharing URL');
  } else {
    requireValue(u.pathname !== '/' || (id === 'facebook' && u.search), `${id}: missing profile/chat path`);
  }
  if (id === 'linkedin') requireValue(/^\/company\/[^/]+\/?$/.test(u.pathname), 'linkedin: use company page URL');
  return u.href;
}
export function contactLinks(config, {demo = false} = {}) {
  requireValue(Array.isArray(config?.channels), 'channels must be an array');
  const seen = new Set();
  const result = [];
  for (const c of config.channels) {
    requireValue(Object.hasOwn(spec,c.id) && !seen.has(c.id), `unknown/duplicate channel: ${c.id}`);
    seen.add(c.id);
    requireValue(typeof c.enabled === 'boolean' && typeof c.sidebar === 'boolean', `${c.id}: enabled and sidebar must be booleans`);
    if (!c.enabled) continue;
    requireValue(demo || (c.approved === true && typeof c.owner === 'string' && c.owner.trim() && !hasPlaceholder(c.value)), `${c.id}: missing approval/owner or placeholder value`);
    requireValue(c.message === undefined || typeof c.message === 'string', `${c.id}: invalid message`);
    const [label, kind] = spec[c.id];
    requireValue(!c.sidebar || kind === 'direct', `${c.id}: profile should stay in footer`);
    const href = urlFor(c.id,c.value,c.message);
    result.push({id:c.id, label, kind, href, sidebar:c.sidebar, display: ['email','phone'].includes(c.id) ? c.value : label});
  }
  requireValue(result.filter(c=>c.sidebar).length <= 4, 'sidebar: maximum four direct channels');
  return result;
}
