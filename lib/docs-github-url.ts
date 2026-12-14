// Product Opener's (docs) tree is generated from docs/product-opener by
// update-dev-docs.yml. Link to the editable Markdown when it has a synced source.
const productOpenerPath = "Product-Opener/(docs)/";

export async function getDocsGithubUrl(
  pagePath: string,
  sourceExists: (path: string) => Promise<boolean>
): Promise<string> {
  if (pagePath.startsWith(productOpenerPath) && pagePath.endsWith(".mdx")) {
    const markdownPath = pagePath.slice(productOpenerPath.length, -1);
    if (await sourceExists(`docs/product-opener/${markdownPath}`)) {
      return `https://github.com/openfoodfacts/openfoodfacts-server/blob/main/docs/${encodePath(markdownPath)}`;
    }
  }

  const owner = process.env.NEXT_PUBLIC_GITHUB_OWNER || "openfoodfacts";
  const repo = process.env.NEXT_PUBLIC_GITHUB_REPO || "documentation";
  const branch = process.env.NEXT_PUBLIC_GITHUB_BRANCH || "main";
  const contentPath = process.env.NEXT_PUBLIC_CONTENT_PATH || "content/docs";
  return `https://github.com/${owner}/${repo}/blob/${encodePath(branch)}/${encodePath(contentPath)}/${encodePath(pagePath)}`;
}

function encodePath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}
