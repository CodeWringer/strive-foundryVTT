import { Callbacks } from "../../../common/model/callbacks.mjs";
import { ArrayUtil } from "../../../common/util/array-utility.mjs";
import { ExtenderUtil } from "../../../common/util/extender-util.mjs";
import { PropertyUtil } from "../../../common/util/property-utility.mjs";
import { StringUtil } from "../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../common/util/validation-utility.mjs";
import ArrayDataFieldBridge from "./data-bridge/array-data-field-bridge.mjs";
import DocumentUpdater from "./document-updater/document-updater.mjs";

/**
 * @summary
 * Represents the abstract base class for all documents. 
 * 
 * @description
 * Its purpose is to define a base contract that abstracts away and unifies how document data is accessed and persisted. 
 * A concrete implementation will be what gets used to interact with a specific domain type, and can be seen as a 
 * "synthetic, enhanced" version of a FoundryVTT document. 
 * 
 * @abstract Inheritors MUST implement: 
 * * `get clazz`
 * * `get id`
 * * `get general_type`
 * * `get type`
 * * `get pack`
 * * `get isOwner`
 * * `get isEmbedded`
 * * `get isLocked`
 * * `get name`
 * * `delete()`
 * * `openSheet()`
 * 
 * Inheritors _should_ override:
 * * `get parentDocument`
 * * `get system`
 * * `get defaultImg`
 * * `get defaultName`
 * * `resolveReference()`
 * 
 * @property {Document} clazz
 * @property {String} defaultImg
 * @property {String} defaultName
 * @property {String} id
 * @property {String} type
 * @property {Object | undefined | null} pack
 * @property {Boolean} isOwner
 * @property {Boolean} isEmbedded
 * @property {Boolean} isLocked
 * @property {Boolean} hasParent
 * @property {Object} system
 * @property {DocumentUpdater} _updater
 * @property {Callbacks} onChange
 */
export default class Document {
  /**
   * Returns the class reference of this document. 
   * 
   * Required for extending instances thereof. 
   * 
   * @type {Document}
   * @virtual
   * @readonly
   */
  get clazz() { return Document; }

  /**
   * Returns the default icon image path for this type of document. 
   * 
   * @type {String}
   * @virtual
   * @readonly
   */
  get defaultImg() { return "systems/strive/presentation/image/bag-light.svg"; }

  /**
   * Returns the default name for type of document. 
   * 
   * @type {String}
   * @virtual
   * @readonly
   */
  get defaultName() { return StringUtil.getLoca("system.general.name.documentDefault"); }

  /**
   * Returns the id of the document. 
   * 
   * @type {String}
   * @abstract
   * @readonly
   */
  get id() { throw Error("Not implemented"); }

  /**
   * Returns the internal general document type name. See `GENERAL_DOCUMENT_TYPES`. 
   * 
   * @type {String}
   * @abstract
   * @readonly
   */
  get general_type() { throw Error("Not implemented"); }

  /**
   * Returns the internal type name of the document. See `ACTOR_TYPES` and `ITEM_TYPES`. 
   * 
   * @type {String}
   * @abstract
   * @readonly
   */
  get type() { throw Error("Not implemented"); }

  /**
   * Returns a compendium pack this document is contained in. 
   * 
   * @type {Object | undefined | null}
   * @abstract
   * @readonly
   */
  get pack() { throw Error("Not implemented"); }

  /**
   * Returns true, if the current user is the owner of the document. 
   * 
   * @type {Boolean}
   * @abstract
   * @readonly
   */
  get isOwner() { throw Error("Not implemented"); }

  /**
   * Returns `true`, if the document is currently embedded in another. 
   * @type {Boolean}
   * @abstract
   * @readonly
   */
  get isEmbedded() { throw Error("Not implemented"); }

  /**
   * Returns `true`, if the document is currently locked. 
   * @type {Boolean}
   * @abstract
   * @readonly
   */
  get isLocked() { throw Error("Not implemented"); }

  /**
   * Returns true, if there is a parent document. 
   * @type {Boolean}
   * @readonly
   */
  get hasParent() {
    return ValidationUtil.isDefined(this.parentDocument);
  }

  /**
   * Returns true, if there is a parent document. 
   * @type {Document | null}
   * @virtual
   * @readonly
   */
  get parentDocument() { return null; }

