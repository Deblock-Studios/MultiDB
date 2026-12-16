// Page mod /mod/<id> : sert index.html avec les balises Open Graph et Twitter
// du mod concerné, pour que les réseaux sociaux affichent le bon aperçu.
// Le site étant une SPA, le routage réel se fait ensuite dans script.js.
'use strict';

const fs = require('fs');
const path = require('path');

const CATALOG_URL = 'https://multidb-cdn.pages.dev/mods.json';

let localMods = [];
try { localMods = require('../mods.json'); } catch (e) { localMods = []; }

let cdnCache = { data: null, at: 0 };

// Catalogue depuis le CDN ; repli sur le mods.json local si le CDN échoue.
async function loadMods() {
  if (cdnCache.data && Date.now() - cdnCache.at < 60000) return cdnCache.data;
  try {
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 2500);
    const res = await fetch(CATALOG_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Invalid format');
    cdnCache = { data: data, at: Date.now() };
    return data;
  } catch (e) {
    return Array.isArray(localMods) ? localMods : [];
  }
}

let templateCache = null;
function getTemplate() {
  if (templateCache === null) {
    templateCache = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
  }
  return templateCache;
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pickText(field, lang) {
  if (field && typeof field === 'object') {
    return field[lang] || field.en || field.fr || '';
  }
  return field || '';
}

function oneLine(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

function truncate(text, max) {
  const clean = oneLine(text);
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).trim() + '…';
}

function injectMeta(html, tags, title, description) {
  // Retire les balises d'aperçu par défaut pour éviter les doublons.
  let out = html.replace(/<meta\s+(?:property|name)="(?:og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, '');
  out = out.replace(/(<title[^>]*>)[\s\S]*?(<\/title>)/i, function (match, open, close) {
    return open + escapeHtml(title) + close;
  });
  out = out.replace(/<meta\s+name="description"[^>]*>/i, function () {
    return '<meta name="description" id="page-description" content="' + escapeHtml(description) + '">';
  });
  return out.replace(/<\/head>/i, function () {
    return tags.join('\n') + '\n</head>';
  });
}

module.exports = async function handler(req, res) {
  const mods = await loadMods();
  const template = getTemplate();
  const queryId = req.query && req.query.id;
  let id = Array.isArray(queryId) ? queryId[0] : queryId;
  if (!id) {
    try {
      id = new URL(req.url || '/', 'http://localhost').searchParams.get('id');
    } catch (e) { /* URL invalide : on garde id vide */ }
  }
  id = String(id || '').trim();

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  const mod = mods.find(function (m) { return m && m.id === id; });
  if (!mod) {
    res.statusCode = 404;
    res.setHeader('Cache-Control', 'no-store');
    res.end(template);
    return;
  }

  const host = req.headers['x-forwarded-host'] || req.headers['host'] || 'multidb.vercel.app';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const origin = proto + '://' + host;
  const lang = /^en\b/i.test(String(req.headers['accept-language'] || '')) ? 'en' : 'fr';

  const name = mod.name || id;
  const author = mod.author ? (lang === 'en' ? 'By ' : 'Par ') + mod.author : '';
  const desc = truncate(pickText(mod.description, lang), 180);
  const title = name + ' — MultiDB';
  const metaDesc = truncate((author ? name + ', ' + author + '. ' : name + '. ') + desc, 280);
  const rawImage = String(mod.image || '').trim();
  const image = !rawImage
    ? origin + '/icon.png'
    : (/^https?:\/\//i.test(rawImage) ? rawImage : origin + '/' + rawImage.replace(/^\/+/, ''));
  const pageUrl = origin + '/mod/' + encodeURIComponent(mod.id);

  const tags = [
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="MultiDB">',
    '<meta property="og:title" content="' + escapeHtml(title) + '">',
    '<meta property="og:description" content="' + escapeHtml(metaDesc) + '">',
    '<meta property="og:url" content="' + escapeHtml(pageUrl) + '">',
    '<meta property="og:image" content="' + escapeHtml(image) + '">',
    '<meta property="og:image:alt" content="' + escapeHtml(name) + '">',
    '<meta property="og:locale" content="' + (lang === 'en' ? 'en_US' : 'fr_FR') + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + escapeHtml(title) + '">',
    '<meta name="twitter:description" content="' + escapeHtml(metaDesc) + '">',
    '<meta name="twitter:image" content="' + escapeHtml(image) + '">',
  ];

  res.statusCode = 200;
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400');
  res.end(injectMeta(template, tags, title, metaDesc));
};
