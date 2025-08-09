import { defineMiddleware } from "astro:middleware";
import siteConfig from "../site.config";

// Convert glob patterns like "/resources/*" to RegExp
function globToRegex(glob: string): RegExp {
  const pattern = glob
    .replace(/[.+^${}()|[\]\\]/g, "\\$&") // escape regex special chars
    .replace(/\*/g, ".*"); // convert * to .*
  return new RegExp("^" + pattern + "$");
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { url } = context;
  const pathname = url.pathname;

  const blogMode = siteConfig.app.blogSite;

  if (blogMode?.enabled) {
    const rules = blogMode.rewriteRules ?? {};

    for (const [pattern, target] of Object.entries(rules)) {
      const regex = globToRegex(pattern);
      if (regex.test(pathname)) {
        if (target === "to404") {
          return context.rewrite("/404");
        }
        return context.rewrite(target);
      }
    }
  }

  return next();
});
