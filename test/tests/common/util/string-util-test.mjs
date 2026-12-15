import { StringUtil } from "../../../../common/util/string-utility.mjs";
import Test from "../../../test.mjs";

export default class StringUtilTest extends Test {
  constructor(args = {}) {
    super({
      ...args,
      name: "StringUtilTest",
    });
  }

  /** @override */
  _run(scope) {
    const util = StringUtil;

    scope.when("format", (scope) => {

      scope.given({
        toFormat: "Hello, %s!",
        replacement: "Bob",
      }, (scope) => {
        const r = util.format(scope.context.toFormat, scope.context.replacement);
        scope.then("results in", { expected: "Hello, Bob!" }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({
        toFormat: "Hello, %s! Are you %s?",
        replacement1: "Bob",
        replacement2: "well",
      }, (scope) => {
        const r = util.format(scope.context.toFormat, scope.context.replacement1, scope.context.replacement2);
        scope.then("results in", { expected: "Hello, Bob! Are you well?" }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given(`no replacements`, { toFormat: "Hello, %s!" }, (scope) => {
        const r = util.format(scope.context.toFormat);
        scope.then(`results in "${scope.context.toFormat}"`, (scope) => {
          scope.assert.equals(r, scope.context.toFormat);
        });
      });

    });

    scope.when("format2", (scope) => {

      scope.given({
        toFormat: "Hello, %{firstName}!",
        replacements: { firstName: "Bob" },
      }, (scope) => {
        const r = util.format2(scope.context.toFormat, scope.context.replacements);
        scope.then("results in", { expected: "Hello, Bob!" }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({
        toFormat: "Hello, %{name1}! Goodbye, %{name2}!",
        replacements: { name1: "Bob", name2: "Bobette" }
      }, (scope) => {
        const r = util.format2(scope.context.toFormat, scope.context.replacements);
        scope.then("results in", { expected: "Hello, Bob! Goodbye, Bobette!" }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });

    scope.when("escapeHtml", (scope) => {

      scope.given({ html: `<a href="./here&a='3'?c='4'"></a>` }, (scope) => {
        const r = util.escapeHtml(scope.context.html);
        scope.then("results in", {
          expected: "&lt;a href&#x3D;&quot;.&#x2F;here&amp;a&#x3D;&#39;3&#39;?c&#x3D;&#39;4&#39;&quot;&gt;&lt;&#x2F;a&gt;",
        }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });

    scope.when("matches", (scope) => {

      scope.given({ given: "33.11", regex: /^-?\d+(\.\d+)?$/ }, (scope) => {
        const r = util.matches(scope.context.given, scope.context.regex);
        scope.then("results in", { expected: true, }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

      scope.given({ given: "abc", regex: /\d+/ }, (scope) => {
        const r = util.matches(scope.context.given, scope.context.regex);
        scope.then("results in", { expected: false }, (scope) => {
          scope.assert.equals(r, scope.context.expected);
        });
      });

    });

    scope.when("findClosing", (scope) => {

      scope.when("str is blank", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findClosing("", StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          });
        });
      });

      scope.when("char is undefined", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findClosing("abc<def>", undefined);
          });
        });
      });

      scope.given({ given: "abc<def>ghi" }, (scope) => {
        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS", (scope) => {
          const r = util.findClosing(scope.context.given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          scope.then("r is", { expected: 7, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS", (scope) => {
          const r = util.findClosing(scope.context.given, StringUtil.MATCHABLE_CHARS.BRACKETS);
          scope.then("r is", { expected: -1, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });

      scope.given({ given: "ab<[cdef>]ghi", }, (scope) => {
        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS", (scope) => {
          const r = util.findClosing(scope.context.given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          scope.then("r is", { expected: 8 }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS", (scope) => {
          const r = util.findClosing(scope.context.given, StringUtil.MATCHABLE_CHARS.BRACKETS);
          scope.then("r is", { expected: 9, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });

      scope.given({ given: "ab(cde(fghi))", }, (scope) => {
        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 0", (scope) => {
          const r = util.findClosing(scope.context.given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 0);
          scope.then("r is", { expected: 12 }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 3", (scope) => {
          const r = util.findClosing(scope.context.given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 3);
          scope.then("r is", { expected: 11 }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });

    });

    scope.when("findOpening", (scope) => {

      scope.when("str is blank", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findOpening("", StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS);
          });
        });
      });

      scope.when("char is undefined", (scope) => {
        scope.then("it throws", (scope) => {
          scope.assert.throws(() => {
            util.findOpening("abc<def>", undefined);
          });
        });
      });

      scope.given({ given: "abc<def>ghi", }, (scope) => {
        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, index = 7", (scope) => {
          const r = util.findOpening(scope.context.given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, 7);
          scope.then("r is", { expected: 3, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS", (scope) => {
          const r = util.findOpening(scope.context.given, StringUtil.MATCHABLE_CHARS.BRACKETS);
          scope.then("r is", { expected: -1, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });

      scope.given({ given: "ab<[cdef>]ghi", }, (scope) => {
        scope.when("StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, index = 8", (scope) => {
          const r = util.findOpening(scope.context.given, StringUtil.MATCHABLE_CHARS.ANGLE_BRACKETS, 8);
          scope.then("r is", { expected: 2, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.BRACKETS, index = 9", (scope) => {
          const r = util.findOpening(scope.context.given, StringUtil.MATCHABLE_CHARS.BRACKETS, 9);
          scope.then("r is", { expected: 3, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });

      scope.given({ given: "ab(cde(fghi))", }, (scope) => {
        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 12", (scope) => {
          const r = util.findOpening(scope.context.given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 12);
          scope.then("r is", { expected: 2, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });

        scope.when("StringUtil.MATCHABLE_CHARS.PARENTHESES, index = 11", (scope) => {
          const r = util.findOpening(scope.context.given, StringUtil.MATCHABLE_CHARS.PARENTHESES, 11);
          scope.then("r is", { expected: 6, }, (scope) => {
            scope.assert.equals(r, scope.context.expected);
          });
        });
      });

    });
  }
}
