import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Contact Enquiries")
        .schemaType("contactEnquiry")
        .child(
          S.documentTypeList("contactEnquiry")
            .title("Contact Enquiries")
            .defaultOrdering([{ field: "submittedAt", direction: "desc" }])
        ),
      S.divider(),
      S.documentTypeListItem("post").title("Blog Posts"),
      S.documentTypeListItem("author").title("Authors"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          !["contactEnquiry", "post", "author"].includes(item.getId() || "")
      ),
    ]);
