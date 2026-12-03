import { ConstantsUtil } from "../../../../common/util/constants-utility.mjs";
import { DOCUMENT_COLLECTION_PRECEDENCES, DocumentCollectionPrecedence } from "./document-collection-precedence.mjs";
import { DOCUMENT_COLLECTION_SOURCES, DocumentCollectionSource } from "./document-collection-source.mjs";
import DocumentFetcher from "./document-fetcher.mjs";
import { DocumentIndex } from "./document-index.mjs";

/**
 * Wraps the `business.model.document` module, which contains all the transient 
 * document models as well as associate classes for fetching, creating and 
 * updating transient documents. 
 * 
 * Note the `init` function MUST be called during system setup!
 */
export const documentFetcher = {
  DocumentCollectionSource: DocumentCollectionSource,
  DOCUMENT_COLLECTION_SOURCES: DOCUMENT_COLLECTION_SOURCES,
  DocumentCollectionPrecedence: DocumentCollectionPrecedence,
  DOCUMENT_COLLECTION_PRECEDENCES: DOCUMENT_COLLECTION_PRECEDENCES,
  DocumentFetcher: DocumentFetcher,
  DocumentIndex: DocumentIndex,
  init() {
    ConstantsUtil.enrichConstant(DOCUMENT_COLLECTION_SOURCES);
  },
};
