import AtReferencer from "./at-referencer.mjs";
import { Search, SEARCH_MODES, SearchItem, SearchResult } from "./search.mjs";

/**
 * Provides APIs to search various content and finds use in list filtering 
 * and resolving formulae that may contain '@'-references to supported terms. 
 */
export const search = {
  AtReferencer: AtReferencer,
  SEARCH_MODES: SEARCH_MODES,
  SearchItem: SearchItem,
  SearchResult: SearchResult,
  Search: Search,
};
