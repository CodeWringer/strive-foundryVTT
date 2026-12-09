import { Callbacks } from "../../../../common/model/callbacks.mjs";
import HandlebarsWrapper from "../../../util/handlebars-wrapper.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ButtonViewModel from "../button/button-viewmodel.mjs";

/**
 * Represents a "knob" style button. 
 * 
 * @extends ButtonViewModel Inheritors MUST implement:
 * * `static get TEMPLATE`
 * * `get clazz`
 * 
 * @property {Boolean} value The value of the boolean property. 
 */
export default class ButtonToggleViewModel extends ButtonViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.component.buttonToggle; }

  /**
   * Registers the Handlebars partial for this component. 
   * @static
   */
  static registerHandlebarsPartial() {
    HandlebarsWrapper.registerPartial('buttonToggle', `{{> "${ButtonToggleViewModel.TEMPLATE}"}}`);
  }

  /** @override */
  get clazz() { return ButtonToggleViewModel; }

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
   * @param {Boolean | undefined} args.isEditable If true, input(s) will be in edit mode. If false, input(s) will be in read-only mode.
   * @param {Function | undefined} args.onClick Asynchronous callback that is invoked when 
   * the button is clicked. Arguments: 
   * * `event: Event`
   * 
   * @param {Boolean | undefined} args.value The current value. 
   * * default `false`
   * @param {Function | undefined} args.onChange Callback that is invoked 
   * when the value changes. Receives two arguments: 
   * * `oldValue: Boolean`
   * * `newValue: Boolean`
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
