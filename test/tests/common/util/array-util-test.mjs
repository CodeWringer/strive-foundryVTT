import { ArrayUtil } from "../../../../common/util/array-utility.mjs";
import Test from "../../../test.mjs";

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

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("moveArrayElement to index 2", (scope) => {
        arrayUtil.moveArrayElement(array, elmA, 2);

        scope.then("'A' should be last", (scope) => {
          scope.assert.equals(array, [elmB, elmC, elmA]);
        });
      });
    });

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("moveArrayElementBy 1 index", (scope) => {
        arrayUtil.moveArrayElementBy(array, elmA, 1);

        scope.then("'A' should be second", (scope) => {
          scope.assert.equals(array, [elmB, elmA, elmC]);
        });
      });
    });

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("arrayContains", (scope) => {
        let r = arrayUtil.arrayContains(array, "B");
        scope.then("'B' should be contained", (scope) => {
          scope.assert.equals(r, true);
        });

        r = arrayUtil.arrayContains(array, "D");
        scope.then("'D' should not be contained", (scope) => {
          scope.assert.equals(r, false);
        });
      });
    });

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("arrayTake", (scope) => {
        scope.when("start is defined", (scope) => {
          const r = arrayUtil.arrayTake(array, 2);
          scope.then("new array contains 'C'", (scope) => {
            scope.assert.equals(r, ["C"]);
          });
        });
  
        scope.when("end is defined", (scope) => {
          const r = arrayUtil.arrayTake(array, undefined, 2);
          scope.then("new array contains 'A', 'B'", (scope) => {
            scope.assert.equals(r, ["A", "B"]);
          });
        });
  
        scope.when("start and end are defined", (scope) => {
          const r = arrayUtil.arrayTake(array, 1, 2);
          scope.then("new array contains 'B'", (scope) => {
            scope.assert.equals(r, ["B"]);
          });
        });
      });
    });

    scope.given('[1, 2, 3, 4, 5]', (scope) => {
      const array = [1, 2, 3, 4, 5];

      scope.when("arrayTakeWhen", (scope) => {
        scope.when("it > 3", (scope) => {
          const r = arrayUtil.arrayTakeWhen(array, (it) => it > 3);
          scope.then("new array contains [4, 5]", (scope) => {
            scope.assert.equals(r, [4, 5]);
          });
        });

        scope.when("predicate always returns false", (scope) => {
          const r = arrayUtil.arrayTakeWhen(array, (it) => false);
          scope.then("new array contains 0 elements", (scope) => {
            scope.assert.equals(r.length, 0);
          });
        });
      });
    });

    scope.given('[1, 2, 3, 4, 5]', (scope) => {
      const array = [1, 2, 3, 4, 5];

      scope.when("arrayTakeUnless", (scope) => {
        scope.when("it % 2 === 0", (scope) => {
          const r = arrayUtil.arrayTakeUnless(array, (it) => it % 2 === 0);
          scope.then("new array contains [1, 3, 5]", (scope) => {
            scope.assert.equals(r, [1, 3, 5]);
          });
        });
      });
    });
  }
}
