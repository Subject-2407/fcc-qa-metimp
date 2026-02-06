'use strict';

const expect = require('chai').expect;
const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {
  
  let convertHandler = new ConvertHandler();

  app.get("/api/convert", (req, res) => {
    const { input } = req.query;
    let response;

    const result = convertHandler.validateInput(input);
    if (result === 'INVALID_BOTH') return res.send("invalid number and unit");
    if (result === 'INVALID_NUMBER') return res.send("invalid number");
    if (result === 'INVALID_UNIT') return res.send("invalid unit");

    const returnNum = convertHandler.convert(result.num, result.unit);
    const returnUnit = convertHandler.getReturnUnit(result.unit);
    const string = convertHandler.getString(result.num, result.unit, returnNum, returnUnit);

    res.json({
        initNum: result.num, initUnit: result.unit, returnNum, returnUnit, string 
      });
  });

};
