import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import ChoiceOption from "../../../model/choice-option.mjs";
import InputViewModel from "../../view-model/input-view-model.mjs";

/**
 * Represents the base type of choice inputs, such as a drop-down or radio-button-group. 
 * 
 * @extends InputViewModel
 * 
 * @abstract Inheritors MUST implement:
 * * `static get TEMPLATE`
 * * `get clazz`
 * 
 * @property {String} id Unique ID of this view model instance. 
 * @property {Boolean} isEditable If `true`, input(s) will 
 * be in edit mode. If `false`, will be in read-only mode.
 * @property {JQuery | HTMLElement} element The DOM element that is 
 * associated with this view model. 
 * * Read-only
 * @property {String | undefined} localizedToolTip A localized text to 
 * display as a tool tip. 
 * 
 * @property {Any | undefined} value The current value. 
 * * Upon change, invokes the `onChange` callback. 
 * @property {Callbacks} onChange Invoked when the value changes. 
 * Listeners receive the following arguments: 
 * * `newValue: {Any}`
 * * `oldValue: {Any}`
 * 
 * @property {Callbacks} onInput Invoked when any input is made (by keyboard or mouse or other input device). 
 * * `event: {Event}`
 * * `viewModel: {ViewModel}`
 * @property {Callbacks} onFocus Invoked when the input element is focused. 
 * * `event: {Event}`
 * * `viewModel: {ViewModel}`
 * @property {Callbacks} onFocusLost Invoked when the input element is unfocused. 
 * * `event: {Event}`
 * * `viewModel: {ViewModel}`
 * 
 * @property {Array<ChoiceOption>} options The available options. 
 */
export default class InputChoiceViewModel extends InputViewModel {
  /** @override */
  get clazz() { return InputChoiceViewModel; }

  /**
   * @param {Object} args
   * @param {String | undefined} args.id Unique ID of this view model instance. 
   * @param {ViewModel | undefined} args.parent Parent ViewModel instance of this instance. 
   * If undefined, then this ViewModel instance may be seen as a "root" level instance. A root level instance 
   * is expected to be associated with an actor sheet or item sheet or journal entry or chat message and so on.
   * @param {Boolean | undefined} args.isEditable If `true`, input(s) will 
   * be in edit mode. If `false`, will be in read-only mode.
   * * default `false`. 
   * @param {ViewModelToolTipDefinition | undefined} args.toolTip Creates a tool tip definition.
   * 
   * @param {ChoiceOption | undefined} args.value The current value. 
   * @param {Function | undefined} args.onChange Callback that is invoked 
   * when the value changes. Receives two arguments: 
   * * `newValue: {ChoiceOption}`
   * * `oldValue: {ChoiceOption}`
   * 
   * @param {Boolean | undefined} args.autoHandleEvents If `true`, will automatically attach 
   * event listeners for the input element. This behavior may be undesirable by some inheritors, 
   * which can disable it by setting this to `false`. 
   * * default `true`
   * @param {Boolean | undefined} args.suppressAnims If `true`, suppresses animations that would play when 
   * `isEditable` is changed at run-time. Useful for when this component is child to another, which 
   * instead handles the animations. 
   * @param {Function | undefined} args.onInput Callback that is invoked when any input is made (by keyboard or mouse or other input device). 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * @param {Function | undefined} args.onFocus Callback that is invoked when the input element is focused. 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * @param {Function | undefined} args.onFocusLost Callback that is invoked when the input element is unfocused. 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * @param {Function | undefined} args.onClick Callback that is invoked when the input element is clicked. 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * 
   * @param {Array<ChoiceOption>} args.options The available options. 
   */
  constructor(args = {}) {
    super({
      ...args,
      value: args.value ?? (args.options.length > 0 ? args.options[0] : undefined),
    });
    ValidationUtil.validateOrThrow(args, ["options"]);

    this.options = args.options;
  }
}
