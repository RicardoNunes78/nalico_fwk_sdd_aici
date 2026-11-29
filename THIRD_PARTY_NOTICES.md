# Third-Party Notices

This file lists third-party components shipped with, or used by, the Framework Nalico IA, with their licenses and attribution obligations. Each component remains under its own license and copyright.

Sources: `package.json`, `package-lock.json` (64 entries), `agents/impeccable/` and the license fields of the installed packages. Checked against the lockfile at the time of writing.

## 1. Bundled component (distributed in the package)

### Impeccable

| Field | Value |
|---|---|
| Version | 4.7.0 (tag `skill-v4.7.0`, commit `aeeb3d8c30b5f95aeeb3e893b0f1a308af8fdb8f`) |
| Author | Paul Bakaus |
| License | Apache License 2.0 |
| Official URL | https://github.com/pbakaus/impeccable (site: https://impeccable.style) |
| Location | `agents/impeccable/` |
| Modifications | None to the upstream skill. Provenance in `agents/impeccable/nalico-bundle.json` |
| Obligations | Keep `agents/impeccable/LICENSE` and `agents/impeccable/NOTICE.md` in every distribution. Keep the notices of the Apache License 2.0 |

Nested component: `reference/ios.md` and `reference/android.md` are distilled from **platform-design-skills** by ehmo, licensed under **MIT**, as stated in `agents/impeccable/NOTICE.md`. Keep that notice with the Impeccable files.

## 2. Direct runtime dependencies

| Component | Version (lockfile) | Author / organization | License | Official URL | Attribution obligation |
|---|---|---|---|---|---|
| chalk | 5.6.2 | Sindre Sorhus | MIT | https://github.com/chalk/chalk | Keep the copyright and permission notice |
| inquirer | 9.3.8 | Simon Boudrias | MIT | https://github.com/SBoudrias/Inquirer.js | Keep the copyright and permission notice |
| ora | 7.0.1 | Sindre Sorhus | MIT | https://github.com/sindresorhus/ora | Keep the copyright and permission notice |
| semver | 7.7.4 | GitHub Inc. | ISC | https://github.com/npm/node-semver | Keep the copyright and permission notice |

Distribution restrictions: none beyond the license terms.

## 3. Notable transitive dependencies

The full tree has 64 packages. Those with a license that carries a specific obligation are listed here. The remaining packages are MIT, ISC or dual-licensed MIT/CC0 and carry the same notice obligation.

| Component | Version | Author / organization | License | Official URL | Note |
|---|---|---|---|---|---|
| rxjs | 7.8.2 | Ben Lesh and contributors | Apache-2.0 | https://rxjs.dev | Apache-2.0 requires keeping the license text; check for a NOTICE file in the package |
| ieee754 | 1.2.1 | Feross Aboukhadijeh | BSD-3-Clause | https://github.com/feross/ieee754 | Keep the copyright, conditions and disclaimer |
| tslib | 2.8.1 | Microsoft Corp. | 0BSD | https://www.typescriptlang.org/ | No notice obligation |
| type-fest | 0.21.3 | Sindre Sorhus | MIT OR CC0-1.0 | https://github.com/sindresorhus/type-fest | Choose either license; MIT notice is kept |

License distribution across the 64 installed packages: MIT (55), ISC (5), BSD-3-Clause (1), Apache-2.0 (1), 0BSD (1), MIT OR CC0-1.0 (1). No package without a declared license was found.

## 4. Compatibility

- All components are compatible with distribution under the MIT License. Their obligations are attribution and retention of notices, which this file and `NOTICE.md` address.
- Apache-2.0 components (Impeccable, rxjs) carry the patent grant of their license. Their license text must travel with the distribution.
- No copyleft (GPL, AGPL, LGPL) component was found in the runtime tree.

## 5. Optional external tools (not distributed)

- **Mermaid CLI** (`@mermaid-js/mermaid-cli`), used by the `export-diagrams` command. It is installed by the user, not shipped with this package.
- **MkDocs**, used to build the documentation site. Not shipped with this package.

## 6. Software Bill of Materials

An SBOM is recommended for each release, in SPDX or CycloneDX format. With a recent npm (the `npm sbom` command was added in npm 9.7) it can be generated with:

```bash
npm sbom --sbom-format cyclonedx > sbom.cdx.json
npm sbom --sbom-format spdx > sbom.spdx.json
```

No SBOM is committed to this repository yet.
