import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents a Language "Read/Write" state. 
 */
export class LanguageReadWriteState extends LocalizableConstantEntry {}

/**
 * @property {LanguageReadWriteState} able 
 * @property {LanguageReadWriteState} unable 
 * 
 * @constant
 */
export const LANGUAGE_READ_WRITE = {
  able: new LanguageReadWriteState({
    name: "able",
    localizableName: "system.item.language.readAndWrite.canReadAndWrite",
    icon: "ico ico-can-read"
  }),
  unable: new LanguageReadWriteState({
    name: "unable",
    localizableName: "system.item.language.readAndWrite.cannotReadAndWrite",
    icon: "ico ico-cannot-read"
  }),
};
