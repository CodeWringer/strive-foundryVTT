import { TransitionAnim } from "./transition-anim.mjs";

/**
 * Represents a "fade" transition animation. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elm = $("body > p");
 * await new FadeAnim({
 *   elm: elm,
 * }).enter();
 * elm.addClass("hidden");
 * ```
 */
export class FadeAnim extends TransitionAnim {
  /** @override */
  get duration() { return 500; }

  /** @override */
  get cssClass() { return "fade"; }
}
