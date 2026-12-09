import { ValidationUtil } from "../../../../../common/util/validation-utility.mjs";
import HandlebarsWrapper from "../../../../util/handlebars-wrapper.mjs";
import { TEMPLATES } from "../../../templates.mjs";
import { ViewModelToolTipDefinition } from "../../../view-model/view-model.mjs";
import ButtonViewModel from "../../button/button-viewmodel.mjs";
import InputChoiceViewModel from "../input-choice-viewmodel.mjs";
import StatefulChoiceOption from "../stateful-choice-option.mjs";

/**
 * Represents a radio-button-group. The user can select one of a defined list of options. 
 * 
 * @extends InputChoiceViewModel
 * 
 * @property {StatefulChoiceOption} value The current value. 
 * @property {Array<StatefulChoiceOption>} options Gets the options available to the radio button group. 
 * 
 * @method onChange Callback that is invoked when the value changes. 
 * Receives the following arguments: 
 * * `newValue: StatefulChoiceOption`
 * * `oldValue: StatefulChoiceOption`
 */
export default class InputRadioButtonGroupViewModel extends InputChoiceViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.component.radioButtonGroup; }

  /** @override */
  get clazz() { return InputRadioButtonGroupViewModel; }

  /**
   * Registers the Handlebars partial for this component. 
   * 
   * @static
   */
  static registerHandlebarsPartial() {
    HandlebarsWrapper.registerPartial('inputRadioButtonGroup', `{{> "${InputRadioButtonGroupViewModel.TEMPLATE}"}}`);
  }

  /**
   * Returns the current value. 
   * 
   * @type {StatefulChoiceOption}
   */
  get value() { return super.value; }
  /**
   * Sets the current value. 
   * 
   * @param {StatefulChoiceOption} newValue
   */
  set value(newValue) {
    super.value = newValue;

    for (const mappedChoice of this._mappedOptions) {
      mappedChoice.vm.element.removeClass("active");
    }

    const mappedChoice = this._mappedOptions.find(it => it.vm.independentId === newValue.value);
    mappedChoice.vm.element.addClass("active");
  }

  /**
   * @type {Array<Object>}
   * @protected
   */
  _mappedOptions = [];

  /**
   * @param {Object} args
   * @param {Array<StatefulChoiceOption>} args.options The options available to the radio button group. 
   * @param {StatefulChoiceOption | undefined} args.value The current value. 
   * @param {Function | undefined} args.onChange Callback that is invoked 
   * when the value changes. Receives two arguments: 
   * * `newValue: StatefulChoiceOption`
   * * `oldValue: StatefulChoiceOption`
   */
  constructor(args = {}) {
    super(args);
    ValidationUtil.validateOrThrow(args, ["options"]);

    // Ensure the active option has its isActive flag set accordingly. 
    this.value.isActive = true;

    this._mappedOptions = args.options.map(choice => {
      return {
        ...choice,
        vm: new ButtonViewModel({
          id: choice.value,
          parent: this,
          toolTip: ValidationUtil.isDefined(choice.tooltip) ? new ViewModelToolTipDefinition({
            localized: choice.tooltip,
          }) : undefined,
          onClick: () => {
            this.value = choice;
          },
        }),
      }
    });
  }

  /** @override */
  _onChange(event) {
    // Overridden to prevent the onChange callback to be invoked (again by the inherited type). 
  }

  /** @override */
  _updateReadModeValue() {
    const readElm = this.element.find("> .read-mode");
    for (const mappedChoice of this._mappedOptions) {
      const elm = readElm.find(`#${mappedChoice.vm.id}`);
      elm.removeClass("active");
    }

    const mappedChoice = this._mappedOptions.find(it => it.vm.independentId === this.value.value);
    const elm = readElm.find(`#${mappedChoice.vm.id}`);
    elm.addClass("active");
  }
}
