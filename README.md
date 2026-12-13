# W00kie Command Deck 1.0.0

**Local test release · 13 December 2026 · ShavedW00kie / ThaWookie [2954173]**

Start with the Deck and MessageManager. You can try the entire settings handoff without entering an API key. The package contains 12 independently installable clients. Installing the Deck alone gives you the catalog and its own controls. An existing client needs its matching update before it can offer its settings to the Deck.

**Test status.** The release passed offline Chromium simulations. Live Torn, the Tampermonkey extension and a physical TornPDA WebView still need verification. Use a separate test profile or keep a restorable backup. Start with nonsecret settings.

## First run

1. Back up your current userscripts and their manager settings privately. Save your current versions and any device-specific settings separately. Avoid exporting or sharing keys. Close other Torn tabs during the upgrade.
2. Extract the ZIP. Use `scripts/W00kie Command Deck.user.js` and `scripts/MessageManager for Torn.user.js` first. For a device that blocks JavaScript downloads, open the matching `downloads/*.user.js.txt` file as text. Its contents are identical.
3. On desktop, import each source into Tampermonkey or paste its entire text into the script editor and save. On TornPDA, use the userscript editor and enable native storage where available. For an existing script, update its existing entry. Compare the name, namespace and version before accepting a replacement. Do not run the old and new copies together. If your version is newer or has local edits, keep it until you can compare them.
4. Open [Torn Home](https://www.torn.com/index.php). Look for **W00kie Deck** below Lists in Areas or use the floating launcher when the sidebar is unavailable. Choose **Messages → Open Messages**. On the same origin, the Deck remembers your destination for up to one minute. If a redirect or a storage restriction interrupts that step, open **W00kie Deck → Messages** after arrival.
5. Change a harmless preference, save if the panel has a Save button, and close the Deck. Disable only the Deck and reload Messages. Check the original MM settings. Restore the preference, then turn the Deck back on and reload. Add the other updated scripts you want one at a time.

You can use the hub on the www and bare HTTPS Torn hosts. A client may run on only one host or one page. Prefer the www links for route-specific tools. Grants and matches for each build are in `audit/permissions.csv`. Existing update URLs still point to their original channels, which may not carry Deck integration. Check your installed version if a connection disappears after an update.

## Everyday controls

| Task | How to do it |
|---|---|
| Find a script | Scroll the tab strip sideways. Connected scripts come first. Select a dimmed tab to see its purpose, permissions and available route or listing. A missing signal leaves installation status unknown. |
| Edit a setting | Open a connected tab or the script's own shortcut. The script lends the Deck its existing controls. Follow the owner's confirmation or error message. Opening another tab does not commit draft form fields. |
| Rearrange | Select a script and tap its left or right move button. With a focused tab use Alt + Left or Right. You can also hold for about 0.36 seconds and drag. Relative order persists within the connected and remaining groups. Home has **Reset tab order**. |
| Navigate | Arrow keys move between tabs. Home and End reach the edges. Escape closes the dialog. On phones, scroll inside the settings area independently of the tab strip. |
| Diagnose | Select the 🪲 launcher or **Diagnostics**, then choose a connected script and use **View logs** or **📋 Copy Logs to Clipboard**. The Deck also has its own log. Each running script keeps a separate in-memory buffer. Review copied material before sharing it. |
| Support | The Deck shows one manual in-game support link. It opens Items. You decide whether to send anything. Home also links to [ShavedW00kie on Greasy Fork](https://greasyfork.org/en/users/1597765-shavedw00kie). |

## Access and existing credentials

**Keys & Access** shows the relevant feature requirements and opens the owning script's setup. No key is needed to browse the Deck. Each script validates and manages its own credentials. There is no cross-script vault or generic request service. You may have to configure the same permission set separately in more than one script.

| Feature | Minimum for this release |
|---|---|
| Local settings, templates, guard, default spend field, guidance, local tracking, local clock and paper plans | No Torn key |
| Live item market or public Marks lookups | Public or the corresponding Custom selections |
| Full inventory comparison or personal cooldowns | Minimal or the corresponding Custom selections |
| Optional Marks history | A separate one-time, same-owner key with the necessary log scope. Prefer restricted Custom access. Full is the broader standard alternative. |
| External odds or sheet sync | Separate provider or device credentials where required. Existing optional Google Apps Script deployments remain independent and are excluded from this ZIP. |

Use `W00kie-Deck-Audit.md` to choose exact permissions before setup. Use the owner's test, save or clear controls. Never send credentials in chat, logs or screenshots. A recognized desktop manager can retain a key when the owner supports it. New secrets on TornPDA or in an unrecognized environment stay in memory and may require re-entry after navigation or reload. Nonsecret mobile settings prefer native storage. A masked field and closed shadow root reduce accidental exposure. They cannot protect against a compromised page, input recorder, extension or WebView.

**Before upgrading API users**, make sure you can replace any old key. The Arbitrage Assistant retains its existing cleanup of the old browser `tmaa2_key` entry. Inventory Compare, Event Clock and Marks Tracker ignore legacy page-stored credentials. Clear obsolete copies and rotate previously exposed keys. A rollback cannot restore a removed key. Do not put credentials into a preference backup. When switching Torn accounts, clear credentials and reload first. Identity checks depend on the information available to each owner.

The optional real-money link stays inactive pending permission. OddsPapi requests are paused because a secure header method was not verified. Both Bookie tools retain The Odds API support. Job Points retains the requested standalone donation exception. The Deck's own support section is available suite-wide.

## Rollback

- **Remove the hub only.** Disable W00kie Command Deck, close other Torn tabs and reload. Each participating script should show its original settings control with its saved preferences. Tab order belongs to the Deck alone.
- **Restore an older owner.** Disable the new copy, restore the backed-up source under the same manager identity and restore its compatible saved values if necessary. Reload and verify one familiar setting before using other features. Avoid uninstalling an entry before saving its data. Older releases may use a different storage format.
- **Recover from a failed save.** Keep the draft if possible. Check the owner's status, storage permission and quota. Reopen the original settings after reload to verify the persisted value. Avoid concurrent edits on multiple tabs. If necessary, restore the backup. Remote history or spreadsheet changes require their own recovery process.

## Checks still needed on your devices

1. On desktop and a phone, confirm the launcher appears exactly once on Home, Messages and a page with collapsed navigation. Try the route handoff with and without an open sidebar. Verify the editor stays usable when the keyboard opens.
2. Change a harmless setting on each installed client. Reload with and without the Deck. Check native storage after restarting TornPDA and check the original control after canceling an edit. Test a long form, a long press and the tap arrows.
3. Try two tabs with different order changes, a storage denial and an interrupted navigation. Recheck the actual saved order. Validate clipboard permissions and confirm logs contain no sensitive values.
4. In an isolated test profile, verify API access with the smallest suitable permissions only after checking the manager and site. Inspect access denials and account changes. Check that disabled features stay idle and unrelated local features still work. Leave optional history and remote sync off until their separate access and destination checks are complete.

## Package map

| Location | Contents |
|---|---|
| `scripts/` and `downloads/` | 13 installable sources and 13 byte-identical text copies. Choose one copy per product. |
| `W00kie-Deck-Audit.md` and `audit/` | Human-readable review, inventory, feature matrix, matches, source ledger, source mappings, function comparisons and checkpoints. |
| `integration/` | Client contract, host lifecycle helpers, scoped theme, catalog, debugger, adapted support control and tested example. These are developer sources. |
| `tests/RESULTS.md` and `tests/` | Test methods, limits, scripts, offline fixtures, raw results and reproduction instructions. |
| `SHA256SUMS.txt` and `LICENSE.txt` | SHA-256 for each other packaged file and the BSD-3-Clause license. |

## Changes by script

Each owner keeps its existing name, namespace and settings responsibility. All 12 acquired the optional Deck handoff, local fallback, embedded diagnostics and the applicable shared-support behavior.

| Product | Version change | Main behavior to verify |
|---|---|---|
| MessageManager for Torn | 1.3.14 → 1.3.15 | Access settings before a compose form exists. Check template choice and automatic fill in a draft. |
| Torn Market Arbitrage Assistant (TMAA) | 1.0.2 → 1.0.3 | Edit the live dashboard, budget and watchlist. Missing quote permissions leave the planner available. |
| Torn Church - Divorce Button Disabler | 1.00.01 → 1.00.02 | Keep protection on by default. A failed save should leave an error. |
| Torn Job Points Default Setter | 1.2.3 → 1.2.4 | Save the default without overwriting a manually edited field. |
| Torn-Arson-Navigator | 1.0.5 → 1.0.6 | Select Safety or Efficiency through the original details panel. |
| Torn Game Hunting - Russian Roulette Monitor & Filter (FFScouter aware) | 1.5.0 → 1.5.1 | Recover legacy filters and check the lobby-only monitor. |
| Torn ScriptLink | 1.0.5 → 1.0.6 | Manage a device connection independently of Deck registration and order. |
| Torn-Inventory-Compare | 1.2.1 → 1.2.2 | Open setup from the gear. Verify comparison layers against actual selections. |
| Torn Global Event Clock | 1.3.6 → 1.3.7 | Restrict matches to the two Torn game hosts. Use v2 cooldowns with Minimal access and header authentication. |
| Torn_Bookie_Shortlist | 1.0.8 → 1.0.9 | Keep plan settings and local journal separate from provider access. |
| Torn Bookie Market Analyst | 0.2.10 → 0.2.11 | Keep the local plan and permitted comparisons available with OddsPapi paused. |
| Torn Mug Marks Tracker | 1.0.9 → 1.0.10 | Separate local tracking, public lookups, optional sheet connection and temporary history access. |

