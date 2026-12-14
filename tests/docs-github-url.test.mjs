import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { getDocsGithubUrl } from "../lib/docs-github-url.ts";

const mirror =
  "https://github.com/openfoodfacts/documentation/blob/main/content/docs";

test("links the Product Opener API index to upstream Markdown", async () => {
  const page = "Product-Opener/(docs)/api/index.mdx";
  assert.equal(
    await getDocsGithubUrl(page, async (path) => existsSync(path)),
    "https://github.com/openfoodfacts/openfoodfacts-server/blob/main/docs/api/index.md"
  );
});

test("keeps the exact MDX path when there is no synced source", async () => {
  const page = "Product-Opener/(docs)/api/index.mdx";
  assert.equal(
    await getDocsGithubUrl(page, async () => false),
    `${mirror}/${page}`
  );
});

test("keeps the root index and encodes literal filename characters", async () => {
  const sourceExists = async () => {
    assert.fail("Non-Product-Opener docs should not probe a synced path");
  };
  assert.equal(await getDocsGithubUrl("index.mdx", sourceExists), `${mirror}/index.mdx`);
  assert.equal(
    await getDocsGithubUrl("Open-prices/(docs)/price #1.mdx", sourceExists),
    `${mirror}/Open-prices/(docs)/price%20%231.mdx`
  );
});
