## v1.0.1 - Google Slides helper polish
Polished the @instago/gslides Google Slides helper so automation scripts can inspect, create, copy, and export presentations through the Slides and Drive APIs with clearer validation and token handling.

### Added
- Exported `info`, `create`, `copy`, and `exportSlides` helpers that wrap the Slides API for presentation inspection, creation, duplication, and export workflows.

### Changed
- Improved token resolution between Slides and Drive scopes to reduce silent failures when using gauth.

### Fixed
- Validated required `presentationId`, `title`, and `outPath` parameters before API calls and surface clear errors for missing credentials or scopes.
