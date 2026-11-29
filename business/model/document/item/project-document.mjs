import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import ComplicationDocument from "./complication-document.mjs";
import Reference from "../../domain/reference.mjs";
import AuthenticDocument from "../authentic-document.mjs";
import ArrayDataFieldBridge from "../data-bridge/array-data-field-bridge.mjs";
import DataFieldBridge from "../data-bridge/data-field-bridge.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ITEM_TYPES } from "../../domain/const/item-types.mjs";

/**
 * Represents a Project document. 
 * 
 * @see `ProjectItemData` - Must contain all the fields defined in this data model. 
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
 * @property {Object} progress
 * * Read-only.
 * @property {Number} progress.current
 * @property {Number} progress.increment
 * @property {Number} progress.total
 * @property {Reference} projectSkill
 * @property {Number} pushes
 * @property {Number} quality
 * @property {Number} workRate
 * 
 * @extends AuthenticDocument
 */
export default class ProjectDocument extends AuthenticDocument {
  /** @override */
  get defaultImg() { return "systems/strive/presentation/image/project-light.svg"; }

  /** @override */
  get defaultName() { return StringUtil.getLoca("system.item.project.project"); }

  /** @override */
  get clazz() { return ProjectDocument; }

  /** @override */
  get type() { return ITEM_TYPES.project; }

  /**
   * @type {Array<ComplicationDocument>}
   */
  get complications() { return this._complications.value; }
  set complications(value) { this._complications.value = value; }

  get progress() {
    const thiz = this;
    return {
      /**
       * @type {Number}
       */
      get current() { return thiz._progress.current.value; },
      set current(value) { thiz._progress.current.value = value; },

      /**
       * @type {Number}
       */
      get increment() { return thiz._progress.increment.value; },
      set increment(value) { thiz._progress.increment.value = value; },

      /**
       * @type {Number}
       */
      get total() { return thiz._progress.total.value; },
      set total(value) { thiz._progress.total.value = value; },
    };
  }

  /**
   * @type {Number}
   */
  get workRate() { return this._workRate.value; }
  set workRate(value) { this._workRate.value = value; }

  /**
   * @type {Reference}
   */
  get projectSkill() { return this._projectSkill.value; }
  set projectSkill(value) { this._projectSkill.value = value; }

  /**
   * @type {Number}
   */
  get pushes() { return this._pushes.value; }
  set pushes(value) { this._pushes.value = value; }

  /**
   * @type {Number}
   */
  get quality() { return this._quality.value; }
  set quality(value) { this._quality.value = value; }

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

    this._progress = {
      current: new DataFieldBridge({
        document: this,
        dataPath: "system.progress.current",
      }),
      increment: new DataFieldBridge({
        document: this,
        dataPath: "system.progress.increment",
      }),
      total: new DataFieldBridge({
        document: this,
        dataPath: "system.progress.total",
      }),
    };

    this._projectSkill = new DataFieldBridge({
      document: this,
      dataPath: "system.projectSkill",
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
    this._pushes = new DataFieldBridge({
      document: this,
      dataPath: "system.pushes",
    });
    this._quality = new DataFieldBridge({
      document: this,
      dataPath: "system.quality",
    });
    this._workRate = new DataFieldBridge({
      document: this,
      dataPath: "system.workRate.value",
      default: 1,
    });
  }
}