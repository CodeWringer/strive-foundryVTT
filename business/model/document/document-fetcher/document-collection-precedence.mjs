import { LocalizableConstantEntry } from "../../domain/const/constant-entry.mjs";

/**
 * Represents a document collection source for use in precedence sorting. 
*/
export class DocumentCollectionPrecedence extends LocalizableConstantEntry {}

/**
 * @property {DocumentCollectionPrecedence} world
 * @property {DocumentCollectionPrecedence} system
 * @property {DocumentCollectionPrecedence} module
 * 
 * @constant
 */
export const DOCUMENT_COLLECTION_PRECEDENCES = {
  world: new DocumentCollectionPrecedence({
    name: "world",
    localizableName: "system.general.collectionPrecedence.world"
  }),
  system: new DocumentCollectionPrecedence({
    name: "system",
    localizableName: "system.general.collectionPrecedence.system"
  }),
  modules: new DocumentCollectionPrecedence({
    name: "modules",
    localizableName: "system.general.collectionPrecedence.modules"
  }),
}
