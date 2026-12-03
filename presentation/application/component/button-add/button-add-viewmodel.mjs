import ButtonViewModel from '../button/button-viewmodel.mjs';
import { ValidationUtil } from '../../../common/util/validation-utility.mjs';
import Expertise from '../../../business/model/document/item/skill/expertise.mjs';
import DocumentCreationStrategy from '../../../business/model/document/creation/document-creation-strategy.mjs';
import HandlebarsWrapper from '../../../util/handlebars-wrapper.mjs';

/**
 * A button that allows adding a newly created embedded document to a specific actor. 
 * 
 * @extends ButtonViewModel
 * 
 * @property {DocumentCreationStrategy} creationStrategy Used to determine the 
 * creation data, for example by letting the user select a specific template Item from 
 * a given list. 
 * @property {Object} creationData Data to pass to the item creation function. 
 * 
 * @method onClick Asynchronous callback that is invoked when the button is clicked. Arguments: 
 * * `event: Event`
 * * `data: Item | Expertise` - The created `Item` document or `Expertise`. 
 */
export default class ButtonAddViewModel extends ButtonViewModel {
  /**
   * Registers the Handlebars partial for this component. 
   * 
   * @static
   */
  static registerHandlebarsPartial() {
    HandlebarsWrapper.registerPartial('buttonAdd', `{{> "${super.TEMPLATE}"}}`);
  }

  /**
   * @param {Object} args 
   * @param {String | undefined} args.id Unique ID of this view model instance. 
   * @param {Boolean | undefined} args.isEditable If true, will be interactible. 
   * @param {String | undefined} args.localizedToolTip A localized text to 
   * display as a tool tip. 
   * @param {String | undefined} args.content Raw HTML to render as the content 
   * of the button. 
   * @param {Function | undefined} args.onClick Asynchronous callback that is invoked when the button is clicked. Arguments: 
   * * `event: Event`
   * * `data: Item | Expertise` - The created `Item` document or `Expertise`. 
   * 
   * @param {DocumentCreationStrategy} args.creationStrategy Used to determine the 
   * creation data, for example by letting the user select a specific template Item from 
   * a given list. 
   */
  constructor(args = {}) {
    super({
      ...args,
      content: args.content ?? '<i class="fas fa-plus"></i>',
    });
    ValidationUtil.validateOrThrow(args, ["creationStrategy"]);

    this.creationStrategy = args.creationStrategy;
  }

  /**
   * @param {Event} event
   * 
   * @returns {Actor | Item | Expertise} The created document. 
   * 
   * @async
   * @protected
   * @override
   */
  async _onClick(event) {
    event.preventDefault();

    if (this.isEditable !== true) return;

    return await this.creationStrategy.selectAndCreate();
  }
}