  /**
   * Wraps access to the `system` property of the underlying document. 
   * 
   * Used to keep access to persisted data possible by familiar property paths. 
   * E.g. this ensures paths like `system.img` can work on this document instance. 
   * This is employed by the `DataFieldBridge`s to wrap access. 
   * @type {Object}
   * @virtual
   * @readonly
   */
  get system() { return {}; }

  /**
   * Returns the internal name of the document. 
   * @type {String}
   * @abstract
   */
  get name() { throw new Error("Not implemented"); }
  /**
   * Sets the internal name of the document. 
   * @param {String} value
   * @abstract
   */
  set name(value) { throw new Error("Not implemented"); }

  /**
   * @type {Callbacks}
   */
  onChange;

  /**
   * @type {DocumentUpdater}
   * @protected
   */
  _updater;

  /**
   * @type {Array<ArrayDataFieldBridge>}
   * @protected
   * @virtual
   */
  _linkedSubDocumentBridges = [];

  /**
   * Contains all `DataFieldBridge.onChange` handlers.
   * * key - The property reference that represents one `DataFieldBridge`.
   * * value - The handler ID obtained when subscribing the `onChange` event.
   * @type {Map<Object, String>}
   * @private
   */
  #handlers = new Map();

  /**
   * @param {Object} args 
   * @param {DocumentUpdater} args.updater 
   */
  constructor(args = {}) {
    ValidationUtil.validateOrThrow(args, ["updater"]);

    this._updater = args.updater;

    this.onChange = new Callbacks();
    this.onChange.add(args.onChange);

    ExtenderUtil.extend(this, this.clazz);
  }

  /**
   * Returns *this*. 
   * 
   * This is a convenience so a user of documents doesn't 
   * have to check whether their actor or item reference is an enhanced  
   * document ot not. Instead, a user may simply call this method on 
   * any actor or item and get an enhanced document reference to work with. 
   * 
   * Also ensures that extenders are applied! 
   * 
   * @returns {Document} 
   */
  getEnhancedDocument() {
    return this;
  }

  /**
   * Returns the value of the property, identified by the given `propertyPath`, 
   * or `undefined`, if there is no value. 
   * 
   * Handles missing pieces in the path by substituting empty objects. 
   * 
   * @param {String} propertyPath Path leading to the property to return, on the document. 
   * * Array-accessing via brackets is supported. Property-accessing via brackets is *not* supported. 
   * * E.g.: `"system.attributes[0].level"` - supported
   * * E.g.: `"system.attributes['level']"` - NOT supported
   * 
   * @returns {Any | undefined}
   */
  getByPath(propertyPath) {
    return PropertyUtil.getByPath(this, propertyPath);
  }

  /**
   * Deletes a property on the given document, via the given path. 
   * 
   * @param {Document} document A Foundry {Document}. 
   * @param {String} propertyPath Path leading to the property to delete, on the given document entity. 
   *  * Array-accessing via brackets is supported. Property-accessing via brackets is *not* supported. 
   * * E.g.: `"system.attributes[0].level" ` - supported
   * * E.g.: `"system.attributes[4]" ` - supported
   * * E.g.: `"system.attributes" ` - supported
   * * E.g.: `"system.attributes['level']"` - NOT supported
   * @param {Boolean | undefined} force If `true`, will bypass the buffer and immediately flush the update. 
   * * default `false`. 
   * @returns {Promise<void>}
   * 
   * @async
   */
  async deleteByPath(propertyPath, force = false) {
    return await this._updater.deleteByPath(propertyPath, force);
  }

  /**
   * Updates a property on the document, identified via the given path. 
   * 
   * @param {String} propertyPath Path leading to the property to update, on the document. 
   * * Array-accessing via brackets is supported. Property-accessing via brackets is *not* supported. 
   * * E.g.: `"system.attributes[0].level"` - supported
   * * E.g.: `"system.attributes['level']"` - NOT supported
   * @param {any} newValue The value to assign to the property. 
   * @param {Boolean | undefined} render If true, will trigger a re-render of the associated document sheet. 
   * * Default 'true'. 
   * @returns {Promise<void>}
   * 
   * @async
   */
  async updateByPath(propertyPath, newValue, render = true) {
    return await this._updater.updateByPath(propertyPath, newValue, render);
  }

  /**
   * Updates the document with the given `delta` object. 
   * 
   * @param {Object} delta The update delta to persist. 
   * @param {Boolean} force If `true`, will bypass the buffer and immediately flush the update. 
   * * Default 'false'. 
   * @returns {Promise<void>}
   * 
   * @async
   */
  async update(delta, force = false) {
    return await this._updater.update(delta, force);
  }

