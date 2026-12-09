import { util } from "./util/_module.mjs";
import { application } from "./application/_module.mjs";
import { canvas } from "./canvas/_module.mjs";
import { font } from "./font/_module.mjs";
import RulesetExplainer from "./model/ruleset-explainer.mjs";
import { sidebar } from "./application/sidebar/_module.mjs";
import ChoiceOption from "./model/choice-option.mjs";
import { GameSystemUserSettings } from "../business/setting/game-system-user-settings.mjs";
import GameSystemSetting from "../business/setting/game-system-setting.mjs";
import { SETTING_SCOPES } from "../business/setting/setting-scopes.mjs";
import { animation } from "./animation/_module.mjs";
import VisibilityRule from "./model/visibility-rule.mjs";
import { Rect } from "./model/rect.mjs";
import DragData from "./model/drag-drop/drag-data.mjs";
import { DragDropHandler } from "./model/drag-drop/drag-drop-handler.mjs";

/**
 * Contains all presentational logic, i.e. all templates, STRIVE's `ViewModel` system, 
 * and interactions with Handlebars, Pixi and FoundryVTT in terms of visuals and audio. 
 */
export const presentation = {
  util: util,
  font: font,
  application: application,
  canvas: canvas,
  sidebar: sidebar,
  model: {
    ChoiceOption: ChoiceOption,
    RulesetExplainer: RulesetExplainer,
    VisibilityRule: VisibilityRule,
    Rect: Rect,
    DragData: DragData,
    DragDropHandler: DragDropHandler,
  },
  animation: animation,
  /**
   * Initialization, which MUST be called during system setup!
   * 
   * Ensures sheets are registered and preloads Handlebars templates.
   * 
   */
  init: async () => {
    application.init();
    canvas.init();
    sidebar.init();
    font.init();
  },
  /**
   * Initialization to be called during the system's "setup" hook. 
   */
  setup: () => {
    util.setup();
  },
  /**
   * Initialization to be called during the system's "ready" hook. 
   */
  ready: () => {
    util.ready();
    DragDropHandler.ready();
    
    // Enable STRIVE's custom font, based on user setting. 
    const isUsingStriveFont = new GameSystemSetting({
      key: GameSystemUserSettings.KEY_USE_STRIVE_FONT,
      scope: SETTING_SCOPES.USER,
    }).value;
    if (isUsingStriveFont) {
      $("body").addClass("strive-regular-font");
    }
  },
};
