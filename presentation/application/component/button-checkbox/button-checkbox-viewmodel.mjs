import { Callbacks } from "../../../../common/model/callbacks.mjs";
import HandlebarsWrapper from "../../../util/handlebars-wrapper.mjs";
import { TEMPLATES } from "../../templates.mjs";
import InputViewModel from "../../view-model/input-view-model.mjs";

/**
 * A button that allows toggling a boolean value with a check box. 
 * 
 * @extends InputViewModel Inheritors MUST implement:
 * * `static get TEMPLATE`
 * * `get clazz`
 * 
 * @property {Boolean} value The value of the boolean property. 
 */
export default class ButtonCheckBoxViewModel extends InputViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.component.buttonCheckbox; }
  
  /**
   * Registers the Handlebars partial for this component. 
   * 
   * @static
   */
  static registerHandlebarsPartial() {
    HandlebarsWrapper.registerPartial('buttonCheckbox', `{{> "${ButtonCheckBoxViewModel.TEMPLATE}"}}`);
  }

  /** @override */
  get clazz() { return ButtonCheckBoxViewModel; }

  /**
   * @type {Boolean}
   * @private
   */
  #value = false;
  /**
   * @type {Boolean}
   */
  get value() { return this.#value; }
  /**
   * @param {Boolean} value
   */
  set value(value) {
    const old = this.#value;
    this.#value = value;
    this.onChange.invoke(value, old);

    this.#update();
  }

  /**
   * @param {Object} args
   * @param {String | undefined} args.id Unique ID of this view model instance. 
   * @param {Boolean | undefined} args.isEditable If `true`, input(s) will 
   * be in edit mode. If `false`, will be in read-only mode.
   * * default `false`. 
   * @param {String | undefined} args.localizedToolTip A localized text to 
   * display as a tool tip. 
   * @param {Boolean | undefined} args.value The current value. 
   * * default `false`
   * @param {Function | undefined} args.onChange Callback that is invoked 
   * when the value changes. Receives two arguments: 
   * * `oldValue: {Boolean}`
   * * `newValue: {Boolean}`
   */
  constructor(args = {}) {
    super(args);

    this.#value = args.value ?? false;

    this.onChange = new Callbacks();
    this.onChange.add(args.onChange);
    this.onClick.add(() => {
      this.value = !this.value;
    });
  }

  /** @override */
  async activateListeners(html) {
    await super.activateListeners(html);

    this.#update();
  }

  /**
   * @private
   */
  #update() {
    if (this.value) {
      this.element.addClass("active");
    } else {
      this.element.removeClass("active");
    }
  }
}
