import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import ComplicationItemSheet from "../../../../presentation/application/item/complication/complication-item-sheet.mjs";
import { ITEM_TYPES } from "../../domain/const/item-types.mjs";
import SyntheticDocument from "../synthetic-document.mjs";

/**
 * Represents a Complication of a Project or of an Asset. 
 * 
 * @property {String} name
 * @property {String} description Html content. 
 * 
 * @extends SyntheticDocument
 */
export default class ComplicationDocument extends SyntheticDocument {
  /**
   * @param {Object} args 
   * @param {SkillDocument} args.parentDocument 
   * @param {Number} args.index 
   * @override
   */
  static fromDto(dto, args) {
    return new ComplicationDocument({
      parentDocument: args.parentDocument,
      index: args.index,
      id: dto.id,
    });
  }

  /** @override */
  get defaultImg() { return "systems/strive/presentation/image/complications-light.svg"; }

  /** @override */
  get defaultName() { return StringUtil.getLoca("system.item.complication.complication"); }
  
  /** @override */
  get clazz() { return ComplicationDocument; }

  /** @override */
  get type() { return ITEM_TYPES.complication; }
  
  /** @override */
  get general_type() { return GENERAL_DOCUMENT_TYPES.ITEM; }

  /**
   * @type {Number}
   * @private
   */
  #index;

  /**
   * @param {Object} args 
   * @param {AssetDocument | ProjectDocument} args.parentDocument 
   * @param {Number} args.index Index of the document on the parent document. 
   * @param {String | undefined} args.id Unique ID of this instance. 
   */
  constructor(args = {}) {
    super({
      ...args,
      pathOnParent: `system.complications[${args.index}]`,
    });
    ValidationUtil.validateOrThrow(args, ["index"]);
    
    this._activateListeners();
  }

  /** @override */
  async openSheet() {
    return await new ComplicationItemSheet(this).render(true);
  }
}
