# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-02

### Changed

- The script is only loaded on editing views (`insert_editor_js`), no longer on every admin page.
- The buttons use Wagtail's own `clipboard-list` icon.
- One message when a block cannot be pasted, whatever the target.

### Removed

- The time since the copy and the remove button in the paste dialog.
- The check mark shown on the copy button after a copy: the message is enough.

## [0.1.0] - 2026-11-20

### Added

- First release as a standalone package. The code comes from the
  [plusfraisautravail](https://github.com/incubateur-ademe/plusfraisautravail) repository.
