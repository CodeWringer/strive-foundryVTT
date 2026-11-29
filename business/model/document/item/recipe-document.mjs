import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import ComplicationDocument from "./complication-document.mjs";
import Reference from "../../domain/reference.mjs";
import AuthenticDocument from "../authentic-document.mjs";
import ArrayDataFieldBridge from "../data-bridge/array-data-field-bridge.mjs";
import DataFieldBridge from "../data-bridge/data-field-bridge.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ITEM_TYPES } from "../../domain/const/item-types.mjs";

/**
 * @see `RecipeItemData` - Must contain all the fields defined in this data model. 
 * 
 * @property {String} defaultImg Returns the default icon image path for this type of document. 
 * * Read-only.
 * * Abstract. 
 * @property {String} clazz Returns the class reference of this document. 
 * * Read-only.
 * * Abstract. 
 * @property {String} id Returns the id of the document. 
 * * Read-only.
 * @property {String} img Returns the icon/image path of the document. 
 * @property {String} name Internal name. 
 * @property {String} description Html content.
 * @property {String | null} gmNotes Html content.
 * @property {String} documentName Returns the document type name. E. g. `"Actor"`
 * * Read-only.
 * @property {Boolean} isOwner Returns true, if the current user is the owner of the document. 
 * * Read-only.
 * @property {Item | Actor} document Returns the encapsulated document instance. 
 * * Read-only.
 * @property {String} type Internal type name. E. g. `"skill"`
 * * Read-only.
 * @property {Object | undefined | null} pack A compendium pack this document is contained in. 
 * * Read-only.
 * @property {Object} system Passes through the `document.system` field. 
 * * Read-only.
 * 
 * @property {AuthenticDocument | undefined} parentDocument Another 
 * document that this document is embedded in. 
 * * Read-only.
 * @property {Boolean} hasParent Returns true, if there is an owning document. 
 * * Read-only.
 * @property {Array<Modifier>} modifiers Modifiers to apply to the `parentDocument`. 
 * 
 * @property {Array<ComplicationDocument>} complications
 * @property {Number} requiredProgress
 * @property {Reference} projectSkill
 * @property {Number} quality
 * @property {Number} workRate
 * @property {Reference} product
 * 
 * @extends AuthenticDocument
 */
export default class RecipeDocument extends AuthenticDocument {
  /** @override */
  get defaultImg() { return "systems/strive/presentation/image/recipe-light.svg"; }

  /** @override */
  get defaultName() { return StringUtil.getLoca("system.item.recipe.recipe"); }

  /** @override */
  get clazz() { return RecipeDocument; }

  /** @override */
  get type() { return ITEM_TYPES.recipe; }

  /**
   * @type {Array<ComplicationDocument>}
   */
  get complications() { return this._complications.value; }
  set complications(value) { this._complications.value = value; }

  /**
   * @type {Number}
   */
  get requiredProgress() { return this._requiredProgress.value; }
  set requiredProgress(value) { this._requiredProgress.value = value; }

  /**
   * @type {Reference}
   */
  get projectSkill() { return this._projectSkill.value; }
  set projectSkill(value) { this._projectSkill.value = value; }

  /**
   * @type {Number}
   */
  get quality() { return this._quality.value; }
  set quality(value) { this._quality.value = value; }

  /**
   * @type {Number}
   */
  get workRate() { return this._workRate.value; }
  set workRate(value) { this._workRate.value = value; }

  /**
   * @type {Reference}
   */
  get product() { return this._product.value; }
  set product(value) { this._product.value = value; }

  /**
   * @param {Object} args 
   * @param {GameSystemItem} args.document An encapsulated document instance. 
   */
  constructor(args) {
    super(args);

    this._complications = new ArrayDataFieldBridge({
      document: this,
      dataPath: "system.complications",
      dataClass: ComplicationDocument,
      fromDtoArgs: {
        parentDocument: this._document,
      },
      onChange: (newValue, oldValue) => {
        this._onChangeCallbacks.invoke("complications", newValue, oldValue);
      },
    });
    this._requiredProgress = new DataFieldBridge({
      document: this,
      dataPath: "system.requiredProgress",
      default: 0,
    });
    this._projectSkill = new DataFieldBridge({
      document: this,
      dataPath: "system.projectSkill",
      default: null,
      fromDto: (dto) => {
        return Reference.fromDto(dto);
      },
      toDto: (value) => {
        if (ValidationUtil.isDefined(value)) {
          return value.toDto();
        } else {
          return new Reference();
        }
      },
    });
    this._quality = new DataFieldBridge({
      document: this,
      dataPath: "system.quality",
      default: 1,
    });
    this._workRate = new DataFieldBridge({
      document: this,
      dataPath: "system.workRate.value",
      default: 1,
    });
    this._product = new DataFieldBridge({
      document: this,
      dataPath: "system.product",
      default: null,
      fromDto: (dto) => {
        return Reference.fromDto(dto);
      },
      toDto: (value) => {
        if (ValidationUtil.isDefined(value)) {
          return value.toDto();
        } else {
          return new Reference();
        }
      },
    });
  }
}
