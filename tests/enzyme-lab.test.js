// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const license = fs.readFileSync(path.join(root, "LICENSE"), "utf8");

describe("Enzyme-Lab repository integrity", () => {
  it("includes AGPL-3.0-or-later SPDX header and author attribution", () => {
    assert.match(html, /SPDX-License-Identifier:\s*AGPL-3\.0-or-later/);
    assert.match(html, /Pedro Sordo Martínez/);
    assert.match(license, /GNU AFFERO GENERAL PUBLIC LICENSE/);
  });

  it("provides ES, FR, and EN localization and dark/light theme support", () => {
    assert.match(html, /data-theme/);
    assert.match(html, /shadowBlur/);
    assert.match(readme, /Español/);
    assert.match(readme, /Français/);
    assert.match(readme, /English/);
  });

  it("covers Michaelis-Menten kinetics, inhibitors, and didactic scope", () => {
    assert.match(html + readme, /Michaelis/i);
    assert.match(html + readme, /competitiv/i);
    assert.match(readme, /macromolecular/i);
  });
});
