import FoundryWrapper from "../../../../foundry-interop/foundry-wrapper.mjs";
import { SlideDisplaceAnim } from "../../../animation/slide-displace-anim.mjs";
import HandlebarsWrapper from "../../../util/handlebars-wrapper.mjs";
import { TEMPLATES } from "../../templates.mjs";
import InputViewModel from "../../view-model/input-view-model.mjs";
import InputNumberSpinnerViewModel from "../input-number-spinner/input-number-spinner-viewmodel.mjs";

/**
 * @extends InputViewModel
 */
export default class InputSplitNumberSpinnerViewModel extends InputViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.component.splitNumberSpinner; }

  /** @override */
  get clazz() { return InputSplitNumberSpinnerViewModel; }

  /**
   * Registers the Handlebars partial for this component. 
   * 
   * @static
   */
  static registerHandlebarsPartial() {
    HandlebarsWrapper.registerPartial('inputSplitNumberSpinner', `{{> "${InputSplitNumberSpinnerViewModel.TEMPLATE}"}}`);
  }

  /** @override */
  get inputElement() { return undefined; }

  /**
   * @type {Boolean}
   * @private
   */
  #isEditable = false;
  /**
   * Gets or sets the edit-mode of the control. 
   * 
   * When setting, it will also toggle between edit-mode and read-mode, in the DOM. 
   * @type {Boolean}
   * @override
   */
  get isEditable() { return this.#isEditable; }
  set isEditable(value) {
    // set super.isEditable should not be called! 
    // It would prevent selectively enabling children. 

    this.#isEditable = value;

    if (value) {
      if (this._allowEditingCurrent) {
        this.vmCurrent.isEditable = value;
      }
      if (this._allowEditingMaximum) {
        this.vmMaximum.isEditable = value;
      }
    }

    const editElement = this.element.find("> .edit-mode");
    const readElement = this.element.find("> .read-mode");
    if (value) {
      new SlideDisplaceAnim({
        displacingElement: editElement,
        displacedElement: readElement,
        onComplete: () => {
          editElement.removeClass("hidden");
          readElement.addClass("hidden");
        },
      }).execute();
    } else {
      new SlideDisplaceAnim({
        displacingElement: readElement,
        displacedElement: editElement,
        onComplete: () => {
          readElement.removeClass("hidden");
          editElement.addClass("hidden");
        },
      }).execute();
    }
  }

  /**
   * Returns an object with current and maximum value, which are accessors 
   * and can be used to update the value's individual components. 
   * * `current: Number`
   * * `maximum: Number`
   * @type {Object}
   */
  get value() {
    const thiz = this;
    const superValue = FoundryWrapper.deepClone(super.value);
    return {
      /**
       * @type {Number}
       */
      get current() { return superValue.current; },
      set current(newValue) {
        superValue.current = newValue;
        thiz.value = superValue;
      },

      /**
       * @type {Number}
       */
      get maximum() { return superValue.maximum; },
      set maximum(newValue) {
        superValue.maximum = newValue;
        thiz.value = superValue;

        if (this._isCurrentLimitedByMax && newValue < this.value.current) {
          this.vmCurrent.value = newValue;
        }
      },
    };
  }
  /**
   * @param {Object | undefined} newValue 
   * @param {Number | undefined} newValue.current 
   * @param {Number | undefined} newValue.maximum 
   */
  set value(newValue) {
    super.value = {
      current: (newValue ?? {}).current ?? this.value.current,
      maximum: (newValue ?? {}).maximum ?? this.value.maximum,
    };
  }

  /**
   * @param {Object} args
   * @param {String | undefined} args.id Unique ID of this view model instance. 
   * @param {Boolean | undefined} args.isEditable If `true`, input(s) will 
   * be in edit mode. If `false`, will be in read-only mode.
   * * default `false`. 
   * @param {ViewModelToolTipDefinition | undefined} args.toolTip Creates a tool tip definition.
   * 
   * @param {Boolean | undefined} args.suppressAnims If `true`, suppresses animations that would play when 
   * `isEditable` is changed at run-time. Useful for when this component is child to another, which 
   * instead handles the animations. 
   * @param {Function | undefined} args.onChange Callback that is invoked 
   * when the value changes. Receives two arguments: 
   * * `newValue: {Any}`
   * * `oldValue: {Any}`
   * @param {Function | undefined} args.onInput Callback that is invoked when any input is made (by keyboard or mouse or other input device). 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * @param {Function | undefined} args.onFocus Callback that is invoked when the input element is focused. 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * @param {Function | undefined} args.onFocusLost Callback that is invoked when the input element is unfocused. 
   * * `event: {Event}`
   * * `viewModel: {ViewModel}`
   * 
   * @param {Object | undefined} args.current
   * @param {Number | undefined} args.current.value
   * @param {Number | undefined} args.current.min
   * @param {Boolean | undefined} args.current.limitToMax If `true` the current value will 
   * be limited to be at most the max value. 
   * * default `false`
   * @param {Number | undefined} args.current.step
   * @param {Boolean | undefined} args.current.allowEditing If `true` will allow editing 
   * the current value when the control is in edit-mode. 
   * * default `true`
   * 
   * @param {Object | undefined} args.maximum
   * @param {Number | undefined} args.maximum.value
   * @param {Number | undefined} args.maximum.min
   * @param {Number | undefined} args.maximum.max
   * @param {Number | undefined} args.maximum.step
   * @param {Boolean | undefined} args.maximum.allowEditing If `true` will allow editing 
   * the maximum value when the control is in edit-mode. 
   * * default `true`
   */
  constructor(args = {}) {
    super({
      ...args,
      value: {
        current: (args.current ?? {}).value ?? 0,
        maximum: (args.maximum ?? {}).value ?? 0,
      },
    });
    
    this.#isEditable = args.isEditable ?? false;
    const current = args.current ?? {};
    const maximum = args.maximum ?? {};
    
    this._allowEditingCurrent = current.allowEditing ?? true;
    this._allowEditingMaximum = maximum.allowEditing ?? true;
    this._isCurrentLimitedByMax = current.limitToMax ?? false;

    this.vmCurrent = new InputNumberSpinnerViewModel({
      id: "vmCurrent",
      parent: this,
      value: this.value.current,
      onChange: (newValue) => {
        this.value.current = newValue;
      },
      min: current.min,
      step: current.step,
      suppressAnims: true,
      onInput: this.onInput,
      onFocus: this.onFocus,
      onFocusLost: this.onFocusLost,
    });
    this.vmMaximum = new InputNumberSpinnerViewModel({
      id: "vmMaximum",
      parent: this,
      value: this.value.maximum,
      onChange: (newValue) => {
        this.value.maximum = newValue;
        if (this._isCurrentLimitedByMax && this.value.maximum < this.value.current) {
          this.vmCurrent.value = this.value.maximum;
        }
      },
      min: maximum.min,
      max: maximum.max,
      step: maximum.step,
      suppressAnims: true,
      onInput: this.onInput,
      onFocus: this.onFocus,
      onFocusLost: this.onFocusLost,
    });
  }
}
