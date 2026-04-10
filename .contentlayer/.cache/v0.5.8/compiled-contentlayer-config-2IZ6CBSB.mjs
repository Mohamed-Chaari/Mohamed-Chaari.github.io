// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer2/source-files";
var Project = defineDocumentType(() => ({
  name: "Project",
  filePathPattern: `projects/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    description: { type: "string", required: true },
    tags: { type: "list", of: { type: "string" }, required: true },
    stack: { type: "list", of: { type: "string" }, required: true },
    featured: { type: "boolean", required: true },
    date: { type: "date", required: true },
    github: { type: "string", required: false },
    live: { type: "string", required: false },
    cover: { type: "string", required: false }
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (project) => project._raw.flattenedPath.replace("projects/", "")
    }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "content",
  documentTypes: [Project]
});
export {
  Project,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-2IZ6CBSB.mjs.map
