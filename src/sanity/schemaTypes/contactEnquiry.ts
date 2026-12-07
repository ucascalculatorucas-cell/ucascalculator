import { defineField, defineType } from "sanity";

export const contactEnquiryType = defineType({
  name: "contactEnquiry",
  title: "Contact Enquiry",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "subject",
      title: "Subject",
      type: "string",
      options: {
        list: [
          { title: "General Question", value: "general" },
          { title: "Tariff Error Report", value: "tariff-error" },
          { title: "Business", value: "business" },
          { title: "Privacy Request", value: "privacy" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 8,
      validation: (rule) => rule.required().min(10).max(5000),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "Read", value: "read" },
          { title: "Replied", value: "replied" },
          { title: "Archived", value: "archived" },
        ],
        layout: "radio",
      },
      initialValue: "new",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "submittedAt",
      title: "Submitted at",
      type: "datetime",
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      title: "Source page",
      type: "string",
      readOnly: true,
      initialValue: "contact-us",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subject: "subject",
      status: "status",
      submittedAt: "submittedAt",
      email: "email",
    },
    prepare({ title, subject, status, submittedAt, email }) {
      const subjectLabel =
        {
          general: "General",
          "tariff-error": "Tariff error",
          business: "Business",
          privacy: "Privacy",
        }[subject as string] || subject;

      const when = submittedAt
        ? new Date(submittedAt).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
        : "";

      return {
        title: title || "Untitled enquiry",
        subtitle: [subjectLabel, status, email, when].filter(Boolean).join(" · "),
      };
    },
  },
});
