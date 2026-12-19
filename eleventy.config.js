module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"src/assets":"assets"});
  eleventyConfig.addPassthroughCopy({"src/admin":"admin"});
  eleventyConfig.addPassthroughCopy({"src/robots.txt":"robots.txt"});
  eleventyConfig.addPassthroughCopy({"src/ads.txt":"ads.txt"});
  eleventyConfig.addCollection("posts", api => api.getFilteredByGlob("src/posts/*.md").sort((a,b)=>b.date-a.date));
  eleventyConfig.addFilter("dateLabel", value => new Date(value).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"}));
  return {dir:{input:"src",includes:"_includes",data:"_data",output:"_site"},templateFormats:["njk","md","html"],markdownTemplateEngine:"njk",htmlTemplateEngine:"njk"};
};
