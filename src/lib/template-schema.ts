import { orgRef } from "../data/entity";
import type { Template } from "../data/templates";
import { changedOn } from "./changed";

const ORIGIN = "https://www.cleanrowsdata.com";
/** The downloadable file of one template page. */
export const templateSchema = (t: Template) => ({
  "@type": "DigitalDocument",
  "@id": `${ORIGIN}${t.path}#file`,
  name: t.name,
  description: t.meta,
  url: `${ORIGIN}${t.path}`,
  inLanguage: "en-US",
  isAccessibleForFree: true,
  ...(changedOn(t.path) ? { dateModified: changedOn(t.path) } : {}),
  creator: orgRef,
  encoding: {
    "@type": "MediaObject",
    encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    contentUrl: `${ORIGIN}${t.data.file}`,
  },
});
