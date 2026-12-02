import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import BaseAnim from "./base-anim.mjs";

/**
 * Represents a "vertical sliding" transition animation, which displaces one 
 * element with another. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elmA = $("body > p.classA");
 * const elmb = $("body > p.classB");
 * await new SlideDisplaceAnim({
 *   displacingElement: elmA,
 *   displacedElement: elmB,
 * }).execute();
 * elmA.removeClass("hidden");
 * elmB.addClass("hidden");
 * ```
 */
export class SlideDisplaceAnim extends BaseAnim {
  /** @override */
  get duration() { return 500; }

  /** @override */
  get cssClass() { return "displace-anim"; }

  /**
   * @param {Object} args
   * @param {JQuery | HTMLElement} args.displacingElement The element that will displace the other.
   * @param {JQuery | HTMLElement} args.displacedElement The element to be displaced.
   * @param {Boolean | undefined} args.keepCurrentDisplacedVisibility If `true`, will force 
   * the `displacedElement` visible for the animation, but rather keeps its current visibility. 
   * * default `false`
   * @param {Function | undefined} args.onComplete Invoked upon animation completion, 
   * but only if it isn't canceled. 
   * @param {Function | undefined} args.onCancel Invoked upon animation cancellation. 
   */
  constructor(args = {}) {
    super({
      ...args,
      elements: [
        args.displacingElement,
        args.displacedElement,
      ],
    });
    ValidationUtil.validateOrThrow(args, ["displacingElement", "displacedElement"]);
    this.keepCurrentDisplacedVisibility = args.keepCurrentDisplacedVisibility ?? false;
  }

  /** @override @inheritdoc */
  _onExecute(clonedElements) {
    const displacingElement = clonedElements[0];
    const displacedElement = clonedElements[1];

    $(displacingElement).addClass("enter");
    $(displacingElement).removeClass("hidden");
    $(displacedElement).addClass("exit");

    if (!this.keepCurrentDisplacedVisibility) {
      $(displacedElement).removeClass("hidden");
    }
  }
}
