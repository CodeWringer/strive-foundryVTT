import { TransitionAnim } from "./transition-anim.mjs";

/**
 * Represents a "vertical slide" transition animation, which starts from 
 * the top edge. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elm = $("body > p");
 * await new SlideFromTopAnim({
 *   elm: elm,
 * }).enter();
 * elm.addClass("hidden");
 * ```
 */
export class SlideFromTopAnim extends TransitionAnim {
  /** @override */
  get duration() { return 350; }

  /** @override */
  get cssClass() { return "slide-from-top-anim"; }
}
