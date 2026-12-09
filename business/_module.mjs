import { migration } from "./migration/_module.mjs";
import { model } from "./model/_module.mjs"
import { search } from "./search/_module.mjs";
import { setting } from "./setting/_module.mjs";

/**
 * Handles all the server-side interaction with FoundryVTT. This is where 
 * FoundryVTT's data-model classes reside, alongside STRIVE's own document model. 
 */
export const business = {
  model: model,
  migration: migration,
  setting: setting,
  search: search,
  /**
   * Initialization, which MUST be called during system setup!
   * 
   * Ensures data model and document classes are registered. 
   */
  init: () => {
    model.init();
    setting.init();
    migration.init();
  },
  /**
   * Initialization to be called during the system's "ready" hook. 
   */
  ready: () => {
    setting.ready();
  },
};
