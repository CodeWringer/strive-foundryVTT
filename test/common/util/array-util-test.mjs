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

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("moveArrayElement to index 2", (scope) => {
        arrayUtil.moveArrayElement(array, elmA, 2);

        scope.then("'A' should be last", () =>
          array[0] == elmB && array[1] == elmC && array[2] == elmA
        );
        scope.then("array should have length = 3", () =>
          array.length === 3
        );
      });
    });

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("moveArrayElementBy 1 index", (scope) => {
        arrayUtil.moveArrayElementBy(array, elmA, 1);

        scope.then("'A' should be second", () =>
          array[0] == elmB && array[1] == elmA && array[2] == elmC
        );
        scope.then("array should have length = 3", () =>
          array.length === 3
        );
      });
    });

    scope.given('["A", "B", "C"]', (scope) => {
      const elmA = "A"
      const elmB = "B"
      const elmC = "C"
      const array = [elmA, elmB, elmC];

      scope.when("arrayContains", (scope) => {
        let r = arrayUtil.arrayContains(array, "B");
        scope.then("'B' should be contained", () =>
          r === true
        );
        r = arrayUtil.arrayContains(array, "D");
        scope.then("'D' should not be contained", () =>
          r !== true
        );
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
          scope.then("new array contains 1 element", () =>
            r.length === 1
          );
          scope.then("new array contains 'C'", () =>
            r[0] === "C"
          );
        });
  
        scope.when("end is defined", (scope) => {
          const r = arrayUtil.arrayTake(array, undefined, 2);
          scope.then("new array contains 2 elements", () =>
            r.length === 2
          );
          scope.then("new array contains 'A', 'B'", () =>
            r[0] === "A" && r[1] === "B"
          );
        });
  
        scope.when("start and end are defined", (scope) => {
          const r = arrayUtil.arrayTake(array, 1, 2);
          scope.then("new array contains 1 element", () =>
            r.length === 1
          );
          scope.then("new array contains 'B'", () =>
            r[0] === "B"
          );
        });
      });
    });

    scope.given('[1, 2, 3, 4, 5]', (scope) => {
      const array = [1, 2, 3, 4, 5];

      scope.when("arrayTakeWhen", (scope) => {
        scope.when("it > 3", (scope) => {
          const r = arrayUtil.arrayTakeWhen(array, (it) => it > 3);
          scope.then("new array contains 2 elements", () =>
            r.length === 2
          );
          scope.then("new array contains [4, 5]", () =>
            r[0] === 4 && r[1] === 5
          );
        });

        scope.when("predicate always returns false", (scope) => {
          const r = arrayUtil.arrayTakeWhen(array, (it) => false);
          scope.then("new array contains 0 elements", () =>
            r.length === 0
          );
        });
      });
    });

    scope.given('[1, 2, 3, 4, 5]', (scope) => {
      const array = [1, 2, 3, 4, 5];

      scope.when("arrayTakeUnless", (scope) => {
        scope.when("it % 2 === 0", (scope) => {
          const r = arrayUtil.arrayTakeUnless(array, (it) => it % 2 === 0);
          scope.then("new array contains 3 elements", () =>
            r.length === 3
          );
          scope.then("new array contains [1, 3, 5]", () =>
            r[0] === 1 && r[1] === 3 && r[2] === 5
          );
        });
      });
    });
  }
}
