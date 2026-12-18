type Value = { value: number; isPercent: boolean };

class ExpressionParser {
  private position = 0;
  constructor(private readonly input: string) {}

  parse(): number {
    const result = this.parseExpression().value;
    this.skipSpaces();
    if (this.position !== this.input.length) throw new Error('Unexpected input');
    if (!Number.isFinite(result)) throw new Error('Result is not finite');
    return Object.is(result, -0) ? 0 : result;
  }

  private parseExpression(): Value {
    let left = this.parseTerm();
    while (true) {
      this.skipSpaces();
      const operator = this.input[this.position];
      if (operator !== '+' && operator !== '-') return left;
      this.position += 1;
      const right = this.parseTerm();
      const amount = right.isPercent ? left.value * right.value : right.value;
      left = { value: operator === '+' ? left.value + amount : left.value - amount, isPercent: false };
    }
  }

  private parseTerm(): Value {
    let left = this.parseUnary();
    while (true) {
      this.skipSpaces();
      const operator = this.input[this.position];
      if (operator !== '*' && operator !== '/') return left;
      this.position += 1;
      const right = this.parseUnary();
      if (operator === '/' && right.value === 0) throw new Error('Cannot divide by zero');
      left = { value: operator === '*' ? left.value * right.value : left.value / right.value, isPercent: false };
    }
  }

  private parseUnary(): Value {
    this.skipSpaces();
    if (this.input[this.position] === '+') {
      this.position += 1;
      return this.parseUnary();
    }
    if (this.input[this.position] === '-') {
      this.position += 1;
      const value = this.parseUnary();
      return { value: -value.value, isPercent: value.isPercent };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Value {
    let result = this.parsePrimary();
    this.skipSpaces();
    while (this.input[this.position] === '%') {
      result = { value: result.value / 100, isPercent: true };
      this.position += 1;
      this.skipSpaces();
    }
    return result;
  }

  private parsePrimary(): Value {
    this.skipSpaces();
    if (this.input[this.position] === '(') {
      this.position += 1;
      const result = this.parseExpression();
      this.skipSpaces();
      if (this.input[this.position] !== ')') throw new Error('Missing closing parenthesis');
      this.position += 1;
      return result;
    }
    const match = this.input.slice(this.position).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
    if (!match) throw new Error('Enter a valid expression');
    this.position += match[0].length;
    const value = Number(match[0]);
    if (!Number.isFinite(value)) throw new Error('Number is too large');
    return { value, isPercent: false };
  }

  private skipSpaces() {
    while (/\s/.test(this.input[this.position] ?? '')) this.position += 1;
  }
}

export function calculateExpression(expression: string): number {
  const normalized = expression.replace(/[×x]/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  if (!normalized.trim()) throw new Error('Enter a calculation');
  return new ExpressionParser(normalized).parse();
}

export function formatNumber(value: number, precision = 8): string {
  if (!Number.isFinite(value)) return 'Error';
  const rounded = Number(value.toPrecision(precision));
  return new Intl.NumberFormat('en-US', { maximumSignificantDigits: precision }).format(rounded);
}
