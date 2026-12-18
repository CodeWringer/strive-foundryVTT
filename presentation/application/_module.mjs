import { component } from "./component/_module.mjs";
import Tooltip from "./component/tooltip/tooltip.mjs";
import { TEMPLATES } from "./templates.mjs";
import InputViewModel from "./view-model/input-view-model.mjs";
import ViewModel, { ViewModelToolTipDefinition } from "./view-model/view-model.mjs";
import DocumentViewModel from "./view-model/document-viewmodel.mjs";
import { dialog } from "./dialog/_module.mjs";
import ValueViewModel from "./view-model/value-view-model.mjs";
import GeneralApplication from "./general/general-application.mjs";
import GeneralDocumentApplication from "./general/general-document-application.mjs";
import ViewState from "./view-model/view-state.mjs";
import { actor } from "./actor/_module.mjs";
import { item } from "./item/_module.mjs";

/**
 * Contains all dedicated windows, dialogs, sheets, components and the `ViewModel` system. 
 */
export const application = {
  component: component,
  dialog: dialog,
  item: item,
  actor: actor,
  viewModel: {
    ViewModel: ViewModel,
    ViewState: ViewState,
    DocumentViewModel: DocumentViewModel,
    ViewModelToolTipDefinition: ViewModelToolTipDefinition,
    ValueViewModel: ValueViewModel,
    InputViewModel: InputViewModel,
    general: {
      GeneralApplication: GeneralApplication,
      GeneralDocumentApplication: GeneralDocumentApplication,
    },
  },
  Tooltip: Tooltip,
  TEMPLATES: TEMPLATES,
  /**
   * Ensures sheets are registered.
   */
  init: async () => {
    await TEMPLATES._preloadHandlebarsTemplates();
    component.init();
    item.init();
    actor.init();
  },
};
