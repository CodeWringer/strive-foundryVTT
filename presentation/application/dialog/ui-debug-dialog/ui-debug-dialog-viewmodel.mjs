import { ITEM_TYPES } from "../../../../business/model/domain/const/item-types.mjs";
import ChoiceOption from "../../../model/choice-option.mjs";
import ButtonCheckBoxViewModel from "../../component/button-checkbox/button-checkbox-viewmodel.mjs";
import ButtonToggleViewModel from "../../component/button-toggle/button-toggle-viewmodel.mjs";
import ButtonViewModel from "../../component/button/button-viewmodel.mjs";
import DynamicComponent from "../../component/dynamic-component/dynamic-component.mjs";
import InputDropDownViewModel from "../../component/input-choice/input-dropdown/input-dropdown-viewmodel.mjs";
import InputRadioButtonGroupViewModel from "../../component/input-choice/input-radio-button-group/input-radio-button-group-viewmodel.mjs";
import StatefulChoiceOption from "../../component/input-choice/stateful-choice-option.mjs";
import InputImageViewModel from "../../component/input-image/input-image-viewmodel.mjs";
import InputNumberSpinnerViewModel from "../../component/input-number-spinner/input-number-spinner-viewmodel.mjs";
import InputReferenceViewModel from "../../component/input-reference/input-reference-viewmodel.mjs";
import InputRichTextViewModel from "../../component/input-rich-text/input-rich-text-viewmodel.mjs";
import InputSliderViewModel from "../../component/input-slider/input-slider-viewmodel.mjs";
import InputSplitNumberSpinnerViewModel from "../../component/input-split-number-spinner/input-split-number-spinner-viewmodel.mjs";
import InputTextFieldViewModel from "../../component/input-textfield/input-textfield-viewmodel.mjs";
import { TEMPLATES } from "../../templates.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "../../view-model/view-model.mjs";
import UiDebugDialogSectionViewModel from "./ui-debug-dialog-section-viewmodel.mjs";

export default class UiDebugDialogViewModel extends ViewModel {
  /** @override */
  static get TEMPLATE() { return TEMPLATES.application.dialog.uiDebug.dialog; }

  /** @override */
  get clazz() { return UiDebugDialogViewModel; }

