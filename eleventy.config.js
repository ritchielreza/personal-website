import { InputPathToUrlTransformPlugin } from '@11ty/eleventy';
import eleventyNavigationPlugin from '@11ty/eleventy-navigation';

export default function(eleventyConfig) {
  eleventyConfig.addPreprocessor("drafts", "*", (data, content) => {
    // Add suffis `(draft)` to draft pages
    if (data.draft) {
      data.title = `${data.title} (draft)`;
    }

    // Don't include the draf pages in the final build
    if(data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  eleventyConfig.addPassthroughCopy('public');
  eleventyConfig.addWatchTarget('main.css');

  // Very useful pugin to transform URLs to local files into web links in the compiled output.
  eleventyConfig.addPlugin(InputPathToUrlTransformPlugin);
}
