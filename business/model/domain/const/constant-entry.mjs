import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";

/**
 * Base class for a domain logic constant, which requires certain metadata. 
 * @property {String} name Internal name. This is how the `ConstantEntry` 
 * can be uniquely identified. 
 * @property {Number | undefined} ordinal Numeric order constant. 
 * Usable for sorting. 
 */
export class ConstantEntry {
  /**
   * @param {Object} args 
   * @param {String} args.name Internal name. This is how the `ConstantEntry` 
   * can be uniquely identified. 
   * @param {Number | undefined} args.ordinal Numeric order constant. 
   * Usable for sorting. 
   */
  constructor(args = {}) {
    ValidationUtil.validateOrThrow(args, ["name"]);
    this.name = args.name;
    this.ordinal = args.ordinal;
  }
}

/**
 * Represents a localizable constant's entry. 
 * @property {String} name Internal name. This is how the `ConstantEntry` 
 * can be uniquely identified. 
 * @property {String} localizableName Localization key. 
 * E.g. `"system.a.b.c"`
 * @property {String | undefined} localizableAbbreviation Localization key for the abbreviation. 
 * E.g. `"system.a.b.c"`
 * @property {String | undefined} icon A CSS class or HTML literal. 
 * E.g. `"fas fa-trash"`, e.g. `"<i class="ico my-ico"></i>"`
 */
export class LocalizableConstantEntry extends ConstantEntry {
  /**
   * @param {Object} args 
   * @param {String} args.name Internal name. This is how the `ConstantEntry` 
   * can be uniquely identified. 
   * 
   * @param {String} args.localizableName Localization key. 
   * E.g. `"system.a.b.c"`
   * @param {String | undefined} args.icon A CSS class or HTML literal. 
   * E.g. `"fas fa-trash"`, e.g. `"<i class="ico my-ico"></i>"`
   */
  constructor(args = {}) {
    super(args);

    ValidationUtil.validateOrThrow(args, ["localizableName"]);
    this.localizableName = args.localizableName;
    this.localizableAbbreviation = args.localizableAbbreviation;
    this.icon = args.icon;
  }
}
