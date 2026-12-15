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

    scope.given({ given: ["A", "B", "C"], }, (scope) => {

      scope.when("moveArrayElement to index", { index: 2, }, (scope) => {
        arrayUtil.moveArrayElement(scope.context.given, scope.context.given[0], scope.context.index);

        scope.then("'A' should be last", { expected: ["B", "C", "A"] }, (scope) => {
          scope.assert.equals(scope.context.given, scope.context.expected);
        });
      });
    });

    scope.given({ given: ["A", "B", "C"], }, (scope) => {

      scope.when("moveArrayElementBy index", { index: 1, }, (scope) => {
        arrayUtil.moveArrayElementBy(scope.context.given, scope.context.given[0], scope.context.index);

        scope.then("'A' should be second", { expected: ["B", "A", "C"], }, (scope) => {
          scope.assert.equals(scope.context.given, scope.context.expected);
        });
      });
    });

    scope.given({ given: ["A", "B", "C"], }, (scope) => {

      scope.when("arrayContains", { element: "B", }, (scope) => {
        const r = arrayUtil.arrayContains(scope.context.given, scope.context.element);
        scope.then("result should be true", (scope) => {
          scope.assert.equals(r, true);
        });
      });

      scope.when("arrayContains", { element: "D", }, (scope) => {
        const r = arrayUtil.arrayContains(scope.context.given, scope.context.element);
        scope.then("result should be false", (scope) => {
          scope.assert.equals(r, false);
        });
      });
    });

    scope.given({ given: ["A", "B", "C"], }, (scope) => {

      scope.when("arrayTake", { start: 2, }, (scope) => {
        const r = arrayUtil.arrayTake(scope.context.given, scope.context.start);
        scope.then("new array contains only 'C'", { expected: ["C"], }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.when("arrayTake", { end: 2, }, (scope) => {
        const r = arrayUtil.arrayTake(scope.context.given, undefined, scope.context.end);
        scope.then("new array contains only 'A' and 'B'", { expected: ["A", "B"], }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.when("arrayTake", { start: 1, end: 2, }, (scope) => {
        const r = arrayUtil.arrayTake(scope.context.given, scope.context.start, scope.context.end);
        scope.then("new array contains only 'B'", { expected: ["B"], }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });
    });

    scope.given({ given: [1, 2, 3, 4, 5], }, (scope) => {
      
      scope.when("arrayTakeWhen", (scope) => {
        scope.when("it > 3", (scope) => {
          const r = arrayUtil.arrayTakeWhen(scope.context.given, (it) => it > 3);
          scope.then("new array contains", { expected: [4, 5], }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("predicate always returns false", (scope) => {
          const r = arrayUtil.arrayTakeWhen(scope.context.given, (it) => false);
          scope.then("new array contains 0 elements", (scope) => {
            scope.assert.equals(r.length, 0);
          });
        });
      });
    });

    scope.given({ given: [1, 2, 3, 4, 5], }, (scope) => {

      scope.when("arrayTakeUnless", (scope) => {
        scope.when("it % 2 === 0", (scope) => {
          const r = arrayUtil.arrayTakeUnless(scope.context.given, (it) => it % 2 === 0);
          scope.then("new array contains", { expected: [1, 3, 5], }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });
    });
  }
}
