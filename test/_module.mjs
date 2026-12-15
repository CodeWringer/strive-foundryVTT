import { TEST_RESULTS } from "./test-results.mjs";
import AssertionError from "./assertion-error.mjs";
import TestScopeResult from "./test-scope-result.mjs";
import TestScope from "./test-scope.mjs";
import Test from "./test.mjs";
import TestRunner from "./test-runner.mjs";
import TestScopeTest from "./tests/test/test-scope-test.mjs";
import ArrayUtilTest from "./tests/common/util/array-util-test.mjs";
import ConstantsUtilTest from "./tests/common/util/constants-util-test.mjs";
import FormulaUtilTest from "./tests/common/util/formula-util-test.mjs";
import PropertyUtilTest from "./tests/common/util/property-util-test.mjs";
import StringUtilTest from "./tests/common/util/string-util-test.mjs";
import UuidUtilTest from "./tests/common/util/uuid-util-test.mjs";
import ValidationUtilTest from "./tests/common/util/validation-util-test.mjs";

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
    TestScopeTest,
    ArrayUtilTest,
    ConstantsUtilTest,
    FormulaUtilTest,
    PropertyUtilTest,
    StringUtilTest,
    UuidUtilTest,
    ValidationUtilTest,
  ],
};
