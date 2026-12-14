import { TEST_RESULTS } from "./test-results.mjs";
import AssertionError from "./assertion-error.mjs";
import TestScopeResult from "./test-scope-result.mjs";
import TestScope from "./test-scope.mjs";
import Test from "./test.mjs";
import TestRunner from "./test-runner.mjs";
import ArrayUtilTest from "./common/util/array-util-test.mjs";
import ConstantsUtilTest from "./common/util/constants-util-test.mjs";
import FormulaUtilTest from "./common/util/formula-util-test.mjs";
import PropertyUtilTest from "./common/util/property-util-test.mjs";

/**
 * Contains all logic for automated tests. 
 */
export const test = {
  TEST_RESULTS: TEST_RESULTS,
  AssertionError: AssertionError,
  TestScopeResult: TestScopeResult,
  TestScope: TestScope,
  Test: Test,
  TestRunner: TestRunner,
  TESTS: [
    ArrayUtilTest,
    ConstantsUtilTest,
    FormulaUtilTest,
    PropertyUtilTest,
  ],
};