  /**
   * Deletes the underlying document. 
   * @returns {Promise<void>}
   * @abstract
   * @async
  */
  async delete() { throw new Error("Not implemented"); }

  /**
   * Persists all currently outstanding updates to the data base. 
   */
  flushUpdates() {
    this._updater.flushUpdates();
    for (const arrayDataFieldBridge of this._linkedSubDocumentBridges) {
      for (const element of arrayDataFieldBridge.value) {
        element.flushUpdates();
      }
    }
  }

  /**
   * Clears the current updates buffer. 
   */
  discardUpdates() {
    this._updater.discardUpdates();
    for (const arrayDataFieldBridge of this._linkedSubDocumentBridges) {
      for (const element of arrayDataFieldBridge.value) {
        element.discardUpdates();
      }
    }
  }

  /**
   * If possible, opens the sheet that represents the document, and returns it. 
   * @returns {Promise<ApplicationV2>}
   * @async
   * @abstract
   */
  async openSheet() { throw new Error("Not implemented"); }

  /**
   * Resolves the given `reference`, if possible. 
   * 
   * Compares type spec, if available, and then the name of this document, with the reference. If there is a match 
   * for (type spec and) name, returns this `Document` instance. 
   * @param {String} reference A string that represents the term to search for, which may contain a 
   * localized type specification. E.g. `"Asset:Heavy Armor"`
   * @returns {Any | undefined} The matched reference or undefined, 
   * if no match was found. 
   * @virtual
   */
  resolveReference(reference) {
    const matchTypeSpec = reference.match(/^[^:]+:/);
    const hasTypeSpec = ValidationUtil.isDefined(matchTypeSpec);
    if (hasTypeSpec) {
      const typeSpec = reference.substring(0, matchTypeSpec[0].length);
      const comparableTypeSpec = typeSpec.toLowerCase();

      const thisLowercaseType = this.type.toLowerCase();
      const thisComparableLocalizedType = StringUtil.getLoca(`TYPES.${this.general_type}.${this.type}`).toLowerCase();
      if (comparableTypeSpec != thisComparableLocalizedType && comparableTypeSpec != thisLowercaseType) {
        return undefined
      };

      const referenceWithoutTypeSpec = reference.substring(0, typeSpec.length);
      if (referenceWithoutTypeSpec.toLowerCase() == this.name.toLowerCase()) {
        return this;
      }
    } else if (reference.toLowerCase() == this.name.toLowerCase()) {
      return this;
    }

    return undefined;
  }

  /**
   * Subcribes the `onChange` events of all `DataFieldBridge`s that are properties 
   * of this instance. 
   * 
   * Intended to be called at the end of a leaf inheritor's constructor. 
   * @protected
   */
  _activateListeners() {
    const alreadyLookedAt = [];

    for (const propertyName in this) {
      if (!Object.hasOwn(this, propertyName)) continue;

      const property = this[propertyName];
      alreadyLookedAt.push(property);
      this.#tryActivateListenersFor(property, alreadyLookedAt);
    }
  }

  /**
   * Subscribes the `onChange` event of a given property, if it supports it. 
   * 
   * Will also recursively dig deeper, through any sub-properties of the 
   * provided `property`, if it has any. 
   * @param {Object | Any} property 
   * @param {Array<Any>} alreadyLookedAt References to all the properties that were 
   * already considered. 
   * 
   * This list will be used to store the references of all already 
   * recursed-through properties and will prevent infinite recursion, as 
   * entries already present within will be skipped. 
   * @private
   */
  #tryActivateListenersFor(property, alreadyLookedAt) {
    // Early exit - guard against potential infinite recursion when a property holds 
    // a reference to the object it is a property of. 
    if (ArrayUtil.arrayContains(alreadyLookedAt, property)) return;

    if (ValidationUtil.isObject(property)) {

      if (ValidationUtil.isDefined(property.onChange)
        && ValidationUtil.isDefined(property.dataPath)
        && !this.#handlers.has(property)) {

        const handlerId = property.onChange.add((newValue, oldValue) => {
          this.onChange.invoke(property.dataPath, newValue, oldValue);
        });
        this.#handlers.set(property, handlerId);
      } else {
        for (const propertyName in property) {
          if (!Object.hasOwn(property, propertyName)) continue;

          const subProperty = property[propertyName];
          this.#tryActivateListenersFor(subProperty, alreadyLookedAt);
        }
      }
    }
  }
}
