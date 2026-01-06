# module/gslides - V8 module

Create, copy, and export Google Slides decks from your workflows with a small, focused helper. It keeps the surface area minimal so you can plug it into automations without a lot of setup.

Learn more about Instago at https://instago.ai.

## Technical reference

### Exports
- `info({ presentationId, scope? })`
- `create({ title, scope? })`
- `copy({ presentationId, title?, driveScope? })`
- `exportSlides({ presentationId, format, outPath, driveScope? })`

### Usage
```js
const gauth = require('gauth@latest');
const gslides = require('gslides@latest');
```

### Configuration
- No module-specific env keys.
- OAuth is handled by `gauth@latest`; pass `scope`/`driveScope` to individual calls as needed.

### Examples
```js
const gauth = require('gauth@latest');
const gslides = require('gslides@latest');

// Configure gauth as needed for your environment.
gauth.configure({
  clientId,
  clientSecret,
  refreshToken
});

await gslides.info({ presentationId: 'presentation-id' });
await gslides.create({ title: 'My Deck' });
await gslides.copy({ presentationId: 'presentation-id', title: 'My Deck Copy' });
await gslides.exportSlides({
  presentationId: 'presentation-id',
  format: 'pdf',
  outPath: 'exports/deck.pdf'
});
```
