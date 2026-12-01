import { TransitionAnim } from "./transition-anim.mjs";

/**
 * Represents a "vertical scaling" transition animation. 
 * 
 * @extends TransitionAnim
 * 
 * @example
 * ```JS
 * const elm = $("body > p");
 * await new ScaleVerticalAnim({
 *   elm: elm,
 * }).enter();
 * elm.addClass("hidden");
 * ```
 */
export class ScaleVerticalAnim extends TransitionAnim {
  /** @override */
  get duration() { return 350; }

  /** @override */
  get cssClass() { return "scale-v"; }
}
