# module/gslides - V8 module

Create and manage Google Slides decks as part of your workflows without a heavy integration layer. This module focuses on the common actions you need so you can keep your flow logic clean and simple.

Learn more about Instago at https://instago.ai.

## Technical reference

### Exports
- `info({ presentationId, scope? })`
- `create({ title, scope? })`
- `copy({ presentationId, title?, driveScope? })`
- `exportSlides({ presentationId, format, outPath, driveScope? })`

### Usage
```js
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
