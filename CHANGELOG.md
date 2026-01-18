## v1.0.2 - Modern Google Slides automation copy
Refreshed the Google Slides automation messaging and dependency references so the docs stay searchable and clearly describe the lightweight integration story.

### Changed
- Updated the README/docs intro text to keep the lightweight Google Slides automation pitch in focus and removed the redundant `gauth` require example.
- Bumped the bundled helpers (`http`, `auth`, `gauth`, `b64`) to `@latest` so deployments use the newest dependency APIs without extra maintenance.

## v1.0.1 - Google Slides helper polish
Polished the @instago/gslides Google Slides helper so automation scripts can inspect, create, copy, and export presentations through the Slides and Drive APIs with clearer validation and token handling.

### Added
- Exported `info`, `create`, `copy`, and `exportSlides` helpers that wrap the Slides API for presentation inspection, creation, duplication, and export workflows.

### Changed
- Improved token resolution between Slides and Drive scopes to reduce silent failures when using gauth.

### Fixed
- Validated required `presentationId`, `title`, and `outPath` parameters before API calls and surface clear errors for missing credentials or scopes.
