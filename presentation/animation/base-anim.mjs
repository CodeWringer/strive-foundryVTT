import { UuidUtil } from "../../common/util/uuid-utility.mjs";
import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import { SheetUtil } from "../util/sheet-utility.mjs";

/**
 * Defines the basic contract and structure of an animation. 
 * 
 * Animations are handled as fire-and-forget objects, which do their job, 
 * and then disappear. Do NOT re-use them! 
 * 
 * @abstract Inheritors MUST implement:
 * * `get cssClass`
 * * `get duration`
 * 
 * Inheritors _may_ override:
 * * `_onExecute()`
 * 
 * @property {String} id
 * @property {Array<JQuery | HTMLElement>} elements
 * @property {Boolean} isCanceled If `true`, the animation has been canceled. 
 * This is a one-way street and irreversible. 
 * * read-only
 * @property {Boolean} isCompleted If `true`, the animation has been finished. 
 * * read-only
 */
export default class BaseAnimation {
  /**
   * Returns the base CSS class of the animation to apply to the **temporary parent container**. 
   * @type {String}
   * @readonly
   * @abstract
   */
  get cssClass() { throw new Error("Not implemented"); }

  /**
   * Returns the animation duration, in milliseconds. 
   * @type {Number}
   * @readonly
   * @abstract
   */
  get duration() { throw new Error("Not implemented"); }

