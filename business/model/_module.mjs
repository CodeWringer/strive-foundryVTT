import { dataField } from "./data-model/data-field/_module.mjs";
import { dataModel } from "./data-model/_module.mjs";
import { document } from "./document/_module.mjs";
import { domain } from "./domain/_module.mjs";

/**
 * Contains FoundryVTT's data-model, as well as STRIVE's own document model and domain classes. 
 */
export const model = {
  dataField: dataField,
  dataModel: dataModel,
  document: document,
  domain: domain,
  /**
   * Initialization, which MUST be called during system setup!
   * 
   * Ensures data models and documents are registered.
   */
  init: () => {
    dataModel.init();
    document.init();
    domain.init();
  },
};
