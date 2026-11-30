# Licensing Policy

This document describes how the licensing of the Framework Nalico IA is organized today and the strategy that may guide its future commercial evolution.

**Current status:** the whole project is distributed under the MIT License. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).

## 1. Current licensing

- All code distributed in this repository is licensed under the MIT License, including contributions by NALICO and code originally released by sandeco.
- Third-party components keep their own licenses. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Code already published under MIT remains under MIT. Nothing in this document restricts rights granted by earlier MIT releases.

## 2. Future strategy (not in effect)

The table below describes a possible future model. It is a plan, not a change to the current license.

| Distribution | Planned licensing model |
|---|---|
| Framework Core | MIT |
| Community Edition | MIT |
| Enterprise Edition | Proprietary or commercial |
| Cloud/SaaS Edition | Commercial terms of service |
| Marketplace | Individual licensing |
| Plugins and Extensions | MIT or proprietary |
| Professional Support | Commercial services contract |

Rules that apply to this strategy:

- No commercial restriction is applied to code already available under MIT.
- Proprietary or commercial licenses are not created until the project owner expressly authorizes them.
- Code contributed under MIT remains MIT-licensed. Contributors are not asked to transfer copyright.

## 3. Open Core principles

If the project adopts an Open Core model, the following principles apply:

- The open core is functional and licensed under MIT.
- Community and commercial components are independent of each other.
- Extension happens through public APIs, interfaces and plugins.
- Proprietary modules, if any, are distributed as separate, independent components.
- Core, Community, Enterprise and Cloud responsibilities are kept separate.
- Rights granted by versions previously released under MIT are preserved permanently.

These are guidelines for future architectural decisions. They do not describe implemented functionality. No license validation, billing or commercial mechanism exists in this repository.

## 4. Intellectual property governance

- Copyright notices present in the repository are preserved.
- Attributions to third parties are not removed.
- Authorship is not claimed over code originally written by others.
- No transfer of contributors' copyright is assumed.
- Git history is preserved.
- Components incorporated from outside the project are documented in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Trademarks, logos and visual identity of the original project are not claimed, and no association, partnership or endorsement by the original author is implied.
- New files may carry the SPDX identifier `SPDX-License-Identifier: MIT`. Existing file headers are not changed in bulk.

## 5. Open items

- Confirm the official public name of the derived project and the URL of its repository. See [NOTICE.md](NOTICE.md).
- Decide whether a Contributor License Agreement or Developer Certificate of Origin will be required before accepting external contributions.
- Confirm the commercial strategy before any proprietary edition is created.