  /**
   * @type {String}
   * @private
   */
  #id = false;
  /**
   * @type {String}
   * @readonly
   */
  get id() { return this.#id; }

  /**
   * @type {Boolean}
   * @private
   */
  #isCanceled = false;
  /**
   * If `true`, the animation has been canceled. This is a one-way street 
   * and irreversible. 
   * @type {Boolean}
   * @readonly
   */
  get isCanceled() { return this.#isCanceled; }

  /**
   * @type {Boolean}
   * @private
   */
  #isCompleted = false;
  /**
   * If `true`, the animation has been finished. 
   * @type {Boolean}
   * @readonly
   */
  get isCompleted() { return this.#isCompleted; }

  /**
   * Contains all elements selected to be part of the animation. 
   * @type {Map<JQuery | HTMLElement, Boolean>} 
   * * key - Original element
   * * value - The original element's visibility, before animation setup. 
   * @private
   */
  #originalElements = new Map();

  /**
   * Contains the cloned elements of the animation. 
   * @type {Array<JQuery | HTMLElement>}
   * @private
   */
  #clonedElements = [];

  /**
   * The temporary container element. 
   * @type {Array<JQuery | HTMLElement>}
   * @private
   */
  #container;

  /**
   * @param {Object} args
   * @param {String | undefined} args.id 
   * @param {Array<JQuery | HTMLElement> | undefined} args.elements 
   * @param {Function | undefined} args.onComplete Invoked upon animation completion, 
   * but only if it isn't canceled. 
   * @param {Function | undefined} args.onCancel Invoked upon animation cancellation. 
   */
  constructor(args = {}) {
    this.#id = args.id ?? UuidUtil.createUuid();
    for (const element of (args.elements ?? [])) {
      const isVisible = !($(element).hasClass("hidden"));
      this.#originalElements.set(element, isVisible);
    }
    this.onComplete = args.onComplete ?? (() => { });
    this.onCancel = args.onCancel ?? (() => { });
  }

  /**
   * Cancels the current animation as-is. 
   * 
   * Does not restore the original state of any DOM elements. 
   * The caller will have to take care of DOM restoration. 
   */
  cancel() {
    this.#isCanceled = true;
    this.onCancel();
    this.#tearDown();
  }

  /**
   * Performs the animation. The returned `Promise` is `await`able and will 
   * complete when the animation does. 
   * @returns {Promise<Any>} A Promise invoked upon completion. 
   * @throws When invoked again despite the animation having been finished 
   * already. 
   * @async
   */
  async execute() {
    if (this.#isCompleted) {
      throw new Error("Animation finished already and cannot be executed again");
    }
    this.#cancelConflictingAnims();
    game.strive.activeAnims.push(this);
    this.#setup();

    this._onExecute(this.#clonedElements);
    for (const element of this.#clonedElements) {
      $(element).removeClass("hidden");
    }

    await new Promise(resolve => setTimeout(resolve, this.duration));

    this._onComplete();
  }

  /**
   * Invoked during animation execution. Can be used to employ additional logic 
   * that should apply, for example element visibility handling. 
   * @param {Array<JQuery>} clonedElements The element clones, for use in the 
   * animation. Changes to these will NOT affect the originally selected elements! 
   * @protected
   * @virtual
   */
  _onExecute(clonedElements) {
    // Specifics up to implementor. 
  }

  /**
   * Invoked upon normal completion of the animation. DOM cleanup may be performed 
   * in here or ensuring the final DOM state is as desired. 
   * @protected
   */
  _onComplete() {
    this.#tearDown();
    if (!this.isCanceled) {
      this.#isCompleted = true;
      this.onComplete();
    }
  }

  /**
   * Creates the container and element clones which will be used for the animation. 
   * @private
   */
  #setup() {
    if (ValidationUtil.isDefined(this.#container)) return;

    // Create the container. 
    const measurements = this.#getMeasurements();
    let style = `width: ${measurements.width}px; height: ${measurements.height}px;`;
    const str = `<div id="anim-${this.id}" class="strive ${this.cssClass}" style="${style}"></div>`;
    const firstElement = this.#originalElements.keys().next().value;
    $(str).insertBefore(firstElement);
    this.#container = $(`div#anim-${this.id}`);

    // Create the element clones. 
    for (const element of this.#originalElements.keys()) {
      $(element).addClass("hidden");
      const clone = $(element).clone();
      clone.appendTo(this.#container);
      this.#clonedElements.push(clone);
    }
  }

  /**
   * Returns the maximum width and height of the original elements.  
   * @returns {Object} Properties:
   * * `width: Number`
   * * `height: Number`
   * @private
   */
  #getMeasurements() {
    let width = 0;
    let height = 0;
    for (const element of this.#originalElements.keys()) {
      const jElm = $(element);
      const isHidden = jElm.hasClass("hidden");
      if (isHidden) {
        jElm.removeClass("hidden");
      }
      const rect = SheetUtil.getElementRect(element);

      if (rect.width > width) {
        width = rect.width;
      }
      if (rect.height > height) {
        height = rect.height;
      }

      if (isHidden) {
        jElm.addClass("hidden");
      }
    }
    return {
      width: width,
      height: height,
    };
  }

  /**
   * Removes the temporary container, thus removing the animation from the DOM. 
   * @private
   */
  #tearDown() {
    const thisIndex = game.strive.activeAnims.indexOf(this);
    if (thisIndex >= 0) {
      game.strive.activeAnims.splice(thisIndex, 1);
    }

    if (ValidationUtil.isDefined(this.#container)) {
      this.#container.remove();
      this.#container = null;
    }

    for (const [element, wasVisible] of this.#originalElements.entries()) {
      if (wasVisible) {
        $(element).removeClass("hidden");
      }
    }
  }

  /**
   * Cancels ALL other active animations which target any one of the elements 
   * this animation also targets. 
   * @private
   */
  #cancelConflictingAnims() {
    for (const anim of game.strive.activeAnims) {
      for (const element of this.#originalElements.keys()) {
        if (anim.#hasElement(element)) {
          anim.cancel();
          break;
        }
      }
    }
  }

  /**
   * Returns `true`, if the given element is targeted by this animation. 
   * 
   * Used by the `#cancelConflictingAnims` method!
   * @param {JQuery | HTMLElement} element The element to test. 
   * @returns {Boolean} `true`, if the given element is targeted by this animation. 
   * @private
   */
  #hasElement(element) {
    const nonJqueryElm = ValidationUtil.isDefined(element.length) ? element[0] : element;
    for (const element of this.#originalElements.keys()) {
      const nonJqueryThisElm = ValidationUtil.isDefined(element.length) ? element[0] : element;
      if (nonJqueryElm == nonJqueryThisElm) {
        return true;
      }
    }
    return false;
  }
}