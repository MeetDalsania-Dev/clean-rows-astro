import { orgRef } from "../data/entity";
import { CHECKED_ISO, fileBase, type Directory } from "../data/directories";
import type { StateList } from "../data/state-lists";

const ORIGIN = "https://www.cleanrowsdata.com";
/** Dataset block for one state page of a free directory. */
export const stateDatasetSchema = (page: StateList) => ({
  "@type": "Dataset",
  "@id": `${ORIGIN}${page.path}#dataset`,
  name: page.h1,
  description: page.intro,
  url: `${ORIGIN}${page.path}`,
  dateModified: CHECKED_ISO,
  spatialCoverage: { "@type": "Place", name: `${page.state}, United States` },
  isAccessibleForFree: true,
  isBasedOn: page.national.source.url,
  isPartOf: { "@id": `${ORIGIN}${page.national.path}#dataset` },
  variableMeasured: page.data.fileColumns,
  creator: orgRef,
  distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${ORIGIN}${page.file}` }],
});
/** Dataset block for one free directory. The figures are the same as on the page. */
export const datasetSchema = (dir: Directory) => ({
  "@type": "Dataset",
  "@id": `${ORIGIN}${dir.path}#dataset`,
  name: dir.h1,
  description: dir.intro,
  url: `${ORIGIN}${dir.path}`,
  dateModified: dir.checkedIso ?? CHECKED_ISO,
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
