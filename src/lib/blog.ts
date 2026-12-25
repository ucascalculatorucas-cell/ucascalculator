import { client, isSanityConfigured } from "@/sanity/lib/client";
import { POST_COUNT_QUERY } from "@/sanity/lib/queries";

/** The blog stays out of the menu, sitemap and search engines until it has this many posts. */
export const BLOG_MIN_POSTS = 8;

/** Checked at most once an hour, so the blog switches on by itself after the 8th post. */
export async function isBlogLive(): Promise<boolean> {
  if (!isSanityConfigured) return false;
  try {
    const count = await client.fetch<number>(POST_COUNT_QUERY, {}, { next: { revalidate: 3600 } });
    return count >= BLOG_MIN_POSTS;
  } catch (error) {
    console.error("Could not count blog posts; keeping the blog hidden.", error);
    return false;
  }
}
