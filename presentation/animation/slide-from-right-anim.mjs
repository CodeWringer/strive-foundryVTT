import { TransitionAnim } from "./transition-anim.mjs";

/**
 * Represents a "horizontal slide" transition animation, which starts from 
 * the right edge. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elm = $("body > p");
 * await new SlideFromRightAnim({
 *   elm: elm,
 * }).enter();
 * elm.addClass("hidden");
 * ```
 */
export class SlideFromRightAnim extends TransitionAnim {
  /** @override */
  get duration() { return 500; }

  /** @override */
  get cssClass() { return "slide-from-right-anim"; }
}
