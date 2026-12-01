import { TransitionAnim } from "./transition-anim.mjs";

/**
 * Represents a "vertical slide" transition animation, which starts from 
 * the bottom edge. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elm = $("body > p");
 * await new SlideFromBottomAnim({
 *   elm: elm,
 * }).enter();
 * elm.addClass("hidden");
 * ```
 */
export class SlideFromBottomAnim extends TransitionAnim {
  /** @override */
  get duration() { return 350; }

  /** @override */
  get cssClass() { return "slide-from-bottom-anim"; }
}
