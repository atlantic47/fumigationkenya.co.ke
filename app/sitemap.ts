import { MetadataRoute } from "next";
import { services } from "./_lib/data";
import { blogPosts } from "./_lib/blogData";

const baseUrl = "https://fumigationkenya.co.ke";

/** Date the pages last changed in substance. Update it when content changes. */
const PAGES_UPDATED = new Date("2026-12-10");

/*
 * City pages (/service-areas/[slug]) are left out on purpose: they share one
 * template and are marked noindex until each has genuinely local content.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/service-areas", "/contact", "/blog"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: PAGES_UPDATED,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: PAGES_UPDATED,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...pages, ...serviceRoutes, ...blogRoutes];
}
