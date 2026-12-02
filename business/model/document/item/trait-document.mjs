import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ITEM_TYPES } from "../../domain/const/item-types.mjs";
import AuthenticDocument from "../authentic-document.mjs";
import ArrayDataFieldBridge from "../data-bridge/array-data-field-bridge.mjs";
import MomentumActionDocument from "./momentum-action-document.mjs";

/**
 * @see `TraitItemData` - Must contain all the fields defined in this data model. 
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
 * @property {Array<MomentumActionDocument>} momentumActions
 * 
 * @extends AuthenticDocument
 */
export default class TraitDocument extends AuthenticDocument {
  /** @override */
  get defaultImg() { return "systems/strive/presentation/image/trait-light.svg"; }
  
  /** @override */
  get defaultName() { return StringUtil.getLoca("system.item.trait.trait"); }

  /** @override */
  get clazz() { return TraitDocument; }

  /** @override */
  get type() { return ITEM_TYPES.trait; }

  /**
   * @type {Array<MomentumActionDocument>}
   */
  get momentumActions() { return this._momentumActions.value; }
  set momentumActions(value) { this._momentumActions.value = value; }
  
  /**
   * @param {Object} args 
   * @param {GameSystemItem} args.document An encapsulated document instance. 
   */
  constructor(args) {
    super(args);

    this._momentumActions = new ArrayDataFieldBridge({
      document: this,
      dataPath: "system.momentumActions",
      dataClass: MomentumActionDocument,
      fromDtoArgs: {
        parentDocument: this._document,
      },
      onChange: (newValue, oldValue) => {
        this._onChangeCallbacks.invoke("momentumActions", newValue, oldValue);
      },
    });
  }
}
