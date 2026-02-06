function ConvertHandler() {

  const ERROR = Object.freeze({
    INVALID_NUMBER: -1,
    INVALID_UNIT: -2,
    INVALID_BOTH: -3
  });

  const units = {
    gal: { returnUnit: "L", factor: 3.78541, spell: "gallons" },
    lbs: { returnUnit: "kg", factor: 0.453592, spell: "pounds" },
    mi:  { returnUnit: "km", factor: 1.60934, spell: "miles" },

    L:   { returnUnit: "gal", factor: 1 / 3.78541, spell: "liters" },
    kg:  { returnUnit: "lbs", factor: 1 / 0.453592, spell: "kilograms" },
    km:  { returnUnit: "mi",  factor: 1 / 1.60934, spell: "kilometers" }
  };

  const splitInput = (input) => {
    const index = input.search(/[a-zA-Z]/);
    return index === -1
      ? { num: input, unit: "" }
      : {
          num: input.slice(0, index),
          unit: input.slice(index)
        };
  };

  this.getNum = function(input) {
    const { num } = splitInput(input);

    if (num === "") return 1;

    if ((num.match(/\//g) || []).length > 1) {
      return ERROR.INVALID_NUMBER;
    }

    let value;
    if (num.includes("/")) {
      const [n, d] = num.split("/").map(Number);
      if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) {
        return ERROR.INVALID_NUMBER;
      }
      value = n / d;
    } else {
      value = Number(num);
    }

    return Number.isFinite(value) ? value : ERROR.INVALID_NUMBER;
  };

  this.getUnit = function(input) {
    const { unit } = splitInput(input);
    if (!unit) return ERROR.INVALID_UNIT;

    const normalized =
      unit.toLowerCase() === "l" ? "L" : unit.toLowerCase();

    return units[normalized] ? normalized : ERROR.INVALID_UNIT;
  };

  this.getReturnUnit = function(initUnit) {
    return units[initUnit]?.returnUnit;
  };

  this.spellOutUnit = function(unit) {
    return units[unit]?.spell;
  };

  this.convert = function(initNum, initUnit) {
    return Number((initNum * units[initUnit].factor).toFixed(5));
  };

  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };

  this.validateInput = function(input) {
    const num = this.getNum(input);
    const unit = this.getUnit(input);

    if (num < 0 && unit < 0) return 'INVALID_BOTH';
    if (num < 0) return 'INVALID_NUMBER';
    if (unit < 0) return 'INVALID_UNIT';

    return { num, unit };
  };
}

module.exports = ConvertHandler;
