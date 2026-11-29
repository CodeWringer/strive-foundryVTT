import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";

/**
 * Represents a header type of the List component. 
 * 
 * @property {String} name Internal name. 
 */
export class ListHeaderType {
  /**
   * @param {Object} args
   * @param {String} args.name Internal name. 
   */
  constructor(args = {}) {
    ValidationUtil.validateOrThrow(args, ["name"]);

    this.name = args.name;
  }
}

/**
 * @property {ListHeaderType} h1
 * @property {ListHeaderType} h2
 * @constant
 */
export const LIST_HEADER_TYPES = {
  h1: new ListHeaderType({
    name: "h1",
  }),
  h2: new ListHeaderType({
    name: "h2",
  }),
};
