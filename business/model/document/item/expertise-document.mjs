import { CompareUtility } from "../../../../common/util/compare-utility.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import ExpertiseItemSheet from "../../../../presentation/application/item/expertise/expertise-item-sheet.mjs";
import { ITEM_TYPES } from "../../domain/const/item-types.mjs";
import { TARGETING_TYPES } from "../../domain/const/targeting-types.mjs";
import GradedEffect from "../../domain/graded-effect.mjs";
import Reference from "../../domain/reference.mjs";
import ArrayDataFieldBridge from "../data-bridge/array-data-field-bridge.mjs";
import DataFieldBridge from "../data-bridge/data-field-bridge.mjs";
import SyntheticDocument from "../synthetic-document.mjs";

/**
 * Represents an Expertise (of a Skill). 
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
 * @property {String} name 
 * @property {String} description Html content.
 * @property {String | null} gmNotes Html content.
 * * Read-only.
 * @property {Boolean} isOwner Returns true, if the current user is the owner of the document. 
 * * Read-only.
 * @property {String} type Internal type name. 
 * * Read-only.
 * @property {Number} requiredLevel
 * @property {Object} actionPoints
 * * Read-only.
 * @property {Boolean} actionPoints.enabled
 * * Read-only.
 * @property {Number} actionPoints.current
 * @property {Object} distance
 * * Read-only.
 * @property {Boolean} distance.enabled
 * * Read-only.
 * @property {Number} distance.current
 * @property {Object} targetingType
 * * Read-only.
 * @property {Boolean} targetingType.enabled
 * * Read-only.
 * @property {TargetingType} targetingType.current
 * @property {Object} obstacle
 * * Read-only.
 * @property {Boolean} obstacle.enabled
 * * Read-only.
 * @property {String} obstacle.current
 * @property {Object} opposedBy
 * * Read-only.
 * @property {Boolean} opposedBy.enabled
 * * Read-only.
 * @property {Reference | null} opposedBy.current
 * @property {Object} gradedEffects
 * * Read-only.
 * @property {Boolean} gradedEffects.enabled
 * * Read-only.
 * @property {Array<GradedEffect>} gradedEffects.entries
 * 
 * @extends SyntheticDocument
 */
export default class ExpertiseDocument extends SyntheticDocument {
  /**
   * @param {Object} args 
   * @param {SkillDocument} args.parentDocument 
   * @param {Number} args.index 
   * @override
   */
  static fromDto(dto, args) {
    return new ExpertiseDocument({
      parentDocument: args.parentDocument,
      index: args.index,
      id: dto.id,
    });
  }

  /** @override */
  get defaultImg() { return "systems/strive/presentation/image/expertise-light.svg"; }

  /** @override */
  get defaultName() { return StringUtil.getLoca("system.item.expertise.expertise"); }
  
  /** @override */
  get clazz() { return ExpertiseDocument; }
  
  /** @override */
  get type() { return ITEM_TYPES.expertise; }

  /**
   * Index of this Expertise in the parent Skill's array. 
   * @type {Number}
   * @private
   */
  #index;

  /**
   * @type {Number}
   */
  get requiredLevel() { return this._requiredLevel.value; }
  set requiredLevel(value) { this._requiredLevel.value = value; }

  get actionPoints() {
    const thiz = this;
    return {
      /**
       * @type {Boolean}
       * @readonly
       */
      get enabled() { return thiz._actionPoints.value !== 0; },

      /**
       * @type {Number}
       */
      get current() { return thiz._actionPoints.value; },
      set current(value) { thiz._actionPoints.value = value; },
    };
  }

  get distance() {
    const thiz = this;
    return {
      /**
       * @type {Boolean}
       * @readonly
       */
      get enabled() { return thiz._distance.value !== 0; },

      /**
       * @type {Number}
       */
      get current() { return thiz._distance.value; },
      set current(value) { thiz._distance.value = value; },
    };
  }

  get targetingType() {
    const thiz = this;
    return {
      /**
       * @type {Boolean}
       * @readonly
       */
      get enabled() { return thiz._targetingType.value.name !== TARGETING_TYPES.none.name; },

      /**
       * @type {TargetingType}
       */
      get current() { return thiz._targetingType.value; },
      set current(value) { thiz._targetingType.value = value; },
    };
  }

