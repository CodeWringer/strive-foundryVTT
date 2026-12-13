import { ArrayUtil } from "../../../common/util/array-utility.mjs";
import Test from "../../test.mjs";

export default class ArrayUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "ArrayUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const arrayUtil = ArrayUtil;

    scope.when("moveArrayElement to index 2", (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];
      arrayUtil.moveArrayElement(array, elmA, 2);

      scope.then("elmA should be last", () =>
        array[0] == elmB && array[1] == elmC && array[2] == elmA
      );
      scope.then("array should have length = 3", () =>
        array.length === 3
      );
    });

    scope.when("moveArrayElementBy 1 index", (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];
      arrayUtil.moveArrayElementBy(array, elmA, 1);

      scope.then("elmA should be second", () =>
        array[0] == elmB && array[1] == elmA && array[2] == elmC
      );
      scope.then("array should have length = 3", () =>
        array.length === 3
      );
    });
  }
}
