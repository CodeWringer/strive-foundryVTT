import BaseAnimation from "./base-anim.mjs";
import { FadeAnim } from "./fade-anim.mjs";
import { ScaleVerticalAnim } from "./scale-vertical-anim.mjs";
import { SlideDisplaceAnim } from "./slide-displace-anim.mjs";
import { SlideFromBottomAnim } from "./slide-from-bottom-anim.mjs";
import { SlideFromLeftAnim } from "./slide-from-left-anim.mjs";
import { SlideFromRightAnim } from "./slide-from-right-anim.mjs";
import { SlideFromTopAnim } from "./slide-from-top-anim.mjs";
import { TransitionAnim } from "./transition-anim.mjs";

export const animation = {
  BaseAnimation: BaseAnimation,
  TransitionAnim: TransitionAnim,
  FadeAnim: FadeAnim,
  ScaleVerticalAnim: ScaleVerticalAnim,
  SlideDisplaceAnim: SlideDisplaceAnim,
  SlideFromBottomAnim: SlideFromBottomAnim,
  SlideFromTopAnim: SlideFromTopAnim,
  SlideFromRightAnim: SlideFromRightAnim,
  SlideFromLeftAnim: SlideFromLeftAnim,
};