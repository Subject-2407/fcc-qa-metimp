const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function(){
    suite("getNum()", function() {
        test("whole number input", function() {
            assert.equal(convertHandler.getNum("10km"), 10);
        });
        test("decimal number input", function() {
            assert.equal(convertHandler.getNum("6.7km"), 6.7);
        });
        test("fractional number input", function() {
            assert.equal(convertHandler.getNum("1/2km"), 0.5);
        });
        test("fractional number input with decimal", function() {
            assert.equal(convertHandler.getNum("1.0/2.0km"), 0.5);
        });

        test("error -1 on a double fraction", function() {
            assert.equal(convertHandler.getNum("5/3/6km"), -1);
        });
        test("default numerical when no numerical input provided (1)", function() {
            assert.equal(convertHandler.getNum("km"), 1);
        });
    });

    suite("getUnit()", function() {
        test("valid unit", function() {
            assert.equal(convertHandler.getUnit("10l"), "L");
        });
        test("invalid unit (error -2)", function() {
            assert.equal(convertHandler.getUnit("7cm"), -2);
        });

        test("gal should be spelled-out as gallons", function() {
            assert.equal(convertHandler.spellOutUnit("gal"), "gallons");
        });
        test("lbs should be spelled-out as pounds", function() {
            assert.equal(convertHandler.spellOutUnit("lbs"), "pounds");
        });
        test("mi should be spelled-out as miles", function() {
            assert.equal(convertHandler.spellOutUnit("mi"), "miles");
        });
        test("L should be spelled-out as liters", function() {
            assert.equal(convertHandler.spellOutUnit("L"), "liters");
        });
        test("kg should be spelled-out as kilograms", function() {
            assert.equal(convertHandler.spellOutUnit("kg"), "kilograms");
        });
        test("km should be spelled-out as kilometers", function() {
            assert.equal(convertHandler.spellOutUnit("km"), "kilometers");
        });

        test("gal should convert to L", function() {
            assert.equal(convertHandler.getReturnUnit("gal"), "L");
        });
        test("L should convert to gal", function() {
            assert.equal(convertHandler.getReturnUnit("L"), "gal");
        });
        test("mi should convert to km", function() {
            assert.equal(convertHandler.getReturnUnit("mi"), "km");
        });
        test("km should convert to mi", function() {
            assert.equal(convertHandler.getReturnUnit("km"), "mi");
        });
        test("lbs should convert to kg", function() {
            assert.equal(convertHandler.getReturnUnit("lbs"), "kg");
        });
        test("kg should convert to lbs", function() {
            assert.equal(convertHandler.getReturnUnit("kg"), "lbs");
        });
    })
});