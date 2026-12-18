import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import HandlebarsWrapper from "../util/handlebars-wrapper.mjs";

/**
 * String partial `"systems/strive"`. 
 * 
 * @type {String}
 * @constant
 */
const basePath = "systems/strive";

/**
 * String partial `"systems/strive/presentation"`. 
 * 
 * @type {String}
 * @constant
 */
const basePathPresentation = `${basePath}/presentation`;

/**
 * String partial `"systems/strive/presentation/application"`. 
 * 
 * @type {String}
 * @constant
 */
const basePathApplication = `${basePathPresentation}/application`;

/**
 * String partial `"systems/strive/presentation/application/component"`. 
 * 
 * @type {String}
 * @constant
 */
const basePathComponent = `${basePathApplication}/component`;

/**
 * Provides global access in a centralized location to all of STRIVE's Handlebars and HTML templates. 
 */
export const TEMPLATES = {
  application: {
    actor: {
      plain: `${basePathApplication}/actor/plain/plain-actor-sheet.hbs`,
      pc: `${basePathApplication}/actor/pc/pc-actor-sheet.hbs`,
      npc: `${basePathApplication}/actor/npc/npc-actor-sheet.hbs`,
    },
    item: {
      base: {
        sheet: `${basePathApplication}/item/base/sheet/base-item-sheet.hbs`,
        header: `${basePathApplication}/item/base/base-item-header.hbs`,
        content: `${basePathApplication}/item/base/base-item-content.hbs`,
      },
      asset: {
        header: `${basePathApplication}/item/asset/asset-header.hbs`,
        content: `${basePathApplication}/item/asset/asset-content.hbs`,
      },
      complication: {
        header: `${basePathApplication}/item/complication/complication-header.hbs`,
        content: `${basePathApplication}/item/complication/complication-content.hbs`,
      },
      fateCard: {
        header: `${basePathApplication}/item/fate-card/fate-card-header.hbs`,
        content: `${basePathApplication}/item/fate-card/fate-card-content.hbs`,
      },
      healthCondition: {
        header: `${basePathApplication}/item/health-condition/health-condition-header.hbs`,
        content: `${basePathApplication}/item/health-condition/health-condition-content.hbs`,
      },
      language: {
        header: `${basePathApplication}/item/language/language-header.hbs`,
        content: `${basePathApplication}/item/language/language-content.hbs`,
      },
      injury: {
        header: `${basePathApplication}/item/injury/injury-header.hbs`,
        content: `${basePathApplication}/item/injury/injury-content.hbs`,
      },
      illness: {
        header: `${basePathApplication}/item/illness/illness-header.hbs`,
        content: `${basePathApplication}/item/illness/illness-content.hbs`,
      },
      mutation: {
        header: `${basePathApplication}/item/mutation/mutation-header.hbs`,
        content: `${basePathApplication}/item/mutation/mutation-content.hbs`,
      },
      project: {
        header: `${basePathApplication}/item/project/project-header.hbs`,
        content: `${basePathApplication}/item/project/project-content.hbs`,
      },
      recipe: {
        header: `${basePathApplication}/item/recipe/recipe-header.hbs`,
        content: `${basePathApplication}/item/recipe/recipe-content.hbs`,
      },
      skill: {
        header: `${basePathApplication}/item/skill/skill-header.hbs`,
        content: `${basePathApplication}/item/skill/skill-content.hbs`,
      },
      expertise: {
        header: `${basePathApplication}/item/expertise/expertise-header.hbs`,
        content: `${basePathApplication}/item/expertise/expertise-content.hbs`,
      },
      momentumAction: {
        header: `${basePathApplication}/item/momentum-action/momentum-action-header.hbs`,
        content: `${basePathApplication}/item/momentum-action/momentum-action-content.hbs`,
      },
      trait: {
        header: `${basePathApplication}/item/trait/trait-header.hbs`,
        content: `${basePathApplication}/item/trait/trait-content.hbs`,
      },
    },
    dialog: {
      baseStructured: `${basePathApplication}/dialog/base-dialog/structured-dialog/structured-dialog.hbs`,
      uiDebug: {
        dialog: `${basePathApplication}/dialog/ui-debug-dialog/ui-debug-dialog.hbs`,
        section: `${basePathApplication}/dialog/ui-debug-dialog/ui-debug-dialog-section.hbs`,
      },
      migrator: `${basePathApplication}/dialog/migrator-dialog/migrator-dialog.hbs`,
      dicePoolDesigner: `${basePathApplication}/dialog/dice-pool-designer-dialog/dice-pool-designer-dialog.hbs`,
      damageDesigner: `${basePathApplication}/dialog/damage-designer-dialog/damage-designer-dialog.hbs`,
    },
    component: {
      abilityLevel: `${basePathComponent}/ability-level/ability-level.hbs`,
      button: `${basePathComponent}/button/button.hbs`,
      buttonDropDown: `${basePathComponent}/button-dropdown/button-dropdown.hbs`,
      buttonToggle: `${basePathComponent}/button-toggle/button-toggle.hbs`,
      buttonCheckbox: `${basePathComponent}/button-checkbox/button-checkbox.hbs`,
      textField: `${basePathComponent}/input-textfield/input-textfield.hbs`,
      textButton: `${basePathComponent}/text-button/text-button.hbs`,
      numberSpinner: `${basePathComponent}/input-number-spinner/input-number-spinner.hbs`,
      splitNumberSpinner: `${basePathComponent}/input-split-number-spinner/input-split-number-spinner.hbs`,
      slider: `${basePathComponent}/input-slider/input-slider.hbs`,
      dropDown: `${basePathComponent}/input-choice/input-dropdown/input-dropdown.hbs`,
      radioButtonGroup: `${basePathComponent}/input-choice/input-radio-button-group/input-radio-button-group.hbs`,
      richText: {
        main: `${basePathComponent}/input-rich-text/input-rich-text.hbs`,
        lazy: `${basePathComponent}/input-rich-text/input-rich-text-lazy-content.hbs`,
      },
      reference: `${basePathComponent}/input-reference/input-reference.hbs`,
      row: `${basePathComponent}/row/row.hbs`,
      image: `${basePathComponent}/input-image/input-image.hbs`,
      gradedEffect: {
        item: `${basePathComponent}/graded-effect/graded-effect.hbs`,
        list: `${basePathComponent}/graded-effect/graded-effect-list.hbs`,
      },
      list: {
        item: `${basePathComponent}/list/list-item.hbs`,
        list: `${basePathComponent}/list/list.hbs`,
      },
      separator: {
        horizontalLockedSeparator: `${basePathComponent}/separator/horizontal-locked-separator.hbs`,
      },
    },
  },
  image: {
    diamondBg: {
      dark: `${basePathPresentation}/image/diamond-bg-dark.svg`,
      light: `${basePathPresentation}/image/diamond-bg-light.svg`,
    },
    underline: {
      h1: {
        left: {
          dark: `${basePathPresentation}/image/h1-left-dark.svg`,
          light: `${basePathPresentation}/image/h1-left-light.svg`,
        },
        center: {
          dark: `${basePathPresentation}/image/h1-center-dark.svg`,
          light: `${basePathPresentation}/image/h1-center-light.svg`,
        },
        right: {
          dark: `${basePathPresentation}/image/h1-right-dark.svg`,
          light: `${basePathPresentation}/image/h1-right-light.svg`,
        }
      },
      h2: {
        dark: `${basePathPresentation}/image/underline-h2-325x7-dark.svg`,
        light: `${basePathPresentation}/image/underline-h2-325x7-light.svg`,
      },
      h2Secondary: {
        dark: `${basePathPresentation}/image/underline-h2-325x7-dark-secondary.svg`,
        light: `${basePathPresentation}/image/underline-h2-325x7-light-secondary.svg`,
      },
    },
  },

  /**
   * Pre-loads all Handlebars templates, for fast access when rendering, then returns them. 
   * @return {Promise<Any>}
   * @async
   */
  _preloadHandlebarsTemplates: async () => {
    const _collectTemplatesInObj = (obj) => {
      let arr = [];
      for (const propertyName in obj) {
        if (!Object.hasOwn(obj, propertyName)) continue;
        const property = obj[propertyName];
        
        if (ValidationUtil.isObject(property)) {
          arr = arr.concat(_collectTemplatesInObj(property));
        } else if (ValidationUtil.isString(property)) {
          arr.push(property);
        }
      }
      return arr;
    };

    const templates = _collectTemplatesInObj(TEMPLATES.application);
    return await HandlebarsWrapper.loadTemplates(templates);
  },
}
