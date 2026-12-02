import { ValidationUtil } from "../../../common/util/validation-utility.mjs";
import { DOCUMENT_COLLECTION_SOURCES } from "../document/document-fetcher/document-collection-source.mjs";
import DocumentFetcher from "../document/document-fetcher/document-fetcher.mjs";
import Persistable from "./persistable.mjs";

/**
 * Represents a document reference through a `uuid` or `name`. 
 * 
 * Either `uuid` or `name` MUST be defined. 
 * 
 * @property {String | null} uuid
 * @property {String | null} name
 * 
 * @extends Persistable
 */
export default class Reference extends Persistable {
  /**
   * @param {Object} dto 
   * @param {String | undefined} dto.uuid If undefined, `name` MUST be defined. 
   * @param {String | undefined} dto.name If undefined, `uuid` MUST be defined. 
   * 
   * @returns {Reference | null}
   * 
   * @static
   * @override
   */
  static fromDto(dto) {
    if (ValidationUtil.isDefined(dto) && (ValidationUtil.isDefined(dto.uuid) || ValidationUtil.isDefined(dto.name))) {
      return new Reference({
        uuid: dto.uuid,
        name: dto.name,
      });
    } else {
      return null;
    }
  }

  /**
   * Returns the dto format of the given `instanceOrNull`. Intended for use in `DataFieldBridge`s, 
   * to conveniently convert `toDto`. 
   * @param {Reference | undefined | null} instanceOrNull 
   * @returns {Object | null}
   * @static
   */
  static toDto(instanceOrNull) {
    if (ValidationUtil.isDefined(instanceOrNull)) {
      return instanceOrNull.toDto();
    } else {
      return null;
    }
  }

  /**
   * @param {Object} args 
   * @param {String | undefined} args.uuid 
   * @param {String | undefined} args.name 
   */
  constructor(args = {}) {
    super(args);

    this.uuid = args.uuid ?? null;
    this.name = args.name ?? null;
    if (!ValidationUtil.isDefined(this.uuid) && !ValidationUtil.isDefined(this.name)) {
      throw new Error("Either uuid or name must be defined");
    }
  }

  /** @override */
  toDto() {
    return {
      uuid: this.uuid,
      name: this.name,
    };
  }

  /**
   * Returns the referenced document instance, if possible. 
   * @returns {Promise<Document | null>}
   * @async
   * @protected
   */
  async getReferenced() {
    let id = null;
    if (ValidationUtil.isDefined(this.uuid)) {
      const idParts = this.uuid.split(".");
      id = idParts[idParts.length - 1];
    }
    
    return await new DocumentFetcher().find({
      id: id,
      name: this.name,
      includeLocked: true,
      source: DOCUMENT_COLLECTION_SOURCES.all,
    });
  }
}
