import { TransitionAnim } from "./transition-anim.mjs";

/**
 * Represents a "horizontal slide" transition animation, which starts from 
 * the left edge. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elm = $("body > p");
 * await new SlideFromLeftAnim({
 *   elm: elm,
 * }).enter();
 * elm.addClass("hidden");
 * ```
 */
export class SlideFromLeftAnim extends TransitionAnim {
  /** @override */
  get duration() { return 500; }

  /** @override */
  get cssClass() { return "slide-from-left-anim"; }
}
