# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [1.15.2] - 2026-12-11

### Added

- "Important" option on alerts: important alerts have a filled background of the alert color, the other ones a transparent tint of it

### Changed

- Alerts use the GLPI alert style, with a single "Color" option: the "Background color" and "Text color" options are removed
- White alerts have a white background with a border of the text color
- Alerts are aligned on the page grid
- Targets tab uses the GLPI list, with the native massive actions
- Pages rendered with Twig templates instead of PHP `echo`
- Make the plugin compatible with the Content Security Policy

### Fixed

<<<<<<< HEAD
- Alerts of a child entity are displayed on the central page, the helpdesk, the service catalog and above the ticket list
- Login form shifted to the left when no alert is displayed on the login page
- Alert preview not displayed when the message is long (HTTP 414 "Request-URI Too Long")
=======
- Fix alerts left in a deleted entity: declare their entity relation so it is checked and replaced on entity deletion
- Faster display of pages showing alerts (ticket form, central page, ticket list) when many alerts exist
- Faster display of the alert targets tab
- Closing an alert sent one request per tab previously opened on the page
>>>>>>> 2b10633 ([Perf] Fix slow display of pages showing alerts when many alerts exist (#253))

## [1.15.1] - 2026-11-05

### Added

- Add Transifex translations link to README

### Fixed

- Login page CSS and JS URLs when the plugin is installed outside the GLPI root directory

## [1.15.0] - 2026-10-06

### Added

- GLPI 12 compatibility

### Fixed

- Alert preview display in readonly mode
- CI: fix Psalm cache directory, drop the stray `glpi-project/tools` composer dependency, declare a unique composer autoloader suffix

## [1.14.1] - 2026-06-10

### Fixed

- Force closed alerts display after alert update.
- Clean display preferences and profile rights table on uninstall

## [1.14.0] - 2026-04-30

### Added

- Added support for displaying alerts on the service catalog page.

### Fixed

- Fix alert overflow on large login screens.

## [1.13.0] - 2025-09-22

### Added

- GLPI 11 compatibility

## [1.12.5] - 2025-09-19

### Fixed

- Fixed dynamic display of alert size.
- Fixed the size of the alert on the login page (`max-height` and `min-width`)

## [1.12.4] - 2024-11-08

- Update translations

## [1.12.3] - 2024-07-04

### Fixed

- Prevent an issue where alerts targets restrictions were not applied correctly.

## [1.12.2] - 2024-04-08

### Fixed

- Fix closed alerts not reappear if 'close alert' option deactivated.
- Improve alert text wrapping, preventing it from going outside the content of its parent
