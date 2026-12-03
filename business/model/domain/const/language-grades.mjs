import { LocalizableConstantEntry } from "./constant-entry.mjs";

/**
 * Represents a language grade. 
 */
export class LanguageGrade extends LocalizableConstantEntry {}

/**
 * Represents the defined injury states.
 * 
 * @property {LanguageGrade} dabbling 
 * @property {LanguageGrade} proficient 
 * @property {LanguageGrade} native 
 * 
 * @constant
 */
export const LANGUAGE_GRADES = {
  dabbling: new LanguageGrade({
    name: "dabbling",
    localizableName: "system.item.language.grade.dabbling",
    ordinal: 0,
  }),
  proficient: new LanguageGrade({
    name: "proficient",
    localizableName: "system.item.language.grade.proficient",
    ordinal: 1,
  }),
  native: new LanguageGrade({
    name: "native",
    localizableName: "system.item.language.grade.native",
    ordinal: 2,
  }),
};
