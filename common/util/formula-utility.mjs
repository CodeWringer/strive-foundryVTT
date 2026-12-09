import { ArrayUtil } from "./array-utility.mjs";
import { StringUtil } from "./string-utility.mjs";
import { ValidationUtil } from "./validation-utility.mjs";

/**
 * Provides the means to resolve simple or complex arithmetic formulae from strings, 
 * e.g. `"(33.11 - 5) / 2"`. 
 */
export const FormulaUtil = {
  /**
   * Evaluates and resolves the given formula.
   * @param {String} str A string containing two numbers with some arithmetic operation, 
   * or just a plain number.
   * * E.g. `"33.11"`
   * * E.g. `"(33.11 - 5) / 2"`
   * @returns {Number | NaN} The resulting number, or `NaN`, in case the formula is invalid. 
   */
  eval: (str) => {
    const toEval = (str + "").trim();
    if (StringUtil.matches(toEval, /^-?\d+(\.\d+)?$/)) {
      return parseFloat(toEval);
    } else if (ValidationUtil.isBlankOrUndefined(str)) {
      return NaN;
    }

    /***
     * Ensures "/" and "*" operator precedence. 
     * 
     * @param {String} str
     * @returns {String}
     * @private
     * 
     * @example
     * Given `"10 - 7 / -22.2 * 2"`, returns `"10 - ((7 / -22.2) * 2)"`
     * 
     * Steps:
     * "10 - 7 / -22.2 * 2"
     * "10 - (7 / -22.2) * 2"
     * "10 - ((7 / -22.2) * 2)"
     * 
     * @example
     * Given `"10 - 7 / (-2 * 2)"`, returns `"10 - (7 / (-2 * 2))"`
     */
    const _getSyntheticFormula = (str) => {
      for (let i = 0; i < str.length; i++) {
        const char = str[i];

        if (char === '(') {
          // Parenthesized expressions will be handled recursively. 

          const start = i;
          const end = StringUtil.findClosing(str, StringUtil.MATCHABLE_CHARS.PARENTHESES, i);
          const substr = str.substring(start + 1, end);
          const syntheticFormula = _getSyntheticFormula(substr);
          const strBuilder = [
            str.substring(0, start),
            `(${syntheticFormula})`,
            str.substring(end + 1)
          ];
          str = strBuilder.join("");
          i = strBuilder[0].length + strBuilder[1].length;
        } else if (char === "/" || char === "*") {
          // Traverse backwards, find the previous operand.
          let indexPrecedingOperandStart;
          for (let j = i - 1; j >= 0; j--) {
            const precedingChar = str[j];

            if (precedingChar === ')') {
              indexPrecedingOperandStart = StringUtil.findOpening(str, StringUtil.MATCHABLE_CHARS.PARENTHESES, j);
              break;
            } else if (StringUtil.matches(precedingChar, /\d|\./)) {
              indexPrecedingOperandStart = j;
            } else if (ValidationUtil.isDefined(indexPrecedingOperandStart)) {
              break;
            }
          }

          if (!ValidationUtil.isDefined(indexPrecedingOperandStart)) {
            // Edge case for malformed formulae.
            indexPrecedingOperandStart = 0;
          }

          // Traverse ahead, find the next operand.
          let indexSucceedingOperandEnd;
          for (let j = i + 1; j < str.length; j++) {
            const succedingChar = str[j];

            if (succedingChar === '(') {
              indexSucceedingOperandEnd = StringUtil.findClosing(str, StringUtil.MATCHABLE_CHARS.PARENTHESES, j);
              break;
            } else if (StringUtil.matches(succedingChar, /\d|\./)) {
              indexSucceedingOperandEnd = j + 1;
            } else if (ValidationUtil.isDefined(indexSucceedingOperandEnd)) {
              break;
            }
          }

          if (!ValidationUtil.isDefined(indexSucceedingOperandEnd)) {
            // Edge case for malformed formulae.
            indexSucceedingOperandEnd = str.length;
          }

          if (indexPrecedingOperandStart !== 0 || indexSucceedingOperandEnd !== str.length) {
            // Insert parentheses.
            str = `${str.substring(0, indexPrecedingOperandStart)}(${str.substring(indexPrecedingOperandStart, indexSucceedingOperandEnd)})${str.substring(indexSucceedingOperandEnd)}`
          }

          // +1 to account for the two characters "(" and ")" that were inserted, 
          // but also keeping in mind that i will also be incremented. 
          i = indexSucceedingOperandEnd + 1;
        }
      }
      return str;
    };

    const syntheticFormula = _getSyntheticFormula(toEval);

    // Able to handle formulae such as:
    // 10 - 7 / -2 * 2 = 17
    // -33.11 - 3 - ((10 - 7 / 2 * 2) / 3) / 2 + 2 * 2 = -32.61
    // (3 * +2 + (7 - (-  1))) / -2 = -7

    // Parse the formula and find all operations (i. e. operands, operators and groups). 
    const operations = FormulaUtil._getOperations(syntheticFormula);

    /**
     * Converts the `operations` into a single, resolvable arithmetic operation object and 
     * returns it.
     * @param {Array<Operation>} operations List of operations (i. e. operands, operators, groups). 
     * @returns {ArithmeticOperation} A resolvable arithmetic operation object. 
     * @private
     */
    const _getArithmeticOperation = (operations) => {
      let operandA;
      let isOperandASynthetic = false;
      let operandB;
      let operator;

      if (operations[0].isGroup) {
        const subOps = FormulaUtil._getOperations(operations[0].value.substring(1, operations[0].value.length - 1));
        operandA = _getArithmeticOperation(subOps);
      } else if (operations[0].isOperator) {
        operandA = 0;
        isOperandASynthetic = true;
        operator = operations[0].value;
      } else {
        operandA = parseFloat(operations[0].value);
      }

      if (!ValidationUtil.isDefined(operator)) {
        if (operations[1].isOperator) {
          operator = operations[1].value;
        } else {
          throw new Error("Operand must be followed by operator");
        }
      }

      if (isOperandASynthetic) {
        if (operations.length > 2) {
          const subOps = ArrayUtil.arrayTake(operations, 1);
          operandB = _getArithmeticOperation(subOps);
        } else if (operations.length === 2) {
          operandB = parseFloat(operations[1].value);
        }
      } else if (operations.length > 3) {
        const subOps = ArrayUtil.arrayTake(operations, 2);
        operandB = _getArithmeticOperation(subOps);
      } else if (operations[2].isGroup) {
        const subOps = FormulaUtil._getOperations(operations[2].value.substring(1, operations[2].value.length - 1));
        operandB = _getArithmeticOperation(subOps);
      } else {
        operandB = parseFloat(operations[2].value);
      }

      return new ArithmeticOperation({
        operandA: operandA,
        operator: operator,
        operandB: operandB,
      });
    };

    let rootArOp;
    if (operations.length === 1 && operations[0].value.startsWith("(") && operations[0].value.endsWith(")")) {
      // Special case - if the entire string to evaluate is a group operand. 

      const actualOperations = FormulaUtil._getOperations(toEval.substring(1, toEval.length - 1));
      rootArOp = _getArithmeticOperation(actualOperations);
    } else {
      rootArOp = _getArithmeticOperation(operations);
    }

    return rootArOp.resolve();
  },

  /**
   * Finds and returns the end index of a numeric operand that begins at `indexStart`. 
   * @param {String} str 
   * @param {Number} indexStart 
   * @returns {Number}
   * @private
   */
  _findNumberOperandEnd(str, indexStart) {
    for (let j = indexStart; j < str.length; j++) {
      const c = str[j];
      if (StringUtil.matches(c, /[^0-9\.]/)) {
        // Upon reaching any character that is neither a number, nor the dot, 
        // we have found the end of the operand.
        return j;
      }
    }
    return str.length;
  },

  /**
   * Finds and returns the end index of a numeric operand that begins at `indexStart`. 
   * 
   * WARNING returns `null`, in case the string terminates before the group at 
   * the given `indexStart` does!
   * @param {String} str 
   * @param {Number} indexStart 
   * @returns {Number | null}
   * @private
   */
  _findGroupOperandEnd(str, indexStart) {
    let openedParentheses = 0;
    for (let j = indexStart; j < str.length; j++) {
      const c = str[j];
      if (StringUtil.matches(c, /\(/)) {
        // Reached a nested group.
        openedParentheses++;
      } else if (StringUtil.matches(c, /\)/)) {
        // Reached a group's closing.
        openedParentheses--;
      }

      if (openedParentheses <= 0) {
        return j;
      }
    }
    return null;
  },

  /**
   * Returns the `Operation`s to be found in the given `str`. 
   * @param {String} str 
   * @returns {Array<Operation>}
   * @private
   */
  _getOperations(str) {
    const operations = [];
    for (let i = 0; i < str.length; i++) {
      const char = str[i];

      if (StringUtil.matches(char, /[+-/*]/)) {
        // Found operator.
        operations.push(new Operation({
          value: char,
          isOperand: false,
          isGroup: false,
          isOperator: true,
        }));
      } else if (StringUtil.matches(char, /[0-9]/)) {
        // Found operand.
        const operandEnd = FormulaUtil._findNumberOperandEnd(str, i);
        operations.push(new Operation({
          value: str.substring(i, operandEnd),
          isOperand: true,
          isGroup: false,
          isOperator: false,
        }));
        i = operandEnd - 1;
      } else if (StringUtil.matches(char, /\(/)) {
        // Found group operand.
        const operandEnd = FormulaUtil._findGroupOperandEnd(str, i);
        operations.push(new Operation({
          value: str.substring(i, operandEnd + 1),
          isOperand: true,
          isGroup: true,
          isOperator: false,
        }));
        i = operandEnd;
      }
    }
    return operations;
  }
};

/**
 * Represents an atomic component of a formula. This may be an operand, operator, or group. 
 * @private
 */
class Operation {
  /**
   * @param {Object} args 
   * @param {Number} args.value 
   * @param {Boolean | undefined} args.isOperand 
   * @param {Boolean | undefined} args.isGroup 
   * @param {Boolean | undefined} args.isOperator 
   */
  constructor(args = {}) {
    ValidationUtil.validateOrThrow(args, ["value"]);

    this.value = args.value
    this.isOperand = args.isOperand ?? false;
    this.isGroup = args.isGroup ?? false;
    this.isOperator = args.isOperator ?? false;
  }
}

/**
 * Represents an atomic arithmetic operation, consisting of two operands and an operator. 
 * @private
 */
class ArithmeticOperation {
  /**
   * @param {Object} args 
   * @param {Number | ArithmeticOperation} args.operandA 
   * * default `0`
   * @param {String} args.operator `"+" | "-" | "/" | "*"`
   * @param {Number | ArithmeticOperation} args.operandB 
   */
  constructor(args = {}) {
    ValidationUtil.validateOrThrow(args, ["operandA", "operator", "operandB"]);

    this.operandA = args.operandA;
    this.operator = args.operator;
    this.operandB = args.operandB;
  }

  /**
   * Resolves the arithmetic and returns its result. 
   * @returns {Number}
   */
  resolve() {
    const resolvedA = ValidationUtil.isDefined(this.operandA.resolve) ? this.operandA.resolve() : this.operandA;
    const resolvedB = ValidationUtil.isDefined(this.operandB.resolve) ? this.operandB.resolve() : this.operandB;

    if (this.operator === "+") {
      return resolvedA + resolvedB;
    } else if (this.operator === "-") {
      return resolvedA - resolvedB;
    } else if (this.operator === "/") {
      return resolvedA / resolvedB;
    } else if (this.operator === "*") {
      return resolvedA * resolvedB;
    }
  }
}
