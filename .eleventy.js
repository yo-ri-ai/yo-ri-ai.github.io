const { execFileSync } = require("node:child_process");
const path = require("node:path");

module.exports = function(eleventyConfig) {
  // CSSファイルをコピー
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("images");

  // リニューアル用のCSS（Tailwind CSS v4 + Jumpu UI）を作る
  // styles/renewal.css を材料にして _site/assets/renewal.css を書き出す。
  // 古いページが使う css/style.css とは別のファイルなので、古いページの見た目は変わらない。
  eleventyConfig.addWatchTarget("./styles/");
  // （Windows / Mac / Cloudflare のどこでも同じように動くよう、Node から直接 Tailwind CLI を呼ぶ）
  const tailwindCli = path.join(path.dirname(require.resolve("@tailwindcss/cli/package.json")), "dist/index.mjs");
  eleventyConfig.on("eleventy.before", () => {
    execFileSync(process.execPath, [tailwindCli, "-i", "./styles/renewal.css", "-o", "./_site/assets/renewal.css", "--minify"], {
      stdio: "inherit"
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
};
