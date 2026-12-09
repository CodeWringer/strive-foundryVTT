import ButtonViewModel from "./button/button-viewmodel.mjs";
import DynamicComponent, { DynamicComponentRenderResult } from "./dynamic-component/dynamic-component.mjs";
import InputDropDownViewModel from "./input-choice/input-dropdown/input-dropdown-viewmodel.mjs";
import InputNumberSpinnerViewModel from "./input-number-spinner/input-number-spinner-viewmodel.mjs";
import InputRichTextViewModel from "./input-rich-text/input-rich-text-viewmodel.mjs";
import InputTextFieldViewModel from "./input-textfield/input-textfield-viewmodel.mjs";
import RowViewModel from "./row/row-viewmodel.mjs";
import CustomProseMirrorMenu from "./input-rich-text/custom-prose-mirror-menu.mjs";
import InputReferenceViewModel from "./input-reference/input-reference-viewmodel.mjs";
import InputSplitNumberSpinnerViewModel from "./input-split-number-spinner/input-split-number-spinner-viewmodel.mjs";
import InputImageViewModel from "./input-image/input-image-viewmodel.mjs";
import { DropDownOption } from "./button-dropdown/dropdown-option.mjs";
import ButtonDropDownViewModel from "./button-dropdown/button-dropdown-viewmodel.mjs";
import AbilityLevelViewModel from "./ability-level/ability-level-viewmodel.mjs";
import GradedEffectListViewModel from "./graded-effect/graded-effect-list-viewmodel.mjs";
import GradedEffectViewModel from "./graded-effect/graded-effect-viewmodel.mjs";
import ListViewModel from "./list/list-viewmodel.mjs";
import ListItemViewModel from "./list/list-item-viewmodel.mjs";
import ListSeparator from "./list/list-separator.mjs";
import ListItem from "./list/list-item.mjs";
import TextButtonViewModel from "./text-button/text-button-viewmodel.mjs";
import { LIST_HEADER_TYPES, ListHeaderType } from "./list/list-header-types.mjs";
import InputSliderViewModel from "./input-slider/input-slider-viewmodel.mjs";
import InputRadioButtonGroupViewModel from "./input-choice/input-radio-button-group/input-radio-button-group-viewmodel.mjs";
import InputChoiceViewModel from "./input-choice/input-choice-viewmodel.mjs";
import StatefulChoiceOption from "./input-choice/stateful-choice-option.mjs";
import ButtonToggleViewModel from "./button-toggle/button-toggle-viewmodel.mjs";
import ButtonCheckBoxViewModel from "./button-checkbox/button-checkbox-viewmodel.mjs";

/**
 * Wraps the `presentation.application.component` module. 
 */
export const component = {
  ButtonViewModel: ButtonViewModel,
  TextButtonViewModel: TextButtonViewModel,
  DropDownOption: DropDownOption,
  ButtonToggleViewModel: ButtonToggleViewModel,
  ButtonCheckBoxViewModel: ButtonCheckBoxViewModel,
  ButtonDropDownViewModel: ButtonDropDownViewModel,
  InputTextFieldViewModel: InputTextFieldViewModel,
  InputNumberSpinnerViewModel: InputNumberSpinnerViewModel,
  StatefulChoiceOption: StatefulChoiceOption,
  InputChoiceViewModel: InputChoiceViewModel,
  InputDropDownViewModel: InputDropDownViewModel,
  InputRadioButtonGroupViewModel: InputRadioButtonGroupViewModel,
  InputRichTextViewModel: InputRichTextViewModel,
  DynamicComponent: DynamicComponent,
  DynamicComponentRenderResult: DynamicComponentRenderResult,
  RowViewModel: RowViewModel,
  CustomProseMirrorMenu: CustomProseMirrorMenu,
  InputSplitNumberSpinnerViewModel: InputSplitNumberSpinnerViewModel,
  InputReferenceViewModel: InputReferenceViewModel,
  InputImageViewModel: InputImageViewModel,
  AbilityLevelViewModel: AbilityLevelViewModel,
  GradedEffectViewModel: GradedEffectViewModel,
  GradedEffectListViewModel: GradedEffectListViewModel,
  ListItemViewModel: ListItemViewModel,
  ListViewModel: ListViewModel,
  ListSeparator: ListSeparator,
  ListItem: ListItem,
  ListHeaderType: ListHeaderType,
  LIST_HEADER_TYPES: LIST_HEADER_TYPES,
  InputSliderViewModel: InputSliderViewModel,
  /**
   * Initialization, which MUST be called during system setup!
   */
  init: async () => {
    ButtonViewModel.registerHandlebarsPartial();
    TextButtonViewModel.registerHandlebarsPartial();
    ButtonDropDownViewModel.registerHandlebarsPartial();
    ButtonToggleViewModel.registerHandlebarsPartial();
    ButtonCheckBoxViewModel.registerHandlebarsPartial();
    InputTextFieldViewModel.registerHandlebarsPartial();
    InputNumberSpinnerViewModel.registerHandlebarsPartial();
    InputDropDownViewModel.registerHandlebarsPartial();
    InputRichTextViewModel.registerHandlebarsPartial();
    InputSplitNumberSpinnerViewModel.registerHandlebarsPartial();
    InputReferenceViewModel.registerHandlebarsPartial();
    InputImageViewModel.registerHandlebarsPartial();
    AbilityLevelViewModel.registerHandlebarsPartial();
    InputSliderViewModel.registerHandlebarsPartial();
    InputRadioButtonGroupViewModel.registerHandlebarsPartial();
  },
  /**
   * Initialization to be called during the system's "setup" hook. 
   */
  setup: () => {
  },
  /**
   * Initialization to be called during the system's "ready" hook. 
   */
  ready: () => {
  },
};