  constructor(args = {}) {
    super(args);

    this._vmTextFieldValue = "Some Text";
    this._vmDropDownOptions = [
      new ChoiceOption({
        value: "0",
        localizedValue: "Abc",
      }),
      new ChoiceOption({
        value: "1",
        localizedValue: "Def",
        icon: "ico ico-edit md"
      }),
    ];
    this._vmDropDownValue = this._vmDropDownOptions[0];
    this._vmNumberSpinnerValue = 0;
    this._vmSplitNumberSpinnerValue = {
      current: 0,
      maximum: 10,
    };
    this._vmReferenceValue = null;
    this._vmRichTextValue = "";
    this._vmImgValue = "systems/strive/presentation/image/health-condition-light.svg";
    this._vmGradedEffectsValue = [];
    const radioGroupOptions = [
      new StatefulChoiceOption({
        value: "option-1",
        activeHtml: '<i class="ico ico-sort-asc md"></i>',
      }),
      new StatefulChoiceOption({
        value: "option-2",
        activeHtml: '<i class="ico ico-sort-desc md"></i>',
      }),
    ];
    this._vmRadioGroupValue = radioGroupOptions[0];
    this._vmSliderValue = 3;

    this.sections = [
      new UiDebugDialogSectionViewModel({
        id: "vmButton",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: ButtonViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new ButtonViewModel({
              id: "vmButton",
              parent: parent,
              content: '<i class="fas fa-plus"></i>',
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Button",
              }),
            });
          },
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmToggleButton",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: ButtonToggleViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new ButtonToggleViewModel({
              id: "vmToggleButton",
              parent: parent,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Toggle Button",
              }),
            });
          },
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmCheckboxButton",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: ButtonCheckBoxViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new ButtonCheckBoxViewModel({
              id: "vmCheckboxButton",
              parent: parent,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Checkbox Button",
              }),
            });
          },
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmTextField",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputTextFieldViewModel.TEMPLATE,
          cssClass: "flex-grow",
          viewModelFactory: (parent) => {
            return new InputTextFieldViewModel({
              id: "vmTextField",
              parent: parent,
              value: this._vmTextFieldValue,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Text Field",
              }),
              onChange: (newValue) => {
                this._vmTextFieldValue = newValue;
              },
            });
          },
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmDropDown",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputDropDownViewModel.TEMPLATE,
          cssClass: "flex-grow",
          viewModelFactory: (parent) => {
            return new InputDropDownViewModel({
              id: "vmDropDown",
              parent: parent,
              value: this._vmDropDownValue,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Dropdown",
              }),
              options: this._vmDropDownOptions,
              onChange: (newValue) => {
                this._vmDropDownValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmNumberSpinner",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputNumberSpinnerViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new InputNumberSpinnerViewModel({
              id: "vmNumberSpinner",
              parent: parent,
              value: this._vmNumberSpinnerValue,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Number Spinner",
              }),
              onChange: (newValue) => {
                this._vmNumberSpinnerValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmSplitNumberSpinner",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputSplitNumberSpinnerViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new InputSplitNumberSpinnerViewModel({
              id: "vmSplitNumberSpinner",
              parent: parent,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Split Number Spinner",
              }),
              current: {
                value: this._vmSplitNumberSpinnerValue.current,
              },
              maximum: {
                value: this._vmSplitNumberSpinnerValue.maximum,
              },
              isEditable: false,
              onChange: (newValue) => {
                this._vmSplitNumberSpinnerValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmReference",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputReferenceViewModel.TEMPLATE,
          cssClass: "flex-grow",
          viewModelFactory: (parent) => {
            return new InputReferenceViewModel({
              id: "vmReference",
              parent: parent,
              value: this._vmReferenceValue,
              isEditable: false,
              acceptedTypes: [ITEM_TYPES.language],
              placeholder: "Choose a Language",
              toolTip: new ViewModelToolTipDefinition({
                localized: "Reference",
              }),
              onChange: (newValue) => {
                this._vmReferenceValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmRichText",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputRichTextViewModel.TEMPLATE,
          cssClass: "flex-grow",
          viewModelFactory: (parent) => {
            return new InputRichTextViewModel({
              id: "vmRichText",
              parent: parent,
              value: this._vmRichTextValue,
              isEditable: false,
              showSecrets: true,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Rich Text",
              }),
              onChange: (newValue) => {
                this._vmRichTextValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmImg",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputImageViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new InputImageViewModel({
              id: "vmImg",
              parent: parent,
              value: this._vmImgValue,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Image",
              }),
              onChange: (newValue) => {
                this._vmImgValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmRadioGroup",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputRadioButtonGroupViewModel.TEMPLATE,
          cssClass: "flex-grow",
          viewModelFactory: (parent) => {
            return new InputRadioButtonGroupViewModel({
              id: "vmRadioGroup",
              parent: parent,
              value: this._vmRadioGroupValue,
              options: radioGroupOptions,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Radio Button Group",
              }),
              onChange: (newValue) => {
                this._vmRadioGroupValue = newValue;
              },
            });
          }
        }),
      }),
      new UiDebugDialogSectionViewModel({
        id: "vmSlider",
        parent: this,
        dynamicComponent: new DynamicComponent({
          template: InputSliderViewModel.TEMPLATE,
          viewModelFactory: (parent) => {
            return new InputSliderViewModel({
              id: "vmSlider",
              parent: parent,
              value: this._vmSliderValue,
              min: 0,
              max: 10,
              isEditable: false,
              toolTip: new ViewModelToolTipDefinition({
                localized: "Slider",
              }),
              onChange: (newValue) => {
                this._vmSliderValue = newValue;
              },
            });
          }
        }),
      }),
    ];

    for (const section of this.sections) {
      this[section.id] = section;
    }
  }
}