  get obstacle() {
    const thiz = this;
    return {
      /**
       * @type {Boolean}
       * @readonly
       */
      get enabled() { return ValidationUtil.isNotBlankOrUndefined(thiz._obstacle.value); },

      /**
       * @type {String}
       */
      get current() { return thiz._obstacle.value; },
      set current(value) { thiz._obstacle.value = value; },
    };
  }

  get opposedBy() {
    const thiz = this;
    return {
      /**
       * @type {Boolean}
       * @readonly
       */
      get enabled() { return ValidationUtil.isDefined(thiz._opposedBy.value); },

      /**
       * @type {Reference | null}
       */
      get current() { return thiz._opposedBy.value; },
      set current(value) { thiz._opposedBy.value = value; },
    };
  }

  get gradedEffects() {
    const thiz = this;
    return {
      /**
       * @type {Boolean}
       * @readonly
       */
      get enabled() { return thiz._gradedEffects.value.length > 0; },

      /**
       * @type {Array<GradedEffect>}
       */
      get entries() { return thiz._gradedEffects.value; },
      set entries(value) { thiz._gradedEffects.value = value; },
    };
  }

  /**
   * @param {Object} args 
   * @param {SkillDocument} args.parentDocument 
   * @param {Number} args.index Index of the Expertise on the parent document. 
   * @param {String | undefined} args.id Unique ID of this instance. 
   */
  constructor(args = {}) {
    super({
      ...args,
      pathOnParent: `system.expertises[${args.index}]`,
    });
    ValidationUtil.validateOrThrow(args, ["index"]);

    this.#index = args.index;

    this._name.default = StringUtil.getLoca("system.item.expertise.defaultName");
    this._requiredLevel = new DataFieldBridge({
      document: this,
      dataPath: "system.requiredLevel",
      default: 0,
    });
    this._actionPoints = new DataFieldBridge({
      document: this,
      dataPath: "system.actionPoints",
      default: 0,
    });
    this._distance = new DataFieldBridge({
      document: this,
      dataPath: "system.distance",
      default: 0,
    });
    this._targetingType = new DataFieldBridge({
      document: this,
      dataPath: "system.targetingType",
      fromDto: (dto) => {
        const targetingType = TARGETING_TYPES.asArray().find(it => it.name === dto);
        if (ValidationUtil.isDefined(targetingType)) {
          return targetingType;
        } else {
          return TARGETING_TYPES.none;
        }
      },
      toDto: (value) => value.name,
      default: TARGETING_TYPES.none,
    });
    this._obstacle = new DataFieldBridge({
      document: this,
      dataPath: "system.obstacle",
      default: "",
    });
    this._opposedBy = new DataFieldBridge({
      document: this,
      dataPath: "system.opposedBy",
      default: null,
      fromDto: (dto) => Reference.fromDto(dto),
      toDto: (value) => Reference.toDto(value),
      onChange: (newValue, oldValue) => {
        this._onChangeCallbacks.invoke("system.opposedBy", newValue, oldValue);
      },
    });
    this._gradedEffects = new ArrayDataFieldBridge({
      document: this,
      dataPath: "system.gradedEffects",
      dataClass: GradedEffect,
      default: [],
    });
  }

  /** @override */
  toDto() {
    return {
      ...super.toDto(),
      requiredLevel: this.requiredLevel,
      actionPoints: this.actionPoints.current,
      distance: this.distance.current,
      targetingType: this.targetingType.current,
      obstacle: this.obstacle.current,
      opposedBy: Reference.toDto(this.opposedBy.current),
      gradedEffects: this.gradedEffects.entries.map(it => it.toDto()),
    };
  }

  /**
   * Compares the raw required level of this instance with a given instance and returns a numeric comparison result. 
   * 
   * @param {ExpertiseDocument} other Another instance to compare with. 
   * 
   * @returns {Number} `-1` | `0` | `1`
   * 
   * `-1` means that this entity is less than / smaller than `other`, while `0` means equality and `1` means it 
   * is more than / greater than `other`. 
   * @override
   */
  compareRequiredLevel(other) {
    return CompareUtility.compareOrdinal(this.requiredLevel, other.requiredLevel)
  }

  /** @override */
  async openSheet() {
    return await new ExpertiseItemSheet(this).render(true);
  }
}
