import ComplicationDocument from "../../../../business/model/document/item/complication-document.mjs";
import { StringUtil } from "../../../../common/util/string-utility.mjs";
import { ValidationUtil } from "../../../../common/util/validation-utility.mjs";
import { DropDownOption } from "../../component/button-dropdown/dropdown-option.mjs";
import ListViewModel from "../../component/list/list-viewmodel.mjs";
import ComplicationHeaderViewModel from "./complication-header-viewmodel.mjs";
import ComplicationContentViewModel from "./complication-content-viewmodel.mjs";
import ConfirmableModalDialog from "../../dialog/confirmable-modal-dialog/confirmable-modal-dialog.mjs";
import DynamicComponent from "../../component/dynamic-component/dynamic-component.mjs";

export default class ComplicationListViewModel extends ListViewModel {
  /** @override */
  get clazz() { return ComplicationListViewModel; }

  /** @override */
  get contextMenuOptions() {
    return [
      new DropDownOption({
        localizedValue: StringUtil.getLoca("system.item.complication.add"),
        icon: "fas fa-plus",
        onClick: () => {
          const complications = this.document.complications;
          const newComplications = complications.concat([
            new ComplicationDocument({
              parentDocument: this.document,
              index: complications.length,
            }),
          ]);
          this.document.complications = newComplications;
        },
      }),
      new DropDownOption({
        localizedValue: StringUtil.format(
          StringUtil.getLoca("system.general.sort.sortAscendingBy"),
          StringUtil.getLoca("system.item.complication.name")
        ),
        icon: "ico ico-sort-asc",
        iconCssClass: "lg",
        condition: (event) => !(event == {}).altKey ?? true,
        onClick: () => {
          const newComplications = this.document.complications.concat([]);
          newComplications.sort((a, b) => a.name.localeCompare(b.name));
          this.document.complications = newComplications;
        },
      }),
      new DropDownOption({
        localizedValue: StringUtil.format(
          StringUtil.getLoca("system.general.sort.sortDescendingBy"),
          StringUtil.getLoca("system.item.complication.name")
        ),
        icon: "ico ico-sort-desc",
        iconCssClass: "lg",
        condition: (event) => (event == {}).altKey ?? true,
        onClick: () => {
          const newComplications = this.document.complications.concat([]);
          newComplications.sort((a, b) => b.name.localeCompare(a.name));
          this.document.complications = newComplications;
        },
      }),
    ];
  }

  /**
   * @param {Object} args The arguments object. 
   * @param {String | undefined} args.id Unique ID of this view model instance. 
   * 
   * If no value is provided, a shortened UUID will be generated for it. 
   * 
   * This string may not contain any special characters! Alphanumeric symbols, as well as hyphen ('-') and 
   * underscore ('_') are permitted, but no dots, brackets, braces, slashes, equal sign, and so on. Failing to comply to this 
   * naming restriction may result in DOM elements not being properly detected by the `activateListeners` method. 
   * @param {ViewModel | undefined} args.parent Parent ViewModel instance of this instance. 
   * If undefined, then this ViewModel instance may be seen as a "root" level instance. A root level instance 
   * is expected to be associated with an actor sheet or item sheet or journal entry or chat message and so on.
   * @param {Boolean | undefined} args.isEditable If true, the view model data is editable.
   * * Default `false`. 
   * @param {Boolean | undefined} args.visible
   * * default `true`
   * @param {ViewModelToolTipDefinition | undefined} args.toolTip Creates a tool tip definition.
   * 
   * @param {String | undefined} args.searchTerm
   * @param {ListItemExpansionMode | undefined} args.itemExpansionMode
   * @param {Boolean | undefined} args.itemsInitiallyExpanded
   * * default `false`
   * @param {Boolean | undefined} args.enableFilter
   * * default `true`
   * @param {ListHeaderType | undefined} args.headerType
   * * default `LIST_HEADER_TYPES.h1`
   * 
   * @param {Document} args.document
   * @param {ActorSheet | ItemSheet} args.sheet The parent sheet instance. 
   */
  constructor(args = {}) {
    super({
      ...args,
      title: StringUtil.getLoca("system.item.complication.complications"),
    });
    ValidationUtil.validateOrThrow(args, ["document"]);
    
    this.document = args.document;

    this._items = args.document.complications.map(it => this._mapDocument({
      document: it,
      sheet: args.sheet,
      headerViewModelClass: ComplicationHeaderViewModel,
      contentViewModelClass: ComplicationContentViewModel,
    }));

    // Listen for data changes and update the list accordingly.
    this._callbackId = args.document.onChange.add((propertyName, newValue) => {
      if (propertyName === "complications") {
        this.items = newValue.map(it => this._mapDocument({
          document: it,
          sheet: args.sheet,
          headerViewModelClass: ComplicationHeaderViewModel,
          contentViewModelClass: ComplicationContentViewModel,
        }));
      }
    });

    this._itemContextMenuOptions = [
      new DropDownOption({
        localizedValue: StringUtil.getLoca("system.item.complication.delete"),
        icon: "fas fa-trash",
        onClick: async (item) => {
          const dialog = await new ConfirmableModalDialog({
            easyDismissal: true,
            title: StringUtil.getLoca("system.general.delete.confirm"),
            sections: [
              new DynamicComponent({
                html: `<p class="font-size-md">${StringUtil.format(
                  StringUtil.getLoca("system.general.delete.confirmOf"),
                  item.document.name
                )}</p>`,
              }),
            ],
          }).renderAndAwait();

          if (dialog.confirmed) {
            const arr = args.document.complications.concat([]);
            const index = args.document.complications.findIndex(it => it.id === item.id);
            arr.splice(index, 1);
            args.document.complications = arr;
          }
        },
      }),
    ];

  }

  /** @override */
  dispose() {
    this.document.offChange(this._callbackId);
    super.dispose();
  }
}
