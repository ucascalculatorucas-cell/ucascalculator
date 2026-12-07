import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

const token = process.env.SANITY_API_WRITE_TOKEN;

/** Server-only client for creating/updating documents (contact form, etc.). */
export const writeClient: SanityClient = createClient({
  projectId: projectId || "missing-project-id",
  dataset,
  apiVersion,
  useCdn: false,
  token,
});

export function isSanityWriteConfigured(): boolean {
  return Boolean(projectId && dataset && token);
}
