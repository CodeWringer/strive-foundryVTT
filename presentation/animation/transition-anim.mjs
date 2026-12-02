import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import BaseAnim from "./base-anim.mjs";

/**
 * Base class for animations that allow an element to enter/exit, via the same interface. 
 * DON'T call the `execute` method to trigger the animation! Instead, use `enter` OR `exit`! 
 * 
 * Every use of this class requires a new instance! 
 * 
 * @abstract Inheritors MUST override:
 * * `get cssClass`
 * * `get duration`
 */
export class TransitionAnim extends BaseAnim {
  /**
   * @type {String}
   * @private
   */
  #enterOrExit;

  /**
   * @param {Object} args
   * @param {JQuery | HTMLElement} args.elm
   * @param {Function | undefined} args.onComplete Invoked upon animation completion, 
   * but only if it isn't canceled. 
   * @param {Function | undefined} args.onCancel Invoked upon animation cancellation. 
   */
  constructor(args = {}) {
    super({
      ...args,
      elements: [
        args.elm,
      ],
    });
    ValidationUtil.validateOrThrow(args, ["elm"]);
  }

  /**
   * Launches the `await`able entrance animation. 
   * @returns {Promise<void>}
   * @async
  */
  async enter() {
    this.#enterOrExit = "enter";
    return await this.execute();
  }

  /**
   * Launches the `await`able exit animation. 
   * @returns {Promise<void>}
   * @async
   */
  async exit() {
    this.#enterOrExit = "exit";
    return await this.execute();
  }

  /** @override */
  _onExecute(clonedElements) {
    for (const element of clonedElements) {
      $(element).addClass(this.#enterOrExit);
    }
  }
}
