import { combat } from "./combat/_module.mjs";

/**
 * Wraps logic to alter FoundryVTT's sidebar. 
 */
export const sidebar = {
  combat: combat,
  init: () => {
    combat.init();
  },
};
