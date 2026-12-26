import { orgRef } from "../data/entity";
import { CHECKED_ISO, fileBase, type Directory } from "../data/directories";

const ORIGIN = "https://www.cleanrowsdata.com";
/** Dataset block for one free directory. The figures are the same as on the page. */
export const datasetSchema = (dir: Directory) => ({
  "@type": "Dataset",
  "@id": `${ORIGIN}${dir.path}#dataset`,
  name: dir.h1,
  description: dir.intro,
  url: `${ORIGIN}${dir.path}`,
  dateModified: CHECKED_ISO,
  spatialCoverage: { "@type": "Place", name: "United States" },
  isAccessibleForFree: true,
  isBasedOn: dir.source.url,
  variableMeasured: dir.data.columns,
  creator: orgRef,
  distribution: [
    { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${ORIGIN}${fileBase(dir)}.csv` },
    { "@type": "DataDownload", encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", contentUrl: `${ORIGIN}${fileBase(dir)}.xlsx` },
  ],
});
