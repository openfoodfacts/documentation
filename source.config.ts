import { defineConfig } from "fumadocs-mdx/config";
import { remarkMermaid } from "./lib/remark-mermaid";

export default defineConfig({
  mdxOptions: {
    // MDX options
    remarkPlugins: [remarkMermaid],
    rehypePlugins: [],
    rehypeCodeOptions: {
      themes: {
        light: "github-light",
        dark: "vesper",
      },
    },
  },
});
