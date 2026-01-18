// Google Slides helper using gauth@latest and Slides API.
//
// API (selected):
// - info({ presentationId, scope? })
// - create({ title, scope? })
// - copy({ presentationId, title?, driveScope? })
// - exportSlides({ presentationId, format, outPath, driveScope? })

(function() {
  const httpx = require('http@latest');
  const auth = require('auth@latest');
  const gauth = require('gauth@latest');
  const b64 = require('b64@latest');

  const SLIDES_BASE = 'https://slides.googleapis.com/v1';
  const DRIVE_BASE = 'https://www.googleapis.com/drive/v3';
  const DEFAULT_SCOPE = ['slides'];

  function resolveScope(opts) {
    return (opts && (opts.scope || opts.scopes || opts.services)) || DEFAULT_SCOPE;
  }

  async function tokenFor(scope) {
    try { return await gauth.auth({ scope }); } catch { return ''; }
  }

  async function request({ path, method, bodyObj, scope }) {
    const token = await tokenFor(resolveScope({ scope }));
    if (!token) return { ok: false, error: 'no access token (configure gauth)' };
    const url = SLIDES_BASE + '/' + String(path || '').replace(/^\//, '');
    const headers = Object.assign({ 'Content-Type': 'application/json' }, auth.bearer(token));
    const res = await httpx.json({ url, method: method || 'GET', headers, bodyObj });
    const status = res && res.status;
    const ok = res && (typeof res.ok === 'boolean' ? res.ok : !(status >= 400));
    return { ok, status, data: (res && (res.json || res.raw)) || null, raw: res && res.raw };
  }

  async function info({ presentationId, scope } = {}) {
    if (!presentationId) return { ok: false, error: 'gslides.info: presentationId required' };
    return await request({ path: 'presentations/' + encodeURIComponent(presentationId), scope });
  }

  async function create({ title, scope } = {}) {
    if (!title) return { ok: false, error: 'gslides.create: title required' };
    return await request({ path: 'presentations', method: 'POST', bodyObj: { title: String(title) }, scope });
  }

  async function copy({ presentationId, title, driveScope } = {}) {
    if (!presentationId) return { ok: false, error: 'gslides.copy: presentationId required' };
    const token = await tokenFor(driveScope || 'drive');
    if (!token) return { ok: false, error: 'no access token (configure gauth)' };
    const url = DRIVE_BASE + '/files/' + encodeURIComponent(presentationId) + '/copy';
    const headers = Object.assign({ 'Content-Type': 'application/json' }, auth.bearer(token));
    const bodyObj = title ? { name: String(title) } : {};
    const res = await httpx.json({ url, method: 'POST', headers, bodyObj });
    const status = res && res.status;
    const ok = res && (typeof res.ok === 'boolean' ? res.ok : !(status >= 400));
    return { ok, status, data: (res && (res.json || res.raw)) || null, raw: res && res.raw };
  }

  function exportMime(format) {
    const fmt = String(format || '').toLowerCase();
    if (fmt === 'pdf') return 'application/pdf';
    if (fmt === 'pptx') return 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
    if (fmt === 'txt') return 'text/plain';
    return '';
  }

  async function exportSlides({ presentationId, format, outPath, driveScope } = {}) {
    if (!presentationId) return { ok: false, error: 'gslides.exportSlides: presentationId required' };
    if (!outPath) return { ok: false, error: 'gslides.exportSlides: outPath required' };
    const mime = exportMime(format);
    if (!mime) return { ok: false, error: 'gslides.exportSlides: unsupported format' };
    const token = await tokenFor(driveScope || 'drive.readonly');
    if (!token) return { ok: false, error: 'no access token (configure gauth)' };
    const url = DRIVE_BASE + '/files/' + encodeURIComponent(presentationId) + '/export?mimeType=' + encodeURIComponent(mime);
    const res = await sys.http.fetch({ url, method: 'GET', headers: auth.bearer(token) });
    const text = res && res.text || '';
    const status = res && res.status;
    const ok = status ? status >= 200 && status < 300 : true;
    if (!ok) return { ok, status, data: text };
    const storage = sys.storage.get('gslides');
    await storage.save({ path: outPath, dataBase64: b64.encodeAscii(text) });
    return { ok: true, status, outPath };
  }

  module.exports = { info, create, copy, exportSlides };
})();
