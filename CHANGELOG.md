# Changelog

<!-- markdownlint-disable MD024 -->

All notable changes to this project will be documented in this file.

The format is based on **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)**
and this project adheres to **[Semantic Versioning](https://semver.org/spec/v2.0.0.html)**.

---

## [Unreleased]

---

## [0.5.1] - 2026-12-25

### Changed

- Replace the university logo with block NW letters on the page and icons.
- Update the screenshot.

---

## [0.5.0] - 2026-12-25

### Added

- Add CITATION.cff for software attribution.
- Add MIT LICENSE.
- Document the release and Chrome Web Store submission process.
- Add a workflow to package the extension and attach it to GitHub Releases.

### Changed

- Update the extension manifest to Manifest V3.
- Simplify extension configuration.
- Use HTTPS for all page links.
- Update the Sched and CatPaws links.
- Update README.md with installation, customization, and citation.
- Updated supporting files with `uvx pup-up@latest`.

### Security

- Remove all permissions, including the unused tabs permission.
- Remove all host permissions.
- Remove unnecessary extension capabilities.
- Address Chrome Web Store excessive permissions violation
  (Purple Potassium).

---

## Notes on versioning and releases

- We use **SemVer**:
  - **MAJOR** - breaking changes
  - **MINOR** - backward-compatible additions
  - **PATCH** - fixes, documentation, tooling
- Release versions are identified by git tags.
- Tag `vX.Y.Z` to release.
- Keep release metadata and extension versions synchronized.
- During `0.x` development, breaking changes
  may occur in a **MINOR** release.
- Chrome Web Store updates require an increased manifest version number.

## Release Procedure (Required)

Follow these steps exactly when creating a new release.

### Task 1. Update release metadata (manual edits)

1.1. CITATION.cff: update version and date-released
1.2. manifest.json: update version
1.3. CHANGELOG.md: add section, move unreleased entries, update links

### Task 2. Set Up and Validate

Open PowerShell in the repository root.

Validate citation metadata.

```powershell
uvx cffconvert --validate
```

Review all generated and modified files before committing.

Test the extension locally:

1. Open <chrome://extensions/> in Chrome.
2. Enable Developer mode.
3. Select Load unpacked.
4. Select the directory containing manifest.json.
5. Open a new tab and verify functionality.
6. Check the developer console for errors.
7. Verify that all requested permissions are necessary.

For subsequent tests, reload the unpacked extension.

### Task 3. Git Add-Commit-Push, Then Tag

```shell
git add -A
git commit -m "Prepare X.Y.Z"
git push -u origin main
```

Verify actions run on GitHub. After success:

```shell
git tag vX.Y.Z -m "X.Y.Z"
git push origin vX.Y.Z
```

### Task 4. Verify the GitHub Release

GitHub Actions creates the release, packages the extension,
and attaches the ZIP archive and its SHA-256 checksum.

After the Release Chrome Extension action succeeds:

```powershell
gh release view vX.Y.Z
```

### Task 5. Download the Chrome Extension Package

```powershell
gh release download vX.Y.Z --dir dist
```

The dist folder is not committed.

### Task 6. Publish to the Chrome Web Store

Open the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard).

1. Select Custom Web Launcher.
2. Upload the new ZIP archive.
3. Review permissions and privacy disclosures.
4. Submit the updated extension for review.
5. Verify approval and publication.
6. Verify that the installed extension updates successfully.
7. Confirm that any previous security or policy warnings are resolved.

GitHub release publication and Chrome Web Store publication
are separate events.

## Only As Needed (delete a tag)

```shell
git tag -d vX.Y.Z
git push origin :refs/tags/vX.Y.Z
```

## Only As Needed (use GitHub noreply address)

Visit: <https://github.com/settings/emails>

Under Keep my email addresses private,
GitHub provides an address that looks like:
<12345678+youraccount@users.noreply.github.com>

Copy your actual address.
Configure your repository.
In a PowerShell terminal,
run the following, substituting your actual noreply address:

```shell
git config --local user.email "13016516+denisecase@users.noreply.github.com"
git config --local user.name "Denise Case"
```

Using --local changes only this repository,
leaving other repositories and
global Git configuration untouched.

Verify the configured identity:

```powershell
git config user.email
git config user.name
```

If GitHub rejected a push because the most recent local commit
contains a private email address, and that commit is the only
unpushed commit, correct the commit identity:

```powershell
git commit --amend --reset-author --no-edit
git log -1 --format=fuller
git push
```

The amend operation replaces the most recent commit,
preserving its message and file contents.

Do not disable GitHub email privacy protections.
Do not force push.
Do not use interactive rebase.

## Links

[Unreleased]: https://github.com/denisecase/custom-web-launcher/compare/v0.5.1...HEAD
[0.5.1]: https://github.com/denisecase/custom-web-launcher/releases/tag/v0.5.1
[0.5.0]: https://github.com/denisecase/custom-web-launcher/releases/tag/v0.5.0

<!-- markdownlint-enable MD024 -->
