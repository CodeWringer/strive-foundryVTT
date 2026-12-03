import { PropertyUtil } from "../../common/util/property-utility.mjs";
import { ValidationUtil } from "../../common/util/validation-utility.mjs";
import FoundryWrapper from "../../foundry-interop/foundry-wrapper.mjs";
import { TEMPLATES } from "../application/templates.mjs";

/**
 * Utility for registering Handlebars global helpers. 
 */
export default class HandlebarsWrapper {
  /**
   * @summary
   * Registers Handlebars helper functions, for use in Handlebars templates. 
   * 
   * @description
   * Registers the following Handlebars helper functions:
   * * `times(n, content)`
   * * `eq(a, b)`
   * * `neq(a, b)`
   * * `and(a, b)`
   * * `or(a, b)`
   * * `not(a)`
   * * `ifThenElse(condition, thenValue, elseValue)`
   */
  static initHandlebarsHelpers() {
    HandlebarsWrapper.registerHelper('times', HandlebarsWrapper.#times);
    HandlebarsWrapper.registerHelper('eq', HandlebarsWrapper.#eq);
    HandlebarsWrapper.registerHelper('neq', HandlebarsWrapper.#neq);
    HandlebarsWrapper.registerHelper('and', HandlebarsWrapper.#and);
    HandlebarsWrapper.registerHelper('or', HandlebarsWrapper.#or);
    HandlebarsWrapper.registerHelper('not', HandlebarsWrapper.#not);
    HandlebarsWrapper.registerHelper('ifThenElse', HandlebarsWrapper.#ifThenElse);
    HandlebarsWrapper.registerHelper('themedImage', HandlebarsWrapper.#themedImage);
  }

  /**
   * Wraps the `Handlebars.registerHelper` call. 
   * @param {String} name Invokable name of the partial. 
   * E.g. `"myButtong"`
   * @param {String} partial The partial content. 
   * E.g. `"{{> path/to/my/template}}"` or e.g. `"<p>Hello World</p>"`
   */
  static registerHelper(name, partial) {
    Handlebars.registerHelper(name, partial);
  }

  /**
   * Wraps the `Handlebars.registerPartial` call. 
   * @param {String} name Invokable name of the partial. 
   * E.g. `"myButtong"`
   * @param {String} partial The partial content. 
   * E.g. `"{{> path/to/my/template}}"` or e.g. `"<p>Hello World</p>"`
   */
  static registerPartial(name, partial) {
    Handlebars.registerPartial(name, partial);
  }

  /**
   * Renders and returns a template identified by the given path. 
   * @param {String} templatePath Full path to the template to render. 
   * @param {Object | undefined} args Optional arguments to pass to the template while 
   * it is being rendered. 
   * @returns {Promise<String>} The rendered HTML. 
   * @static
   * @async
   */
  static async renderTemplate(templatePath, args = {}) {
    return await FoundryWrapper.Handlebars.renderTemplate(templatePath, args);
  }

  /**
   * Preloads the given array of relative Handlebars templates. 
   * @param {Array<String>} templateArray 
   * @returns {Promise<Any>}
   * @static
   * @async
   */
  static async loadTemplates(templateArray) {
    return await FoundryWrapper.Handlebars.loadTemplates(templateArray);
  }

  /**
   * Repeats the given `content` exactly `n` times. 
   * @param {Number} n The repetition count. 
   * @param {String} content The HTML content to repeat. 
   * @returns {String} The repeated content. 
   * @private
   * @static
   */
  static #times(n, content) {
    let result = "";
    for (let i = 0; i < n; i++) {
      result += content.fn(i);
    }

    return result;
  }

  /**
   * Returns `true`, if the given parameters are considered equal. Otherwise, returns `false`. 
   * @param {Any} a
   * @param {Any} b
   * @returns {Boolean}
   * @private
   * @static
   */
  static #eq(a, b) {
    return a == b;
  }

  /**
   * Returns `true`, if the given parameters are *not* considered equal. Otherwise, returns `false`. 
   * @param {Any} a
   * @param {Any} b
   * @returns {Boolean}
   * @private
   * @static
   */
  static #neq(a, b) {
    return a != b;
  }

  /**
   * Returns `true`, if both of the given parameters are 'truth-y' values. Otherwise, returns `false`. 
   * @param {Any} a
   * @param {Any} b
   * @returns {Boolean}
   * @private
   * @static
   */
 static #and(a, b) {
   return a && b;
  }
  
  /**
   * Returns `true`, if at least one of the given parameters is 'truth-y' values. Otherwise, returns `false`. 
   * @param {Any} a
   * @param {Any} b
   * @returns {Boolean}
   * @private
   * @static
   */
 static #or(a, b) {
   return a || b;
  }
  
  /**
   * Returns the given value, negated. 
   * @param {Any} a
   * @returns {Any | Boolean}
   * @private
   * @static
   */
 static #not(a) {
   return !a;
  }
  
  /**
   * If the given condition is satisfied, returns `thenValue`, otherwise, returns `elseValue`. 
   * @param {Any} condition
   * @param {Any} thenValue
   * @param {Any} elseValue
   * @returns {Any} `thenValue` or `elseValue`
   * @private
   * @static
   */
 static #ifThenElse(condition, thenValue, elseValue) {
   if (condition) {
     return thenValue;
    } else {
      return elseValue;
    }
  }
  
  /**
   * Returns two `img` elements which respect the dark and light mode theming. 
   * @param {String} templatePath A `TEMPLATES` relative template path. 
   * E. g. `"image.underline.h2"`
   * @param {String | undefined} cssClass
   * @param {String | undefined} style
   * @returns {String}
   * @private
   * @static
   */
  static #themedImage(templatePath, cssClass, style) {
    const root = PropertyUtil.getByPath(TEMPLATES, templatePath);
    const dark = root.dark ?? root;
    const light = root.light ?? root;
    const _cssClass = ValidationUtil.isDefined(cssClass) ? ` ${cssClass}` : "";

    return `<img src="${dark}" class="strive themed dark${_cssClass}" style="${style}"><img src="${light}" class="strive themed light${_cssClass}" style="${style}">`
  }
}
