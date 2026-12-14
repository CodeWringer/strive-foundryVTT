import { UuidUtil } from "../../../../common/util/uuid-utility.mjs";
import Test from "../../../test.mjs";

export default class UuidUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "UuidUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const util = UuidUtil;

    scope.when("createUuid", (scope) => {

      scope.given("useProperFormat = false", (scope) => {
        const useProperFormat = false;

        const r = util.createUuid(useProperFormat);
        scope.then("it has length = 16", (scope) => {
          scope.assert.equals(r.length, 16);
        });
      });
      
      scope.given("useProperFormat = true", (scope) => {
        const useProperFormat = true;

        const r = util.createUuid(useProperFormat);
        scope.then("it has length = 36", (scope) => {
          scope.assert.equals(r.length, 36);
        });
      });

    });

    scope.when("sanitizeId", (scope) => {

      scope.given("aBc$_d-ef123 = false", (scope) => {
        const given = "aBc$_d-ef123";

        const r = util.sanitizeId(given);
        scope.then("r is 'aBcd-ef123'", (scope) => {
          scope.assert.equals(r, "aBcd-ef123");
        });
      });

    });
  }
}
